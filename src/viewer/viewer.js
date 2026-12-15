import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

import { batchCampus } from './batching.js';

const $ = id => document.getElementById(id);
const world = (x,y,z) => new THREE.Vector3(x-150,z,y-213);
const locations = [
  {name:'全览'},
  {name:'校门', target:world(123,370.8,5.2), eye:world(115,400,3)},
  {name:'牌坊', target:world(92,336.8,4.23), eye:world(118.41,342.1,1.79), horizontal:49.6},
  {name:'笔架山', target:world(83.7,253.2,4.8), eye:world(115.8,317.1,54.1), horizontal:59},
  {name:'砚池', target:world(88.5,248.2,1.68), eye:world(115.3,243.3,2.04), horizontal:60},
  {name:'教学区', target:world(139.2,214.4,7.3), eye:world(146.1,238.4,1.87), horizontal:84},
  {name:'运动场', target:world(153,136.9,8.2), eye:world(249.1,210,10.6), horizontal:64},
  {name:'国际部', target:world(169,323,14), eye:world(71,349,50), horizontal:65.5}
];
const menu=$('locations');
const buttons=locations.map((spot,i)=>{
  const b=document.createElement('button'); b.textContent=spot.name; b.type='button';
  b.setAttribute('aria-pressed',String(i===0)); b.addEventListener('click',()=>moveTo(i)); menu.append(b); return b;
});
const canvas=$('view');
let cam, controls, renderer, scene, model, ground, key, home, box, flight=null, current=0, raf=0;
let loaded=0, dirty=true, sizePending=false, lost=false;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const pointer=matchMedia('(pointer: coarse)');
$('hint').textContent=pointer.matches?'单指旋转 · 双指移动或缩放':'左键旋转 · 右键平移 · 滚轮缩放';
function status(text,select=false) {
  $('message').textContent=text; $('choose').hidden=!select; $('status').hidden=!text;
}
function selected(i) {
  current=i;
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
}
function toggle(){
  const collapsed=document.body.classList.toggle('collapsed');
  const b=$('toggle');b.setAttribute('aria-expanded',String(!collapsed));
  b.querySelector('span').textContent=collapsed?'展开':'收起';
}
$('toggle').addEventListener('click',toggle);
$('choose').addEventListener('click',()=>$('file').click());
$('file').addEventListener('change',async(e)=>{
  const file=e.target.files[0];if(file)await loadFile(file);e.target.value='';
});
document.addEventListener('dragover',e=>e.preventDefault());
document.addEventListener('drop',e=>{
  e.preventDefault();const f=e.dataTransfer.files[0];if(f&&renderer)loadFile(f);
});
function validate(bytes) {
  if(bytes.byteLength<20)throw Error('文件过短');
  const d=new DataView(bytes);
  if(d.getUint32(0,true)!==0x46546c67||d.getUint32(4,true)!==2||d.getUint32(8,true)!==bytes.byteLength)throw Error('GLB 格式错误');
  const len=d.getUint32(12,true);
  if(d.getUint32(16,true)!==0x4e4f534a||len+20>bytes.byteLength)throw Error('GLB 结构错误');
  const j=JSON.parse(new TextDecoder().decode(new Uint8Array(bytes,20,len)).trim());
  for(const item of [...(j.buffers||[]),...(j.images||[])]){
    if(item.uri&&!/^data:/i.test(item.uri))throw Error('模型引用了外部资源，请使用内嵌纹理的 GLB');
  }
}
async function loadFile(file){
  if(!renderer)return;
  try{status('正在载入模型…');await openBuffer(await file.arrayBuffer());}catch(e){showError(e);}
}
function releaseModel(obj){
  const geos=new Set(),mats=new Set(),textures=new Set();
  obj.traverse(o=>{
    if(o.isInstancedMesh)o.dispose();
    if(o.geometry)geos.add(o.geometry);
    for(const m of (Array.isArray(o.material)?o.material:[o.material])){
      if(!m)continue;mats.add(m);
      for(const prop of Object.values(m))if(prop&&prop.isTexture)textures.add(prop);
    }
  });
  for(const x of textures)x.dispose();for(const x of mats)x.dispose();for(const x of geos)x.dispose();
}
function showError(e){
  const detail=e.message.includes('外部资源')?'模型引用了外部资源，请选择内嵌纹理的 GLB。':'请重新选择可读取的 GLB 模型。';
  status(detail,true);
}
async function openBuffer(bytes){
  validate(bytes);const serial=++loaded;
  const gltf=await new GLTFLoader().parseAsync(bytes,'');
  if(serial!==loaded){releaseModel(gltf.scene);return;}
  const next=gltf.scene;const stats=batchCampus(gltf);
  Object.assign(canvas.dataset,stats);
  const bounds=new THREE.Box3().setFromObject(next);
  if(bounds.isEmpty()){releaseModel(next);throw Error('模型无有效几何');}
  if(model){scene.remove(model);releaseModel(model);}
  model=next;box=bounds;scene.add(model);
  model.traverse(obj=>{if(obj.isMesh){obj.castShadow=true;obj.receiveShadow=true;}});
  setupLight();moveTo(0,true);status('');renderer.shadowMap.needsUpdate=true;invalidate();
}
function corners(b){
  const r=[];for(const x of [b.min.x,b.max.x])for(const y of [b.min.y,b.max.y])for(const z of [b.min.z,b.max.z])r.push(new THREE.Vector3(x,y,z));return r;
}
function overview(){
  const size=box.getSize(new THREE.Vector3());const center=box.getCenter(new THREE.Vector3());
  center.y=box.min.y+size.y*.32;
  const direction=(cam.aspect<.75?new THREE.Vector3(.16,1.75,.88):new THREE.Vector3(.68,.98,1.14)).normalize();
  const right=new THREE.Vector3(direction.z,0,-direction.x).normalize();
  const up=new THREE.Vector3().crossVectors(direction,right).normalize();
  const tanV=Math.tan(THREE.MathUtils.degToRad(37/2)),tanH=tanV*cam.aspect;
  const pts=corners(box);
  function fit(){
    let distance=10;
    for(const pt of pts){
      const v=pt.clone().sub(center),depth=v.dot(direction);
      distance=Math.max(distance,depth+Math.abs(v.dot(right))/tanH,depth+Math.abs(v.dot(up))/tanV);
    }
    return distance*1.09;
  }
  for(let n=0;n<3;n++){
    const dist=fit();let l=Infinity,r=-Infinity,b=Infinity,t=-Infinity;
    for(const pt of pts){
      const v=pt.clone().sub(center),depth=dist-v.dot(direction);
      const x=v.dot(right)/depth,y=v.dot(up)/depth;
      l=Math.min(l,x);r=Math.max(r,x);b=Math.min(b,y);t=Math.max(t,y);
    }
    center.addScaledVector(right,(l+r)*dist*.45);center.addScaledVector(up,(b+t)*dist*.45);
  }
  return {target:center,eye:center.clone().addScaledVector(direction,fit())};
}
function setupLight(){
  const size=box.getSize(new THREE.Vector3()),cen=box.getCenter(new THREE.Vector3());
  const span=Math.max(size.x,size.z,25);const half=.72*span+size.y*.4;
  if(ground){scene.remove(ground);ground.geometry.dispose();ground.material.dispose();}
  ground=new THREE.Mesh(new THREE.PlaneGeometry(span*9,span*9),new THREE.MeshStandardMaterial({color:0xe1e4d9,roughness:1}));
  ground.rotation.x=-Math.PI/2;ground.position.set(cen.x,box.min.y-.20,cen.z);ground.receiveShadow=true;scene.add(ground);
  key.position.copy(cen).add(new THREE.Vector3(-.73*span,1.36*span,.75*span));key.target.position.copy(cen);
  Object.assign(key.shadow.camera,{left:-half,right:half,top:half,bottom:-half,near:.5,far:span*4+size.y});
  key.shadow.camera.updateProjectionMatrix();
  controls.maxDistance=span*5.3;controls.minDistance=Math.max(2.0,span*.008);
  cam.near=Math.max(.09,span/2300);cam.far=span*12+700;cam.updateProjectionMatrix();
  scene.fog=new THREE.FogExp2(0xdce3dc,.00030*400/span);
}
function gateLens() {
  const {eye,target}=locations[1],forward=target.clone().sub(eye).normalize();
  const right=new THREE.Vector3().crossVectors(forward,new THREE.Vector3(0,1,0)).normalize();
  const up=new THREE.Vector3().crossVectors(right,forward);
  // Four fascia corners and the east tower are the visible outline of the front elevation.
  const angle=THREE.MathUtils.degToRad(8.5),c=Math.cos(angle),s=Math.sin(angle);
  let half=0;
  for(const [x,y,z] of [[-13.44,-3.79,7.85],[-13.44,3.79,7.85],[13.44,-3.79,7.85],
      [13.44,3.79,7.85],[-13.44,3.79,0],[13.44,3.79,0],[10,3,13.45],[7,-2,13.45]]){
    const pt=world(123+c*x-s*y,370.8+s*x+c*y,z).sub(eye),depth=pt.dot(forward);
    half=Math.max(half,Math.abs(pt.dot(up))/depth,Math.abs(pt.dot(right))/(depth*cam.aspect));
  }
  return THREE.MathUtils.clamp(THREE.MathUtils.radToDeg(2*Math.atan(half*1.25)),31,145);
}
function lensFor(i) {
  if(i===1)return gateLens();
  const horizontal=locations[i]?.horizontal;
  if(!horizontal)return 37;
  return THREE.MathUtils.clamp(THREE.MathUtils.radToDeg(
    2*Math.atan(Math.tan(THREE.MathUtils.degToRad(horizontal/2))/cam.aspect)),23,145);
}
function moveTo(i,instant=false){
  if(!model)return;
  const preset=i===0?overview():locations[i];
  const to=preset.eye.clone(),target=preset.target.clone();
  if(!Number.isFinite(to.lengthSq()))return;
  selected(i);const fov=lensFor(i);
  if(instant||reduced.matches){
    flight=null;cam.fov=fov;cam.updateProjectionMatrix();cam.position.copy(to);controls.target.copy(target);controls.update();invalidate();return;
  }
  flight={oldFov:cam.fov,fov,from:cam.position.clone(),oldTarget:controls.target.clone(),to,target,start:performance.now(),ms:Math.min(1400,620+cam.position.distanceTo(to)*1.15)};
  invalidate();
}
function invalidate(){dirty=true;if(!raf&&!lost)raf=requestAnimationFrame(draw);}
function draw(now){
  raf=0;if(lost||!renderer)return;
  if(sizePending){sizePending=false;resize();}
  if(flight){
    const f=flight;const t=Math.max(0,Math.min(1,(now-f.start)/f.ms));
    const q=t*t*(3-2*t);cam.fov=THREE.MathUtils.lerp(f.oldFov,f.fov,q);cam.updateProjectionMatrix();cam.position.lerpVectors(f.from,f.to,q);
    cam.position.y+=Math.sin(Math.PI*q)*Math.min(38,f.from.distanceTo(f.to)*.08);
    controls.target.lerpVectors(f.oldTarget,f.target,q);if(t>=1)flight=null;
  }
  const changed=controls.update();
  if(dirty||changed||flight){renderer.render(scene,cam);canvas.dataset.drawCalls=renderer.info.render.calls;canvas.dataset.triangles=renderer.info.render.triangles;dirty=false;}
  if(flight||changed)invalidate();
}
function resize(){
  if(!renderer)return;
  cam.aspect=innerWidth/Math.max(1,innerHeight);if(current>=0&&!flight)cam.fov=lensFor(current);cam.updateProjectionMatrix();
  renderer.setSize(innerWidth,innerHeight,false);
  if(current===0&&model&&!flight){const v=overview();cam.position.copy(v.eye);controls.target.copy(v.target);}
}
function cloudNoise(x,y) {
  const ix=Math.floor(x),iy=Math.floor(y);
  let u=x-ix,v=y-iy;u=u*u*(3-2*u);v=v*v*(3-2*v);
  const random=(a,b)=>{
    let h=Math.imul(a,374761393)+Math.imul(b,668265263);
    h=Math.imul(h^(h>>>13),1274126177);return ((h^(h>>>16))>>>0)/4294967296;
  };
  return THREE.MathUtils.lerp(THREE.MathUtils.lerp(random(ix,iy),random(ix+1,iy),u),
    THREE.MathUtils.lerp(random(ix,iy+1),random(ix+1,iy+1),u),v);
}
function daylight() {
  const sheet=document.createElement('canvas');sheet.width=768;sheet.height=384;
  const context=sheet.getContext('2d'),wash=context.createLinearGradient(0,0,0,sheet.height);
  for(const [stop,color] of [[0,'#7098c4'],[.28,'#86acd0'],[.42,'#a3c1d9'],[.49,'#c5d6db'],
      [.52,'#ced5cc'],[.68,'#949c88'],[1,'#777e6e']])wash.addColorStop(stop,color);
  context.fillStyle=wash;context.fillRect(0,0,sheet.width,sheet.height);
  const skyPixels=context.getImageData(0,0,sheet.width,sheet.height),pixels=skyPixels.data;
  for(let y=0;y<sheet.height/2;y++){
    const elev=Math.PI*(.5-y/sheet.height),height=Math.sin(elev),radius=Math.cos(elev)/(.10+height);
    const nearHorizon=THREE.MathUtils.smoothstep(height,.012,.14);
    for(let x=0;x<sheet.width;x++){
      const azimuth=2*Math.PI*x/sheet.width;
      const px=3.2*radius*Math.cos(azimuth)+6.4,py=3.2*radius*Math.sin(azimuth)+8.9;
      const noise=.53*cloudNoise(px,py)+.26*cloudNoise(px*2.12,py*2.12)
                 +.14*cloudNoise(px*4.5,py*4.5)+.07*cloudNoise(px*9.3,py*9.3);
      const alpha=.58*nearHorizon*THREE.MathUtils.smoothstep(noise,.51,.72);
      const i=(y*sheet.width+x)*4;
      for(let k=0;k<3;k++)pixels[i+k]=Math.round(THREE.MathUtils.lerp(pixels[i+k],[244,244,234][k],alpha));
    }
  }
  context.putImageData(skyPixels,0,0);
  const sky=new THREE.CanvasTexture(sheet);sky.colorSpace=THREE.SRGBColorSpace;sky.mapping=THREE.EquirectangularReflectionMapping;
  scene.environment=sky;scene.environmentIntensity=.24;
  scene.background=sky;scene.backgroundIntensity=.98;
}
function start(){
  try{renderer=new THREE.WebGLRenderer({canvas,antialias:true,logarithmicDepthBuffer:true,powerPreference:'high-performance',alpha:false});}
  catch{status('当前浏览器无法启用三维图形。请在支持 WebGL 2 的浏览器中打开。');return false;}
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));
  renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=.95;
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;
  scene=new THREE.Scene();daylight();
  cam=new THREE.PerspectiveCamera(37,innerWidth/Math.max(1,innerHeight),.1,4000);cam.position.set(245,310,465);
  controls=new OrbitControls(cam,canvas);controls.enableDamping=true;controls.dampingFactor=.105;
  controls.rotateSpeed=.68;controls.zoomSpeed=.92;controls.panSpeed=.88;
  controls.maxPolarAngle=Math.PI*.59;controls.minPolarAngle=.065;controls.screenSpacePanning=false;
  controls.listenToKeyEvents(canvas);
  controls.addEventListener('start',()=>{flight=null;selected(-1);invalidate();});
  controls.addEventListener('change',invalidate);
  scene.add(new THREE.HemisphereLight(0xf7faf1,0x9b9e99,1.15));
  key=new THREE.DirectionalLight(0xfff3e7,2.04);key.castShadow=true;
  key.shadow.mapSize.set(Math.min(renderer.capabilities.maxTextureSize,3072),Math.min(renderer.capabilities.maxTextureSize,3072));
  key.shadow.normalBias=.14;key.shadow.bias=-.00038;scene.add(key,key.target);
  const fill=new THREE.DirectionalLight(0xddedff,.34);fill.position.set(130,65,-95);scene.add(fill);
  canvas.addEventListener('pointerdown',()=>canvas.focus({preventScroll:true}));
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;if(raf)cancelAnimationFrame(raf);raf=0;status('三维图形暂时中断，正在等待恢复…');});
  canvas.addEventListener('webglcontextrestored',()=>{lost=false;renderer.shadowMap.needsUpdate=true;status('');invalidate();});
  addEventListener('resize',()=>{sizePending=true;invalidate();});
  addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||e.target.tagName==='INPUT')return;
    const k=e.key.toLowerCase();if(k==='home'){e.preventDefault();moveTo(0);return;}if(k==='h'){toggle();return;}
    if(e.target!==canvas||!model)return;
    const v=cam.position.clone().sub(controls.target);
    if(k==='a'||k==='d')v.applyAxisAngle(new THREE.Vector3(0,1,0),k==='a'?.09:-.09);
    else if(k==='+'||k==='='||k==='-')v.setLength(THREE.MathUtils.clamp(v.length()*(k==='-'?1.15:.87),controls.minDistance,controls.maxDistance));
    else return;
    e.preventDefault();flight=null;selected(-1);cam.position.copy(controls.target).add(v);invalidate();
  });
  resize();invalidate();return true;
}
async function boot(){
  if(!start())return;
  const node=$('embedded-model');let b64=node.textContent.trim();node.remove();
  try{
    if(b64){
      const size=Math.floor(b64.length*3/4)-(b64.endsWith('==')?2:b64.endsWith('=')?1:0);
      const data=new Uint8Array(size);let offset=0;const chunk=262144;
      for(let i=0;i<b64.length;i+=chunk){const bin=atob(b64.slice(i,i+chunk));for(let j=0;j<bin.length;j++)data[offset++]=bin.charCodeAt(j);}
      b64='';await openBuffer(data.buffer);
    }else{
      if(location.protocol==='file:'){status('请选择同目录的校园模型 campus.glb。',true);return;}
      const response=await fetch('./campus.glb',{credentials:'omit'});if(!response.ok)throw Error('模型读取失败');
      await openBuffer(await response.arrayBuffer());
    }
  }catch(e){showError(e);}
}
boot();
