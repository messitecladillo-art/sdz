// SDZ v7.12 local device check. This module has no import-time side effects.
// Eyes and targets are from the regression and pond cameras. Use the
// actual walk.resize() projection at this viewport, including portrait.
export function routes712(){
 return [
  ['match','跑道南弯',[159.566548,193.717426,1.783073,174.139629,241.546552,5.981718],.72,null],
  ['desk','来秀楼课桌',[101.2857,213.055,1.129,102.0067,212.645,.687],.065,27.038303],
  ['frame','来秀楼窗框',[103.44,209.88,1.528,104.764,208.674,1.674],.075,22.257907],
  ['daypath','笔架山沿廊',[58.16,275.58,8.46,61.92,274.23,8.14],.26,18.72427],
  ['pond','砚池水面',[114.11,238.35,1.91,111.62979,241.37141,1.06168],.22,30]
 ];
}
const long712=new URLSearchParams(location.search).getAll('sample');
const DURATION=long712.length===1&&long712[0]==='30'?30000:3000, MIN_SAMPLES=30, WAIT_LIMIT=90000, RUN_LIMIT=300000;
const clock=()=>performance.now();
const rounded=n=>Math.round(n*100)/100;
function pose(camera,route,u){
 const [x,y,h,X,Y,H]=route[2], lens=route[4];
 const dx=X-x,dy=Y-y,r=Math.hypot(dx,dy);
 const offset=route[3]*u;
 // One smooth lateral move with a small turn. Keep the eye at its real height.
 const turn=offset+r*Math.tan(.044*u);
 camera.position.set(x-150-dy*offset/r,h,y-213+dx*offset/r);
 camera.lookAt(X-150-dy*turn/r,H,Y-213+dx*turn/r);
 const half=lens===null?Math.tan(32.13128*Math.PI/360)*Math.max(1,802/(510*camera.aspect)):
     18/(lens*Math.max(1,camera.aspect));
 camera.fov=360/Math.PI*Math.atan(half);
 camera.updateProjectionMatrix();
}

function aggregate(intervals){
 const sorted=intervals.slice().sort((a,b)=>a-b);
 const n=sorted.length, percentile=p=>n?rounded(sorted[Math.ceil(n*p)-1]):null;
 const sum=intervals.reduce((a,b)=>a+b,0);
 return {n,totalMs:rounded(sum),p50:percentile(.50),p90:percentile(.90),p95:percentile(.95),
         p99:percentile(.99),max:percentile(1),fps:sum>0?rounded(1000*n/sum):null};
}
export function summarize712(records){
 // Durations across location changes and initial network waits are never
 // spliced into the movement series. They have their own field per route.
 const confirmed=[],submitted=[],lag=[];
 for(const r of records){
  for(let i=1;i<r.frames.length;i++){
   const [s0,g0]=r.frames[i-1], [s1,g1]=r.frames[i];
   confirmed.push(g1-g0);
   submitted.push(s1-s0);
   lag.push(g1-s1);
  }
 }
 const fence=aggregate(confirmed),submit=aggregate(submitted),age=aggregate(lag);
 delete age.fps;
 const over=ms=>confirmed.reduce((n,t)=>n+Number(t>ms),0);
 return {
  completeSubmissions:records.reduce((n,r)=>n+r.submissions,0),
  confirmedFrames:records.reduce((n,r)=>n+r.frames.length,0),
  partialShadowSubmissions:records.reduce((n,r)=>n+r.partial,0),
  viewerCallbacks:records.reduce((n,r)=>n+r.callbacks,0),
  confirmedIntervalsMs:fence,submissionIntervalsMs:submit,submitToObservedFenceMs:age,
  above30FpsBudget:over(1000/30),above50ms:over(50),above100ms:over(100),above250ms:over(250),
  estimatedMissed30HzSlots:confirmed.reduce((n,t)=>n+Math.max(0,Math.round(t*30/1000)-1),0)
 };
}

