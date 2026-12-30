import {pondFootprint} from './pond-footprint.js';
import {leafRanges} from './leaf-ranges.js';
// A visibility test only. Neither the occluder proxy nor the coarse depth
// image is ever used to shade pixels. The main camera, reflections and sun
// still draw from the original buffers at the original resolution.
import * as T from 'three';
// The reduced buffer is for a visibility decision only.
const cell=2;
const vtx=`
 varying float eyeDepth;
 centroid varying float edgeDepth;
 #ifdef SDZ_WET_PLANE
 varying float offset712;
 #endif
 void main(){
   vec3 transformed=position;
   #include <project_vertex>
   eyeDepth=1.+gl_Position.w;edgeDepth=eyeDepth;
   #ifdef SDZ_WET_PLANE
   offset712=(modelMatrix*vec4(position,1.)).y+1.194;
   #endif
 }`;
const frag=`
 varying float eyeDepth;
 centroid varying float edgeDepth;
 #ifdef SDZ_WET_PLANE
 varying float offset712;
 #endif
 uniform bool pond;
 uniform float logScale;
 void main(){
   // 4 monotone channels, each spanning a factor of four in eye depth.
   // A 4-sample resolve cannot hide even one uncovered sample, because
   // max(sample) <= 4 * mean(sample) independently in each channel.
   // A very thin triangle may cover a sample but not its pixel centre.
   // Never trust a depth extrapolated across that edge as an occluder.
   float iw=gl_FragCoord.w,lo=iw-.51*fwidth(iw);
   if(!pond&&(!(eyeDepth>1.&&eyeDepth<5000.&&lo>0.)||!(abs(edgeDepth-eyeDepth)<.05*eyeDepth)))discard;
   // 1/w is affine. Enclose all four corners, not only the sample
   // picked by centroid interpolation. The visible mesh keeps Three's
   // original logarithmic depth at the pixel centre, including thin trim.
   float farthest=max(max(eyeDepth,edgeDepth)-1.,1./max(lo,1.e-8));
   vec4 v=clamp(farthest*vec4(.25,.0625,.015625,.00390625),.25,1.);
   vec4 v2=v*v;
   // A blocker may overestimate the visible surface depth. It cannot
   // write closer than the original colour pass when testing water.
   gl_FragDepth=log2(pond?eyeDepth:max(eyeDepth,edgeDepth))*logScale-(pond?.0006:0.);
   #ifdef SDZ_WET_PLANE
   // High alpha survives a four-sample resolve even at a silhouette.
   // Only a flat top facet can prove the identity v_mirror = 1-v.
   float slope712=fwidth(offset712);
   bool top=eyeDepth>1.&&eyeDepth<5000.&&lo>0.&&abs(offset712)<.00001&&slope712<.000001;
   gl_FragColor=vec4(1.,1.,1.,top?16.:512.);
   #else
   gl_FragColor=v2*v2*v2*v;
   #endif
 }`;
const reduceFrag=`
 uniform sampler2D ranges;
 uniform float safety;
 uniform ivec2 last;
 void main(){
   ivec2 at=ivec2(gl_FragCoord.xy)*${cell};
   vec4 worst=vec4(0.);
   for(int y=0;y<${cell};y++)for(int x=0;x<${cell};x++)
     worst=max(worst,texelFetch(ranges,min(at+ivec2(x,y),last),0));
   // Round away from the camera. Allow headroom for half-float resolves.
   float pond=step(2.,worst.a),ambiguous=step(64.,worst.a);
   worst*=safety;
   float p=worst.r<1.?2.+log2(worst.r)/7.:
           worst.g<1.?4.+log2(worst.g)/7.:
           worst.b<1.?6.+log2(worst.b)/7.:
           worst.a<1.?8.+log2(worst.a)/7.:10.;
   gl_FragColor=vec4(min(255.,ceil(p*30.)+1.)/255.,pond,ambiguous,1.);
 }`;

