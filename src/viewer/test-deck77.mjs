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
const xyz=p=>p?[p.x+150,p.z+213,p.y].map(x=>x.toFixed(3)).join(' '):'null';
const spawn=(x,z,y)=>nav.spawn(x-150,z-213,y);
const to=(p,x,z)=>nav.move(p,x-150-p.x,z-213-p.z);
const dist=(p,x,z)=>p?Math.hypot(x-150-p.x,z-213-p.z):Infinity;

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
process.exitCode=errors?1:0