function rendering(state,canvas){
 const r=state.renderer, gl=r.getContext();
 return {
  cssPixels:[innerWidth,innerHeight],canvasPixels:[canvas.width,canvas.height],
  layout:innerWidth<innerHeight?'portrait':innerWidth===innerHeight?'square':'landscape',
  bufferPixels:[gl.drawingBufferWidth,gl.drawingBufferHeight],
  devicePixelRatio:devicePixelRatio||1,renderPixelRatio:r.getPixelRatio(),
  shadowPixels:[state.nearSize,state.wideSize],ambientPass:state.ambient,
  canvasAntialias:!!gl.getContextAttributes()?.antialias,sky:state.sky,
  allocatedShadowPixels:state.allocated, sceneBuffer:state.sampled,
  fullCampus:state.modelReady&&canvas.dataset.full==='true'
 };
}
function sameQuality(s,c,q){
 const dpr=devicePixelRatio||1, ratio=Math.max(1,dpr);
 const w=Math.floor(innerWidth*ratio), h=Math.floor(innerHeight*ratio);
 return q.fullCampus&&s.modelReady&&c.dataset.full==='true'&&s.walking&&s.idle&&
   !s.sizePending&&s.sky===q.sky&&s.ambient===q.ambientPass&&
   s.nearSize===q.shadowPixels[0]&&s.wideSize===q.shadowPixels[1]&&
   s.sampled===q.sceneBuffer&&s.allocated.every((r,i)=>r?.[0]===q.allocatedShadowPixels[i]?.[0]&&
    r?.[1]===q.allocatedShadowPixels[i]?.[1])&&
   dpr===q.devicePixelRatio&&s.renderer.getPixelRatio()===ratio&&ratio===q.renderPixelRatio&&
   innerWidth===q.cssPixels[0]&&innerHeight===q.cssPixels[1]&&
   w>0&&h>0&&w===q.bufferPixels[0]&&h===q.bufferPixels[1]&&c.width===w&&c.height===h;
}
function validBuffer(s,q){
 const gl=s.renderer.getContext();
 return gl.drawingBufferWidth===q.bufferPixels[0]&&gl.drawingBufferHeight===q.bufferPixels[1]&&
     !gl.isContextLost()&&gl.getError()===gl.NO_ERROR;
}
function publicRecord(r){
 return {
   scene:r.id,verticalFovDeg:rounded(r.fov),horizontalFovDeg:rounded(r.horizontal),completed:r.complete,
   elapsedMs:rounded(r.end-r.start),
   firstConfirmedWaitMs:r.frames.length?rounded(r.frames[0][1]-r.start):null,
   waterReflectionFrames:r.water,wetTrackFrames:r.track,
   minDrawCalls:r.minCalls??null,minTriangles:r.minTris??null,
   ...summarize712([r])
 };
}
function profileP(q){
 if(!q)return null;
 const ratio=Math.max(1,q.devicePixelRatio);
 const native=q.renderPixelRatio===ratio&&q.cssPixels.every((n,i)=>
   Math.floor(n*ratio)===q.canvasPixels[i]&&q.canvasPixels[i]===q.bufferPixels[i]);
 const doubleMap=q.shadowPixels.every(n=>n===4096)&&q.allocatedShadowPixels.length===2&&
   q.allocatedShadowPixels.every(z=>z&&z[0]===4096&&z[1]===4096);
 const b=q.sceneBuffer;
 const hdr=!!(q.ambientPass&&b?.hdr&&b.bits>=16&&b.w===q.bufferPixels[0]&&b.h===q.bufferPixels[1]);
 const msaa=!!(b&&b.requested===4&&b.actual>=4);
 return {native,doubleMap,hdr,msaa,settingsMatch:!!(q.fullCampus&&native&&doubleMap&&hdr&&msaa)};
}
function report(run){
 const segments=run.rows.map(publicRecord);
 const short=segments.some(s=>s.confirmedIntervalsMs.n<MIN_SAMPLES);
 const incomplete=segments.length!==run.total||segments.some(s=>!s.completed);
 const sufficient=!incomplete&&!short&&run.result==='complete'&&run.recovery.frameConfirmed;
 return {
   format:'sdz712-device-v1',qualityCheck:profileP(run.quality),
   result:run.result,reason:run.reason,started:!!run.owner,
   requestedMotionSeconds:DURATION/1000,sufficientSamples:sufficient,minIntervalsPerScene:MIN_SAMPLES,plannedScenes:run.total,
   testElapsedMs:rounded(run.stop-run.start),recovery:run.recovery,rendering:run.quality,
   screen:{presentedFrames:null,presentedFps:null,droppedFrames:null},
   motion:summarize712(run.rows),scenes:segments,
   notes:[
    '样本数量和画质设置单独检查。设置匹配仅核对分辨率、双层阴影、HDR 与多重采样，不代表逐像素检查。',
   '单机 WebGL 实景镜头移动。首帧等待与运动分开统计，受设备、场景缓存与浏览器调度影响。',
    '只在原渲染器完成整帧并观察到 WebGL 围栏通过后记一次完成。提交、完成确认与屏幕实际显示是三个不同时间点。实际显示及丢帧数未知。',
    '预计漏过的 30 Hz 时隙按每个完成间隔最接近的目标时隙数减一累计，最小为零。它仅衡量目标预算。',
    '每处少于 30 个运动间隔时样本不足。短测的高分位易受个别慢帧影响。',
    '未测试云端视频编码、传输、解码或多人独立会话。单机结果不能用来推算云卡并发容量。'
   ]
 };
}