// Reuse exact vertices and transforms. Retain only relatively large solid
// triangles as proof of occlusion. Excluding small ones can only make this
// test less conclusive. All triangles remain in the final draw.
function blockers(g){
 if(g.packet712)return g.packet712.cover;
 const a=g.attributes.position.array,idx=g.index.array,selected=[];
 for(let i=0;i<idx.length;i+=3){
   const o=idx[i]*3,b=idx[i+1]*3,c=idx[i+2]*3;
   const ux=a[b]-a[o],uy=a[b+1]-a[o+1],uz=a[b+2]-a[o+2];
   const vx=a[c]-a[o],vy=a[c+1]-a[o+1],vz=a[c+2]-a[o+2];
   const x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;
   if(x*x+y*y+z*z>.0009)selected.push(idx[i],idx[i+1],idx[i+2]);
 }
 if(!selected.length)return;
 const proxy=new T.BufferGeometry();
 proxy.setAttribute('position',g.attributes.position);
 proxy.setIndex(new T.BufferAttribute(new idx.constructor(selected),1));
 proxy.boundingSphere=g.boundingSphere;
 proxy.boundingBox=g.boundingBox;
 return proxy;
}
function build(root,material,wet){
 const groups=[],staticGroups=[],solids=new T.Scene(),geos=new Map(),water=new T.Box3();
 root.updateMatrixWorld(true);
 const mat=new T.Matrix4();
 let total=0;
 root.traverse(o=>{
   // A weather-dependent object cannot be part of a permanent depth mask.
   if(!o.isMesh||!o.geometry.index||o.weatherCar712)return;
   const g=o.geometry,base=g.boundingBox;
   if(!base)return;
   if(o.material.name==='Water375845'){
     water.union(base.clone().applyMatrix4(o.matrixWorld));
     const m=new T.Mesh(g,wet);
     m.matrixAutoUpdate=false;m.matrix.copy(o.matrixWorld);
     m.renderOrder=1;m.frustumCulled=false;solids.add(m);return;
   }
   // Rigid batches have fixed world bounds. Use the entire union for an
   // instanced batch, including transparent details. Water uses a separate pass.
   if(!o.userData.plant&&!o.isSkinnedMesh&&!o.children.length){
     const box=o.isInstancedMesh?o.boundingBox:base;
     if(box&&!box.isEmpty()){
       const b=box.clone().applyMatrix4(o.matrixWorld).expandByScalar(.04);
       // A transparent pane may contribute from several depths. Never treat its
       // fragments as coverage, and retain the entire pane for blending.
       const canHide=!o.material.transparent&&g.index.count>=720;
       const batch={o,b,canHide};
       // Frustum is independent of pixel depth, alpha and sample count.
       // Keep the original union sphere (the opaque/transparent sort key),
       // and never compact arrays carrying a second per-instance channel.
       if(o.isInstancedMesh&&o.count>1&&!o.instanceColor&&!o.morphTexture&&
          !o.morphTargetInfluences&&o.boundingSphere&&Number.isFinite(o.boundingSphere.radius)&&
          o.boundingSphere.radius>=0&&o.instanceMatrix.itemSize===16&&
          !Object.values(g.attributes).some(a=>a.isInstancedBufferAttribute)){
         batch.hadMirror=canHide&&o.count<=320&&g.index.count*o.count>48000;
         batch.bounds=[];
         for(let i=0;i<o.count;i++){
           o.getMatrixAt(i,mat);mat.premultiply(o.matrixWorld);
           batch.bounds.push(base.clone().applyMatrix4(mat).expandByScalar(.048));
         }
         batch.original=o.instanceMatrix.array.slice();
       }
       staticGroups.push(batch);
     }
   }
   if(o.material.transparent)return;
   const plant=o.userData.plant;
   if(!plant && !/路缘与山径落叶/.test(o.userData.name||o.name)){
     if(!geos.has(g))geos.set(g,blockers(g));
     const geo=geos.get(g);
     if(geo){
       const m=o.isInstancedMesh?new T.InstancedMesh(geo,material,o.count):new T.Mesh(geo,material);
       if(o.isInstancedMesh){
         m.instanceMatrix=o.instanceMatrix;
         m.boundingSphere=o.boundingSphere;
         m.boundingBox=o.boundingBox;
       }
       m.matrixAutoUpdate=false;m.matrix.copy(o.matrixWorld);
       solids.add(m);total+=geo.index.count/3*(o.count||1);
     }
   }
   // Each member bound is independent even when several instances share
   // a draw. Keep the original ordering when submitting a visible subset.
   if(!plant)return;
   const bounds=[];
   for(let i=0;i<(o.isInstancedMesh?o.count:1);i++){
     if(o.isInstancedMesh){o.getMatrixAt(i,mat);mat.premultiply(o.matrixWorld);}
     else mat.copy(o.matrixWorld);
     bounds.push(base.clone().applyMatrix4(mat).expandByScalar(.005));
   }
   groups.push({o,bounds,original:bounds.length>1?o.instanceMatrix.array.slice():null,changed:false});
 });
 solids.updateMatrixWorld(true);
 solids.matrixWorldAutoUpdate=false;
 return {groups,solids,geos,water,total,staticGroups};
}
export function makeVisibility(root,renderer,probe,contact712=null){
 const samples=Math.min(4,renderer.capabilities.maxSamples);
 if(!renderer.extensions.has('EXT_color_buffer_float')||samples!==4)return;
 const material=new T.ShaderMaterial({vertexShader:vtx,fragmentShader:frag,side:T.DoubleSide,blending:T.NoBlending});
 material.uniforms={pond:{value:false},logScale:{value:1}};
 const wet=material.clone();wet.uniforms.pond.value=true;wet.defines.SDZ_WET_PLANE=1;
 const {groups,solids,geos,water,total,staticGroups}=build(root,material,wet);
 const leaves=renderer.extensions.has('WEBGL_multi_draw')?leafRanges():null;
 if(leaves)for(const group of groups)group.leaf=leaves.setup(group.o);
 // Borrow only the pinned, one-colour, non-XR r169 attachment set.
 // The contact pass owns it across model changes and context restoration.
 const hdr712=contact712?.borrowHDR712?.(renderer);
 const shared712=T.REVISION==='169'&&renderer.autoClear===true&&
   renderer.autoClearColor===true&&renderer.autoClearDepth===true&&!renderer.xr?.enabled&&
   hdr712?.isWebGLRenderTarget===true&&hdr712.textures?.length===1&&
   !hdr712.scissorTest&&hdr712.samples===samples&&hdr712.depthBuffer===true&&
   hdr712.resolveDepthBuffer===true&&!hdr712.stencilBuffer&&
   hdr712.depthTexture?.isDepthTexture===true&&hdr712.depthTexture.type===T.UnsignedIntType&&
   hdr712.depthTexture.format===T.DepthFormat&&hdr712.texture.type===T.HalfFloatType&&
   hdr712.texture.format===T.RGBAFormat&&hdr712.texture.internalFormat===null&&
   hdr712.texture.colorSpace===T.NoColorSpace&&!hdr712.texture.generateMipmaps&&
   hdr712.texture.minFilter===T.LinearFilter&&hdr712.texture.magFilter===T.LinearFilter;
 if(renderer.domElement?.dataset)renderer.domElement.dataset.proofHDRReuse=shared712?'1':'0';
 const sizes=new T.Vector2(),raw=shared712?hdr712:new T.WebGLRenderTarget(1,1,{
   samples,type:T.HalfFloatType,depthBuffer:true,depthTexture:new T.DepthTexture(1,1,T.UnsignedIntType),
   minFilter:T.NearestFilter,magFilter:T.NearestFilter});
 // A reflection uses a single sample. Never use the main view depth
 // to eliminate reflected geometry, which may be behind the viewer.
 const reflected=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthBuffer:true,
   minFilter:T.NearestFilter,magFilter:T.NearestFilter});
 const mini=new T.WebGLRenderTarget(1,1,{depthBuffer:false,minFilter:T.NearestFilter,magFilter:T.NearestFilter});
 const mirrorProof=mini.clone(),sampling=pondFootprint();
 const qScene=new T.Scene(),qCam=new T.OrthographicCamera(-1,1,1,-1,0,2);
 const uniforms={safety:{value:4.04},ranges:{value:raw.texture},last:{value:new T.Vector2()}};
 const qMat=new T.ShaderMaterial({uniforms,vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:reduceFrag,depthTest:false,depthWrite:false,blending:T.NoBlending});
 const quad=new T.Mesh(new T.PlaneGeometry(2,2),qMat);quad.frustumCulled=false;qScene.add(quad);
 const vp=new T.Matrix4(),frustum=new T.Frustum(),color=new T.Color(),table=new Float32Array(256);
 for(let i=0;i<256;i++)table[i]=i>=240||!i?Infinity:2**(i/30);
 let width=0,height=0,w=0,h=0,data,depth,canQuery=false,pondVisible=false;
 let mirrorDepth;
 // The occlusion scene consists solely of immutable geometry, including
 // the original water plane. Dynamic parking is never in that scene.
 // A new page upload used to require the exact same MSAA resolve and
 // synchronous readback up to three times. Reuse ONLY the identical view.
 const stamp=()=>({model:new T.Matrix4(),projection:new T.Matrix4(),valid:false});
 const mainKey=stamp(),mirrorKey=stamp();
 let confirmedSamples712=null;
 function invalidate(){confirmedSamples712=null;mainKey.valid=mirrorKey.valid=false;}
 renderer.domElement.addEventListener('webglcontextlost',invalidate);
 renderer.domElement.addEventListener('webglcontextrestored',invalidate);
 function mask(cam,mirror=false,forPond=true){
   renderer.getDrawingBufferSize(sizes);
   const key=mirror?mirrorKey:mainKey;
   if(key.valid&&sizes.x===width&&sizes.y===height&&cam.far===key.far&&
      cam.near===key.near&&cam.layers.mask===key.layers&&forPond===key.pond&&
      key.projection.equals(cam.projectionMatrix)&&key.model.equals(cam.matrixWorldInverse)){
    // Main and reflection own different depth arrays AND proof textures.
    if(!mirror)pondVisible=key.water;
    return;
   }
   if(!mirror)mirrorKey.valid=false; // Sampling footprint comes from main.
   key.valid=false;
   if(sizes.x!==width||sizes.y!==height){
     invalidate();
     width=sizes.x;height=sizes.y;w=Math.ceil(width/cell);h=Math.ceil(height/cell);
     raw.setSize(width,height);mini.setSize(w,h);mirrorProof.setSize(w,h);
     uniforms.last.value.set(width-1,height-1);
     data=new Uint8Array(w*h*4);depth=new Float32Array(w*h);
     mirrorDepth=new Float32Array(w*h);
   }
   const rt=renderer.getRenderTarget(),sh=renderer.shadowMap.needsUpdate,alpha=renderer.getClearAlpha();
   renderer.getClearColor(color);
   renderer.shadowMap.needsUpdate=false;
   try{
    material.uniforms.logScale.value=wet.uniforms.logScale.value=1/Math.log2(cam.far+1);
    renderer.setClearColor(0xffffff,1);
    const target=mirror?reflected:raw;
    if(shared712&&!mirror&&(raw.width!==width||raw.height!==height))raw.setSize(width,height);
    if(mirror)target.setSize(width,height);
    uniforms.ranges.value=target.texture;
    uniforms.safety.value=mirror?1.01:4.04;
    wet.visible=!mirror;
    renderer.setRenderTarget(target);
    if(!mirror&&confirmedSamples712===null){
      const gl=renderer.getContext();
      // raw and the contact HDR target both use RGBA16F + Depth24.
      const complete=gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE;
      confirmedSamples712=complete?gl.getParameter(gl.SAMPLES):-1;
      renderer.domElement.dataset.proofSamples=String(confirmedSamples712);
      if(confirmedSamples712!==4){
        canQuery=false;
        return;
      }
    }
    renderer.render(solids,cam);
    const proof=mirror?mirrorProof:mini;
    renderer.setRenderTarget(proof);renderer.render(qScene,qCam);
    data.fill(255);
    renderer.readRenderTargetPixels(proof,0,0,w,h,data);
    let waterFlag=0;
    for(let i=0;i<w*h;i++){depth[i]=table[data[i*4]];waterFlag|=data[i*4+1];}
    pondVisible=!!waterFlag;
    if(!mirror)sampling.measure(cam,data,w,h,width,height,cell);
    if(mirror&&forPond)sampling.constrain(depth,w,h);
    key.model.copy(cam.matrixWorldInverse);key.projection.copy(cam.projectionMatrix);
    key.water=!!waterFlag;key.far=cam.far;key.near=cam.near;
    key.layers=cam.layers.mask;key.pond=forPond;key.valid=true;
   }finally{
    wet.visible=true;renderer.setRenderTarget(rt);renderer.setClearColor(color,alpha);renderer.shadowMap.needsUpdate=sh;
   }
 }

 const maxDepth=Array.from({length:15},()=>new T.Box3());
 function hidden(box,n=0,rigid=false,budget=0,closest=Infinity,section712=false){
   if(!frustum.intersectsBox(box))return !section712||offSide712(box);
   if(!canQuery)return false;
   const {min,max}=box,a=vp.elements;
   let l=Infinity,r=-Infinity,b=Infinity,t=-Infinity,near=Infinity;
   for(let i=0;i<8;i++){
     const x=i&1?min.x:max.x,y=i&2?min.y:max.y,z=i&4?min.z:max.z;
     const d=x*a[3]+y*a[7]+z*a[11]+a[15];
     if(d<=.06){near=0;break;}
     const u=(x*a[0]+y*a[4]+z*a[8]+a[12])/d,v=(x*a[1]+y*a[5]+z*a[9]+a[13])/d;
     if(u<l)l=u;if(u>r)r=u;if(v<b)b=v;if(v>t)t=v;
     if(d<near)near=d;
   }
   // Keep every long sight-line through separated façades. For unbounded meshes the first
   // three depth bands are used for solid meshes. Float resolution and
   // logarithmic depth ties make the last band unreliable at window edges.
   // Distant bounds can still be hidden by a verified near surface.
   // The legacy single-sample branch retains the 52 m limit. The diameter-based route uses the same margins as the fragment test.
   if(budget>0.)closest=Math.min(closest,near);
   if(near>(rigid?4.:1.)){
     const margin=rigid?4:1;
     // The guard band is in physical pixels. Intersect EVERY cell covered
     // by the projected bound, including neighbouring edge samples.
     const x0=Math.max(0,Math.floor(((l+1)*width*.5-margin)/cell)),x1=Math.min(w-1,Math.floor(((r+1)*width*.5+margin)/cell));
     const y0=Math.max(0,Math.floor(((b+1)*height*.5-margin)/cell)),y1=Math.min(h-1,Math.floor(((t+1)*height*.5+margin)/cell));
     const limit=rigid?(budget>0?(closest-.56-budget)/1.07:Math.min(near-.55,52.)):Math.min(closest,near)-.12-budget;
     if(section712)return coveredSections712(x0,x1,y0,y1,limit);
     let blocked=true;
     if((x1>=x0&&y1>=y0&&limit>0&&Number.isFinite(limit)&&
        (x1-x0+1)*(y1-y0+1)>=144))blocked=coveredSections712(x0,x1,y0,y1,limit);
     else outer:for(let y=y0;y<=y1;y++){
       for(let i=y*w+x0,end=y*w+x1;i<=end;i++)if(depth[i]>=limit){blocked=false;break outer;}
     }
     if(blocked)return true;
   }
   // Split only the mathematical bound. All parts must be hidden to skip
   // the object. No index buffers, vertices or shadow casters are removed.
   if(!n)return false;
   const dx=max.x-min.x,dy=max.y-min.y,dz=max.z-min.z;
   const dim=dx>=dy&&dx>=dz?'x':dy>=dz?'y':'z';
   const sub=maxDepth[n].copy(box),mid=(min[dim]+max[dim])*.5;
   sub.max[dim]=mid;
   if(!hidden(sub,n-1,rigid,budget,closest))return false;
   sub.max[dim]=max[dim];sub.min[dim]=mid;
   return hidden(sub,n-1,rigid,budget,closest);
 }
 const kept=[];
 // All referenced groups are already owned by the corresponding scene.
 // Reset the counts only. Never visit stale slots from a prior view.
 let hiddenCountY=0,keptCountY=0;
 const tmp=[];

 // Exact maximum on 8x8 proof cells. Lazy, local to this cull/restore
 // interval and never shared across primary, reflected or resized masks.
 // An overlapping boundary tile may prevent a quick answer, never cull
 // the range on its own. Resolve such intersections at individual cells.
 let rowSections712=0,tilesSections712=new Float32Array(0);
 function coveredSections712(x0,x1,y0,y1,limit){
  if(!(limit>0&&Number.isFinite(limit)&&x0<=x1&&y0<=y1))return false;
  const z=depth;
  if(!(z[y0*w+x0]<limit&&z[y1*w+x1]<limit&&z[y0*w+x1]<limit&&z[y1*w+x0]<limit&&
       z[((y0+y1)>>1)*w+((x0+x1)>>1)]<limit))return false;
  if((x1-x0+1)*(y1-y0+1)<192){
   for(let y=y0;y<=y1;y++)for(let i=y*w+x0,end=y*w+x1;i<=end;i++)if(!(z[i]<limit))return false;
   return true;
  }
  if(!rowSections712){
   const stride=(w+7)>>3,need=stride*((h+7)>>3);
   if(tilesSections712.length<need)tilesSections712=new Float32Array(need);
   tilesSections712.fill(-1,0,need);
   rowSections712=stride;
  }
  const tiles=tilesSections712;
  for(let y=y0&-8;y<=y1;y+=8){
   const top=Math.min(y+7,y1),bottom=Math.max(y,y0);
   let k=(y>>3)*rowSections712+(x0>>3);
   for(let x=x0&-8;x<=x1;x+=8,k++){
    if(x+7<w&&y+7<h){
     let far=tiles[k];
     if(far===-1){
      for(let i=y*w+x,stop=i+8*w;i<stop;i+=w){
       far=Math.max(far,z[i],z[i+1],z[i+2],z[i+3],z[i+4],z[i+5],z[i+6],z[i+7]);
       if(far===Infinity)break;
      }
      tiles[k]=far;
     }
     if(far<limit)continue;
     if(x>=x0&&x+7<=x1&&y>=y0&&y+7<=y1)return false;
    }
    const left=Math.max(x,x0),right=Math.min(x+7,x1);
    for(let j=bottom;j<=top;j++)for(let i=j*w+left,end=j*w+right;i<=end;i++)if(!(z[i]<limit))return false;
   }
  }
  return true;
 }

 // A singleton with the identity instance matrix is the layout wrapper
 // installed by batchCampus. Never compact, sort or replace any object here.
 const ownerSections712=new WeakMap(),boxSections712=new T.Box3();
 const identitySections712=new T.Matrix4(),checkSections712=new T.Matrix4();
 let camSections712=null,priorSections712=null,hookSections712=null,owners712=0;
 function validSections712(o,g,m){
  if(o.geometry!==g||o.material!==m||o.isBatchedMesh||o.isSkinnedMesh||o.children.length||
     o.weatherCar712||o.userData.plant||o.morphTargetInfluences||o.morphTexture||o.instanceColor||
     !m.isMeshPhysicalMaterial||m.transparent||m.opacity!==1||m.transmission||m.alphaTest||
     m.wireframe||m.displacementMap||m.alphaHash||!m.depthWrite||!m.visible||
     !g.index||g.drawRange.start!==0||!(g.drawRange.count>=g.index.count)||
     g.groups.length||g.isInstancedBufferGeometry||!g.packet712||g.packet712.geometry!==g||
     g.packet712.kind!==m.name||(m.name!=='Campus'&&m.name!=='Metal'&&m.name!=='Light'))return false;
  if(!o.isInstancedMesh)return true;
  const a=o.instanceMatrix;
  if(o.matrixAutoUpdate!==false||o.count!==1||a?.count!==1||a.itemSize!==16||!(a.array instanceof Float32Array)||
     a.array.length!==16||a.normalized)return false;
  for(let j=0;j<16;j++)if(a.array[j]!==identitySections712.elements[j])return false;
  return true;
 }
 if(T.REVISION==='169'&&Object.getOwnPropertyDescriptor(renderer,'renderBufferDirect')?.writable){
  for(const {o,canHide} of staticGroups){
   const g=o.geometry,m=o.material;
   if(!canHide||g.index.count<24576||!validSections712(o,g,m))continue;
   if(Object.keys(g.morphAttributes).length||Object.values(g.attributes).some(a=>a.isInstancedBufferAttribute))continue;
   g.packet712.wantSections712=true;
   ownerSections712.set(o,{g,m,matrix:o.matrixWorld.clone(),proof:null});
   owners712++;
  }
 }
 function projectSections712(entry,proof){
  const a=entry.matrix.elements;
  // Only static affine placements in the local campus coordinate domain.
  if(a[3]!==0||a[7]!==0||a[11]!==0||a[15]!==1||
     !a.every((x,j)=>Math.abs(x)<=(j<12?4:16384)))return null;
  const b=boxSections712,src=proof.box,out=new Float64Array(src.length);
  for(let j=0;j<src.length;j+=6){
   b.min.fromArray(src,j);b.max.fromArray(src,j+3);
   b.applyMatrix4(entry.matrix).expandByScalar(.064);
   b.min.toArray(out,j);b.max.toArray(out,j+3);
  }
  return out;
 }
 // Never use the far plane or the oblique reflection clip for new
 // rejections. Their world-space error can exceed the lateral padding.
 function offSide712(b){
  for(let i=0;i<4;i++){
   const p=frustum.planes[i],n=p.normal;
   if((n.x>0?b.max.x:b.min.x)*n.x+(n.y>0?b.max.y:b.min.y)*n.y+
      (n.z>0?b.max.z:b.min.z)*n.z+p.constant<0)return true;
  }
  return false;
 }
 const runsSections712=[];
 const frameSections712=new T.Vector4();
 function matchFrameSections712(){
  const q=renderer.getCurrentViewport?.(frameSections712);
  return q?.x===0&&q.y===0&&q.z===width&&q.w===height;
 }
 function selectSections712(entry,proof,budget){
  if(entry.proof!==proof){
   entry.box=projectSections712(entry,proof);entry.proof=proof;
  }
  const cells=entry.box,b=boxSections712;
  if(!cells)return -1;
  let runs=0,to=-1;
  const {k,step}=proof;
  for(let j=0,start=0;j<cells.length;j+=6,start+=step){
   b.min.fromArray(cells,j);b.max.fromArray(cells,j+3);
   // The stock proof also checks all six planes. If it rejects a box
   // outside the depth interval, require a separate lateral witness.
   if(!budget){
    if(offSide712(b))continue;
   }else if(hidden(b,0,true,budget,Infinity,true))continue;
   // Drawing a short, proved-hidden gap is cheaper than a further subdraw.
   if(!runs||start-to>=9216&&runs<8){
    const range=runsSections712[runs]??(runsSections712[runs]={start:0,count:0,materialIndex:0});
    range.start=start;runs++;
   }
   to=Math.min(k,start+step);
   const last=runsSections712[runs-1];last.count=to-last.start;
  }
  return runs===1&&runsSections712[0].count===k?-1:runs;
 }
 // Leave r169's render list, material sort key, callbacks, uniforms, program
 // and instance path in place. Intersect only its final draw with native
 // groups of consecutive indices, in the original order. No fake batching.
 function issueSections712(draw,camera,scene,g,m,o,group){
  const entry=draw===priorSections712&&group===null&&camera===camSections712&&scene?.isScene&&
    !scene.overrideMaterial&&ownerSections712.get(o);
  const active=entry&&g?.index?.drawSections712;
  if(active&&entry.g===g&&entry.m===m&&active.position===g.attributes.position&&
     active.ib===g.index.buffer&&active.pb===active.position.buffer&&
     active.iv===g.index.version&&active.pv===active.position.version&&
     g.index.isGLBufferAttribute&&active.position.isGLBufferAttribute&&
     g.index.type===active.it&&active.position.type===active.pt&&
     g.index.itemSize===1&&g.index.elementSize===active.proof.b&&!g.index.normalized&&
     active.position.itemSize===3&&active.position.elementSize===4&&!active.position.normalized&&
     active.position.count===active.proof.n&&
     active.proof===g.packet712?.cacheSections712&&active.proof.k===g.index.count&&
     entry.matrix.equals(o.matrixWorld)&&validSections712(o,g,m)&&
     checkSections712.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).equals(vp)){
   const edge=m.userData.rigidBound712;
   const budget=true&&canQuery&&confirmedSamples712===4&&probe?.sdzRangeValid?.value&&
     probe.sdzRanges?.value===(depth===mirrorDepth?mirrorProof:mini).texture&&
     Number.isFinite(edge)&&edge>0&&edge===g.packet712.edgeLimit&&m.defines?.SDZ_BEHIND712===1&&
     !m.userData.citySpan712&&matchFrameSections712()?edge:0;
   const n=selectSections712(entry,active.proof,budget);
   if(n>=0){
    for(let j=0;j<n;j++)draw.call(this,camera,scene,g,m,o,runsSections712[j]);
    return;
   }
  }
  return draw.call(this,camera,scene,g,m,o,group);
 }
 function beginSections712(){
  if(owners712&&!priorSections712&&camSections712?.isPerspectiveCamera&&
     vp.elements.every(Number.isFinite)&&
     typeof renderer.renderBufferDirect==='function'&&
     Object.getOwnPropertyDescriptor(renderer,'renderBufferDirect')?.writable){
   priorSections712=renderer.renderBufferDirect;
   renderer.renderBufferDirect=hookSections712=issueSections712.bind(renderer,priorSections712);
  }
 }
 function endSections712(){
  if(priorSections712&&renderer.renderBufferDirect===hookSections712)renderer.renderBufferDirect=priorSections712;
  hookSections712=priorSections712=null;
 }

 function orient(cam){
   camSections712=cam;
   cam.updateMatrixWorld();
   vp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
   frustum.setFromProjectionMatrix(vp);
 }
 function prepare(cam){
   orient(cam);
   canQuery=cam.isPerspectiveCamera&&cam.position.y<60&&
      (confirmedSamples712===null||confirmedSamples712===4);
   if(canQuery)mask(cam);
   return !canQuery||water.isEmpty()||pondVisible;
 }
 const hiddenStatic=[];
 function cull(){
   rowSections712=0;
   if(probe){
     probe.sdzRangeValid.value=canQuery;
     probe.sdzRanges.value=canQuery?(depth===mirrorDepth?mirrorProof:mini).texture:null;
   }
   let skipped=0,removed=0;
   for(const group of staticGroups){
     const {o,b,canHide,bounds,original}=group;
     if(!o.visible)continue;
     // Only the single-sample mirror can use geometric near bounds for
     // solid rigid draws. An MSAA edge may extrapolate to the pixel centre.
     const margin=canHide&&canQuery&&true?(o.material.userData.rigidBound712||0):0;
     const rigid=canHide&&(depth===mirrorDepth||!!margin);
     if(rigid?hidden(b,margin?2:group.hadMirror?0:1,true,margin):!frustum.intersectsBox(b)){
       hiddenStatic[hiddenCountY++]=o;o.visible=false;
       skipped++;removed+=o.geometry.index.count/3*(o.isInstancedMesh?o.count:1);
       continue;
     }
     if(!bounds)continue;
     const perMirror=rigid&&(group.hadMirror||!!margin);
     let nY=0;
     for(let j=0;j<bounds.length;j++)if(perMirror?!hidden(bounds[j],margin&&o.geometry.index.count>=18000?2:0,true,margin):frustum.intersectsBox(bounds[j]))tmp[nY++]=j;
     if(nY===bounds.length)continue;
     removed+=(bounds.length-nY)*o.geometry.index.count/3;
     skipped+=bounds.length-nY;
     if(!nY){hiddenStatic[hiddenCountY++]=o;o.visible=false;continue;}
     kept[keptCountY++]=group;
     const attr=o.instanceMatrix;
     o.count=nY;
     for(let i=0;i<nY;i++)if(tmp[i]!==i){
       const to=i*16,from=tmp[i]*16;
       for(let k=0;k<16;k++)attr.array[to+k]=original[from+k];
     }
     attr.needsUpdate=true;group.changed=true;
   }
   for(const group of groups){
     const {o,bounds,original}=group;
     if(!o.visible)continue;
     let nY=0;
     // The same geometric proof applies to the reflection. Subpixel
     // coverage can be rounded separately from interpolation there too.
     const plantDepth=!!o.material.userData.sdzBound712;
     const budget=plantDepth?o.material.userData.sdzBound712+.30:0;
     // Small branches are Campus materials on repeated tree nodes.
     // Require the same diameter-aware proof and 4px guard as rigid walls,
     // in both reflection and primary views. Keep every sibling instance
     // whose conservative bounding volume is not ENTIRELY occluded.
     const branch=true&&canQuery&&!plantDepth&&!o.material.transparent&&
       o.material.name==='Campus'?o.material.userData.rigidBound712:0;
     for(let j=0;j<bounds.length;j++){
       const b=bounds[j];
       if(plantDepth?!hidden(b,6,false,budget):branch?!hidden(b,3,true,branch):frustum.intersectsBox(b))tmp[nY++]=j;
     }
     if(canQuery&&group.leaf&&nY){
       const extra=renderer.sortObjects===true&&typeof renderer.setOpaqueSort==='function'&&
         leaves.select(group,tmp,nY,vp,plantDepth?depth:null,w,h,width,height,cell,budget);
       if(extra){
         removed+=extra+(bounds.length-nY)*o.geometry.index.count/3;
         skipped+=bounds.length-nY;
         kept[keptCountY++]=group;
         continue;
       }
     }
     if(nY===bounds.length)continue;
     removed+=(bounds.length-nY)*(o.geometry.index.count/3);
     skipped+=bounds.length-nY;
     kept[keptCountY++]=group;
     if(!nY){o.visible=false;continue;}
     const attr=o.instanceMatrix;
     o.count=nY;
     for(let i=0;i<nY;i++)if(tmp[i]!==i){
       const to=i*16,from=tmp[i]*16;
       for(let j=0;j<16;j++)attr.array[to+j]=original[from+j];
     }
     attr.needsUpdate=true;group.changed=true;
   }
   beginSections712();
   return {skipped,removed};
 }
 function restore(){
    endSections712();
   if(probe){probe.sdzRangeValid.value=false;probe.sdzRanges.value=null;}
   for(let i=0;i<hiddenCountY;i++)hiddenStatic[i].visible=true;
   hiddenCountY=0;
   for(let k=0;k<keptCountY;k++){
     const group=kept[k];
     const {o,original,bounds}=group;
     if(group.leaf?.draw)group.leaf.draw.visible=false;
     o.visible=true;
     if(group.changed){
       o.count=bounds.length;
       o.instanceMatrix.array.set(original);o.instanceMatrix.needsUpdate=true;
       group.changed=false;
     }
   }
   keptCountY=0;
 }
 function renderMirror(mirror,cam,draw,forPond=true){
   if(!canQuery)return draw();
   const saved=depth;
   try{
     depth=mirrorDepth;
     orient(mirror);mask(mirror,true,forPond);
     cull();draw();
   }finally{
     restore();depth=saved;orient(cam);
   }
 }
 function rainVisible(bounds){
   return !canQuery||frustum.intersectsBox(bounds);
 }
 // Work on receiver bounds ONLY. Do not cull anything in the mirrored
 // camera based on the primary camera. This is the unmodified, current 4x
 // resolved primary proof, before any rain culling or display pass.
 const rainBoxY=new T.Box3();
 function dryTrackProofY(cam,boxes){
   if(!canQuery||confirmedSamples712!==4||!mainKey.valid||!depth||depth===mirrorDepth||
      !mainKey.model.equals(cam.matrixWorldInverse)||!mainKey.projection.equals(cam.projectionMatrix)||
      renderer.domElement.width!==width||renderer.domElement.height!==height||
      cam.layers.mask!==mainKey.layers||cam.far!==mainKey.far||cam.near!==mainKey.near)return false;
   // The pond may have just used the shared maximum table for its own
   // mask. Reset its stride before the FIRST query, even on identical poses.
   rowSections712=0;
   for(const b of boxes){
     // Expand the entire world-space shader domain, not the frustum-clipped
     // intersection. hidden() also requires a four-pixel screen guard, at
     // least 55 cm depth clearance and a blocker no farther than 52 metres.
     rainBoxY.copy(b).expandByScalar(.22);
     // Four extra binary splits refine only the projected bound where
     // a window or landing separates screen samples. Both halves must
     // pass the original four-pixel, 55 cm, 52 m conservative test.
     if(rainBoxY.containsPoint(cam.position)||!hidden(rainBoxY,14,true))return false;
   }
   return true;
 }
 return {dryTrackProofY,rainVisible,prepare,cull,restore,renderMirror,total,
   sleepPassY(){
     // Keep the unsupported-sample fallback until a real context reset.
     if(confirmedSamples712!==null&&confirmedSamples712!==4)return;
     invalidate();
     canQuery=pondVisible=false;
     // Force mask() to recreate both CPU proofs even at the same DPR.
     // Distinct sentinels preserve the main/mirror distinction above 60 m.
     width=height=-1;w=h=0;
     data=depth=null;mirrorDepth=undefined;
     this.contextLost712();
   },
   contextLost712(){
     // The contact pass owns raw when its attachments are shared.
     if(!shared712)raw.dispose();
     reflected.dispose();mini.dispose();mirrorProof.dispose();
   },
   get mirrorWindow(){return canQuery?sampling.rect:null;},dispose(){
    endSections712();
    renderer.domElement.removeEventListener('webglcontextlost',invalidate);
    renderer.domElement.removeEventListener('webglcontextrestored',invalidate);
    leaves?.dispose();reflected.dispose();mirrorProof.dispose();
    // Proxy geometry owns its index only. Never release a source transform.
    for(const m of solids.children)if(m.isInstancedMesh)m.dispose();
    if(!shared712)raw.dispose();
    mini.dispose();qMat.dispose();quad.geometry.dispose();material.dispose();wet.dispose();
    for(const [g,geo] of geos)if(geo){if(!g.packet712)geo.deleteAttribute('position');geo.dispose();}
 }};
}
