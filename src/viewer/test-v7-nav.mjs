// Node.js 24+, no browser or network access: node test-v7-nav.mjs [campus.glb]
import { readFileSync, existsSync } from 'node:fs';
import { registerHooks } from 'node:module';
import assert from 'node:assert/strict';
const three = [new URL('../viewer/_build/node_modules/three/', import.meta.url),
  new URL('../../../工程/viewer/_build/node_modules/three/', import.meta.url)].find(existsSync);
if(three)registerHooks({
  resolve(specifier, ctx, next) {
    const file = specifier==='three'?'build/three.module.js':
      specifier.startsWith('three/addons/')?specifier.replace('three/addons/','examples/jsm/'):null;
    return file?{shortCircuit:true, url:new URL(file,three).href}:next(specifier,ctx);
  }
});
const {readFull}=await import('./fullmodel.js');
const {createTerrain}=await import('./terrain.js');
const local = new URL('campus.glb',import.meta.url);
async function streamed(url){
  const response=await fetch(url);
  if(!response.ok)throw new Error('Failed to fetch model');
  const sink=Buffer.allocUnsafeSlow(Number(response.headers.get('content-length')));
  let offset=0;
  for await(const block of response.body){sink.set(block,offset);offset+=block.length;}
  assert.equal(offset,sink.length);return sink;
}
const bytes = process.argv[2]?.startsWith('http://127.0.0.1:')?await streamed(process.argv[2]):readFileSync(process.argv[2]??(existsSync(local)?local:new URL('../../campus.glb',import.meta.url)));
if(process.argv[2]?.startsWith('http://127.0.0.1:')){
 const {createHash}=await import('node:crypto');
 const record=JSON.parse(readFileSync(new URL('checksum.json',import.meta.url)));
 assert.equal(bytes.length,record.bytes);
 assert.equal(createHash('sha256').update(bytes).digest('hex'),record.GLB);
 console.log('PASS verified HTTP GLB',record.GLB,bytes.length);
}
const data=JSON.parse(bytes.toString('utf8',20,20+bytes.readUInt32LE(12)));
assert.equal(bytes.byteOffset,0);
const gltf=readFull(bytes.buffer,data),{scene}=gltf;
const {batchCampus}=await import('./batching.js');
const {applyFullSurfaces}=await import('./fullsurfaces.js');
scene.updateMatrixWorld(true);
global.gc?.();
const before=process.memoryUsage();
console.time('Navigation index');
const nav=createTerrain(scene);
console.timeEnd('Navigation index');
const stats=batchCampus(gltf);
let triangles=0;
scene.traverse(m=>{if(m.isMesh)triangles+=m.geometry.index.count/3*(m.isInstancedMesh?m.count:1)});
const meta=data.asset.extras;
assert.equal(triangles,meta.sceneTris+meta.plantTris);
console.log('Instanced triangle total',triangles,'Materials',scene.userData.materials.length-1,'Lights',scene.userData.lights.length);

global.gc?.();
const after=process.memoryUsage();
if(global.gc)console.log('Approximate index memory (MiB)',((after.heapUsed-before.heapUsed+after.arrayBuffers-before.arrayBuffers)/1048576).toFixed(1));
const views=JSON.parse(readFileSync(new URL('views7.json',import.meta.url)));
const xyz=p=>p?[p.x+150,p.z+213,p.y].map(x=>x.toFixed(3)).join(' '):'null';
const spawn=(x,z,y)=>nav.spawn(x-150,z-213,y);
const to=(p,x,z)=>nav.move(p,x-150-p.x,z-213-p.z);
const dist=(p,x,z)=>p?Math.hypot(x-150-p.x,z-213-p.z):Infinity;

