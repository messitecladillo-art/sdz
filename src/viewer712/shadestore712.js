// Three r169 directional PCFSoft shadows are RGBA8 render targets. Only
// their packed colour bytes are sampled. No PNG, canvas, float, resampling,
// premultiplication, colour conversion or Y inversion enters this pipeline.
const SIDE=4096, ROWS=128, PER=SIDE/ROWS, COUNT=PER*2;
const STRIPE=4*SIDE*ROWS, CAP=COUNT*STRIPE, MAX_HEADER=16384;
const ABI='SDZ712S1', STORE='pair', HEAD='header';
const hex64=/^[0-9a-f]{64}$/;
const encoder=new TextEncoder();
const hex=b=>Array.from(new Uint8Array(b),n=>n.toString(16).padStart(2,'0')).join('');
const digest=async b=>hex(await crypto.subtle.digest('SHA-256',b));
const hashJSON=v=>digest(encoder.encode(JSON.stringify(v)));
const check=(yes,why='invalid')=>{if(!yes)throw new Error(why);};
const reason=e=>/^[a-z0-9-]{1,36}$/.test(e?.message)?e.message:'unavailable';
const idle=()=>new Promise(ok=>{
 if(globalThis.requestIdleCallback)requestIdleCallback(()=>ok(),{timeout:180});
 else setTimeout(ok,16);
});
async function bounded(promise,ms=5000){
 let timer;
 try{
  return await Promise.race([promise,new Promise((_,no)=>{
   timer=setTimeout(()=>no(new Error('timeout')),ms);
  })]);
 }finally{clearTimeout(timer);}
}

// At most 64 stripe values and a header per origin. A writer replaces the
// single slot, first marking it unreadable. A transaction checks ownership
// on each write. Readers also verify the entire uncompressed hash sequence.
async function openSlot(){
 let abandoned=false;
 try{
  return await bounded(new Promise((ok,no)=>{
   const req=indexedDB.open('sdz712-shade-v1',1);
   req.onupgradeneeded=()=>req.result.createObjectStore(STORE);
   req.onblocked=req.onerror=()=>{abandoned=true;no(new Error('storage'));};
   req.onsuccess=()=>{
    const db=req.result;
    if(abandoned){db.close();return;}
    db.onversionchange=()=>db.close();
    ok(db);
   };
  }),2500);
 }catch(e){abandoned=true;throw e;}
}
function entry(db,key,value,token){
 const writing=value!==undefined;
 return bounded(new Promise((ok,no)=>{
  const tx=db.transaction(STORE,writing?'readwrite':'readonly'),s=tx.objectStore(STORE);
  let req;
  tx.oncomplete=()=>ok(req.result);
  tx.onabort=tx.onerror=()=>no(new Error('storage'));
  if(token){
   const owner=s.get(HEAD);
   owner.onsuccess=()=>{
    if(owner.result?.pending!==token){tx.abort();return;}
    try{req=s.put(value,key);}catch(e){tx.abort();}
   };
  }else req=writing?s.put(value,key):s.get(key);
 }));
}
async function withSlot(run){
 const db=await openSlot();
 try{return await run(db);}finally{db.close();}
}
async function writePair(produce,live){
 return withSlot(async db=>{
  const token=hex(crypto.getRandomValues(new Uint8Array(16)));
  live();await entry(db,HEAD,{pending:token});
  const header=await produce(async(i,blob)=>{
   live();await entry(db,i,blob,token);
  });
  live();await entry(db,HEAD,header,token);
  return header;
 });
}

async function encodeStripe(raw){
 const sum=await digest(raw),plain=new Blob([raw]);
 let blob=plain;
 if(globalThis.CompressionStream&&globalThis.DecompressionStream){
  const stream=plain.stream().pipeThrough(new CompressionStream('gzip'));
  const packed=await new Response(stream).blob();
  if(packed.size<plain.size)blob=packed;
 }
 return {spec:[sum,blob.size,blob===plain?0:1],blob};
}
async function decodeStripe(spec,blob){
 const [sum,n,gzip]=spec;
 check(blob instanceof Blob&&blob.size===n,'length');
 let raw;
 if(gzip){
  check(globalThis.DecompressionStream,'gzip');
  // Bound the destination before decoding even a manually supplied file.
  const reader=blob.stream().pipeThrough(new DecompressionStream('gzip')).getReader();
  raw=new Uint8Array(STRIPE);
  let at=0;
  try{
   for(;;){
    const {done,value}=await reader.read();
    if(done)break;
    check(at+value.byteLength<=STRIPE,'inflation');
    raw.set(value,at);at+=value.byteLength;
   }
   check(at===STRIPE,'length');
  }catch(e){reader.cancel().catch(()=>{});throw e;}
 }else raw=new Uint8Array(await blob.arrayBuffer());
 check(raw.byteLength===STRIPE&&await digest(raw)===sum,'hash');
 return raw;
}
async function headerFor(key,parts){
 const sum=await hashJSON([ABI,key,parts]);
 return {abi:ABI,key,parts,sum};
}
async function validHeader(h,key){
 check(h&&h.abi===ABI&&hex64.test(h.key)&&Array.isArray(h.parts)&&h.parts.length===COUNT,'missing');
 check(h.key===key,'signature');
 let total=0;
 for(const v of h.parts){
  check(Array.isArray(v)&&v.length===3&&hex64.test(v[0])&&Number.isInteger(v[1])&&
   (v[2]===0?v[1]===STRIPE:v[2]===1&&v[1]>0&&v[1]<STRIPE),'header');
  total+=v[1];
 }
 check(total<=CAP&&h.sum===(await headerFor(h.key,h.parts)).sum,'header');
 return total;
}
async function consume(h,key,take,live,accept){
 const size=await validHeader(h,key);
 for(let i=0;i<COUNT;i++){
  live();
  const blob=await take(i);
  const raw=await decodeStripe(h.parts[i],blob);
  live();await accept(i,blob,raw,h.parts[i][0]);
 }
 return {header:h,size};
}

