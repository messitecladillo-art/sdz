// Optional, synchronous slices of the existing r169 PCFSoft shadow probe.
// A slice never spans an await. The viewer must return before mirrors, masks
// and colour until step() reports 'done' or the ordinary probe has finished.
export function makeShadowQueue712(T, option, deviceGiB,forecastY) {
 const enabled=option==='1'||(option===null&&deviceGiB>0&&deviceGiB<=2);
 const automatic712=option===null&&!enabled;
 // Explicit opt out uses the original path. The smallest existing memory
 // class keeps the prior 128 MiB ordering, reserve and retry behaviour.
 const room712=(deviceGiB>=8?149:deviceGiB>=4?134:119)*1048576;
 const limit=(automatic712?(deviceGiB>=8?78:66):60)*1048576;
 // Only applies to an unpainted scene. The final colour, both mirror
 // passes and every subsequent sun update still have the full working set.
 const coldSpaceY=(deviceGiB<=2?104:deviceGiB>=8?136:120)*1048576;
 const coldSliceY=(deviceGiB<=2?58:deviceGiB>=8?84:68)*1048576;
 let job=null,inside=false,serial=0;
 const disabled=new WeakSet();
 function restart(){forecastY.cancelForecastY();serial++;}
 function reset(){forecastY.cancelForecastY();serial++;job=null;}
 function dirty(q){
   q.renderer.shadowMap.needsUpdate=true;
   for(const light of q.active)light.shadow.needsUpdate=true;
 }
 function validMap(map){
   return !!map&&map.width===4096&&map.height===4096&&map.depthBuffer===true&&
     map.samples===0&&!map.scissorTest&&map.texture&&!map.texture.generateMipmaps;
 }
 function eligible(r,lights){
   const sm=r.shadowMap;
   const clear=Object.getOwnPropertyDescriptor(r,'clear');
   return T.REVISION==='169'&&sm.enabled&&!sm.autoUpdate&&sm.needsUpdate&&
     sm.type===T.PCFSoftShadowMap&&r.capabilities.maxTextureSize>=4096&&
     clear&&clear.writable&&typeof clear.value==='function'&&
     !(r.xr&&r.xr.isPresenting)&&lights.length===2&&lights[0]!==lights[1]&&
     lights.every(l=>{
       const s=l.shadow;
       return l.isDirectionalLight&&l.castShadow&&s&&s.mapSize.x===4096&&s.mapSize.y===4096&&
         s.getViewportCount()===1&&s.getFrameExtents().x===1&&s.getFrameExtents().y===1&&
         (s.map===null||validMap(s.map));
     });
 }
 function ordinaryMaterial(m){
   return m&&!m.wireframe&&!(m.displacementMap&&m.displacementScale!==0)&&
     !(m.alphaTest>0&&(m.alphaMap||m.map));
 }
 function sameMatrix(a,b){
   for(let i=0;i<16;i++)if(a[i]!==b[i])return false;
   return true;
 }
 function sync(scene,probe,active){
   if(scene.matrixWorldAutoUpdate)scene.updateMatrixWorld();
   probe.updateMatrixWorld();
   for(const light of active){
     light.target.updateMatrixWorld();light.updateMatrixWorld();
     light.shadow.updateMatrices(light,0);
   }
 }
 function makeJob(p,r,scene,probe,target,lights,active){
   sync(scene,probe,active);
   const view=new T.Frustum().setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(
     probe.projectionMatrix,probe.matrixWorldInverse));
   const rows=[],batches=[],fixed=new Set(),suns=[];
   const stopY=p.age?limit:coldSliceY;
   let batch=null,supported=true;
   scene.traverseVisible(o=>{
     if(!supported||!o.layers.test(probe.layers))return;
     if(o.isLOD&&o.autoUpdate){supported=false;return;}
     if(o.isLight&&o.castShadow)suns.push(o);
     if(!(o.isMesh||o.isLine||o.isPoints))return;
     const slot=o.geometry.packet712;
     if(slot&&slot.geometry!==o.geometry){supported=false;return;}
     // An unculled paged object would ALSO be drawn in the probe's colour
     // pass. Keep both pages for every slice in that case.
     if(slot&&(!o.frustumCulled||view.intersectsObject(o))){
       fixed.add(slot.basis[0]);fixed.add(slot.finish[0]);
     }
     if(!o.castShadow)return;
     if(!o.isMesh||o.isBatchedMesh||o.isSkinnedMesh||o.customDepthMaterial||
        o.onBeforeShadow!==T.Object3D.prototype.onBeforeShadow||
        o.onAfterShadow!==T.Object3D.prototype.onAfterShadow||
        !(Array.isArray(o.material)?o.material.every(ordinaryMaterial):ordinaryMaterial(o.material))){
       supported=false;return;
     }
     // Mask the caster itself, never its subtree. Keep groups, triangle
     // order and the original instance counts intact for Three to visit.
     const row={o,geometry:o.geometry,material:o.material,count:o.count,
       version:o.instanceMatrix&&o.instanceMatrix.version,
       world:o.matrixWorld.elements.slice(),batch:null};
     rows.push(row);
     if(o.frustumCulled&&!active.some(l=>l.shadow.getFrustum().intersectsObject(o)))return;
     const id=slot?slot.basis[0]:-1;
     const bytes=id<0?0:p.segments[id][2];
     if(!batch||(!batch.pages.has(id)&&batch.bytes+bytes>stopY)){
       batch={pages:new Set(),bytes:0};batches.push(batch);
     }
     row.batch=batch;
     if(id>=0&&!batch.pages.has(id)){batch.pages.add(id);batch.bytes+=bytes;}
   });
   if(!supported||suns.length!==2||suns.some((l,i)=>lights[i]!==l)||batches.length<2)return null;
   return {pager:p,renderer:r,scene,probe,target,active,suns,serial,generation:p.generation,
     rows,batches,fixed,index:0,maps:[],matrices:active.map(l=>l.shadow.matrix.elements.slice())};
 }
 function stillCurrent(q,active){
   if(q.serial!==serial||q.generation!==q.pager.generation||q.active.length!==active.length||
      active.some((l,i)=>l!==q.active[i]||(q.index>0&&l.shadow.map!==q.maps[i])))return false;
   sync(q.scene,q.probe,active);
   if(active.some((l,i)=>!sameMatrix(q.matrices[i],l.shadow.matrix.elements)))return false;
   let n=0,k=0,same=true;
   q.scene.traverseVisible(o=>{
     if(!same||!o.castShadow||!o.layers.test(q.probe.layers))return;
     if(o.isLight&&q.suns[k++]!==o)same=false;
     if(!(o.isMesh||o.isLine||o.isPoints))return;
     const row=q.rows[n++];
     if(!row||row.o!==o||row.geometry!==o.geometry||row.material!==o.material||row.count!==o.count||
        row.version!==(o.instanceMatrix&&o.instanceMatrix.version)||
        !sameMatrix(row.world,o.matrixWorld.elements))same=false;
   });
   return same&&n===q.rows.length&&k===q.suns.length;
 }
 function submit(q,batch){
   if(!q.index&&!q.pager.age)forecastY.startForecastY(q,coldSpaceY);
   const r=q.renderer,old=r.getRenderTarget(),face=r.getActiveCubeFace(),mip=r.getActiveMipmapLevel();
   const clear=r.clear,counts=q.active.map(()=>0);
   const muted=[];
   try{
     for(const row of q.rows)if(row.batch!==batch){
       row.o.castShadow=false;muted.push(row.o);
     }
     r.clear=function(){
       const rt=r.getRenderTarget();
       if(rt){
         for(let i=0;i<q.active.length;i++){
           if(rt!==q.active[i].shadow.map)continue;
           // Any extra/explicit clear is outside the pinned r169 contract.
           // Delegate it normally and invalidate the whole job afterwards.
           counts[i]+=arguments.length===0?1:2;
           // Require identity with the exact target retained from slice zero.
           if(q.index>0&&rt===q.maps[i]&&counts[i]===1)return;
           break;
         }
       }
       return clear.apply(this,arguments);
     };
     r.setRenderTarget(q.target);
     if(!q.pager.age)forecastY.renderForecastY(q);
     else r.render(q.scene,q.probe);
   }finally{
     r.clear=clear;
     for(const o of muted)o.castShadow=true;
     r.setRenderTarget(old,face,mip);
   }
   if(q.pager.gl.isContextLost())return false;
   if(!q.index)q.maps=q.active.map(l=>l.shadow.map);
   return !r.shadowMap.needsUpdate&&counts.every(n=>n===1)&&
     new Set(q.maps).size===q.active.length&&q.active.every((l,i)=>
       !l.shadow.needsUpdate&&validMap(l.shadow.map)&&l.shadow.map===q.maps[i]);
 }
 // Pin the exact union required by this slice. Drop the oldest shadow-
 // only pages first, keeping full visible pairs and imminent casters warm.
 // The non-queued branch and the GL settings of every draw stay untouched.
 function retain712(p,q){
   // First paint has no previously submitted colours. Prefer the
   // closest required bases without the peak of a second camera.
   if(q.goalY===undefined){
     q.goalY=p.age?room712:coldSpaceY;
     if(p.age&&q.active.length===1&&q.active[0]===q.suns[0]&&
        p.gl&&!p.gl.isContextLost()&&p.target>room712&&
        (!deviceGiB||deviceGiB>2)){
       // Preserve resident colour pairs for this local movement. We still
       // re-evaluate visibility and require complete current pages on return.
       let liveY=0;
       for(const page of p.cache.values())if(page.age>=p.age)liveY+=page.size;
       const needY=liveY+limit+6*1048576;
       q.goalY=Math.max(room712,Math.min(p.target-16*1048576,needY));
     }
   }
   const space=q.goalY;
   let overshoot=p.used-space;
   for(const id of p.wantSet)if(!p.cache.has(id))overshoot+=p.segments[id][2];
   if(overshoot<=0)return;
   const future=new Map(),cold=[];
   for(let i=q.batches.length-1;i>q.index;i--)
    for(const id of q.batches[i].pages)future.set(id,i-q.index);
   for(const [id,page] of p.cache){
     if((id&1)||p.wantSet.has(id)||p.wantSet.has(id+1)||
        p.running.has(id)||p.running.has(id+1))continue;
     const peer=p.cache.get(id+1),use=future.get(id);
     // Higher cost means more likely to be needed again. This ranking
     // affects latency only. Any subsequent miss is loaded before output.
     const wait=use?24/Math.sqrt(use):0;
     const cost=wait+(peer?peer.age>=p.age?
       (q.goalY>room712?60:13):6:0);
     cold.push({id,cost,age:page.age,size:page.size+(peer?.size||0)});
   }
   cold.sort((a,b)=>a.cost-b.cost||a.age-b.age||b.size-a.size);
   for(const page of cold){
     if(overshoot<=0)break;
     p.release(p.items[page.id>>1]);overshoot-=page.size;
   }
 }
 function step(p,r,scene,probe,target,lights){
   if((!enabled&&!automatic712)||disabled.has(p))return 'classic';

   if(inside||p.busy||document.hidden||p.gl.isContextLost())return 'wait';
   inside=true;
   const data=p.canvas.dataset;
   let issued=false;
   try{
     if(job&&(job.pager!==p||job.scene!==scene||job.renderer!==r)){forecastY.cancelForecastY();job=null;}
     if(job)dirty(job);
     if(!eligible(r,lights)){forecastY.cancelForecastY();job=null;return 'classic';}
     for(const light of lights)if(light.shadow.map===null)light.shadow.needsUpdate=true;
     const active=lights.filter(l=>l.shadow.needsUpdate||l.shadow.autoUpdate);
     if(!active.length){forecastY.cancelForecastY();job=null;return 'classic';}
     if(job&&!stillCurrent(job,active)){forecastY.cancelForecastY();
       data.shadowRestarts=String((+data.shadowRestarts||0)+1);job=null;
     }
     if(!job){
       job=makeJob(p,r,scene,probe,target,lights,active);
       if(!job){data.shadowQueue='classic';return 'classic';}
       if(automatic712){
        p.nextShadow712=true;
        const pages=new Set(p.wantSet);
        for(const id of job.fixed)pages.add(id);
        for(const batch of job.batches)for(const id of batch.pages)pages.add(id);
        let top=p.used;
        for(const id of pages)if(!p.cache.has(id))top+=p.segments[id][2];

        if(top<=(p.age?room712:coldSpaceY)){
          job=null;data.shadowQueue='classic';return 'classic';
        }
       }
       clearTimeout(p.shrink);
       data.shadowQueue='pending';data.shadowBatch='0';data.shadowBatches=String(job.batches.length);
       data.shadowLights=String(active.length);data.streamReady='0';
     }
     const q=job,batch=q.batches[q.index];
     for(const id of q.fixed)p.wantSet.add(id);
     for(const id of batch.pages)p.wantSet.add(id);
     // The original pager pins all requested pages (including both water
     // pages). Its quiet trim evicts only stale, complete page pairs.
     if(!p.age&&q.index)p.nextColdY(q,coldSpaceY);
     if(!p.age||automatic712)retain712(p,q);
     else p.trim(false,true);
     if(!p.needs('正在计算完整校园投影　'+(q.index+1)+' / '+q.batches.length))return 'wait';
     for(const id of p.wantSet)if(!p.cache.has(id))throw Error('投影页尚未完整载入');
     issued=true;
     if(!submit(q,batch)){forecastY.cancelForecastY();
       if(p.gl.isContextLost()){dirty(q);job=null;return 'wait';}
       throw Error('投影目标或清空次数不符');
     }
     data.shadowBatch=String(++q.index);
     if(q.index<q.batches.length||q.serial!==serial||q.generation!==p.generation){
       dirty(q);return 'more';
     }
     p.begin();
     // perfN.stages already trims after marking the actual first camera.
     if(!p.warmOnce&&!automatic712)p.trim(false,true);
     if(!p.age)forecastY.finishForecastY(q);
     job=null;data.shadowQueue='done';return 'done';
   }catch(error){forecastY.cancelForecastY();
     // Do not expose a partial result. Restore all dirty flags, leave the
     // current framebuffer alone and re-enter the unmodified path next tick.
     if(job)dirty(job);
     job=null;
     if(p.gl.isContextLost())return 'wait';
     disabled.add(p);data.shadowQueue='fallback';data.streamReady='0';
     console.warn('Shadow queue disabled',error);
     return issued?'more':'retry';
   }finally{inside=false;}
 }
 return {step,restart,reset};
}