const reasons={
 loading:'等校园完整画面出现后即可开始。',busy:'请停下移动，等当前画面加载完成。',
 mode:'请先切换到步行或自由飞行，关闭地图和弹窗。',
 unsupported:'当前浏览器无法检测完整 WebGL 画面。',quality:'当前渲染尺寸或画质与起点不符，请重新加载。',
 manual:'已按要求中止。',hidden:'已切换页面，后台帧不计入结果。',resize:'显示尺寸已变化，请保持方向和缩放不变。',
 route:'机位已变更。',load:'场景加载失败，请重新载入。',lost:'图形上下文中断，请等待画面恢复。',
 timeout:'等待完整帧超时。',fence:'图形完成信号无效。',render:'渲染遇到错误，无法核对完整帧。',
 restore:'无法确认原画面已恢复。'
};
const unavailable=reason=>['unsupported','lost','load'].includes(reason);
function panel712(){
 const el=document.createElement('section');
 el.id='deviceCheck712';
 el.setAttribute('aria-label','真机检测');
 el.innerHTML=`<style>
#deviceCheck712{position:fixed;z-index:12;left:50%;transform:translateX(-50%);
 bottom:max(14px,env(safe-area-inset-bottom));width:min(374px,calc(100vw - 24px));
 max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px - env(safe-area-inset-bottom));
 overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;
 border:1px solid #f2e8c4b0;border-radius:18px;padding:11px 15px 14px;
 background:#102d27f7;box-shadow:0 6px 30px #001e2240;color:#fffdf4;
 font:14px/1.55 "Microsoft YaHei","PingFang SC",system-ui,sans-serif;font-variant-numeric:tabular-nums}
#deviceCheck712 [hidden]{display:none!important}
#deviceCheck712 button{min-height:44px;min-width:44px;color:#fffdf4;border-radius:12px;
 font-weight:600;letter-spacing:.02em;line-height:1.35;padding:5px 10px;background:#ffffff13}
#deviceCheck712 button:hover{background:#ffffff25}
#deviceCheck712 button:focus-visible{outline:2px solid #ffcf82;outline-offset:1px}
#deviceCheck712 button:disabled{opacity:.58;cursor:default}
#deviceCheck712 [data-action=start],#deviceCheck712 [data-action=save]{color:#183e32;background:#f5e6ba}
#deviceCheck712 .dc-head,#deviceCheck712 .dc-acts{display:flex;align-items:center;gap:7px}
#deviceCheck712 .dc-head{min-height:33px}
#deviceCheck712 .dc-head strong{font:600 18px/1.4 "Songti SC",SimSun,serif;letter-spacing:.04em;flex:1}
#deviceCheck712 .dc-head span{font-size:12px;color:#e7d6a3}
#deviceCheck712 [data-action=close]{margin:-6px -8px -6px 0;background:none;font-size:23px;font-weight:400}
#deviceCheck712 .dc-acts{margin-top:10px}
#deviceCheck712 .dc-acts button{flex:1}
#deviceCheck712 p{margin:4px 0}
#deviceCheck712 .dc-muted{font-size:12px;color:#cedfd6}
#deviceCheck712 .dc-line{height:4px;border-radius:2px;background:#ffffff25;overflow:hidden;margin:9px 0}
#deviceCheck712 .dc-line i{display:block;width:0%;height:100%;background:#efdaa0}
#deviceCheck712 [data-field=metric]{font-size:17px;color:#f7e4b5;font-weight:600}
#deviceCheck712 [data-field=detail]{white-space:pre-line}
#deviceCheck712 [data-action=stop]{background:#f1e3bf;color:#193c31}
#deviceCheck712[data-state=running] .dc-head strong{font-family:inherit;font-size:15px}
#deviceCheck712[data-state=running],#deviceCheck712[data-state=restoring]{width:min(342px,calc(100vw - 24px))}
body.dc712-sampling #mapButton,body.dc712-sampling #shotBar,body.dc712-sampling #ascend,
body.dc712-sampling #hint,body.dc712-sampling .touchControls{visibility:hidden}
@media(max-height:420px){#deviceCheck712{padding-block:8px;bottom:max(8px,env(safe-area-inset-bottom))}
 #deviceCheck712 .dc-acts{margin-top:6px}}
</style>
<div class="dc-head"><strong data-field="title">真机检测</strong><span data-field="badge">本机 · 原画质</span>
<button type="button" data-action="close" aria-label="关闭真机检测" title="关闭真机检测">×</button></div>
<p data-field="metric" hidden></p>
<p data-field="status" role="status" aria-live="polite">等待校园首帧…</p>
<div class="dc-line" data-field="progress" role="progressbar" aria-label="检测进度" aria-valuemin="0" aria-valuemax="100" hidden><i data-field="bar"></i></div>
<p data-field="detail" class="dc-muted">结果仅保留在本页，可手动保存 JSON。</p>
<p data-field="limits" class="dc-muted" hidden>按 GPU 完成信号计时，屏幕实际显示帧数未知。未测视频编码，云卡多人并发需另测。</p>
<div class="dc-acts">
<button type="button" data-action="start" disabled>开始检测</button>
<button type="button" data-action="stop" hidden>中止检测</button>
<button type="button" data-action="save" hidden>保存 JSON</button>
</div>`;
 document.body.append(el);
 const fields={},actions={};
 for(const key of ['title','badge','status','metric','detail','limits','progress','bar'])
  fields[key]=el.querySelector('[data-field="'+key+'"]');
 for(const key of ['start','stop','close','save'])
  actions[key]=el.querySelector('[data-action="'+key+'"]');
 const status=(text)=>{if(fields.status.textContent!==text)fields.status.textContent=text;};
 function state(mode){
  el.dataset.state=mode;
  const busy=mode==='running'||mode==='restoring';
  actions.start.hidden=actions.close.hidden=busy;
  actions.stop.hidden=!busy;
  actions.stop.textContent=mode==='restoring'?'结束等待':'中止检测';
  fields.progress.hidden=mode!=='running';
  fields.limits.hidden=actions.save.hidden=fields.metric.hidden=true;
  document.body.classList.toggle('dc712-sampling',busy);
 }
 function ready(reason,n){
  const mode=reason==='loading'?'loading':reason?'waiting':'ready';
  if(el.dataset.state!==mode)state(mode);
  const failure=unavailable(reason);
  actions.start.disabled=!!reason;
  actions.start.hidden=failure;
  actions.save.hidden=!failure;
  const label=failure?'保存失败记录':'保存 JSON';
  if(actions.save.textContent!==label)actions.save.textContent=label;
  status(reason?reasons[reason]:n+' 处镜头缓慢移动，每处约 '+DURATION/1000+' 秒，加载另计。');
 }
 function scene(label,index,n){
  fields.title.textContent=label;
  fields.badge.textContent='真机检测  '+(index+1)+' / '+n;
  fields.detail.textContent='请保持页面可见，结束后回到原机位。';
  status('正在等待完整画面…');
 }
 function progress(u){
  fields.bar.style.width=(100*u).toFixed(1)+'%';
  fields.progress.setAttribute('aria-valuenow',Math.round(100*u));
 }
 function restore(){
  state('restoring');
  fields.title.textContent='正在回到原机位';
  fields.badge.textContent='真机检测';
  status('等待原画面完整绘制…');
  fields.detail.textContent='结束等待仍会保留本次记录。';
 }
 function finish(data){
  const normal=data.result==='complete',m=data.motion,f=m.confirmedIntervalsMs;
  state(normal?'done':data.result);
  fields.title.textContent=normal?'检测完成':data.result==='aborted'?'检测中止':'检测未完成';
  fields.badge.textContent=data.recovery.frameConfirmed?'原画面已恢复':
    data.recovery.cameraRestored?'已还原相机':'请重新加载';
  fields.metric.hidden=!f.n;
  fields.metric.textContent=f.n?'整帧确认 '+(f.fps??'—')+' 帧/秒 · P95 '+f.p95+' ms':'';
  status(normal?(data.sufficientSamples?'运动间隔 '+f.n+' 个，超过 100 ms 共 '+m.above100ms+' 次。':
    '部分机位不足 30 个运动间隔，结果仅供参考。'):reasons[data.reason]||reasons.render);
  const q=data.rendering;
  const profile=data.qualityCheck?.settingsMatch?'原生分辨率 · 双层 4096 阴影 · HDR · 4× 抗锯齿':
    '未确认全部画质设置，帧率仅供参考';
  fields.detail.textContent=profile+'\n画布 '+q.canvasPixels.join(' × ')+' · DPR '+q.renderPixelRatio+'\n'+data.scenes.map(s=>{
   const n=s.confirmedIntervalsMs, label=routes712().find(p=>p[0]===s.scene)[1];
   return label+'　'+(n.n?(n.fps??'—')+' 帧/秒':'暂无间隔')+
       (s.firstConfirmedWaitMs===null?'':'　首帧 '+(s.firstConfirmedWaitMs/1000).toFixed(1)+' 秒')+
       (s.completed?'':' · 中断');
  }).join('\n');
  if(!data.recovery.frameConfirmed)fields.detail.textContent+=data.started?'\n尚未确认原画面完整绘制。':'尚未切换镜头。';
  fields.limits.hidden=actions.save.hidden=false;
  actions.start.textContent='再测一次';
  actions.start.disabled=false;
 }
 function save(data){
  let url,link;
  try{
   url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
   link=document.createElement('a');link.href=url;link.download='campus-device-check.json';
   link.hidden=true;el.append(link);link.click();
  }catch{status('浏览器不能保存文件，请保留本页查看结果。');}
  finally{
   link?.remove();
   if(url)setTimeout(()=>URL.revokeObjectURL(url),60000);
  }
 }
 return {el,actions,state,status,ready,scene,progress,restore,finish,save};
}