// The three aerial cameras intentionally have no matching floor close by.
const aerial=new Set(['cd6_above','gate','xu_cross6']);
assert.equal(views.length,167);
const updated=views.filter(v=>/^(?:gym7_|dc7_|lx7_|wc_.*7$|wy_.*7$)/.test(v.key));
assert.equal(updated.length,22);
for(const v of views) {
  const {key,eye:[x,z,y]}=v,f=y-1.675,p=spawn(x,z,f);
  if(aerial.has(key)){assert.equal(p,null,key);continue;}
  assert.ok(p,key);
  assert.ok(dist(p,x,z)<(updated.includes(v) ? .8 : 1.2),key+' wrong horizontal landing '+xyz(p));
  assert.ok(Math.abs(p.y-f)<(updated.includes(v) ? .6 : 1.65),key+' wrong floor '+xyz(p));
  const free=Array.from({length:12},(_,i)=>{
    const a=i*Math.PI/6,q=nav.move(p.clone(),.6*Math.cos(a),.6*Math.sin(a));
    return Math.hypot(p.x-q.x,p.z-q.z);
  });
  assert.ok(Math.max(...free)>.29,key+' lacks egress '+xyz(p));
}
console.log('Camera landing checks passed for all 167 cameras including all 22 new v7 views.');
const stops=[[120.88,393.1],[115.9,341.6],[80.1,253.1],[83.3,239.3],[147.1,239.7],[193.1,175.3],[133.55,304.5],[58.5,168.7],[106.3,119.35],[222.2,165],[143.5,67],[71.1,204.27],[220.8,266.9],[77.6,334.2]];
for(const [x,z] of stops) {
  const p=spawn(x,z);
  assert.ok(p && dist(p,x,z)<.8 && p.y>=-.1 && p.y<1,'outdoor shortcut '+x+','+z+' landed at '+xyz(p));
}
function simulate(start,targets,step,label) {
  const p=spawn(...start);
  assert.ok(p && dist(p,...start)<.01,label+' start '+xyz(p));
  for(const [x,z,y] of targets) {
    const n=Math.ceil(dist(p,x,z)/step),dx=(x-150-p.x)/n,dz=(z-213-p.z)/n;
    for(let i=0;i<n;i++)nav.move(p,dx,dz);
    assert.ok(dist(p,x,z)<.03,label+' blocked before '+[x,z]+' at '+xyz(p));
    if(y!==undefined)assert.ok(Math.abs(p.y-y)<.04,label+' expected y='+y+' got '+xyz(p));
  }
}
const lx=[.746,4.085,7.897,11.783,15.735];
const landing=[141.533,215.89,lx[0]],lxUp=[landing];
for(let j=1;j<lx.length;j++){
  const mid=(lx[j-1]+lx[j])/2;
  lxUp.push([141.533,211.1,mid],[142.736,211.1,mid],[142.736,215.89,lx[j]],[141.533,215.89,lx[j]]);
}
const dc=[[89.1,170,9.83],[89.1,168.415,9.83],[93.9,168.415,11.75],[93.9,170,11.75],
  [89.1,170,13.67],[89.1,168.415,13.67],[93.9,168.415,15.59]];
