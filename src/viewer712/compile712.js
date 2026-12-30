// Three r169's compileAsync tests the last program of each material. A single
// campus material can have multiple programs (instances, batching, fog).
// Test the whole link queue while geometry and shadow pages stream in parallel.
// Never draw a substitute shader while a particular program is still linking.
export function compileCampus(renderer,scene,cam,pass,router){
 if(!renderer.extensions.has('KHR_parallel_shader_compile'))return;
 router.compiling=true;
 router.warmOnce=()=>{
  router.warmOnce=null;
  router.compiling=false;
  start(renderer,scene,cam,pass,router);
 };
}
function start(renderer,scene,cam,pass,router){
 if(!renderer.extensions.has('KHR_parallel_shader_compile'))return;
 const clock=performance.now(),generation=router.generation;
 const finish=()=>{
  if(generation!==router.generation)return;
  router.compiling=false;
  router.wake();
 };
 try{
   if(pass)pass.warm(scene,cam);else renderer.compile(scene,cam);
   const jobs=Array.from(renderer.info.programs||[]).filter(p=>p.isReady&&p.program);
   if(!jobs.length)return;
   const total=jobs.length;
   let previous=0;
   router.compiling=true;
   const poll=()=>{
    if(router.generation!==generation||renderer.getContext().isContextLost())return;
    try {
     for(let j=jobs.length-1;j>=0;j--)if(!jobs[j].program||jobs[j].isReady())jobs.splice(j,1);
     if(!jobs.length||performance.now()-clock>120000){finish();return;}
     if(!router.busy&&previous!==jobs.length&&!router.failed){
       previous=jobs.length;
       router.status('正在编译材质　'+(total-previous)+' / '+total);
     }
     setTimeout(poll,52);
    }catch{finish();}
   };
   setTimeout(poll,16);
 }catch(e){
   // The ordinary draw path is still authoritative if async compile fails.
   router.compiling=false;
   console.warn('Shader warmup',e);
 }
}
import registration from './registered712.json';
export function showInitialView(views){
 const key=location.hash.slice(1);
 if(location.protocol!=='http:'||location.hostname!=='127.0.0.1'||
    !document.querySelector('meta[name="sdz-pages"]')||
    !/^south712_[a-z0-9_]{2,24}$/.test(key))return;
 const view=views.find(v=>v.near712&&v.key===key);
 if(!view)return;
 const img=new Image();
 img.id='opening';img.dataset.south='1';img.alt=view.title+' · 漫游截图预览';
 img.decoding='async';
 img.onload=()=>{
   if(document.body.classList.contains('loading')&&location.hash.slice(1)===key&&!document.getElementById('opening'))document.body.append(img);
 };
 const crop=registration[key]?.crop;
 if(crop){
   // The real camera expands into the margins on other screen ratios. Preview
   // the same lens offset and framing while the high precision shaders link.
   const [x,y,X,Y]=crop;
   Object.assign(img.style,{
     inset:'50% auto auto 50%',
     width:'min('+(213300/(X-x))+'vw,'+(213300/(Y-y))+'vh)',
     height:'auto',maxWidth:'none',maxHeight:'none',
     transform:'translate('+(-50*(x+X)/2133)+'%,'+(-50*(y+Y)/1600)+'%)'
   });
 }
 img.src='/south/'+(crop?'aligned':'final')+'/'+key.slice('south712_'.length)+'.png';
}
