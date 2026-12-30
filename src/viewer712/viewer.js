import {installCampusShadows,aimSun,sunDirection,makeSky} from './daylight78.js';
installCampusShadows();
let wideSun;
const farFocus=new THREE.Vector3(0,6,5), floorAim=new THREE.Vector3();
import campusViewsY from './views7.json';
import {mountFieldY,shotsFieldY} from './fieldViewerY.js';
const views=[...campusViewsY,...shotsFieldY];
import {applyFullSurfaces,setDusk79} from './fullsurfaces.js';
const yieldPaint=()=>new Promise(done=>requestAnimationFrame(()=>setTimeout(done,0)));
import {makeContact} from './contact.js';
import {createTerrain} from './fieldTerrainY.js';
import {createWalk} from './walk.js';
import {makeVisibility} from './visibility.js';
import {openPages} from './pager712.js';
import {compileCampus} from './compile712.js';
import {makeShadeStore712,makeReturnShadeY} from './shadestore712.js';
let visibility,pager=null,opening = false;
const shadeStore712=makeShadeStore712(THREE,{"mode":"auto","tools":false,"build":"0aa6f216b12cc644af90f7ec3baef1ee1eb694394b6b6d9091d69726bbfa3e75"},()=>({
 p:pager,r:renderer,scene,cam,probe:shadowProbe,lights:[key,wideSun],
 sunset,overcast,mode:lastSceneMode
}));
function forecastPathY(ux,uz,dist){
 if(!terrain?.move||!walker?.position?.isVector3||!Number.isFinite(dist)||
    !(dist>0&&dist<48)||!(Math.abs(ux*ux+uz*uz-1)<.0001))return true;
 const q=walker.position.clone(),x=q.x,z=q.z;
 if(![x,q.y,z].every(Number.isFinite))return true;
 // Stop the test as soon as a wall, drops or a handrail deflect the route.
 // This never accepts a shadow map. The regular renderer independently
 // validates the actual display pose even when the estimate is correct.
 const count=Math.ceil(dist/1.8),d=dist/count;
 for(let i=1;i<=count;i++){
   terrain.move(q,ux*d,uz*d);
   if(Math.hypot(q.x-x-ux*i*d,q.z-z-uz*i*d)>.36)return false;
 }
 return true;
}
const turnY=makeReturnShadeY(THREE,()=>({
 p:pager,r:renderer,scene,cam,probe:shadowProbe,lights:[key,wideSun],
 sunset,overcast,mode:lastSceneMode,
 rollTarget:probeTarget,rollEmpty:shadowTurn712,
 forecastPathY,
 walkMarch:!opening&&walker?.enabled&&!walker.paused&&canvas.dataset.flying==='false',
 walkingY:opening&&walker?.enabled&&!walker.paused&&canvas.dataset.flying==='false'
}),new URLSearchParams(location.search).get('returnShadeY'),navigator.deviceMemory,
 new URLSearchParams(location.search).get('forecastShadeY'),
 (light,point)=>aimSun(light,point,sunDirection(sunset,solar),89,.042,-.000020));