const routes=[
  ['来秀楼短阶、东梯 1F 至 5F 往返',[141.57,220.53,0],[...lxUp,...lxUp.slice(0,-1).reverse(),[141.533,220.53,.06]]],
  ['来秀楼三楼连廊',[141.533,215.89,7.89],[[141.533,218.8,7.897],[149,218.8,7.897]]],
  ['大成楼 3F 至 5F 往返',[93.9,170,7.9],[...dc,...dc.slice(0,-1).reverse(),[93.9,170,7.91]]],
  ['体育馆折返梯',[262.303,144.65,.17],[[262.303,138.72,2.933],[263.997,138.72,2.933],[263.997,144.47,5.69],
    [263.997,138.72,2.933],[262.303,138.72,2.933],[262.303,144.65,.176]]],
  ['成达楼四层草坪连廊',[127.3,100.78,11.12],[[127.3,107,11.20],[127.3,114.15,11.20]]],
  ['南门主路',[120.88,393.1],[[123,381,.068],[124.2,372,.068],[125.4,363,.068]]],
  ['来秀楼连廊下方主路',[145.76,225],[[145.76,214.95,.068],[145.76,200,.068]]],
  ['锁翠桥至笔架山北阶',[80.04,237],[[80.04,246.76,1.155],[80.04,251.08,.269],[80.45,257.45],[79.1,266.3],[79.42,273.81,7.12]]],
  ['环青桥至笔架山东阶',[97.68,238.5],[[97.68,246.22,.512],[97.68,251.08,.142],[95,258.35],[90.94,266.75],[86.83,272.38],[81.34,275.5,7.11]]],
  ['学思桥、下沉广场弧阶',[91,296],[[91,306,.817],[91,317,-.653],[91,323.5,.125],[91,328,.157]]]
];
const steps=[.021,.026,.03,.035,.04,.045,.047,.05,.055,.07,.091,.1,.14,.172,.187];
for(const [name,start,targets] of routes) {
  for(const step of steps)simulate(start,targets,step,name);
  console.log('PASS',name);
}
if(meta.sourceSHA256!=='51d7668429264f5c0215a599a6b971c8bdf347584099dd19d7633c5c4591fcad'){
// Supplementary passage tests for the saved v7.1 structural revision.
const buildings=[];
function roundtrip(name,ps){buildings.push([name,ps[0],[...ps.slice(1),...ps.slice(0,-1).reverse()]]);}
function localRoute(cx,cy,deg) {
 const r=deg*Math.PI/180,c=Math.cos(r),s=Math.sin(r);
 return ([x,y,z])=>[cx+x*c-y*s,cy+x*s+y*c,z];
}
for(const [a,b] of [[7.897,7.528],[11.783,11.268],[15.735,15.008]])
 roundtrip('来秀东接口 '+a,[[143.75,a===15.735?214.8:217.4,a],[151.52,a===15.735?214.8:217.4,b]]);
for(const [a,b] of [[3.808,4.085],[7.568,7.925],[11.328,11.765],[15.088,15.605]])
 roundtrip('西端连桥 '+a,[[41.45,217.4,a],[79.92,217.4,a],[79.92,220.93,b],[89.54,220.93,b],[89.54,219.2,b]]);
roundtrip('成达墨绿门',[[134.47,114.58,.704],[134.47,116.45,.704],[131.98,116.45,.048],[131.98,125.02,.048],[138.18,125.02,.048],[138.18,126.39,.048]]);
for(const [nm,x,y,dir,level] of [['成达北',132.74,96.16,-1,0],['成达南',127.68,118.15,1,2]]){
 for(let i=level;i<4;i++){
  const h=.10+3.70*i,b=y-dir*.53,m=y+dir*4.32;
  roundtrip(nm+'梯 '+(i+1),[[x+.945,b,h],[x+.945,m,h+1.85],[x-.95,m,h+1.85],[x-.95,b,h+3.7]]);
 }
}
const ys=[.155,3.895,7.635,11.268,15.008];
for(let j=0;j<4;j++){
 const h=ys[j+1];
 roundtrip('文昌西厅 '+(j+1),[[162.58,258.98,ys[j]],[169.22,258.98,h],[170.4,258.98,h-.0-(j<2?.107:0)]]);
}
roundtrip('文昌五层双门',[[169.28,258.93,15.008],[200.30,258.93,15.008]]);
for(let j=0;j<3;j++){
 const v=.048+4.05*j,u=v+.656;
 roundtrip('图书馆 '+(j+1),[[122.69,142.51,v],[122.69,147.3,v+2.025],[121.32,147.3,v+2.025],[121.32,142.51,v+4.05]]);
 roundtrip('音美 '+(j+1),[[21.16,-.39,u],[21.16,-5.24,u+2.025],[23.02,-5.24,u+2.025],[23.02,-.39,u+4.05]].map(localRoute(201.3,293.45,8.5)));
}
roundtrip('图书馆内门',[[122.42,171.1,.626],[122.42,168.2,.048]]);
roundtrip('濂溪',[[8.744,-3.31,1.245],[8.744,1.69,3.031435],[10.446,1.69,3.031435],[10.446,-4.86,4.81787],[12.308,-4.86,4.81787],[12.308,-3.2,4.81787]].map(localRoute(162.75,306.8,98.5)));
// Dàchéng • north and west stairs, landing turns and deck access, including final exits.
{
for (const side of [-1,0,1]){
 const d=side*.215;
 for(let i=0;i<4;i++){
  let n=.23+3.84*i,N=n+3.84,m=n+1.92;
  roundtrip('大成北梯'+(i+1)+' '+side,[[93.9+d,170+d,n],[89.1+d,170+d,m],[89.1+d,168.415+d,m],[93.9+d,168.415+d,N],[93.9+d,170+d,N]]);
  let w=i?.089+3.84*i:.511,W=.089+3.84*(i+1),z=(w+W)/2;
  roundtrip('大成西梯'+(i+1)+' '+side,[[55.33+d,205.79+d,w],[56.97+d,205.79+d,w],[56.97+d,200.51+d,z],[58.45+d,200.51+d,z],[58.45+d,205.79+d,W],[55.33+d,205.79+d,W]]);
 }
 for(let i=0;i<5;i++){
  let n=.23+3.84*i;
  roundtrip('大成北廊'+(i+1)+' '+side,[[93.9+d,170+d,n],[93.9+d,181.47+d*.57,n],[90.72,181.47+d*.57,n-.182]]);
  roundtrip('大成西门'+(i+1)+' '+side,[[45.2+d*.72,206.81,n-.182],[45.2+d*.72,183.45+d,n],[54.91,183.45+d,n]]);
  roundtrip('大成西廊'+(i+1)+' '+side,[[55.33+d,205.79+d,i?.089+3.84*i:.511],[55.33+d,193.25,i?.089+3.84*i:.511]]);
 }
}
}
// Chengda: circulation on the two separate atrium stairs, the wings, and the two deck levels.
{
 const cdNorth=[],cdSouth=[];
 for (const sign of [-1,1]){
   const a=107.84+sign*5.385,b=107.84+sign*6.871;
   const route=[[134.32,107.84,.704],[134.32,a,.704]];
   for(const [mid,top] of [[2.587,4.47],[6.175,7.88]]){
     route.push([130.05,a,mid],[130.05,b,mid],[134.32,b,top],[134.32,a,top]);
   }
   roundtrip('成达挑空门厅'+(sign<0?'北':'南')+'梯 1–3F',route);
 }
 for (const [x,y,dir,first,path,key] of [[132.74,96.16,-1,0,cdNorth,'北翼'],[127.68,118.15,1,2,cdSouth,'南翼']]){
   const near=y-dir*.7,far=y+dir*4.32;
   path.push([x+.945,near,.1+3.7*first]);
   for (let j=first;j<4;j++){
     const h=.1+3.7*j;
     path.push([x+.945,far,h+1.85],[x-.95,far,h+1.85],[x-.95,near,h+3.7]);
     if(j<3)path.push([x+.945,near,h+3.7]);
   }
   roundtrip('成达'+key+'连续上下 '+(first+1)+'–5F',path);
 }
 for (const j of [0,1,2,4]){
   const h=.1+j*3.7,y=j===0?98.82:99.1;
   roundtrip('成达北翼'+(j+1)+'F出梯至两侧横廊',[[131.79,96.86,h],[131.79,y,h],[107.6,y,h-.052],[138.5,y,h-.052]]);
 }
 for (const j of [3,4]){
   const h=.1+j*3.7;
   roundtrip('成达'+(j+1)+'F北梯、连廊至南梯',[[131.79,96.86,h],[131.79,98.9,h],[133.35,98.9,h],[133.35,101.33,h],[127.36,101.33,h],[127.36,117.35,h],[126.73,117.35,h]]);
 }
}
roundtrip('成达东门大阶与挑空厅',[[145,107.84,.068],[134.32,107.84,.704]]);
roundtrip('成达墨绿门至首层内廊',[[134.32,107.84,.704],[134.47,114.58,.704],[134.47,116.45,.704],[131.98,116.45,.048],[131.98,125.02,.048],[138.18,125.02,.048],[138.18,126.39,.048],[107.60,126.39,.048]]);
for(const j of [2,3,4]){
 const h=.10+j*3.7,g=h-.052;
 roundtrip('成达南翼'+(j+1)+'F出梯至后廊',[[126.73,117.35,h],[130.17,117.35,h],[130.17,124.66,g],[129.369,124.66,g],[129.369,125.19,g],[129.99,125.65,g],[129.99,126.4,g],[107.6,126.4,g],[138.5,126.4,g]]);
}
roundtrip('成达东门经双扇红门、四级接阶至北梯',[[145,107.84,.068],[134.32,107.84,.704],[134.32,101.55,.704],[136.51,101.55,.704],[136.51,100.46,.704],[136.51,98.82,.048],[133.68,98.82,.10],[133.68,96.86,.10]]);

const {lxClimb,climbViews,walkRoutes}=await import('./shots7.js');
roundtrip('来秀楼门外至五楼东梯',lxClimb);
roundtrip('来秀楼东侧短阶至五层',walkRoutes.lx72_east1);
roundtrip('来秀楼一层西侧至顶台',walkRoutes.lx72_west1);
{
 const ps=lxClimb.slice(0,7).concat([[88.82,218.68,4.085],[88.82,218.316,4.085]]);
 const floors=[.12,4.085,7.925,11.765,15.605];
 for(let j=1;j<4;j++){
  let m=(floors[j]+floors[j+1])/2-.015,h=floors[j+1];
  ps.push([83.407,218.316,m],[83.407,219.18,m],[88.82,219.18,h],[88.82,218.316,h]);
 }
 ps.push([83.38,218.316,17.09],[83.38,218.995,17.09]);
 roundtrip('来秀楼门外至西梯顶台',ps);
}
const {tours73}=await import('./tours73.js');
assert.equal(new Set(tours73.map(t=>t.view.key)).size,tours73.length);
for(const {view,ps} of tours73){
 const [x,z,h]=ps[0],start=spawn(x,z,h);
 assert.ok(start&&Math.hypot(start.x+150-x,start.z+213-z,start.y-h)<.04,view.title+" -> "+xyz(start));
 roundtrip(view.title,ps);
}
// V018 courtyard, upper hall, all interior doors and the short flight.
const palmStair=[[27.243,106.51],[27.243,109.58,.145],[27.243,113.766,1.94],[28.757,113.766,1.94],[28.757,109.121,3.735]];
const palmHall=[...palmStair,[30.861,109.119,3.735]];
for(const [name,points] of [
 ['棕榈小楼上层纱门',palmHall],
 ['纱门与北窗织物间',[...palmHall,[32.12,109.14],[33.095,109.108],[34.424,109.038,3.735]]],
 ['纱门与电视间',[...palmHall,[31.733,110.446],[32.293,111.165],[33.12,111.106],[33.995,111.032],[34.927,112.297,3.735]]],
 ['纱门至书桌',[...palmHall,[31.714,110.425],[32.316,111.252],[32.409,112.725],[31.943,115.852],[31.701,116.473,3.735]]],
 ['门厅至水池',[...palmHall,[31.388,110.434],[30.951,110.893,3.735]]],
 ['小楼西侧原房间',[...palmStair,[27.28,109.094],[25.108,109.064],[25.21,112.825],[22.48,115.156,3.735]]],
 ['小楼二层短梯至盥洗间',[...palmStair,[27.213,109.121,3.735],[27.213,112.483,4.848],[27.274,113.744],[27.834,114.934,4.848]]]
])roundtrip(name,points);
console.log('Guided routes:',tours73.length);
let issues=0;
for(const [name,start,targets] of buildings){
 try {for(const step of steps)simulate(start,targets,step,name);}
 catch(e){issues++;console.log("BLOCK",e.message);}
}
console.log('Passage tests:',buildings.length,'paths x',steps.length,'step sizes, failed',issues);
if(issues) process.exitCode=1;

const lxPaths=[];
const westHeights=[.12,4.085,7.925,11.765,15.605];
function lxRun(label,points){lxPaths.push([label,points]);}
for(const side of [0,-1,1]){
 const d=side*.115, left=218.316+d, right=219.18+d;
 const a=141.495+side*.218,b=142.65+side*.202;
 const z=225.045+side*.385,k=222.817+side*.63,t=123.012+side*.65,u=136+side*.825;
 lxRun('门外大阶 '+side,[[132.04,z,.124],[130.16,z,.143],[t,z,1.437],[t,k,1.437],[129.94,k,2.589],[u,k,4.07],[u,218.68,4.085]]);
 lxRun('阅读角侧出口 '+side,[[123.12+side*.35,222.64,1.437],[123.12+side*.35,220,.778]]);
 for(let j=0;j<4;j++){
  const low=westHeights[j],high=westHeights[j+1],mid=(low+high)/2-(j?.015:.0075);
  const X=83.407+side*.035,U=88.82+side*.18;
  lxRun('西梯'+(j+1)+' '+side,[[U,left,low],[X,left,mid],[X,right,mid],[U,right,high],[U,left,high]]);
  lxRun('东梯'+(j+1)+' '+side,[[a,215.872,lx[j]],[a,211.066+side*.24,(lx[j]+lx[j+1])/2],[b,211.066+side*.24,(lx[j]+lx[j+1])/2],[b,215.872,lx[j+1]],[a,215.872,lx[j+1]]]);
  lxRun('横廊'+(j+2)+' '+side,[[88.82,218.68+d,high],[139.01,218.68+d,high],[142.102+d,218.68+d,lx[j+1]],[142.102+d,215.872,lx[j+1]]]);
 }
 lxRun('顶台 '+side,[[88.82,left,15.605],[83.38,left,17.09],[83.38,218.995+d,17.09]]);
 lxRun('东短阶 '+side,[[141.533+side*.255,220.53,.068],[a,215.875,.746]]);
}
let lxErrors=[];
for(const [label,path] of lxPaths){
 let fail=0,first='';
 for(const step of steps){
  try{simulate(path[0],[...path.slice(1),...path.slice(0,-1).reverse()],step,label);}
  catch(e){if(!fail)first=e.message;fail++;}
 }
 if(fail)lxErrors.push([label,fail,first]);
}
console.log('Laixiu',lxPaths.length,'x',steps.length,'round trips, failed',lxErrors.length);
for(const fault of lxErrors)console.log(...fault);
if(lxErrors.length)process.exitCode=1;

const {reviewPoints}=await import('./shots7.js');
assert.equal(reviewPoints.length,10);
for (const v of [...reviewPoints,...climbViews]){
 const [x,y,z]=v.eye,p=spawn(x,y,z-(v.climb?1.675:1.63));
 assert.ok(p && dist(p,x,y)<.15 && Math.abs(p.y-z+1.63)<.13, v.key+' landing '+xyz(p));
}
console.log('PASS 10 inspection views and 11 Laixiu stair views');

}
const east=to(spawn(143,155),102,155);
assert.ok(east.x+150>139 && east.x+150<141,'east wall '+xyz(east));
assert.equal(nav.heightAt(-61,33),null,'open water');
const shore=to(spawn(89,238),89,255);
assert.ok(shore.z+213>239.7 && shore.z+213<241.5,'shore '+xyz(shore));
console.log(stops.length+' outdoor shortcuts, '+routes.length*steps.length+' route simulations, east wall and water checks passed.');