// Record the exact IEEE doubles used by Three, including the sign of zero.
// Float32 instance components are represented exactly as doubles. This
// fingerprint never reconstructs a camera or any caster from cached values.
class Census {
 constructor(){this.blocks=[];this.at=0;}
 number(v){
  check(Number.isFinite(v),'nonfinite');
  if(!this.last||this.at===this.last.length){
   check(this.blocks.length<64,'scene-size');
   this.last=new Float64Array(32768);this.blocks.push(this.last);this.at=0;
  }
  this.last[this.at++]=v;
 }
 add(values){for(let i=0;i<values.length;i++)this.number(values[i]);}
 finish(){this.blocks[this.blocks.length-1]=this.last.subarray(0,this.at);return this.blocks;}
}
function equalState(a,b){
 if(a.meta!==b.meta||a.blocks.length!==b.blocks.length)return false;
 return a.blocks.every((v,i)=>{
  const w=b.blocks[i];
  if(w.length!==v.length)return false;
  for(let j=0;j<v.length;j++)if(!Object.is(v[j],w[j]))return false;
  return true;
 });
}
async function fingerprint(state,build){
 const parts=[];
 for(const block of state.blocks)parts.push(await digest(block));
 return hashJSON([ABI,build,state.meta,parts]);
}
function gpuInfo(gl){
 const ext=gl.getExtension('WEBGL_debug_renderer_info');
 // Generic masked names are insufficient for even a local compatibility
 // check. No raw device metadata is written into the DB, DOM or A/B file.
 check(ext,'masked');
 const renderer=gl.getParameter(ext.UNMASKED_RENDERER_WEBGL);
 const vendor=gl.getParameter(ext.UNMASKED_VENDOR_WEBGL);
 check(renderer&&vendor&&!/^(WebKit WebGL|WebKit|Mozilla|Firefox|ANGLE)$/i.test(renderer),'masked');
 return [vendor,renderer,gl.getParameter(gl.VERSION),gl.getParameter(gl.SHADING_LANGUAGE_VERSION),
         gl.getParameter(gl.SUBPIXEL_BITS),navigator.userAgent];
}
function supported(T,v){
 const {p,r,lights,scene}=v,sm=r.shadowMap;
 check(T.REVISION==='169'&&p?.root&&hex64.test(p.sha)&&r.getContext()===p.gl&&!p.gl.isContextLost()&&
  !r.xr?.isPresenting&&!r.localClippingEnabled&&!r.clippingPlanes?.length&&!scene.overrideMaterial&&
  r.capabilities.maxTextureSize>=SIDE&&sm.enabled&&!sm.autoUpdate&&sm.type===T.PCFSoftShadowMap&&
  lights.length===2&&lights[0]!==lights[1]&&lights[0].shadow.autoUpdate&&!lights[1].shadow.autoUpdate,'unsupported');
 for(const l of lights){
  const s=l.shadow,wp=s.getViewport(0),extent=s.getFrameExtents();
  check(l.isDirectionalLight&&l.castShadow&&s.isDirectionalLightShadow&&s.camera.isOrthographicCamera&&
   s.mapSize.x===SIDE&&s.mapSize.y===SIDE&&s.getViewportCount()===1&&extent.x===1&&extent.y===1&&
   wp.x===0&&wp.y===0&&wp.z===1&&wp.w===1,'light');
 }
}
function census(T,v,turnY=false,forecastLightY=null){
 supported(T,v);
 const {p,r,scene,cam,lights,probe}=v;
 const c=new Census(),pages=new Map();
 if(scene.matrixWorldAutoUpdate)scene.updateMatrixWorld();
 cam.updateMatrixWorld();probe.updateMatrixWorld();
 c.add([cam.layers.mask,probe.layers.mask,r.shadowMap.type,p.canvas.width??0,p.canvas.height??0]);
 if(!turnY){c.add(cam.matrixWorld.elements);c.add(cam.projectionMatrix.elements);}
 c.add(probe.matrixWorld.elements);c.add(probe.projectionMatrix.elements);
 for(const baseLightY of lights){
  const light=forecastLightY&&baseLightY===lights[0]?forecastLightY:baseLightY;
  const s=light.shadow,sc=s.camera;
  light.target.updateMatrixWorld();light.updateMatrixWorld();
  // The normal probe already produced these transforms when recording.
  // Only a pending startup replay needs to initialize Three's light state.
  if(s.map===null||turnY)s.updateMatrices(light,0);
  c.add(light.matrixWorld.elements);c.add(light.target.matrixWorld.elements);
  c.add([light.layers.mask,light.intensity,light.color.r,light.color.g,light.color.b,
   s.intensity,s.bias,s.normalBias,s.radius,sc.left,sc.right,sc.top,sc.bottom,sc.near,sc.far,sc.zoom]);
  c.add(sc.projectionMatrix.elements);c.add(sc.matrixWorldInverse.elements);c.add(s.matrix.elements);
 }
 let suns=0,count=0;
 scene.traverseVisible(o=>{
  if(!o.layers.test(probe.layers))return;
  check(!(o.isLOD&&o.autoUpdate),'lod');
  if(!o.castShadow)return;
  if(o.isLight){check(lights[suns++]===o,'lights');return;}
  if(!(o.isMesh||o.isLine||o.isPoints))return;
  const m=o.material,g=o.geometry,slot=g.packet712;
  const field=!slot&&g.fieldSealY==='a92aeef96f7e1cf8f9d69925ed8cbfcb306ac028fb6eeaac53ccf7fa4923c423'&&Number.isSafeInteger(g.fieldIdY)&&g.fieldIdY>=0&&g.fieldIdY<112;
  check(o.isMesh&&!o.isSkinnedMesh&&!o.isBatchedMesh&&!o.customDepthMaterial&&!o.morphTargetInfluences&&
   o.onBeforeShadow===T.Object3D.prototype.onBeforeShadow&&o.onAfterShadow===T.Object3D.prototype.onAfterShadow&&
   !Array.isArray(m)&&!m.wireframe&&!m.displacementMap&&!m.alphaTest&&!m.clipShadows&&
   (field||(slot&&slot.geometry===g))&&g.index&&g.attributes.position,'caster');
  const id=field?-1-g.fieldIdY:slot.basis[0];
  if(field)pages.set(id,g.fieldSealY);
  else{
   const segment=p.segments[id];
   check(Number.isSafeInteger(id)&&id>=0&&segment&&hex64.test(segment[3]),'page');
   pages.set(id,segment[3]);
  }
  const b=o.boundingSphere??g.boundingSphere;
  check(b,'bounds');
  c.add([id,g.index.count,g.attributes.position.count,g.drawRange.start,
   g.drawRange.count===Infinity?-1:g.drawRange.count,+!!o.frustumCulled,o.layers.mask,
   b.center.x,b.center.y,b.center.z,b.radius,+!!m.visible,m.side,m.shadowSide??-1,
   o.isInstancedMesh?o.count:-1]);
  c.add(o.matrixWorld.elements);
  if(o.isInstancedMesh){
   const a=o.instanceMatrix.array;
   check(a instanceof Float32Array&&o.count>=0&&a.length>=16*o.count,'instances');
   c.add(a.subarray(0,16*o.count));
  }
  count++;
 });
 check(suns===2&&count>0,'scene');
 const meta=JSON.stringify([p.sha,"93aeb7b986c95f69f87daed83eb7c4b65b1e053359e0c2b8cbb343041ce2bf83","afd7ab5db8822a33ea9cd488c32bb504c5cb6d36b49653714a92a03a577f937f","70343a4c184df0fce66a73d2f12a97377578893b91c43d30038d0a8be8932db4","acfd287c8665291b1e2ec10d049a5a7e0100dcf4ec46028deefb266de1165c2d","f40d5e21f83b744f0715aa8eefab9a67d7b93ac3901c1906e19a2eeffd2f9185",'d8616209806f4ba7e42b7a9506dfcfe3378b3c34feae2d53e11e9bcdba97c1cf','49c5a02a0cf803ab84361f3eca2dd9ce197c467cb290ce9157607b5bd7a8d58e',[...pages],count,T.REVISION,v.mode,v.sunset,v.overcast,p.canvas.dataset.parked,
  r.capabilities.precision,r.capabilities.logarithmicDepthBuffer,gpuInfo(p.gl),
  T.ShaderLib.depth.vertexShader,T.ShaderLib.depth.fragmentShader,T.ShaderChunk.packing,T.ShaderChunk.project_vertex]);
 return {meta,blocks:c.finish()};
}

// Keep original WebGLRenderTargets, including depth attachments for future
// conventional draws. Only publish a pair after verification of BOTH levels.
function geometry(T,map){
 const t=map?.texture;
 check(map?.isWebGLRenderTarget&&map.width===SIDE&&map.height===SIDE&&map.depth===1&&
  map.depthBuffer&&!map.stencilBuffer&&!map.depthTexture&&!map.scissorTest&&map.samples===0&&
  map.textures.length===1&&t?.isRenderTargetTexture&&t.minFilter===T.NearestFilter&&
  t.magFilter===T.NearestFilter&&!t.generateMipmaps&&!t.flipY&&!t.premultiplyAlpha&&
  t.colorSpace===T.NoColorSpace&&t.internalFormat===null&&t.format===T.RGBAFormat&&
  t.type===T.UnsignedByteType,'target');
}
function checkGL(gl){
 const code=gl.getError();
 if(code!==gl.NO_ERROR){
  console.warn('SDZ shadow cache WebGL error',code);
  throw new Error('gl-'+code);
 }
 check(!gl.isContextLost(),'context');
}
function framebuffer(T,v,m,deferDepth=false,readFarY=false){
 const {r,p}=v,gl=p.gl;
 geometry(T,m);
 check(r.getRenderTarget()===null&&!gl.getParameter(gl.PIXEL_PACK_BUFFER_BINDING)&&
  !gl.getParameter(gl.PIXEL_UNPACK_BUFFER_BINDING)&&gl.getParameter(gl.PACK_ROW_LENGTH)===0&&
  gl.getParameter(gl.PACK_SKIP_ROWS)===0&&gl.getParameter(gl.PACK_SKIP_PIXELS)===0,'binding');
 try{
  // Only a fresh, unpublished restore target is eligible. Every byte will
  // be read back for validation. It is never drawn to before publication.
  const defer=deferDepth&&String(T.REVISION)==='169'&&m.depthTexture===null&&
   typeof r.properties?.get==='function'&&!r.properties.get(m).__webglFramebuffer;
  const stateY=readFarY&&r.properties?.get?.(m);
  const readY=!!(stateY&&String(T.REVISION)==='169'&&m.depthBuffer&&m.depthTexture===null&&
   stateY.__webglFramebuffer&&stateY.__boundDepthTexture===undefined&&
   stateY.__webglDepthbuffer===undefined);
  if(defer||readY)m.depthBuffer=false;
  try{r.setRenderTarget(m);}finally{if(defer||readY)m.depthBuffer=true;}
  if(defer){
   // In this pinned renderer, __boundDepthTexture (unset) !== depthTexture
   // (null) creates DEPTH_COMPONENT24 on the next write bind. Both sliced
   // and unsliced updates use setRenderTarget before clear or draw.
   const detail=r.properties.get(m);
   check(detail.__webglFramebuffer&&detail.__boundDepthTexture===undefined&&
    detail.__webglDepthbuffer===undefined,'lazy-depth');
  }
  check(gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE,'framebuffer');
 }finally{r.setRenderTarget(null);checkGL(gl);}
}
function readStripe(v,m,i,out){
 v.r.readRenderTargetPixels(m,0,(i%PER)*ROWS,SIDE,ROWS,out);
 checkGL(v.p.gl);
}
function uploadStripe(T,v,m,i,raw,scratch){
 const {r,p}=v,gl=p.gl;
 const texture=new T.DataTexture(raw,SIDE,ROWS,T.RGBAFormat,T.UnsignedByteType);
 const keys=[gl.UNPACK_FLIP_Y_WEBGL,gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,gl.UNPACK_ALIGNMENT,
  gl.UNPACK_ROW_LENGTH,gl.UNPACK_IMAGE_HEIGHT,gl.UNPACK_SKIP_PIXELS,gl.UNPACK_SKIP_ROWS,gl.UNPACK_SKIP_IMAGES];
 const saved=keys.map(key=>gl.getParameter(key));
 let complete=false;
 try{
  // r169 copies the typed array via texSubImage2D. No source GL texture is created.
  r.copyTextureToTexture(texture,m.texture,null,new T.Vector2(0,(i%PER)*ROWS));
  complete=true;
 }finally{
  // r169 normally restores the last five. It lacks its own finally if
  // texSubImage2D throws, so restore those and unbind on that path as well.
  for(let j=0;j<(complete?3:keys.length);j++)gl.pixelStorei(keys[j],saved[j]);
  if(!complete)r.state?.unbindTexture();
  texture.dispose();
 }
 // Never promote an incomplete upload, a flipped stripe or a silent no-op.
 scratch[0]=raw[0]^255;
 readStripe(v,m,i,scratch);
 const a=new Uint32Array(raw.buffer,raw.byteOffset,raw.byteLength/4);
 const b=new Uint32Array(scratch.buffer,scratch.byteOffset,scratch.byteLength/4);
 for(let k=0;k<a.length;k++)if(a[k]!==b[k])throw new Error('readback');
}
function initial(v){
 check(!v.p.generation&&!v.p.age&&v.r.shadowMap.needsUpdate&&
  v.lights.every(l=>l.shadow.map===null&&l.shadow.needsUpdate),'stale');
}
function complete(T,v){
 supported(T,v);
 check(v.p.age>0&&!v.r.shadowMap.needsUpdate&&v.lights.every(l=>!l.shadow.needsUpdate)&&
  v.lights[0].shadow.map!==v.lights[1].shadow.map,'incomplete');
 for(const l of v.lights)geometry(T,l.shadow.map);
}