// Three r169 builds light state inside render(). A camera looking into an
// empty half-space submits no colour meshes. Its layers still include every
// caster and the sun uses the original shadow camera and 4096 map.
const shadowProbe=new THREE.PerspectiveCamera(30,1,.1,2);
shadowProbe.position.set(0,10000,0);
import {makeShadowQueue712} from './shadowqueue712.js';
const probeTarget = new THREE.WebGLRenderTarget(1, 1);
const shadowTurn712 = new THREE.Scene();
let shadowPending712=false;
const shadowQueue712=makeShadowQueue712(THREE,new URLSearchParams(location.search).get('shadowQueue'),navigator.deviceMemory,turnY);
import {makeRain712} from './rain712.js';
import {makePond} from './pond.js';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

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
let contactPass, cam, controls, renderer, scene, model, ground, key, home, box, flight=null, current=0, raf=0;
let loaded=0, dirty=true, sizePending=false, lost=false;
let walker,terrain,surfaces,rain,pond,hemi,fill,sunset=false,overcast=false,solar;
let parkDraws712=[];
const breeze={value:0},focus=new THREE.Vector3(1e5,0,1e5);
let lastSceneMode='';
import {makeBackground712} from './skyOnlyY.js';
const skies=[],background712=makeBackground712();
function refreshSun(force=false){
 if(!model)return;
 const dir=sunDirection(sunset,solar);
 if(force||!lastSceneMode){
   aimSun(wideSun,farFocus,dir,299,.112,-.000062);
   renderer.shadowMap.needsUpdate=true;
 }
 // Aerial coverage is fixed for the campus. Keep the fine map around the
 // look-at point, in stepped increments, without thrashing while walking.
 const local=walker.enabled||cam.position.distanceTo(controls.target)<135;
 const mode=local?'near':'far';
 let pt=walker.enabled?cam.position:controls.target;
 if(walker.enabled&&cam.position.y>25){
   cam.getWorldDirection(floorAim);
   if(floorAim.y<-.08){
     const travel=Math.min(188,(cam.position.y-6)/(-floorAim.y));
     floorAim.multiplyScalar(travel).add(cam.position);
     pt=floorAim;
   }
 }
 const u=THREE.MathUtils.clamp(pt.x,-165,165),z=THREE.MathUtils.clamp(pt.z,-186,205);
 if(!force&&lastSceneMode===mode&&Math.hypot(u-focus.x,z-focus.z)<23)return;
 lastSceneMode=mode;
 focus.set(Math.round(u/8)*8,6,Math.round(z/8)*8);
 shadowQueue712.restart();shadeStore712.invalidate('sun');aimSun(key,focus,dir,89,.042,-.000020);
 renderer.shadowMap.needsUpdate=true;
 if(force||!local)turnY.reset();else if(turnY.change()){pond?.reset?.();rain?.reset?.();}
}
let liveSkyY=null,envTargetY=null,lightTempY=null;
function resetLightMapY(){
 envTargetY?.dispose();
 envTargetY=null;
 lightTempY?.dispose();
 lightTempY=null;
 liveSkyY?.dispose();
}
function ownLightMapY(src,reset=false){
 if(!src)return;
 if(!reset&&liveSkyY===src&&envTargetY)return;
 liveSkyY=src;
 if(lost||renderer.getContext().isContextLost())return;
 const saved=renderer.shadowMap.needsUpdate;
 const oldTex=envTargetY;
 let out=null;
 try{
  renderer.shadowMap.needsUpdate=false;
  src.needsUpdate=true;
  scene.background=background712.use(renderer,src,reset);
  lightTempY??=new THREE.PMREMGenerator(renderer);
  out=lightTempY.fromEquirectangular(src);
  scene.environment=out.texture;
  envTargetY=out;
  oldTex?.dispose();
  // Three r169 will re-allocate the ping-pong storage at the next bind
  // and set all render passes up again. Keep the shaders and quad meshes.
  const tmp=lightTempY._pingPongRenderTarget;
  if(tmp&&tmp!==out&&tmp.texture!==scene.environment&&tmp.texture!==scene.background&&THREE.REVISION==='169'){
   tmp.dispose();
   canvas.dataset.skyScratchY=String(1+Number(canvas.dataset.skyScratchY||0));
  }
 }finally{
  renderer.shadowMap.needsUpdate=saved;
  if(out)src.dispose();
 }
}
let deferSkyY=false;
function commitWeatherY(){
 const variant=overcast?2:+sunset;
 if(!skies[variant])skies[variant]=makeSky(sunset,sunDirection(sunset,solar),overcast);
 ownLightMapY(skies[variant]);
}
function setSky(isEvening,grey=false){
 overcast=grey&&!isEvening;
 const inUse=terrain?.setParking(overcast,walker?.enabled?walker.position:null)??false;
 for(const draw of parkDraws712)draw.visible=inUse;
 canvas.dataset.parked=String(inUse&&parkDraws712.length>0);
 if(overcast&&!inUse&&parkDraws712.length&&walker?.enabled)
   walker.tip('你正站在临停车位上，已保留空场。走出车位后可重新切换雨景。');
 $('cloud').setAttribute('aria-pressed',String(overcast));
 setDusk79(isEvening,overcast);
 sunset=isEvening;
 $('light').setAttribute('aria-pressed',String(sunset));
 if(!deferSkyY)commitWeatherY();
 scene.environmentIntensity=sunset?.208:.362;scene.backgroundIntensity=sunset?1.085:1.035;
 renderer.toneMappingExposure=sunset?.987:.957*2**(model?.userData.exposure??-.12);
 hemi.color.set(sunset?0xcedaff:0xe8f2ff);hemi.groundColor.set(sunset?0x867772:0x696c67);
 hemi.intensity=sunset?.719:.814;
 key.color.set(sunset?0xffb26f:0xfff9f1);key.intensity=sunset?1.01:2.62;
 if(!sunset&&solar){key.color.fromArray(solar.color).lerp(new THREE.Color(0xfffcf8),.695);key.intensity=solar.energy*.858;}
 fill.color.set(sunset?0x96aed5:0xc9dcf3);fill.intensity=sunset?.34:.246;
 if(overcast){
   scene.environmentIntensity=.395;scene.backgroundIntensity=.978;
   renderer.toneMappingExposure=.956*2**(model?.userData.exposure??-.12);
   hemi.color.set(0xeef3ff);hemi.groundColor.set(0x6c7067);hemi.intensity=1.31;
   key.color.set(0xfffefd);key.intensity=.695;
   fill.color.set(0xdce4ed);fill.intensity=.183;
 }
 if(scene.fog){
   scene.fog.color.set(overcast?0xbcc8d3:sunset?0x8594aa:0xcbdbe7);
   scene.fog.density=overcast?.00113:.00148;
 }
 refreshSun(true);invalidate();
}
function toggleSun(){setSky(!sunset);}
function openOrbit(){
 controls.enabled=true;controls.enableDamping=false;controls.update();controls.enableDamping=true;
 cam.near=.14;cam.far=5400;moveTo(0,true);refreshSun(true);
}
function beginWalk(){
 if(walker.enabled)return;
 if(!terrain){if(model)walker.tip('当前模型仅支持鸟瞰');return;}
 flight=null;selected(-1);walker.enter(terrain,true);refreshSun(true);
}
function setMode(){if(walker.enabled)walker.exit();else beginWalk();}

const reduced=matchMedia('(prefers-reduced-motion: reduce)');