// Exercise the same visibility and restoration logic as the browser.
// A blank depth mask permits frustum rejection only. The WebGL results
// themselves are compared separately with real pixel reads in Chrome.
const {makeVisibility}=await import('./visibility.js');
const {PerspectiveCamera,Vector3}=await import('three');
const camera=new PerspectiveCamera(46,1.6,.05,2500);
const gpu={
  capabilities:{maxSamples:4},extensions:{has:()=>true},shadowMap:{needsUpdate:true},
  getDrawingBufferSize(v){v.set(321,187);},getRenderTarget(){return null;},
  getClearAlpha(){return 1;},getClearColor(c){c.set(0);},setClearColor(){},
  setRenderTarget(){},render(){},readRenderTargetPixels(rt,x,y,w,h,buf){buf.fill(255);}
};
const matState=applyFullSurfaces(scene,gpu,{terrain:nav,areaIntensity:1});
const saved=[];
scene.traverse(m=>{
 if(m.isInstancedMesh)saved.push([m,m.count,m.instanceMatrix.array.slice(),m.geometry.index,m.visible]);
});
const children=scene.children.length,vis=makeVisibility(scene,gpu);
const toWorld=([x,z,y])=>new Vector3(x-150,y,z-213);
let ranges=0,skipped=0;
function restored(){
 for(const [m,count,mat,index,visible] of saved){
   assert.equal(m.count,count);assert.equal(m.visible,visible);
   assert.equal(m.geometry.index,index);
   assert.deepEqual(m.instanceMatrix.array,mat);
 }
 for(const m of scene.children)if(m.isBatchedMesh)assert.equal(m.visible,false);
 assert.equal(gpu.shadowMap.needsUpdate,true);
}
for(const key of ['lx7_front','chengda_f000240','lx7_plate','gym7_steps','gate']){
 const spot=views.find(v=>v.key===key);
 camera.position.copy(toWorld(spot.eye));camera.lookAt(toWorld(spot.aim));
 assert.ok(vis.prepare(camera));
 try{
   skipped+=vis.cull().skipped;
   for(const m of scene.children){
     if(!m.isBatchedMesh||!m.visible)continue;
     assert.equal(m.castShadow,false);
     let last=-1,end=0;
     for(let i=0;i<m._multiDrawCount;i++){
       const id=m._indirectTexture.image.data[i],ix=m.geometry.index;
       const a=m._multiDrawStarts[i]/ix.array.BYTES_PER_ELEMENT,n=m._multiDrawCounts[i];
       assert.ok(id>=last&&id<m._matricesTexture.image.height);
       assert.ok(n>0&&n%3===0&&a%3===0&&a+n<=ix.count);
       if(id===last)assert.ok(a>=end);
       last=id;end=a+n;ranges++;
     }
   }
 }finally{vis.restore();}
 restored();
 assert.throws(()=>vis.renderMirror(camera,camera,()=>{throw Error('intentional');}),/intentional/);
 restored();
}
assert.ok(skipped>0&&ranges>0);
vis.dispose();matState.dispose();
assert.equal(scene.children.length,children);
assert.equal(makeVisibility(scene,{capabilities:{maxSamples:1},extensions:{has:()=>false}}),undefined);
console.log('PASS',ranges,'index ranges, full matrix restoration, mirror failure cleanup and compatibility fallback.');