export function installDeviceCheck712(search,api){
 const opt=new URLSearchParams(search).getAll('deviceCheck');
 if(opt.length!==1||opt[0]!=='1')return null;
 const ui=panel712(), {canvas}=api, routes=routes712();
 const listeners=[];
 let run=null,saved=null,timer=null;
 const listen=(target,name,fn)=>{
  target.addEventListener(name,fn,{capture:true,passive:false});
  listeners.push(()=>target.removeEventListener(name,fn,true));
 };
 function gate(){
  const s=api.read();
  if(!s.renderer)return 'unsupported';
  if(s.lost||s.renderer.getContext().isContextLost())return 'lost';
  if(s.failed||document.getElementById('choose')?.hidden===false)return 'load';
  if(document.body.classList.contains('loading')||s.opening||!canvas.dataset.mode)return 'loading';
  if(!s.modelReady||canvas.dataset.full!=='true')return 'unsupported';
  if(!s.walking||document.pointerLockElement||document.querySelector('dialog[open]'))return 'mode';
  if(!s.idle||s.waiting||s.queued||s.sizePending||document.hidden)return 'busy';
  return '';
 }
 function finalize(verified,why='restore'){
  const t=run;
  if(!t)return;
  const ok=verified&&t.recovery.cameraRestored;
  Object.assign(t.recovery,{frameConfirmed:ok,waitMs:rounded(clock()-t.stop),reason:ok?null:why});
  if(!ok&&t.result==='complete'){t.result='failed';t.reason='restore';}
  clearInterval(timer);timer=null;
  run=null;
  saved=report(t);
  ui.finish(saved);
  if(!document.hidden)ui.actions.save.focus({preventScroll:true});
 }
 function end(result,reason){
  if(!run)return;
  if(run.restoring){finalize(false,reason);return;}
  run.restoring=true;run.pending=null;
  run.stop=clock();run.reason=reason;run.result=result;
  if(run.current&&!run.current.complete)run.current.end=run.stop;
  run.recovery={cameraRestored:false,frameConfirmed:false};
  try{
   if(run.owner)run.recovery.cameraRestored=run.owner.restore();
  }catch{finalize(false);return;}
  if(!run.owner){finalize(false,reason);return;}
  api.redraw();
  // Leave context recovery and navigation to the site's own event handlers.
  // Do not turn a hidden tab, stale fence or later pose into a passing test.
  if(['lost','hidden','route','resize'].includes(reason)){finalize(false,reason);return;}
  ui.restore();
 }
 function abort(){end('aborted','manual');}
 function fail(reason){end('failed',reason);}
 function position(u){
  const t=run;
  pose(t.owner.camera,routes[t.index],u);
  t.u=u;
  const now=clock();
  if(u===0||u===1||now-t.uiStamp>300){
   ui.progress((t.index+u)/routes.length);t.uiStamp=now;
  }
  api.redraw();
 }
 function next(){
  if(++run.index===routes.length){end('complete',null);return;}
  const [id,title]=routes[run.index],now=clock();
  run.last=now;
  run.current={id,start:now,frames:[],submissions:0,partial:0,callbacks:0,complete:false,water:0,track:0};
  run.rows.push(run.current);
  ui.scene(title,run.index,routes.length);
  position(0);
  const camera=run.owner.camera;
  run.current.fov=camera.fov;
  run.current.horizontal=360/Math.PI*Math.atan(Math.tan(camera.fov*Math.PI/360)*camera.aspect);
 }
 function begin(){
  if(run)return;
  const reason=gate();
  if(reason){ui.status(reasons[reason]);return;}
  const s=api.read(),q=rendering(s,canvas);
  const now=clock();
  saved=null;
  if(timer===null)timer=setInterval(watch,400);
  run={quality:q,start:now,index:-1,total:routes.length,rows:[],last:now,pending:null,restoring:false};
  try{
   if(!sameQuality(s,canvas,q)){fail('quality');return;}
   if(!validBuffer(s,q)){fail('render');return;}
   run.owner=api.acquire();
   ui.state('running');
   ui.actions.stop.focus({preventScroll:true});
   next();
  }catch{fail('render');}
 }
 function watch(){
  if(!run){
   if(!saved)ui.ready(gate(),routes.length);
   return;
  }
  const s=api.read(),now=clock();
  if(document.hidden){end('aborted','hidden');return;}
  if(s.lost||s.renderer.getContext().isContextLost()){fail('lost');return;}
  if(s.failed){fail('load');return;}
  if(run.restoring){
   if(now-run.stop>WAIT_LIMIT)finalize(false,'timeout');
   return;
  }
  if(now-run.last>WAIT_LIMIT||now-run.start>RUN_LIMIT){fail('timeout');return;}
  if(!sameQuality(s,canvas,run.quality))fail('quality');
 }
 function tick(){
  if(!run.restoring){
   run.current.callbacks++;
   if(document.hidden)end('aborted','hidden');
   else if(!sameQuality(api.read(),canvas,run.quality))fail('quality');
  }
 }
 function flush(complete,validFence){
  const t=clock();
  if(!run.restoring){
   if(complete)run.current.submissions++;
   else run.current.partial++;
  }
  if(!validFence||run.pending){fail('fence');return;}
  if(!complete)return;
  // A complete draw always uses the viewer's original fence and flush.
  // Wake a final, clean frameReady even if the camera is now stationary.
  run.pending={at:t};
  api.pollFence();
 }
 function signal(ok){
  const now=clock(),s=api.read(),pending=run.pending;
  if(!ok){fail('fence');return;}
  if(!pending)return; // old camera barrier or an intermediate shadow slice
  run.pending=null;
  const ds=canvas.dataset;
  const calls=Number(ds.drawCalls),tris=Number(ds.triangles);
  const drawn=calls>0&&tris>0&&Number.isFinite(calls+tris)&&ds.sunMode===s.sky;
  if(run.restoring){
   run.recovery.cameraRestored=run.owner.restored();
   finalize(drawn&&!s.failed&&!s.waiting&&!s.lost&&sameQuality(s,canvas,run.quality)&&validBuffer(s,run.quality));
   return;
  }
  if(document.hidden){end('aborted','hidden');return;}
  if(s.failed){fail('load');return;}
  if(s.lost||s.renderer.getContext().isContextLost()){fail('lost');return;}
  if(s.waiting||!sameQuality(s,canvas,run.quality)){fail('quality');return;}
  const r=run.current;
  if(!drawn){fail('render');return;}
  if((run.u===0||run.u===1)&&!validBuffer(s,run.quality)){fail('render');return;}
  r.frames.push([pending.at,now]);run.last=now;
  r.water+=Number(ds.surface==='water');r.track+=Number(ds.trackReflection==='1');
  r.minCalls=Math.min(r.minCalls??calls,calls);
  r.minTris=Math.min(r.minTris??tris,tris);
  if(run.u===0)ui.status('正在记录移动中的完整帧…');
  if(run.u===1){r.complete=true;r.end=now;next();return;}
  // Advance only after a completed pose. An upload retry repeats the exact
  // same view. Use elapsed time, never the frame count, to pace the travel.
  const elapsed=now-r.frames[0][1];
  position(Math.min(1,(elapsed+1000/60)/DURATION));
 }
 function key(e){
  if(!run){
   if(e.type==='keyup'||!ui.el.contains(e.target))return;
   if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();close();}
   else if(e.key===' '||e.key==='Enter')e.stopImmediatePropagation();
   return;
  }
  e.stopImmediatePropagation();
  if(e.key==='Escape'){
   e.preventDefault();
   if(e.type==='keydown'&&!e.repeat)abort();
  }else if(e.key==='Tab'){
   e.preventDefault();ui.actions.stop.focus({preventScroll:true});
  }
 }
 function block(e){
  if(run&&!ui.el.contains(e.target)){
   e.stopImmediatePropagation();
   if(e.cancelable)e.preventDefault();
  }
 }
 function close(){
  if(run)return;
  clearInterval(timer);
  for(const off of listeners)off();
  saved=null;ui.el.remove();
  canvas.focus({preventScroll:true});
 }
 ui.actions.start.onclick=begin;
 ui.actions.stop.onclick=abort;
 ui.actions.close.onclick=close;
 ui.actions.save.onclick=()=>{
  if(saved){ui.save(saved);return;}
  // If the original full canvas never became available, allow a manual,
  // zero-sample failure report. Do not include the site's raw error text.
  const reason=gate();
  if(!run&&unavailable(reason))ui.save(report({
    result:'failed',reason,rows:[],start:0,stop:0,total:routes.length,quality:null,
    recovery:{cameraRestored:false,frameConfirmed:false,reason:'not-started',waitMs:0}
  }));
 };
 ui.state('loading');
 listen(window,'keydown',key);listen(window,'keyup',key);
 for(const name of ['pointerdown','pointermove','click','wheel','drop','touchstart'])listen(window,name,block);
 listen(window,'resize',()=>{if(run)end('aborted','resize');});
 listen(window,'hashchange',()=>{if(run)end('aborted','route');});
 listen(window,'pagehide',()=>{if(run)end('aborted','hidden');});
 listen(document,'visibilitychange',()=>{if(run&&document.hidden)end('aborted','hidden');});
 listen(canvas,'webglcontextlost',()=>{if(run)fail('lost');});
 timer=setInterval(watch,400);
 return {get active(){return !!run;},tick,flush,signal,fault:()=>fail('render')};
}