function status(text,select=false) {
  $('message').textContent=text; $('choose').hidden=!select; $('status').hidden=!text;
}
function selected(i) {
  current=i;
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
}
function toggle(e){
  const collapsed=document.body.classList.toggle('collapsed');
  document.body.classList.toggle('silent',collapsed&&e?.code==='KeyH');
  const b=$('toggle');b.setAttribute('aria-expanded',String(!collapsed));
  b.title=collapsed?'展开界面 H':'收起界面 H';
}
$('toggle').addEventListener('click',toggle);
$('choose').addEventListener('click',()=>location.reload());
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
  console.error(e);
  const text=e.message?.includes('HTTPS')?e.message:'校园资源无法加载，请检查网络后重新加载。';
  status(text,true);
}
// The static exporter supplies all non-identity node matrices. A
// Group or Mesh added by batching may also carry an identity local TRS.
// Compose it once. The animated light rig and camera live OUTSIDE this
// model root. Leaf batches set world matrices explicitly after creation.
function pinCampusFrames712(scene,model,pager){
 if(THREE.REVISION!=='169'||pager.sha!=='a1ddd0fcc0b65a4cf29e5258c6188f6c5ed5d7bdca53f567d0393c02c775db12'||
    !scene?.isScene||scene.parent||model?.parent!==scene||!model.isGroup)return;
 const unit=new THREE.Matrix4(),origin=new THREE.Vector3();
 const neutral=new THREE.Quaternion(),scale=new THREE.Vector3(1,1,1);
 const fixed=o=>o.position.equals(origin)&&o.quaternion.equals(neutral)&&
    o.scale.equals(scale)&&o.matrix.equals(unit)&&!o.animations?.length;
 scene.updateMatrixWorld(true);
 if(!fixed(scene)||!fixed(model))return;
 // Do not force an update throughout the graph merely because the scene
 // is an Object3D with automatic identity composition. Individual lights,
 // targets, camera and dynamic children still compose normally.
 scene.matrixAutoUpdate=false;
 let count=0;
 model.traverse(o=>{
   if(!(o.isGroup||o.isMesh)||o.isBone||o.isSkinnedMesh||o.isBatchedMesh||
      o.weatherCar712||o.morphTargetInfluences||o.matrixAutoUpdate!==true||
      o.matrixWorldAutoUpdate!==true||!fixed(o))return;
   // Only objects constructed from this exact, static packet tree.
   if(o.isMesh&&!o.geometry?.packet712)return;
   o.matrixAutoUpdate=false;
   count++;
 });

}
async function openCampus(gltf,serial,full,stream=null){
  if(serial!==loaded){releaseModel(gltf.scene);return;}
  const next=gltf.scene;
  const meta=gltf.parser.json.asset.extras||{};
  const packed=meta.build==='danyang-1640-v7';
  const recognized=packed||gltf.parser.json.meshes?.some(m=>m.name?.includes('来秀楼'));
  next.updateMatrixWorld(true);
  status('正在准备分层行走和机位…');await yieldPaint();
  const loadedTerrain=recognized?createTerrain(next,stream?.walk):null;
  if(stream)stream.walk=null;
  const stats=batchCampus(gltf);
  Object.assign(canvas.dataset,stats);
  const bounds=full?new THREE.Box3(new THREE.Vector3(-174,-6.035,-198),new THREE.Vector3(173,37,214)):new THREE.Box3().setFromObject(next);
  if(bounds.isEmpty()){releaseModel(next);throw Error('模型无有效几何');}
  if(model){
    if(walker.enabled)walker.exit();
    shadowQueue712.reset();turnY.reset();shadeStore712.reset('model');pager?.dispose();pager=null;
    visibility?.dispose();surfaces?.dispose();pond?.dispose();rain?.dispose();scene.remove(model);releaseModel(model);
  }
  canvas.dataset.streamed=String(!!stream);
  canvas.dataset.revision=String(meta.revision||'7.12');
  terrain=loadedTerrain;
  model=next;box=bounds;scene.add(model);
  parkDraws712=[];
  model.traverse(obj=>{
    if(!obj.isMesh)return;
    obj.castShadow=!obj.material.transparent;obj.receiveShadow=true;
    for(let part=obj;part&&part!==model;part=part.parent){
      if(/^712 · 球场临停/.test(part.name||'')||/^712 · 球场临停/.test(part.userData?.name||'')){
        obj.weatherCar712=true;parkDraws712.push(obj);break;
      }
    }
  });
  for(const sky of skies)sky?.dispose();
  skies.length=0;
  solar=model.userData.lights?.find(x=>x.type==='SUN');
  if(packed)Object.assign(canvas.dataset,{build:meta.build,views:views.length,source:meta.sourceSHA256,full:String(!!full),
      trianglesTotal:meta.sceneTris+meta.plantTris,trees:meta.trees,lights:meta.lights,materials:meta.blenderMaterials});
  if(full&&stream){
    await mountFieldY(model,canvas);
    canvas.dataset.trianglesTotal=String(Number(canvas.dataset.trianglesTotal)+Number(canvas.dataset.fieldTris)-Number(canvas.dataset.cdCut));
  }
  surfaces=full?applyFullSurfaces(model,renderer,{terrain,areaIntensity:1}):null;
  rain=full?makeRain712(renderer.extensions.has("EXT_color_buffer_float")):null;
  pond=recognized?makePond(model,breeze,renderer.extensions.has("EXT_color_buffer_float")):null;
  status('正在设置光影…');await yieldPaint();
  visibility=full?makeVisibility(model,renderer,surfaces?.occlusion,contactPass):null;
  deferSkyY=!!stream&&!liveSkyY;
  setupLight();setSky(sunset,overcast);
  if(recognized){beginWalk();}
  else{document.body.classList.remove('walk');openOrbit();}
  status('正在编译材质并绘制原始枝叶…');await yieldPaint();
  if(stream){
    pager=stream.router;pager.bind(model);opening=true;renderer.shadowMap.needsUpdate=true;
    pinCampusFrames712(scene,model,pager);
    compileCampus(renderer,scene,cam,contactPass,pager);
    invalidate();return;
  }
  document.body.classList.remove('loading');renderer.shadowMap.needsUpdate=true;invalidate();
  requestAnimationFrame(()=>{if(!lost){status('');$('opening')?.remove();}});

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
  if(!model.userData.lights){
  ground=new THREE.Mesh(new THREE.PlaneGeometry(span*9,span*9),new THREE.MeshStandardMaterial({color:0xe1e4d9,roughness:1}));
  ground.rotation.x=-Math.PI/2;ground.position.set(cen.x,box.min.y-.20,cen.z);ground.receiveShadow=true;scene.add(ground);
  }
  key.position.copy(cen).add(new THREE.Vector3(-.73*span,1.36*span,.75*span));key.target.position.copy(cen);
  Object.assign(key.shadow.camera,{left:-half,right:half,top:half,bottom:-half,near:.5,far:span*4+size.y});
  key.shadow.camera.updateProjectionMatrix();
  controls.maxDistance=span*5.3;controls.minDistance=Math.max(2.0,span*.008);
  cam.near=Math.max(.09,span/2300);cam.far=span*12+700;cam.updateProjectionMatrix();
  scene.fog=new THREE.FogExp2(0xdce3dc,.00148);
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
  if(!model||walker?.enabled)return;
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
// Let event handlers record the latest pose while the GPU completes the
// last frame. Never block the main thread waiting on a fence, never set an
// FPS limit. A new request remains pending until it is actually submitted.
let fence=null,fenceAt=0,orbitStep=0;
// A long frame can miss a display tick by a fraction of a millisecond.
 // Keep the normal rAF pending, with a short nonblocking recheck when
 // there is real input or a camera test. No loop runs after the next rAF.
 let pulse712=0,wait712=0;
 function stopPulse712(){
   if(pulse712){clearTimeout(pulse712);pulse712=0;}
 }
 function armPulse712(gl){
   if(!walker?.enabled||walker.paused||opening||shadowPending712||!raf||!fence||
      lost||document.hidden||sizePending||pager?.busy)return;
   const ticket=raf,prior=fence;
   function peek(){
     pulse712=0;
     if(raf!==ticket||fence!==prior||lost||document.hidden||opening||sizePending||
        !walker?.enabled||walker.paused||pager?.busy||gl.isContextLost())return;
     const elapsed=performance.now()-fenceAt;
     if(elapsed>1500)return;
     const state=gl.clientWaitSync(prior,0,0);
     if(state===gl.ALREADY_SIGNALED||state===gl.CONDITION_SATISFIED){
       cancelAnimationFrame(ticket);
       frameReady(performance.now());
     }else if(state===gl.TIMEOUT_EXPIRED){
       pulse712=setTimeout(peek,5);
     }
   }
   const age=performance.now()-fenceAt;
   if(age>1500)return;
   // Suppress speculative wake-ups early in slow frames. A sudden
   // acceleration is still handled on the original animation callback.
   const left=Math.min(1000,wait712*.72)-age;
   if(left<16)pulse712=setTimeout(peek,Math.max(4,left));
 }
 function frameReady(now){stopPulse712(); if(!deviceCheck712?.active)return submitFrame712(now);
  try{
    deviceCheck712.tick();
    return submitFrame712(now);
  }catch(error){
    if(raf)cancelAnimationFrame(raf);raf=0;
    deviceCheck712.fault();throw error;
  }
}
function submitFrame712(now){
  if(lost||!renderer||document.hidden){raf=0;return;}
  const gl=renderer.getContext();
  if(fence){
    const status=gl.clientWaitSync(fence,0,0);
    if(status===gl.TIMEOUT_EXPIRED&&performance.now()-fenceAt<(deviceCheck712?.active?30000:2000)){
      raf=requestAnimationFrame(frameReady);armPulse712(gl);return;
    }
    wait712=!shadowPending712&&walker?.enabled?Math.min(1000,performance.now()-fenceAt):0;
    gl.deleteSync(fence); fence=null;
    if(deviceCheck712?.active)deviceCheck712.signal(status===gl.ALREADY_SIGNALED||status===gl.CONDITION_SATISFIED);
  }
  // The input handler may have seen a newer timestamp than this rAF.
  const poseClock712=walker?.enabled&&!walker.paused&&!opening?Math.max(now,performance.now()):now;
  const complete712=draw(poseClock712);
  if(complete712===true)turnY.stride();
  // False denotes a settled frame. Only an undefined return can mean the
  // camera is waiting on the actual page union or an unfinished shadow.
  walker?.pendingFrameY(complete712===undefined&&pager&&!opening&&
    (shadowPending712||pager.busy||pager.compiling||renderer.shadowMap.needsUpdate));
  if(complete712||shadowPending712){
    fence=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);
    fenceAt=performance.now();
    gl.flush();if(deviceCheck712?.active)deviceCheck712.flush(!!complete712,!!fence);
  }
}
function invalidate(){dirty=true;if(!raf&&!lost)raf=requestAnimationFrame(frameReady);}
function draw(now){shadowPending712=false;
  raf=0;if(lost||!renderer||document.hidden)return;
  if(sizePending){sizePending=false;resize();}
  if(!model||pager?.busy||(!opening&&document.body.classList.contains("loading")))return;
  const isWalk=walker.enabled;
  let painted=false;
  if(flight){
    const f=flight,t=Math.max(0,Math.min(1,(now-f.start)/f.ms));
    const q=t*t*(3-2*t);cam.fov=THREE.MathUtils.lerp(f.oldFov,f.fov,q);cam.updateProjectionMatrix();cam.position.lerpVectors(f.from,f.to,q);
    cam.position.y+=Math.sin(Math.PI*q)*Math.min(38,f.from.distanceTo(f.to)*.08);
    controls.target.lerpVectors(f.oldTarget,f.target,q);if(t>=1)flight=null;
  }
  if(!isWalk){
    // Damping is defined per frame by OrbitControls. Keep the same decay
    // per second even on very expensive aerial frames.
    const frames=orbitStep?THREE.MathUtils.clamp((now-orbitStep)*.06,.25,18):1;
    controls.dampingFactor=1-Math.pow(.895,frames);
  }
  const active=isWalk?walker.tick(now):controls.update();
  orbitStep=!isWalk&&active?now:0;
  if(!isWalk)controls.dampingFactor=.105;
  const changed=isWalk?walker.changed:active;
  if(!reduced.matches)breeze.value=now/1000;
  if(dirty||changed||flight){
    rain?.unbind();
    refreshSun();
    const updateSun=renderer.shadowMap.needsUpdate;let shadowState712='classic';
    const canCull=!!visibility;let shadeHit712=false;
    if(pager){
      pager.begin(); // Water, even when both shadow targets come from disk.
      if(opening&&updateSun){
        const stored=shadeStore712.before();
        if(stored==='wait')return;
        shadeHit712=stored==='hit';
      }
      // A dormant tab releases geometry while retaining the two shadow
      // textures. The depth pass includes the actual water mesh even when
      // the light camera has not moved. Upload that page before any draw.
      if(shadeHit712)shadowState712='done';else if(updateSun){
        shadowState712=shadowQueue712.step(pager,renderer,scene,shadowProbe,probeTarget,[key,wideSun]);
        if(shadowState712==='wait')return;
        // Same fence as a submitted frame. The next batch never overlaps a
        // pending page load, and partial results stay off the screen.
        if(shadowState712==='more'){shadowPending712=true;invalidate();return;}
        if(shadowState712==='retry'){invalidate();return;}
        if(shadowState712==='classic'&&!pager.shadows([key,wideSun]))return;
      }else if(canCull&&!pager.needs('正在读取水面'))return;
    }
    if((canCull||pager)&&updateSun&&shadowState712==='classic'){
      const target=renderer.getRenderTarget();
      try{
        renderer.setRenderTarget(probeTarget);
        renderer.render(scene,shadowProbe);
      }finally{renderer.setRenderTarget(target);}
    }
    if(pager)pager.begin();
    // In r169 shadow objects are stamped AFTER the render frame increments.
    // The next projectObject runs BEFORE its increment. A cached depth mask
    // can remove the intervening pass, so newly installed normal/material
    // streams would be skipped and a partially bound VAO would be cached.
    // Advance with a real, empty render to the existing 1x1 offscreen target.
    if(updateSun && (pager || canCull) && THREE.REVISION==='169' && !shadeHit712){
      const saved712 = renderer.getRenderTarget();
      const face712 = renderer.getActiveCubeFace(), mip712 = renderer.getActiveMipmapLevel();
      try{
        renderer.setRenderTarget(probeTarget);
        renderer.render(shadowTurn712,shadowProbe);
      }finally{renderer.setRenderTarget(saved712,face712,mip712);}
    }
    if(updateSun&&!renderer.shadowMap.needsUpdate)turnY.remember();
    if(deferSkyY){
      // The last depth pass otherwise overlaps the creation of the sky,
      // PMREM, HDR buffers and first visible frame. Keep the normal fence
      // and let the renderer consume its commands before allocating more.
      if(updateSun&&!renderer.shadowMap.needsUpdate){
        shadowPending712=true;invalidate();return;
      }
      // Read the latest sky; the user may have switched during warm-up.
      commitWeatherY();
      deferSkyY=false;
      canvas.dataset.skyTimedY=overcast?'overcast':sunset?'evening':'day';
      shadowPending712=true;invalidate();return;
    }
    const seeWater = visibility ? visibility.prepare(cam) : true;
    const reflecting=pond?.update(renderer,scene,cam,now,seeWater,updateSun,visibility,pager);
    if(reflecting==='pending')return;
    const wetTrack=rain?.update(renderer,scene,cam,overcast,updateSun,visibility,pager);
    if(wetTrack==='pending')return;
    try {
      if(canCull){
        const culled=visibility.cull();
        canvas.dataset.occlusion=culled.skipped+':'+culled.removed;
      }
      if(pager&&(!pager.camera(cam)||pager.compiling))return;
      const hdr=!!contactPass;
      let stats;
      if(hdr)stats=contactPass(scene,cam);
      else{renderer.render(scene,cam);stats=renderer.info.render;}
      Object.assign(canvas.dataset,{sunMode:overcast?'overcast':sunset?'evening':'day',shadowLevels:2,shading:hdr?'ambient':'standard',drawCalls:stats.calls,triangles:stats.triangles,mode:isWalk?'walk':'orbit',
        x:(cam.position.x+150).toFixed(3),z:(cam.position.z+213).toFixed(3),eye:cam.position.y.toFixed(3),
        yaw:cam.rotation.y.toFixed(4),trackReflection:wetTrack?1:0,surface:reflecting?'water':'dry'});
      pager?.submitted(cam);
      if(opening){shadeStore712.submitted();opening=false;document.body.classList.remove('loading');status('');$('opening')?.remove();}
      dirty=false;painted=true;
    }finally{rain?.unbind();if(canCull)visibility.restore();}
  }
  if((flight||active)&&!raf&&!lost)raf=requestAnimationFrame(frameReady);
  return painted;
}
function resize(){
  if(!renderer)return;
  cam.aspect=innerWidth/Math.max(1,innerHeight);
  if(walker.enabled)walker.resize();else if(current>=0&&!flight)cam.fov=lensFor(current);
  cam.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight,false);
  if(!walker.enabled&&current===0&&model&&!flight){const v=overview();cam.position.copy(v.eye);controls.target.copy(v.target);}
}
function start(){
  try{renderer=new THREE.WebGLRenderer({canvas,antialias:true,logarithmicDepthBuffer:true,powerPreference:'high-performance',alpha:false});}
  catch{status('当前浏览器无法启用三维图形。请在支持 WebGL 2 的浏览器中打开。');return false;}
  if(renderer.extensions.has("EXT_color_buffer_float"))contactPass=makeContact(renderer);
  renderer.setPixelRatio(Math.max(devicePixelRatio||1,1));
  renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=.95;
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;
  scene=new THREE.Scene();
  cam=new THREE.PerspectiveCamera(37,innerWidth/Math.max(1,innerHeight),.1,4000);cam.position.set(245,310,465);
  controls=new OrbitControls(cam,canvas);controls.enableDamping=true;controls.dampingFactor=.105;
  controls.rotateSpeed=.68;controls.zoomSpeed=.92;controls.panSpeed=.88;
  controls.maxPolarAngle=Math.PI*.59;controls.minPolarAngle=.065;controls.screenSpacePanning=false;
  controls.listenToKeyEvents(canvas);
  controls.addEventListener('start',()=>{flight=null;selected(-1);invalidate();});
  controls.addEventListener('change',invalidate);
  hemi=new THREE.HemisphereLight();scene.add(hemi);
  key=new THREE.DirectionalLight(0xfff3e7,2.04);key.castShadow=true;
  key.shadow.mapSize.set(Math.min(renderer.capabilities.maxTextureSize,4096),Math.min(renderer.capabilities.maxTextureSize,4096));
  key.shadow.normalBias=.14;key.shadow.bias=-.00038;scene.add(key,key.target);
  wideSun=new THREE.DirectionalLight(0xffffff,0);
  wideSun.castShadow=true;wideSun.shadow.mapSize.copy(key.shadow.mapSize);
  wideSun.shadow.autoUpdate=false;wideSun.shadow.needsUpdate=true;
  scene.add(wideSun,wideSun.target);
  fill=new THREE.DirectionalLight(0xddedff,.34);fill.position.set(130,65,-95);scene.add(fill);
  walker=createWalk({cam,canvas,cancelForecast:turnY.abandonMarch,controls,invalidate,leave:openOrbit,light:toggleSun,sky:setSky,views});
  $('walk').onclick=beginWalk;$('orbit').onclick=()=>walker.enabled?walker.exit():moveTo(0);
  $('light').onclick=toggleSun;
  $('cloud').onclick=()=>setSky(false,!overcast);
  canvas.addEventListener('pointerdown',()=>canvas.focus({preventScroll:true}));
  function sleepPassY(epoch){
    // Only a completed pager suspension can reach the disposal path.
    // No new timer, asynchronous continuation, GL wait or scene mutation.
    if(!document.hidden||lost||opening||!pager||pager.generation!==epoch+1||
       canvas.dataset.sleeping!=='1'||!contactPass||THREE.REVISION!=='169'||
       renderer.xr?.enabled||renderer.getRenderTarget()!==null||
       !renderer.autoClear||!renderer.autoClearColor||!renderer.autoClearDepth)return;
    const gl=renderer.getContext();
    if(gl.isContextLost())return;
    if(fence){
      const state=gl.clientWaitSync(fence,0,0);
      if(state!==gl.ALREADY_SIGNALED&&state!==gl.CONDITION_SATISFIED)return;
    }
    // Pond colour can survive a scissored redraw. Keep that target and
    // both sun maps intact. Rain and return slots have separate owners.
    const before=renderer.info.memory.textures;
    visibility?.sleepPassY();
    contactPass.contextLost712();
    if(contactPass.quality)contactPass.quality=null;
    canvas.dataset.sleepTexturesY=String(before-renderer.info.memory.textures);
    canvas.dataset.sleepPassY=String(1+Number(canvas.dataset.sleepPassY||0));
  }
  let releaseTimer;
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden)turnY.abandonMarch('hidden');
    clearTimeout(releaseTimer);if(document.hidden)stopPulse712();if(document.hidden&&raf){cancelAnimationFrame(raf);raf=0;}
    if(!document.hidden){invalidate();return;}
    // An inactive tab keeps its camera and shadow textures. Geometry is restored
    // before drawing the next complete frame, even after browser tab suspension.
    const suspend=()=>{
      if(document.hidden&&pager&&!lost&&!opening){
        if(pager.busy)releaseTimer=setTimeout(suspend,3000);
        else{
          const epoch=pager.generation;
          const settled=!!pager.age&&!pager.compiling&&!pager.warmOnce&&!shadowPending712;
          turnY.reset();pager.suspend();rain?.dispose();
          if(settled)sleepPassY(epoch);
        }
      }
    };
    releaseTimer=setTimeout(suspend,45000);
  });
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;stopPulse712();wait712=0;fence=null;turnY.reset();shadeStore712.reset('context');pager?.lost();pond?.reset?.();rain?.reset();
    if(raf)cancelAnimationFrame(raf);raf=0;
    status('三维图形暂时中断，正在等待恢复…');
    // Remove the old texture manager's listeners before Three installs a new
    // manager. Reuse the same descriptors, cameras, samples, depth and HDR.
    if(renderer.getContext().isContextLost()){
      contactPass?.contextLost712();visibility?.contextLost712();
      pond?.contextLost712?.();rain?.dispose();probeTarget.dispose();
      for(const light of [key,wideSun]){
        light.shadow.map?.dispose();light.shadow.mapPass?.dispose();
      }
      if(scene.environment)background712.dispose();
      resetLightMapY();
    }
  });
  canvas.addEventListener('webglcontextrestored',()=>{
    lost=false;
    if(liveSkyY)ownLightMapY(liveSkyY,true);
    pager?.restore();
    // A restored context owns no programs. Warm the full set alongside
    // the page uploads, exactly as on a cold start. Never draw a fallback.
    if(pager&&model)compileCampus(renderer,scene,cam,contactPass,pager);
    wideSun.shadow.needsUpdate=true;renderer.shadowMap.needsUpdate=true;status('');invalidate();});
  addEventListener('resize',()=>{sizePending=true;invalidate();});
  addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||e.target.tagName==='INPUT')return;
    if(e.code==='KeyF'){e.preventDefault();if(!e.repeat&&model)setMode();return;}
    if(e.code==='KeyH'){if(!e.repeat)toggle(e);return;}
    if(walker.enabled||!model)return;
    const k=e.key.toLowerCase();if(k==='home'){e.preventDefault();moveTo(0);return;}if(e.code==='KeyL'){if(!e.repeat)toggleSun();return;}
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
  canvas.dataset.delivery='sdz-public712-v1';
  status('正在读取 v7.12 校园模型…');await yieldPaint();
  const serial=++loaded;
  const stream=await openPages(renderer,canvas,status,invalidate);
  return await openCampus(stream.gltf,serial,true,stream);
}
import {installDeviceCheck712} from './devicecheck712.js';
const deviceCheck712=installDeviceCheck712(location.search,{
  canvas,
  read:()=>({
    renderer,opening,lost,sizePending,queued:!!(raf||dirty),
    modelReady:!!(model&&surfaces&&visibility),walking:!!walker?.enabled&&!walker?.paused,
    idle:!!walker?.idleForCheck712&&!flight,
    waiting:!!(pager?.busy||pager?.compiling),failed:!!pager?.failed,
    ambient:!!contactPass,sky:overcast?'overcast':sunset?'evening':'day',
    nearSize:key?.shadow.mapSize.x,wideSize:wideSun?.shadow.mapSize.x,
    sampled:contactPass?.quality||null,
    allocated:[key?.shadow.map,wideSun?.shadow.map].map(rt=>rt?[rt.width,rt.height]:null)
  }),
  // createWalk and OrbitControls retain their own reference to the real camera.
  // The observer borrows the render path, never the visitor's pose or inputs.
  acquire(){
    const original=cam, savedFocus=focus.clone(), mode=lastSceneMode;
    const pos=original.position.clone(),rotation=original.quaternion.clone();
    const projection=original.projectionMatrix.clone(),light=key.position.clone(),target=key.target.position.clone();
    const restored=()=>cam===original&&cam.position.equals(pos)&&cam.quaternion.equals(rotation)&&
      cam.projectionMatrix.equals(projection)&&focus.equals(savedFocus)&&lastSceneMode===mode&&
      key.position.equals(light)&&key.target.position.equals(target);
    const test=original.clone();
    if(test.view?.enabled)test.clearViewOffset();
    test.aspect=innerWidth/Math.max(1,innerHeight);
    cam=test;
    lastSceneMode='check'; // Force only the local map on the first test pose.
    return {camera:test, restored, restore(){
      cam=original;
      focus.copy(savedFocus);lastSceneMode=mode;
      shadowQueue712.restart();aimSun(key,focus,sunDirection(sunset,solar),89,.042,-.000020);
      renderer.shadowMap.needsUpdate=true;
      return restored();
    }};
  },
  redraw:invalidate,
  pollFence(){if(!raf&&!lost)raf=requestAnimationFrame(frameReady);}
});
// Direct navigation only. No geometry, shader, light or benchmark changes.
// Use known tour keys. Never treat a URL fragment as markup or a destination.
function tourDoor712(canvas){
 // The tour and the walk must be served by the same origin, and the
 // walk must actually be part of this portal (including subpath mounts).
 const path=location.pathname;
 if(!location.host||location.origin==='null'||!/^\/(?![/\\])/.test(path)||
    !/\/walk\/(?:index\.html)?$/.test(path))return;
 const home=new URL(path.replace(/\/walk\/(?:index\.html)?$/,'/'),location.origin);
 if(home.origin!==location.origin)return;
 const places=new Map(Object.entries({"gallery":"笔架山长廊","stele":"环青桥碑","stone":"石桥栏边","f000144":"砚池东桥","vine_walk":"东岸花架","archive_lattice":"校史陈列室","dc_tower":"大成楼内庭","dc_window":"大成楼走廊","library":"图书馆前","south712_nook":"图书馆四楼","laixiu_gallery":"来秀楼南廊","laixiu_class":"来秀楼教室","wenchang":"文昌楼外景","wenchang_steps":"文昌楼门厅","wenchang_round":"文昌楼连廊","south712_deck":"短翼四楼挑廊","south712_sixth":"六楼会场","south712_match":"跑道南弯","south712_beam":"文昌横翼北面","south712_goalnet":"南端球门","south712_eastaisle":"主席台旁","south712_eastline":"东直道","grandstand":"体育馆西面","gym_stage":"体育馆看台","gym_diamonds":"体育馆球场","backboard":"篮球场","art_music":"音美联廊","south712_sunbeam_dusk":"操场晚照","chengda_f000048":"成达楼正门","cd6_upper":"成达楼悬廊","canteen":"成达楼西望","chengda_desks":"成达楼教室","dining_balcony":"学生食堂外廊","dining_students":"食堂餐厅","dorm_palm":"宿舍小院","f000072":"南门铭墙","f000120":"林荫大道","f000168":"万理澄澈坊","f000264":"濂溪楼","plaza_kong":"孔子广场","sunken":"南苑弧阶","xuesi":"学思桥"})),start=location.hash.slice(1);
 const panel=document.getElementById('shotPanel'),status=document.getElementById('status');
 if(!panel||!status)return;
 const sheet=document.createElement('style');
 sheet.textContent=[
  '#returnDuring712{display:inline-flex;align-items:center;justify-content:center;min-height:36px;font-size:13px;font-weight:600;line-height:1.4;color:#ffe5ab;margin-left:14px;text-underline-offset:4px;white-space:nowrap;border-radius:5px}',
  '#status:has(#returnDuring712){max-width:min(92vw,680px);padding-block:7px;border-radius:17px}',
  'body:has(#deviceCheck712) #status:has(#returnDuring712){top:25%;bottom:auto;max-height:39vh;overflow:auto}',
  'body:has(#returnDuring712):has(#opening[data-south]) .status:before{content:none}',
  '#returnDuring712:focus-visible,#returnTour712:focus-visible{outline:2px solid currentColor;outline-offset:2px}',
  '#returnTour712{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-shrink:0;border-radius:10px;color:#244c3c;background:#e1ece5;font:600 13px/1.4 "Microsoft YaHei","PingFang SC",sans-serif;text-decoration:none;padding:10px 12px;margin:9px 1px 0;min-height:39px;box-sizing:border-box}',
  '#returnTour712:after{content:"→";font-size:17px;line-height:1}#returnTour712:hover{background:#cddfd6}',
  '@media(max-width:550px){#returnDuring712{margin:2px auto 0;display:flex;width:fit-content;padding-inline:8px}#status:has(#returnDuring712){line-height:1.5;padding-top:12px;min-width:min(250px,87vw)}}',
  '@media(max-height:450px){body:has(#deviceCheck712) #status:has(#returnDuring712){top:3%;max-height:38vh}body:has(#opening) #status:has(#returnDuring712){bottom:5%}#returnTour712{min-height:33px;padding-block:6px;margin-top:5px}}'
 ].join('\n');
 document.head.append(sheet);
 const back=document.createElement('a'),returnLink=document.createElement('a');
 back.id='returnDuring712';returnLink.id='returnTour712';
 function refresh(){
  const key=places.has(canvas.dataset.shot)?canvas.dataset.shot:
    places.has(location.hash.slice(1))?location.hash.slice(1):places.has(start)?start:'';
  const name=key?' · '+places.get(key):'';
  const relative=home.href+(key?'#'+key:'');
  for(const a of [back,returnLink]){
   a.setAttribute('href',relative);
   a.title='打开定点全景'+name;
  }
  back.textContent='回到全景导览';
  returnLink.textContent='全景导览'+name;
 }
 refresh();
 status.appendChild(back);
 panel.appendChild(returnLink);
 // Observe the view selector, never the camera position at frame rate.
 const watch=new MutationObserver(refresh);
 watch.observe(panel,{attributes:true,attributeFilter:['hidden']});
 watch.observe(status,{attributes:true,attributeFilter:['hidden']});
 for(const a of [back,returnLink])a.addEventListener('click',refresh);
}

tourDoor712(canvas);void boot().catch(showError);