// v7.2 head clearance. Append to test-v7-nav.mjs after creating nav.
{
 const {BoxGeometry,Group,Mesh,Vector3}=await import('three');
 const room=new Group();
 function box(w,h,d,x,y,z){
   const m=new Mesh(new BoxGeometry(w,h,d));
   m.position.set(x,y,z);
   room.add(m);
 }
 box(12,.2,10,0,-.1,0);
 box(2,.02,6,2,2.08,0); // 20 mm lintel, underside at 2.07 m.
 room.updateMatrixWorld(true);
 const tunnel=createTerrain(room);
 const outside=new Vector3(0,0,0),inside=new Vector3(2,0,0);
 const peak=3.86*3.86/22;
 assert.equal(tunnel.limitLift(outside,peak),peak);
 assert.equal(tunnel.limitLift(inside,.1),.1);
 assert.equal(tunnel.limitLift(inside,0),0);
 assert.equal(tunnel.limitLift(inside,-1),0);
 const safe=tunnel.limitLift(inside,peak);
 assert.ok(Math.abs(safe-.38)<.0006,'thin lintel '+safe);
 assert.equal(tunnel.limitLift(inside,safe),safe);
 const jump=tunnel.move(outside.clone(),2,0,peak);
 assert.ok(jump.x>.59&&jump.x<.83,'jumping through beam '+jump.x);
 tunnel.move(jump,2-jump.x,0);
 assert.ok(Math.abs(jump.x-2)<1e-6,'standing path blocked after landing');
 // These coordinates use map x/z and terrain elevation, not eye height.
 const probes=[
   [150.727,217.40,7.651],[150.727,217.40,11.440],[150.727,214.80,15.153],
   [89.54,219.672,15.605],[138.18,125.477,.048],[192.305,258.93,15.028],
   [122.42,170.159,.642],[164.956,319.574,4.818]
 ];
 const clearances=[];
 for(const [x,z,y] of probes){
   const p=nav.spawn(x-150,z-213,y);
   assert.ok(p&&Math.hypot(p.x+150-x,p.z+213-z)<.05,'clearance probe off path '+[x,z]);
   const h=nav.limitLift(p,peak);
   assert.ok(h>0&&h<peak,'expected overhead structure '+[x,z,h]);
   assert.equal(nav.limitLift(p,h),h);
   clearances.push(h.toFixed(3));
 }
 console.log('PASS thin beam, sideways jump, landing and campus head clearances (m)',clearances.join(' '));
}