export function makeShadeStore712(T,options,get){
 const chosen=new URLSearchParams(location.search).get('shadeStore')??options.mode;
 const mode=['record','replay','auto'].includes(chosen)?chosen:'off';
 let job=null,serial=0;
 function alive(v,epoch,generation){
  check(serial===epoch&&v.p===get().p&&v.p.generation===generation&&!v.p.gl.isContextLost(),'changed');
  check(!document.hidden,'hidden');
 }
 function discard(x){
  x.seed=null;
  for(const m of x.targets){
   try{m.dispose();}catch(e){console.warn('SDZ shadow target cleanup',e);}
  }
  x.targets=[];
 }
 function invalidate(why){
  serial++;
  if(!job||job.finished)return;
  const x=job;
  x.finished=true;x.phase='classic';x.save=false;
  discard(x);
  x.data.shadeStore='cancelled';x.data.shadeReason=why;
 }
 function reset(why){invalidate(why);job=null;}
 function checked(v,extra){
  const epoch=serial,generation=v.p.generation;
  const view=()=>[v.p.canvas.width,v.p.canvas.height,...v.cam.position.toArray(),
   ...v.cam.quaternion.toArray(),...v.cam.scale.toArray(),...v.cam.projectionMatrix.elements];
  const first=view();
  return ()=>{
   alive(v,epoch,generation);
   // Stop background readback promptly when the user starts moving.
   check(view().every((n,i)=>Object.is(n,first[i])),'changed');
   if(extra)extra();
  };
 }
 async function load(x,live){
  const v=x.v;
  async function restore(h,take){
   live();check(h?.abi===ABI,'missing');
   initial(v);
   x.seed=census(T,v);
   const key=await fingerprint(x.seed,options.build);
   live();check(h.key===key,'signature');
   const scratch=new Uint8Array(STRIPE);
   x.data.shadeStore='loading';
   const {size}=await consume(h,key,take,live,(i,_,raw)=>{
    initial(v);
    const level=Math.floor(i/PER);
    if(i%PER===0){
     const m=new T.WebGLRenderTarget(SIDE,SIDE,{minFilter:T.NearestFilter,magFilter:T.NearestFilter});
     m.texture.name=v.lights[level].name+'.shadowMap';
     x.targets.push(m);
     framebuffer(T,v,m,true);
    }
    uploadStripe(T,v,x.targets[level],i,raw,scratch);
    x.data.shadeStripe=String(i+1);
   });
   live();
   x.data.shadeBytes=String(size);x.data.shadeSum=h.sum;
  }
  return withSlot(async db=>restore(await entry(db,HEAD),i=>entry(db,i)));
 }
 async function attempt(x){
  const live=checked(x.v,()=>check(x.phase==='reading'&&!x.finished,'cancelled'));
  let error=null;
  try{await bounded(load(x,live),45000);}
  catch(e){error=reason(e);}
  if(job!==x||x.finished)return;
  x.data.shadeReadMs=String(Math.round(performance.now()-x.start));
  if(error){
   discard(x);
   x.phase='classic';x.data.shadeStore='miss';x.data.shadeReadMiss=x.data.shadeReason=error;
   x.save=mode==='auto'&&['missing','signature','hash','length','header'].includes(error);
  }else x.phase='ready';
  x.v.p.wake();
 }
 function before(){
  if(mode==='off')return 'classic';
  const v=get(),p=v.p;
  if(!p||p.age||p.generation)return 'classic';
  if(job&&job.v.p!==p)reset('model');
  if(!job){
   const x=job={v,phase:'classic',data:p.canvas.dataset,save:mode==='record',finished:false,
    start:performance.now(),seed:null,targets:[]};
   Object.assign(x.data,{shadeStore:'classic',shadeReason:'',shadeStripe:'0',shadeHit:'0'});
   try{
    supported(T,v);initial(v);
    if(mode!=='record'){
     x.phase='reading';x.data.shadeStore='checking';
     attempt(x);
    }
   }catch(e){invalidate(reason(e));}
  }
  const x=job;
  if(x.phase==='reading')return 'wait';
  if(x.phase!=='ready')return 'classic';
  try{
   // The original begin() has pinned both water pages. Keep updateSun=true
   // in the viewer until those pages AND the two shadows are ready.
   initial(v);
   if(!p.needs('正在读取水面'))return 'wait';
   check(!document.hidden&&!p.gl.isContextLost()&&x.v.r===v.r&&x.v.scene===v.scene&&
    x.v.lights.every((light,i)=>light===v.lights[i])&&x.targets.length===2&&
    equalState(x.seed,census(T,v)),'changed');
   for(const m of x.targets)geometry(T,m);
   // All validation precedes this synchronous commit. Never install one
   // level while waiting on the other. Future shadow updates are untouched.
   for(let i=0;i<2;i++){
    const s=v.lights[i].shadow;
    s.map=x.targets[i];s.needsUpdate=false;
   }
   v.r.shadowMap.needsUpdate=false;
   x.targets=[];x.seed=null;x.finished=true;x.phase='hit';
   x.data.shadeStore='hit';x.data.shadeHit='1';
   return 'hit';
  }catch(e){invalidate(reason(e));return 'classic';}
 }

 // Each read is synchronous and bounded to one stripe. r169's asynchronous
 // method leaves a PIXEL_PACK_BUFFER bound across an await, interfering
 // with the viewer's own visibility readback. Yield only with GL restored.
 async function prepare(v,live){
  live();complete(T,v);
  const seed=census(T,v),maps=v.lights.map(l=>l.shadow.map);
  const key=await fingerprint(seed,options.build);
  live();return {seed,maps,key};
 }
 async function capture(v,live,emit,data,prepared){
  const {seed,maps,key}=prepared||await prepare(v,live);
  const parts=[],raw=new Uint8Array(STRIPE);
  for(let i=0;i<COUNT;i++){
   await idle();live();
   check(!v.r.shadowMap.needsUpdate&&maps.every((m,j)=>v.lights[j].shadow.map===m),'changed');
   const map=maps[Math.floor(i/PER)];
   if(i%PER===0)framebuffer(T,v,map,false,true);
   readStripe(v,map,i,raw);
   if(emit){
    const {spec,blob}=await encodeStripe(raw);
    live();await emit(i,blob);parts.push(spec);
   }else parts.push([await digest(raw),STRIPE,0]);
   if(data)data.shadeStripe=String(i+1);
  }
  live();complete(T,v);
  check(equalState(seed,census(T,get())),'changed');
  return headerFor(key,parts);
 }
 async function save(x){
  const v=get(),live=checked(v,()=>check(!x.finished&&x===job,'cancelled'));
  const start=performance.now(),data=x.data;
  try{
   // Give the real first frame priority and restore any temporary culling.
   await idle();live();
   if(mode==='auto'&&navigator.storage?.estimate){
    const q=await bounded(navigator.storage.estimate());
    if(q.quota>0&&q.usage>=0)check(q.quota-q.usage>=CAP+STRIPE,'quota');
   }
   // Check the static scene and renderer before claiming the storage slot.
   const plan=await prepare(v,live);
   data.shadeStore='recording';data.shadeStripe='0';
   const h=await writePair(emit=>capture(v,live,emit,data,plan),live);
   live();data.shadeStore='stored';data.shadeReason='';data.shadeSum=h.sum;
   data.shadeBytes=String(h.parts.reduce((n,v)=>n+v[1],0));
  }catch(e){
   if(x.finished||job!==x)return;
   data.shadeStore='skipped';data.shadeReason=reason(e);
  }
  x.finished=true;data.shadeWriteMs=String(Math.round(performance.now()-start));
 }
 function submitted(){
  const x=job;
  if(!x||x.finished)return;
  if(!x.save){x.finished=true;return;}
  x.save=false;x.data.shadeStore='queued';x.saving=save(x);
 }

 return {before,submitted,invalidate,reset};
}