// Additional deck checks on the same verified GLB and collision index.
{
function simulate(start,targets,step,label) {
  const p=spawn(...start);
  assert.ok(p && dist(p,...start)<.01,label+' start '+xyz(p));
  for(const [x,z,y] of targets) {
    const n=Math.ceil(dist(p,x,z)/step),dx=(x-150-p.x)/n,dz=(z-213-p.z)/n;
    for(let i=0;i<n;i++)nav.move(p,dx,dz);
    assert.ok(dist(p,x,z)<.03,label+' blocked before '+[x,z]+' at '+xyz(p));
    if(y!==undefined)assert.ok(Math.abs(p.y-y)<.04,label+' expected y='+y+' got '+xyz(p));
  }
}

let count=0,errors=0;
const check=(from,end,label)=>{
 for(let step of [.015,.05,.09,.14,.19,.25,.36]){
   try{simulate(from,[end,from],step,label);count++}
   catch(e){console.error(e.message);errors++;break}
 }
};
for(let y of [183.13,183.4,183.68]){
 check([45.65,y,19.47],[102.58,y,19.47],'大成楼顶廊往返 '+y);
 for(let z of [4.08,7.92,11.76,15.60]){
   check([100.24,y,z],[102.58,y,z],'大成分层挑台 '+y+'/'+z)
 }
}
console.log(count,'round trips completed, issues',errors)
assert.equal(errors,0)

}