// A single exact return slot for a local sun while walking. The screen
// camera does not drive the caster probe (fixed shadowProbe). All probe,
// light, frustum, caster, target and renderer inputs stay in the census.
// No GPU copy, or even a spare target, until a second focus is reached.
export function makeReturnShadeY(T,get,option,deviceGiB,forecastOptionY,aimForecastY) {
 const budget=(SIDE*SIDE+SIDE*ROWS)*4, MiB=1048576;
 let present=null,previous=null,full=null,band=null,owner=null,limit=0;
 let disabled=false;
 const eligible=option!=='off'&&+deviceGiB>=4&&T.REVISION==='169';
 function reset(){
  abandonMarch();blockedMarch=null;flagMarch=false;disabled=false;
  cancelForecastY();
  if(owner?.p?.dropForecastY===forgetForecastY)delete owner.p.dropForecastY;
  present=null;previous=null;
  if(owner?.p&&owner.p.target===limit-budget)owner.p.target=limit;
  owner=null;limit=0;
  const a=band,b=full;full=null;band=null;
  try{a?.dispose();}finally{b?.dispose();}
 }
 function fail(v,e){
  reset();
  if(v?.p?.canvas)v.p.canvas.dataset.returnShadeY='skip-'+reason(e);
  disabled=true;
  return false;
 }
 const valid=(v,s)=>s&&s.p===v.p&&s.renderer===v.r&&s.scene===v.scene&&s.probe===v.probe&&
  s.epoch===v.p.generation&&s.map===v.lights[0].shadow.map&&s.sun===v.lights[0]&&
  s.wide===v.lights[1]&&s.other===v.lights[1].shadow.map&&s.data===v.p.root;
 function describe(v){
  const {p,r,lights}=v;
  check(p&&!p.gl.isContextLost()&&r.getRenderTarget()===null,'bound');
  geometry(T,lights[0].shadow.map);geometry(T,lights[1].shadow.map);
  check(!lights[1].shadow.needsUpdate,'wide');
  return {p,renderer:r,scene:v.scene,probe:v.probe,epoch:p.generation,map:lights[0].shadow.map,sun:lights[0],
   wide:lights[1],other:lights[1].shadow.map,data:p.root,focusMarch:lights[0].target.position.clone(),state:census(T,v,true)};
 }
 function remember(){
  const v=get();
  // Both sun queues and all of their near/far batches have finished.
  // r169 allocates the same depth format on the next setRenderTarget().
  // A rolling forecast uses only the near light's scratch attachment.
  const nearZ=v.lights[0]?.shadow,farZ=v.lights[1]?.shadow;
  if(v.p&&nearZ&&farZ&&nearZ.map!==farZ.map&&!v.r.shadowMap.needsUpdate&&
    !nearZ.needsUpdate&&!farZ.needsUpdate&&!v.r.getRenderTarget()&&
    parkForecastDepthY(T,v.r,farZ.map)){
    const d=v.p.canvas.dataset;
    d.farScratchY=String(1+Number(d.farScratchY||0));
  }
  // The first completed close-up map has no forecast in progress. Free
  // its write-only depth too, never either sampled RGBA8 colour.
  if(v.p&&!v.p.age&&!march&&!full&&!trialForecastY&&nearZ&&farZ&&
     nearZ.map!==farZ.map&&!v.r.shadowMap.needsUpdate&&!nearZ.needsUpdate&&
     !farZ.needsUpdate&&!v.r.getRenderTarget()&&parkForecastDepthY(T,v.r,nearZ.map)){
   const d=v.p.canvas.dataset;
   d.nearScratchY=String(1+Number(d.nearScratchY||0));
  }
  if(!eligible||disabled)return;
  if(!v.p||v.mode!=='near'||v.r.shadowMap.needsUpdate||document.hidden)return;
  try{
   present=describe(v);
   adoptForecastY(v,present);
   if(!previous||valid(v,previous))return;
   const desc=present;reset();present=desc;
  }catch(e){fail(v,e);}
 }
 function allocate(v,s){
  if(full)return;
  const {p,r}=v;
  // Reserve this copy by spending the same amount of stale page space.
  // No budget increase. No eviction of a required pair to create a slot.
  check(!owner&&!band&&!previous&&p.target>=300*MiB&&p.used+budget<=p.target,'reserve');
  check(!p.running.size&&!p.busy&&r.initRenderTarget&&r.properties.has,'renderer');
  owner=s;limit=p.target;p.target=limit-budget;
  const opts={format:T.RGBAFormat,type:T.UnsignedByteType,minFilter:T.NearestFilter,
   magFilter:T.NearestFilter,generateMipmaps:false,depthBuffer:false,stencilBuffer:false};
  full=new T.WebGLRenderTarget(SIDE,SIDE,opts);
  band=new T.WebGLRenderTarget(SIDE,ROWS,opts);
  r.initRenderTarget(full);r.initRenderTarget(band);
  checkGL(p.gl);
 }
 function copy(v,hit){
  const {p,r}=v,g=p.gl;
  const R=g.READ_FRAMEBUFFER,D=g.DRAW_FRAMEBUFFER,C=g.COLOR_ATTACHMENT0;
  const rb=g.getParameter(g.READ_FRAMEBUFFER_BINDING),db=g.getParameter(g.DRAW_FRAMEBUFFER_BINDING);
  check(!g.isEnabled(g.SCISSOR_TEST)&&!rb&&!db,'state');
  const fb=target=>{
   const f=r.properties.get(target).__webglFramebuffer,t=r.properties.get(target.texture).__webglTexture;
   check(f&&t&&g.isFramebuffer(f)&&g.isTexture(t),'framebuffer');
   g.bindFramebuffer(R,f);
   check(g.checkFramebufferStatus(R)===g.FRAMEBUFFER_COMPLETE&&g.getParameter(g.READ_BUFFER)===C&&
    g.getFramebufferAttachmentParameter(R,C,g.FRAMEBUFFER_ATTACHMENT_OBJECT_NAME)===t&&
    g.getFramebufferAttachmentParameter(R,C,g.FRAMEBUFFER_ATTACHMENT_COLOR_ENCODING)===g.LINEAR&&
    g.getFramebufferAttachmentParameter(R,C,g.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)===g.UNSIGNED_NORMALIZED,'attachment');
   g.bindFramebuffer(D,f);
   check(g.checkFramebufferStatus(D)===g.FRAMEBUFFER_COMPLETE&&g.getParameter(g.DRAW_BUFFER0)===C,'write');
   return f;
  };
  function transfer(a,b,y,z,n){
   g.bindFramebuffer(R,a);g.bindFramebuffer(D,b);
   g.blitFramebuffer(0,y,SIDE,y+n,0,z,SIDE,z+n,g.COLOR_BUFFER_BIT,g.NEAREST);
  }
  try{
   const live=fb(v.lights[0].shadow.map),back=fb(full),row=fb(band);
   check(live!==back&&back!==row&&row!==live,'overlap');checkGL(g);
   if(hit){
    // Read and write only equal-sized, same-format RGBA8 rectangles.
    // Swap using one 128-row slab. Depth is never sampled by PCFSoft.
    for(let y=0;y<SIDE;y+=ROWS){
     transfer(live,row,y,0,ROWS);
     transfer(back,live,y,y,ROWS);
     transfer(row,back,0,y,ROWS);
    }
   }else transfer(live,back,0,0,SIDE);
  }finally{
   g.bindFramebuffer(R,rb);g.bindFramebuffer(D,db);
  }
  checkGL(g);
 }
 function change(){
  abandonMarch();blockedMarch=null;
  if(!eligible||disabled||!present)return false;
  const v=get(),s=present,{p,r,lights}=v;
  present=null;
  // Idle callbacks are scheduled after every submitted frame. They cannot
  // run during a synchronous comparison/copy. In-flight loads still veto it.
  if(!p||!p.age||p.busy||p.running.size||document.hidden||v.mode!=='near'||!valid(v,s)||
   !lights[0].shadow.needsUpdate||lights[1].shadow.needsUpdate||!r.shadowMap.needsUpdate||
   (!full&&(p.target<300*MiB||p.used+budget>p.target))){
    if(previous?.forecastY){
     const d=previous.p.canvas.dataset;
     forgetForecastY();d.forecastShadeY='stale';
    }
    if(p)p.canvas.dataset.returnShadeY='ordinary';
    if(p)p.canvas.dataset.returnGuardY=[p.age,Number(!!p.busy),p.running.size,Number(!!p.prefetch),Number(document.hidden),v.mode,Number(!!valid(v,s)),Number(lights[0].shadow.needsUpdate),Number(lights[1].shadow.needsUpdate),Number(r.shadowMap.needsUpdate),Number(!!full),Math.floor(p.used/MiB),Math.floor(p.target/MiB)].join(',');
    return false;
  }
  try{
   check(!owner||valid(v,owner),'owner');
   const now=describe(v),match=valid(v,previous)&&equalState(previous.state,now.state);
   allocate(v,s);
   copy(v,!!match);
   if(previous?.marchY){
    const d=p.canvas.dataset;
    d.nextPhaseY=match?'hit':'miss';
    if(match)d.nextHitY=String((+d.nextHitY||0)+1);
   }
   if(previous?.forecastY){
    p.canvas.dataset.forecastShadeY=match?'hit':'miss';
    delete p.dropForecastY;
   }
   previous=s;
   const data=p.canvas.dataset;
   data.returnShadeY=match?'hit':'saved';
   if(!match)return false;
   data.returnHitsY=String((Number(data.returnHitsY)||0)+1);
   r.shadowMap.needsUpdate=false;lights[0].shadow.needsUpdate=false;
   present=now;
   return true;
  }catch(e){
   // A failure during an exchange leaves a conventional complete redraw
   // pending. Nothing partial reaches the main pass.
   r.shadowMap.needsUpdate=true;lights[0].shadow.needsUpdate=true;
   return fail(v,e);
  }
 }
// Private to makeReturnShadeY. This job has no object in the visible scene.
// Its colour target can become the ONE existing return slot only after all
// depth slices, the state check and disposal of its temporary depth buffer.
const triedForecastY=new WeakSet();
let trialForecastY=null;
function cancelForecastY(why='cancelled'){
 const t=trialForecastY;
 if(!t)return;
 trialForecastY=null;
 t.data.forecastShadeY=why;
 t.light.shadow.map=null;
 try{t.map.dispose();}catch{}
}
function forgetForecastY(){
 if(!previous?.forecastY)return;
 const s=present;
 previous.p.canvas.dataset.forecastShadeY='space';
 reset();present=s;
}
function startForecastY(q,coldSpace){
 const p=q.pager;
 if(q.index||p.age||triedForecastY.has(p))return;
 triedForecastY.add(p);
 const data=p.canvas.dataset;
 if(!eligible||disabled||forecastOptionY==='off'){data.forecastShadeY='off';return;}
 if(!(deviceGiB>=4)){data.forecastShadeY='small';return;}
 let map=null;
 try{
  const v=get(),r=v.r,gl=p.gl,sm=r.shadowMap;
  check(!trialForecastY&&!full&&!previous&&!band&&!owner&&!present&&v.walkingY&&
     v.mode==='near'&&v.cam?.isPerspectiveCamera&&v.cam.position.y<25&&!document.hidden,'view');
  check(p===v.p&&q.renderer===r&&v.scene===q.scene&&q.probe===v.probe&&
    q.generation===p.generation&&q.active.length===2&&q.active.every((a,i)=>a===v.lights[i]&&a===q.suns[i])&&
    !v.lights[0].shadow.map&&!v.lights[1].shadow.map&&q.batches.length>1,'initial');
  check(!p.running.size&&!p.busy&&!p.prefetch&&p.used<=coldSpace&&p.target>=300*MiB&&
    coldSpace+2*SIDE*SIDE*4+16*MiB<=p.target,'reserve');
  check(r.getRenderTarget()===null&&r.initRenderTarget&&r.properties?.has&&
    Object.getOwnPropertyDescriptor(sm,'render')?.writable&&typeof sm.render==='function','renderer');
  supported(T,v);
  const main=v.lights[0],origin=main.target.position,eye=v.cam.position;
  const x=T.MathUtils.clamp(eye.x,-165,165),z=T.MathUtils.clamp(eye.z,-186,205);
  const front=v.cam.getWorldDirection(new T.Vector3());
  check(Math.hypot(front.x,front.z)>.25&&origin.y===6,'direction');
  front.y=0;front.normalize();
  const dx=x-origin.x,dz=z-origin.z,d2=dx*dx+dz*dz,dot=dx*front.x+dz*front.z;
  check(d2<23*23,'outside');
  // Predict the first intersection with refreshSun's 23 m circle. A turn
  // can miss this guess; the real focal point is always chosen by refreshSun.
  const dist=Math.sqrt(dot*dot+23*23-d2)-dot;
  const target=new T.Vector3(Math.round(T.MathUtils.clamp(x+dist*front.x,-165,165)/8)*8,
     6,Math.round(T.MathUtils.clamp(z+dist*front.z,-186,205)/8)*8);
  check(Number.isFinite(dist)&&!target.equals(origin),'focus');
  // The initial *visible* light pair and caster list stay as before.
  // Keep the conventional first forecast for connections where streaming
  // speculative pages is not allowed. It uses only required startup data.
  if(allowMarch&&!economicalY()&&[300,356].includes(p.target/MiB)){
   data.forecastShadeY='travel';
   return;
  }
  const light=main.clone(false),s=light.shadow;
  check(light.target!==main.target&&s!==main.shadow&&s.camera!==main.shadow.camera&&
    s.map===null&&s.mapSize.x===SIDE&&s.mapSize.y===SIDE&&s.autoUpdate,'clone');
  aimForecastY(light,target);
  const state=census(T,v,true,light),matrix=s.matrix.clone(),frustum=s.getFrustum();
  let last=-1,count=0;
  // Every projected caster must occur in exactly the same order as a
  // standalone pass. Never infer coverage merely from the larger map.
  for(const row of q.rows){
   const o=row.o;
   if(o.frustumCulled&&!frustum.intersectsObject(o))continue;
   const index=q.batches.indexOf(row.batch),slot=o.geometry.packet712;
   check(index>=0&&index>=last&&(!slot||row.batch.pages.has(slot.basis[0])),'coverage');
   count++;last=index;
  }
  check(count>0,'empty');
  checkGL(gl);
  map=new T.WebGLRenderTarget(SIDE,SIDE,{minFilter:T.NearestFilter,magFilter:T.NearestFilter});
  framebuffer(T,v,map);
  s.map=map;
  trialForecastY={q,light,map,state,matrix,data,next:0};
  data.forecastFocusY=target.x+','+target.z;
  data.forecastCastersY=String(count);
  data.forecastShadeY='baking';
 }catch(e){
  data.forecastShadeY='skip-'+reason(e);
  if(map)try{map.dispose();}catch{}
 }
}
function renderForecastY(q){
 const t=trialForecastY,r=q.renderer,sm=r.shadowMap;
 if(!t||t.q!==q||t.next!==q.index){
  if(t)cancelForecastY('sequence');
  return r.render(q.scene,q.probe);
 }
 const original=sm.render;
 let issued=0,ok=false;
 // Keep the original shadow and colour light lists untouched. Issue the
 // additional light inside the very same r169 render stack and frame while
 // all original masks, VAOs, edits and page references are still valid.
 sm.render=function(lights,scene,camera){
  const result=original.apply(this,arguments);
  if(++issued!==1||this!==sm||scene!==q.scene||camera!==q.probe||sm.needsUpdate||
    lights.length!==2||lights.some((l,i)=>l!==q.active[i]||l.shadow.needsUpdate)||
    r.getRenderTarget()!==q.target||t.light.shadow.map!==t.map)return result;
  const clear=r.clear;
  let clears=0;
  try{
   r.clear=function(){
    if(r.getRenderTarget()===t.map){
     clears+=arguments.length?2:1;
     if(q.index&&clears===1)return;
    }
    return clear.apply(this,arguments);
   };
   sm.needsUpdate=true;
   original.call(sm,[t.light],scene,camera);
   ok=!sm.needsUpdate&&!t.light.shadow.needsUpdate&&clears===1&&
      t.light.shadow.map===t.map&&t.matrix.equals(t.light.shadow.matrix)&&
      r.getRenderTarget()===q.target;
  }catch{ok=false;}
  finally{
   sm.needsUpdate=false;r.clear=clear;
   if(r.getRenderTarget()!==q.target)r.setRenderTarget(q.target);
  }
  return result;
 };
 try{r.render(q.scene,q.probe);}
 finally{sm.render=original;}
 if(!ok||issued!==1){cancelForecastY('draw');return;}
 t.data.forecastBatchesY=String(++t.next);
}
function finishForecastY(q){
 const t=trialForecastY;
 if(!t)return;
 try{
  const v=get(),p=q.pager;
  check(t.q===q&&t.next===q.batches.length&&q.index===t.next&&p===v.p&&!p.age&&
   v.r===q.renderer&&v.scene===q.scene&&q.generation===p.generation&&!document.hidden&&
   v.walkingY&&v.mode==='near'&&t.light.shadow.map===t.map,'stale');
  checkGL(p.gl);
  check(equalState(t.state,census(T,v,true,t.light)),'changed');
  geometry(T,t.map);
  check(parkForecastDepthY(T,v.r,t.map),'depth');
  t.map.depthBuffer=false;
  checkGL(p.gl);
  t.sealed=true;
  t.data.forecastDepthY='retired';
 }catch(e){cancelForecastY('skip-'+reason(e));}
}
function adoptForecastY(v,now){
 const t=trialForecastY;
 if(!t)return;
 let strip=null;
 try{
  const {p,r}=v;
  check(t.sealed&&t.q.pager===p&&valid(v,now)&&!previous&&!owner&&!band&&!full&&
     p.used+budget<=p.target&&!t.map.depthBuffer&&!p.dropForecastY,'reserve');
  strip=new T.WebGLRenderTarget(SIDE,ROWS,{minFilter:T.NearestFilter,magFilter:T.NearestFilter,
    depthBuffer:false,stencilBuffer:false});
  r.initRenderTarget(strip);checkGL(p.gl);
  // Use the existing return slot's reserve, identity checks and exact
  // RGBA8 exchange. A miss still saves the old view as usual.
  owner=now;limit=p.target;p.target-=budget;
  full=t.map;band=strip;
  previous={...now,state:t.state,forecastY:true,focusMarch:t.light.target.position.clone()};
  t.light.shadow.map=null;trialForecastY=null;
  p.dropForecastY=forgetForecastY;
  t.data.forecastShadeY='ready';
 }catch(e){
  if(strip)try{strip.dispose();}catch{}
  cancelForecastY('skip-'+reason(e));
 }
}

// The PCFSoft sample is the RGBA8 colour texture. DEPTH_ATTACHMENT is scratch
// during shadow generation only. This path is pinned to the r169 backend.
// Never call inside a batch or while a shadow framebuffer is active.
function parkForecastDepthY(T,r,m){
 if(T.REVISION!=='169'||!m?.isWebGLRenderTarget||m.isWebGLCubeRenderTarget||
    m.isWebGLArrayRenderTarget||m.isWebGL3DRenderTarget||!m.depthBuffer||
    m.depthTexture!==null||m.stencilBuffer||m.samples!==0||m.width!==4096||m.height!==4096||
    m.depth!==1||m.textures?.length!==1||m.texture.type!==T.UnsignedByteType||
    m.texture.format!==T.RGBAFormat||r.getRenderTarget()===m||
    !r.shadowMap.enabled||r.shadowMap.type!==T.PCFSoftShadowMap||r.shadowMap.autoUpdate)return false;
 const gl=r.getContext(),home=r.properties;
 if(!gl.DRAW_FRAMEBUFFER||!home?.has(m)||gl.isContextLost())return false;
 const props=home.get(m),fb=props.__webglFramebuffer,rb=props.__webglDepthbuffer;
 if(!rb||!fb||props.__boundDepthTexture!==null||props.__depthDisposeCallback||
    props.__hasExternalTextures||props.__autoAllocateDepthBuffer||
    !Object.isExtensible(props)||!Object.getOwnPropertyDescriptor(props,'__webglDepthbuffer')?.configurable||
    !Object.getOwnPropertyDescriptor(props,'__boundDepthTexture')?.configurable||
    !gl.isFramebuffer(fb)||!gl.isRenderbuffer(rb))return false;
 const draw=gl.getParameter(gl.DRAW_FRAMEBUFFER_BINDING);
 if(draw===fb||gl.getParameter(gl.READ_FRAMEBUFFER_BINDING)===fb||
   gl.getParameter(gl.RENDERBUFFER_BINDING)===rb)return false;
 const target=gl.DRAW_FRAMEBUFFER,dep=gl.DEPTH_ATTACHMENT,slot=gl.FRAMEBUFFER_ATTACHMENT_OBJECT_NAME;
 let detached=false;
 try{
  gl.bindFramebuffer(target,fb);
  if(gl.checkFramebufferStatus(target)!==gl.FRAMEBUFFER_COMPLETE||
     gl.getFramebufferAttachmentParameter(target,dep,slot)!==rb||
     gl.getFramebufferAttachmentParameter(target,gl.COLOR_ATTACHMENT0,slot)!==home.get(m.texture).__webglTexture)return false;
  gl.framebufferRenderbuffer(target,dep,gl.RENDERBUFFER,null);detached=true;
  if(gl.checkFramebufferStatus(target)!==gl.FRAMEBUFFER_COMPLETE||
     gl.getFramebufferAttachmentParameter(target,dep,gl.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE)!==gl.NONE||
     gl.isContextLost())return false;
  // With depthBuffer true and boundDepthTexture undefined rather than null,
  // r169 setRenderTarget runs its original setupDepthRenderbuffer on the next
  // write. It uses the same internal format, size and depth clear as before.
  delete props.__webglDepthbuffer;delete props.__boundDepthTexture;
  gl.deleteRenderbuffer(rb);detached=false;
  return true;
 }finally{
  if(detached&&!gl.isContextLost())gl.framebufferRenderbuffer(target,dep,gl.RENDERBUFFER,rb);
  gl.bindFramebuffer(target,draw);
 }
}


// Predict from horizontal travel (also works while backing up or strafing).
// Never move the real focus. A forecast is only an alternative source of
// identical bytes after the renderer independently asks for that exact state.
let march=null,marchTrack=null,blockedMarch=null,flagMarch=false;
// All large reads go through the ordinary demand path on a metered
// connection. When the connection type is unknown, only a local server
// opts into speculative page loads.
// Only our loopback server labels navigation this way. There is no
// origin-specific URL or fallback fetch in the distributable viewer.
const offsiteY=!performance.getEntriesByType?.('navigation')?.[0]?.serverTiming?.some(r=>r.name==='sdzLoopback');
function economicalY(){
 const net=navigator.connection;
 return !!(net&&(net.saveData||net.type==='cellular'||['slow-2g','2g','3g'].includes(net.effectiveType)))||
  offsiteY&&(!net||!['wifi','ethernet'].includes(net.type));
}
const allowMarch=eligible&&deviceGiB>=4&&forecastOptionY!=='off'&&
 new URLSearchParams(location.search).get('marchShadeY')!=='off';
function abandonMarch(phase='discard',forget=true){
 const q=march;
 if(forget)marchTrack=null;
 if(!q)return;
 march=null;
 clearTimeout(q.timer);
 q.light.shadow.map=null;
 if(q.p.marchOnlyY===q){q.p.source712?.dropRollY?.();delete q.p.marchOnlyY;}
 q.data.nextPhaseY=phase;
 q.data.nextProgressY=q.at+'/'+q.active.length;
}
// Stationary scenes can be completely free of animation frames. Give
// back idle prefetch even in that case. Never touch the live geometry here.
function checkMarchAge(q){
 if(march!==q)return;
 const now=performance.now(),moving=900-(now-q.moved);
 // Jitter, an unresolved fetch, or a continually changing direction
 // cannot hold the ordinary pager indefinitely. Only actual page
 // arrivals or an ordered shadow draw count as forward progress.
 const progress=3600-(now-q.progressY);
 const left=Math.min(moving,progress);
 if(left<=0){abandonMarch(moving<=0?'still':'expired');return;}
 q.timer=setTimeout(()=>checkMarchAge(q),Math.ceil(left));
}
function projectedMarch(v,point){
 const {p,r,scene,probe,lights}=v;
 supported(T,v);
 const key=lights[0],light=key.clone(false),s=light.shadow;
 check(light.target!==key.target&&key.shadow!==s&&s.map===null&&s.autoUpdate&&
  s.camera!==key.shadow.camera&&s.mapSize.x===SIDE&&s.mapSize.y===SIDE,'clone');
 aimForecastY(light,point);
 const forecast=census(T,v,true,light),matrix=s.matrix.clone();
 const active=[],all=[],frustum=s.getFrustum();
 scene.traverseVisible(o=>{
  if(!o.castShadow||!o.isMesh||!o.layers.test(probe.layers))return;
  const slot=o.geometry.packet712;
  const id=slot?slot.basis[0]:-1;
  const row={o,g:o.geometry,m:o.material,c:o.count,id};
  all.push(row);
  if(!o.frustumCulled||frustum.intersectsObject(o)){
   const g=row.g,m=row.m;
   row.world=o.matrixWorld.clone();
   row.flags=[g.drawRange.start,g.drawRange.count,m.visible,m.side,m.shadowSide,
     o.frustumCulled,o.layers.mask];
   if(o.isInstancedMesh)row.poses=o.instanceMatrix.array.slice(0,o.count*16);
   active.push(row);
  }
 });
 check(active.length&&r.getRenderTarget()===null&&
  Object.getOwnPropertyDescriptor(r.shadowMap,'render')?.writable&&
  Object.getOwnPropertyDescriptor(r,'clear')?.writable,'renderer');
 const nearMap=key.shadow.map;
 const missing=r.properties.get(nearMap);
 if(missing.__webglDepthbuffer===undefined&&missing.__boundDepthTexture===undefined&&
    missing.__webglFramebuffer&&nearMap.depthBuffer&&nearMap.depthTexture===null){
  // Cached and first-paint targets can have a colour attachment alone.
  // r169 recreates the depth storage via an ordinary setRenderTarget.
  // No blit or clear. All original matrices and all texels survive.
  const colour=r.properties.get(nearMap.texture).__webglTexture;
  const frame=missing.__webglFramebuffer;
  framebuffer(T,v,nearMap);
  check(missing.__webglFramebuffer===frame&&colour&&
    r.properties.get(nearMap.texture).__webglTexture===colour,'attachment');
  p.canvas.dataset.travelDepthY=String(1+(+p.canvas.dataset.travelDepthY||0));
 }
 const live=r.properties.get(key.shadow.map),spare=r.properties.get(full);
 const rb=live?.__webglDepthbuffer,fb=spare?.__webglFramebuffer,g=p.gl;
 // Both colour attachments remain private and distinct. PCFSoft samples only
 // the completed colour, never its depth renderbuffer. No extra allocation.
 check(rb&&fb&&live.__webglFramebuffer!==fb&&g.isRenderbuffer(rb)&&g.isFramebuffer(fb)&&
   !spare.__webglDepthbuffer&&!full.depthBuffer&&!full.depthTexture&&!full.samples&&
   !full.stencilBuffer&&full.width===SIDE&&full.height===SIDE,'depth');
 checkGL(g);
 const data=p.canvas.dataset;
 const q={p,r,scene,light,probe,point,forecast,active,all,rb,fb,matrix,canvas:p.canvas,data,
   base:present,at:0,started:performance.now(),chunks:0,waiting:null,read:0,
   owned:new Map(),stale:0,moved:performance.now(),progressY:performance.now()};
 q.timer=setTimeout(()=>checkMarchAge(q),900);
 data.nextFocusY=point.x+','+point.z;
 data.nextPhaseY='baking';
 data.nextCastersY=String(active.length);
 q.limitY=()=>marchLimitY(p);
 p.marchOnlyY=q;
 return q;
}
function renderMarch(q,v,last){
 const {p,r,light,all,active,fb,rb}=q,g=p.gl;
 const sm=r.shadowMap,original=sm.render,clear=r.clear;
 const target=v.rollTarget,empty=v.rollEmpty;
 check(target&&empty&&target.width===1&&target.height===1&&empty.children.length===0&&
    r.getRenderTarget()===null&&r.properties.get(full)?.__webglFramebuffer===fb&&
    r.properties.get(q.base.map)?.__webglDepthbuffer===rb&&
    !sm.needsUpdate&&q.base===present&&v.scene===q.scene&&
    v.probe===q.probe&&valid(v,q.base),'bindings');
 const face=r.getActiveCubeFace(),mip=r.getActiveMipmapLevel();
 let called=0,clears=0,fail=false,attached=false,ran=false;
 // Use the same Three shadow draw, same traversal, groups and materials. The
 // empty render supplies a legitimate render stack while never projecting a
 // partly loaded colour scene. It does not place the new light in the scene.
 const allowed=new Set();
 for(let i=q.at;i<last;i++){
  const {o,g:geom,id,c,m,flags,poses,world}=active[i];
  check((id<0||p.cache.has(id))&&o.geometry===geom&&o.material===m&&o.count===c&&o.castShadow,'updated');
  // Instance data are compacted when drawing in colour and put back
  // before a shadow slice. Compare their values, not the upload version.
  check(o.matrixWorld.equals(world)&&flags[0]===geom.drawRange.start&&flags[1]===geom.drawRange.count&&
    flags[2]===m.visible&&flags[3]===m.side&&flags[4]===m.shadowSide&&flags[5]===o.frustumCulled&&
    flags[6]===o.layers.mask&&o.visible&&o.layers.test(q.probe.layers),'caster-change');
  if(poses){
   const a=o.instanceMatrix.array;
   check(a.length>=poses.length,'instance-length');
   for(let j=0;j<poses.length;j++)if(!Object.is(a[j],poses[j]))throw new Error('instance-change');
  }
  for(let parent=o.parent;parent;parent=parent.parent)check(parent.visible,'parent');
  allowed.add(o);
 }
 if(!q.at){
  previous=null;
  if(p.dropForecastY===forgetForecastY)delete p.dropForecastY;
  light.shadow.map=full;
 }
 check(light.shadow.map===full,'shadow');
 sm.render=function(lights,scene,cam){
  try{
   check(++called===1&&this===sm&&scene===empty&&cam===v.probe&&lights.length===0&&
     r.getRenderTarget()===target,'stack');
   // This is an additional attachment only. Do not transfer renderbuffer
   // ownership or add a __webglDepthbuffer property to the colour-only map.
   r.setRenderTarget(full);
   g.framebufferRenderbuffer(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.RENDERBUFFER,rb);
   attached=true;
   if(!q.at){
    check(g.getFramebufferAttachmentParameter(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,
     g.FRAMEBUFFER_ATTACHMENT_OBJECT_NAME)===rb&&
     g.checkFramebufferStatus(g.FRAMEBUFFER)===g.FRAMEBUFFER_COMPLETE,'depth');
   }
   r.setRenderTarget(target);
   r.clear=function(){
    check(++clears===1&&!arguments.length&&r.getRenderTarget()===full,'clear');
    if(!q.at)return clear.call(this);
   };
   sm.needsUpdate=true;
   ran=true;
   original.call(this,[light],q.scene,cam);
   check(!sm.needsUpdate&&!light.shadow.needsUpdate&&r.getRenderTarget()===target&&
    clears===1&&light.shadow.map===full&&light.shadow.matrix.equals(q.matrix),'draw');
  }catch(e){fail=e;}
  finally{
   r.clear=clear;sm.needsUpdate=false;
   try{
    if(attached&&!g.isContextLost()){
     r.setRenderTarget(full);
     g.framebufferRenderbuffer(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.RENDERBUFFER,null);
    }
    r.setRenderTarget(target);
   }catch(e){fail=e;}
  }
 };
 const muted=[];
 try{
  for(const row of all)if(!allowed.has(row.o)&&row.o.castShadow){
   row.o.castShadow=false;muted.push(row.o);
  }
  r.setRenderTarget(target);
  try{r.render(empty,v.probe);}
  finally{
   sm.render=original;
   // A real frame boundary is needed before r169 can bind a freshly
   // supplied material half to any geometry just visited by the probe.
   if(ran&&!g.isContextLost())r.render(empty,v.probe);
  }
 }finally{
  sm.render=original;
  for(const o of muted)o.castShadow=true;
  r.setRenderTarget(null,face,mip);
 }
 if(fail)throw fail;
 check(called===1&&ran&&!g.isContextLost(),'render');
 q.chunks++;q.at=last;q.progressY=performance.now();
}
// Keep the normal eviction policy and the page byte accounting intact.
// For 4 GiB profiles, only borrow bytes from *currently required* pages
// that the real GPU never allocated. A compulsory visible page cannot
// be evicted to make this saving. Account the largest shared index once,
// including cold upload capacities; use no estimate for the missing pages.
function marchLimitY(p){
 if(p.swapsColdY||!p.marchRoomY||p.gl.isContextLost()||
    (p.target!==234*MiB&&p.target!==290*MiB))return 0;
 const gain=p.marchRoomY();
 if(!Number.isSafeInteger(gain))return 0;
 // Even before loading the first tree, reserve the entire shared
 // allocation. Only a small-profile device may use positive credit.
 const spare=Math.min(deviceGiB<8&&p.target===234*MiB?56*MiB:0,gain-2*MiB);
 p.canvas.dataset.nextCreditY=(spare/MiB).toFixed(1);
 return Math.max(0,p.target+spare);
}
function prepMarch(q,end){
 const p=q.p,todo=new Set(),seen=new Set(),cold=new Map();
 // A forecast shares the original cache. Reserve the entire resident pair
 // when a packet farther in the prefix uses it, including the finish page.
 // A long prefix may then need to stop earlier, but must not lose a shorter
 // prefix that fits. Evict only after a complete plan has been selected.
 const limit=marchLimitY(p);
 let room=limit-p.used,size=0;
 for(const [id,page]of p.cache){
  if((id&1)||p.wantSet.has(id)||p.wantSet.has(id+1)||p.running.has(id)||p.running.has(id+1)||
     p.retainNearY?.has(p.items[id>>1]))continue;
  const pair=page.size+(p.cache.get(id+1)?.size||0);
  cold.set(id,{id,age:page.age,bytes:pair});room+=pair;
 }
 for(let i=q.at;i<end;i++){
  const id=q.active[i].id;
  if(id===-1||seen.has(id))continue;
  if(!p.cache.has(id)){
   if(p.cache.has(id+1)||p.running.has(id)||p.running.has(id+1))break;
   const n=p.segments[id][2];
   if(size+n>38*MiB||size+n>room)break;
   size+=n;todo.add(id);
  }else if(cold.has(id)){
   if(size+cold.get(id).bytes>room)break;
   room-=cold.get(id).bytes;
   cold.delete(id);
  }
  seen.add(id);
 }
 if(!todo.size){
  q.data.nextFreeY=(room/MiB).toFixed(1);
  q.data.nextAwaitY=String(q.active[q.at].id);
  return false;
 }
 if(p.used+size>limit){
  const victims=Array.from(cold.values()).sort((a,b)=>a.age-b.age||b.bytes-a.bytes);
  for(const {id,bytes} of victims){
   if(p.used+size<=limit)break;
   p.release(p.items[id>>1]);
   p.volatile=Math.max(0,p.volatile-bytes);
  }
 }
 if(p.used+size>limit)return false;
 {
  // Include each as-yet unloaded page at its full unpacked size.
  // Debits remain valid when a cold allocation changes owner.
  const before=p.used+size-p.marchRoomY()+budget;
  check(Number.isSafeInteger(before)&&before<=p.target+budget,'footprint');
  q.data.nextPlanPeakY=Math.max(+(q.data.nextPlanPeakY||0),before).toFixed(0);
 }
 const epoch=p.generation,ids=p.source712.order([...todo]);
 q.read+=size;
 q.waiting=p.fetchAll(ids,true,epoch,q).then(()=>{
  if(march!==q||p.marchOnlyY!==q||p.generation!==epoch)return;
  for(const id of ids){
   const page=p.cache.get(id);
   if(page)q.progressY=performance.now();
   if(page&&!p.wantSet.has(id)&&!p.wantSet.has(id+1)&&!p.cache.has(id+1)){
    page.age=-1;
    if(march===q)q.owned.set(id,page);
   }
  }
 }).catch(e=>{if(march===q){blockedMarch=q.base;abandonMarch('load');}})
 .finally(()=>{q.waiting=null;});
 return true;
}
function stepMarch(v,q,dist){
 const p=q.p;
 if(q.waiting||p.running.size||p.busy)return;
 if(q.base!==present||p.generation!==q.base.epoch||!valid(v,q.base))return abandonMarch();
 // Only a complete consecutive prefix can be submitted. If the foreground
 // camera took any page back, the prefix ends before that page.
 let end=q.at;
 for(;end<q.active.length;end++){
  const {id}=q.active[end];
  if(id>=0&&!p.cache.has(id))break;
 }
 if(end>q.at){
  renderMarch(q,v,end);
  for(const [id,owned]of q.owned){
   if(p.cache.get(id)===owned&&!p.cache.has(id+1)&&!p.wantSet.has(id)&&!p.wantSet.has(id+1)&&
      !p.running.has(id)&&!p.running.has(id+1)&&!p.retainNearY?.has(p.items[id>>1])&&owned.age===-1){
    p.release(p.items[id>>1]);
    p.volatile=Math.max(0,p.volatile-owned.size);
   }
  }
  q.owned.clear();
  q.data.nextProgressY=q.at+'/'+q.active.length;
  q.data.nextReadY=(q.read/MiB).toFixed(1);
  q.data.nextDrawY=String(q.chunks);
  q.stale=0;
 }
 if(q.at===q.active.length){
  checkGL(p.gl);
  check(q.base===present&&valid(v,q.base)&&equalState(q.forecast,census(T,v,true,q.light)),'changed');
  previous={...q.base,state:q.forecast,focusMarch:q.point.clone(),marchY:true};
  q.data.nextCompleteY=String((+q.data.nextCompleteY||0)+1);
  q.data.nextTimeY=Math.round(performance.now()-q.started);
  abandonMarch('ready',false);
  return;
 }
 // Keep background uploads well away from the next mandatory read barrier.
 // p.prefetch also means requestIdleCallback was *queued*. Busy mobile
 // layouts may not dispatch that callback for the entire walk. A queued
 // callback already checks marchOnlyY before entering fetchAll. Once in
 // fetchAll, running has the promise for each page and is checked above.
 if(dist<.75||++q.stale>6){blockedMarch=q.base;abandonMarch('reserve');return;}
 if(prepMarch(q,q.active.length))q.stale=0;
}
function stride(){
 if(!allowMarch||flagMarch||disabled)return;
 const v=get(),p=v.p,r=v.r;
 // This also covers validated disk hits, weather switches and GL recovery.
 // No outstanding scratch may be borrowed from a different generation.
 const freshY=!!p&&!full&&!owner&&!band&&!previous&&!trialForecastY&&!march&&
   (p.target===300*MiB||p.target===356*MiB);
 if(!p?.age||!v.walkMarch||!present||
  !valid(v,present)||(!freshY&&(!full||!owner||!band||!valid(v,owner)))||
  p.busy||p.compiling||p.warmOnce||
  document.hidden||p.gl.isContextLost()||v.mode!=='near'||r.shadowMap.needsUpdate||
  v.lights.some(l=>l.shadow.needsUpdate)||p.age<2||v.cam.position.y>25){
  if(march||marchTrack)abandonMarch('idle');
  return;
 }
 if(blockedMarch===present)return;
 if(economicalY()){
  if(march||marchTrack)abandonMarch('network');
  return;
 }
 try{
  const a=v.lights[0].target.position,eye=v.cam.position;
  const x=T.MathUtils.clamp(eye.x,-165,165),z=T.MathUtils.clamp(eye.z,-186,205);
  const same=marchTrack?.base===present;
  if(!same){
   abandonMarch('move');
   marchTrack={base:present,x,z,trail:[[x,z]],count:0,prev:'',tries:0};
   return;
  }
  const tracker=marchTrack,w=tracker.trail;
  // Use travelled distance instead of a fixed number of frame samples.
  // At 90 Hz a 14-frame window can be shorter than the minimum baseline.
  // Preserve the live endpoint on every frame for drawing and cancellation.
  if(tracker.lastX===x&&tracker.lastZ===z)return;
  tracker.lastX=x;tracker.lastZ=z;
  const tail=w[w.length-1];
  if(Math.hypot(x-tail[0],z-tail[1])>=.08){
   w.push([x,z]);
   if(march)march.moved=performance.now();
  }
  while(w.length>2&&(w.length>32||Math.hypot(w[1][0]-x,w[1][1]-z)>1.7))w.shift();
  const dx=x-w[0][0],dz=z-w[0][1],len=Math.hypot(dx,dz);
  if(len<.66)return;
  const ux=dx/len,uz=dz/len;
  const rx=x-a.x,rz=z-a.z,dot=rx*ux+rz*uz;
  const dist=Math.sqrt(Math.max(0,dot*dot+529-rx*rx-rz*rz))-dot;
  const px=8*Math.round(T.MathUtils.clamp(x+ux*dist,-165,165)/8);
  const pz=8*Math.round(T.MathUtils.clamp(z+uz*dist,-186,205)/8);
  const key=px+','+pz;
  tracker.count=key===tracker.prev?tracker.count+1:1;tracker.prev=key;
  if(march&&(px!==march.point.x||pz!==march.point.z)){
   if(tracker.count>=3){
    abandonMarch('turn',false);
   }
   return;
  }
  if(!march){
   const old=previous?.focusMarch;
   if((old&&old.x===px&&old.z===pz)||tracker.count<3||dist<10||Math.hypot(x-tracker.x,z-tracker.z)<3.4||
    tracker.tries>=2||a.x===px&&a.z===pz||p.running.size)return;
   // Perform this check only at the decision to start a new forecast.
   // A rejected heading doesn't count against the two forecast attempts.
   // Reconsider it after 1.5 m or a changed light target. On uncertainty
   // the standard prefetch policy remains available.
   const rejectY=tracker.rejectY;
   if(rejectY&&rejectY.key===key&&Math.hypot(x-rejectY.x,z-rejectY.z)<1.5)return;
   if(v.forecastPathY){
    let clear=true;
    try{clear=v.forecastPathY(ux,uz,dist);}catch{}
    if(clear===false){
     tracker.rejectY={key,x,z};
     const data=p.canvas.dataset;
     data.forecastBlockedY=String(1+(+data.forecastBlockedY||0));
     return;
    }
    tracker.rejectY=null;
   }
   if(freshY){
    // The exact old 66 MiB slot must fit without a single eviction.
    // Only reserve after actual movement. A stationary visitor needs none.
    if(p.used+budget>p.target||p.swapsColdY||!p.marchRoomY||
     r.getRenderTarget())return;
    const room=p.marchRoomY();
    if(!Number.isSafeInteger(room))return;
    const gift=Math.min(deviceGiB<8&&p.target===300*MiB?56*MiB:0,room-2*MiB);
    if(p.used-p.volatile+25*MiB>p.target-budget+gift)return;
    // A failure restores the page allowance and releases partial targets.
    try{supported(T,v);allocate(v,present);}
    catch(e){return fail(v,e);}
    p.canvas.dataset.travelSlotY=String(1+(+p.canvas.dataset.travelSlotY||0));
   }
   if(p.used-p.volatile+25*MiB>marchLimitY(p))return;
   tracker.tries++;
   march=projectedMarch(v,new T.Vector3(px,6,pz));
  }
  stepMarch(v,march,dist);
 }catch(e){
  const note='skip-'+reason(e);
  abandonMarch(note);
  p.canvas.dataset.nextPhaseY=note;
  blockedMarch=present;
  if(!p?.gl?.isContextLost()&&['skip-clone','skip-stack','skip-unsupported'].includes(note))flagMarch=true;
 }
}

 return {stride,abandonMarch,remember,reset,change,startForecastY,renderForecastY,finishForecastY,cancelForecastY};
}
