import {unstrip712} from './bytestrip712.js';
// Transport for an explicitly marked deployment page. No server API or Range.
const MiB = 1048576;
const validHash = s => typeof s==='string' && /^[a-f0-9]{64}$/.test(s);
const validSize = (n,max) => Number.isSafeInteger(n) && n>0 && n<=max;
function require712(ok) {
  if (!ok) throw Error('静态资源与校园版本不一致');
}

export function staticMeta712() {
  return document.querySelector('meta[name="sdz-static712"]');
}

// The shell pins the manifest, which pins the compressed assets, which in
// turn contain the original segment digests. Reject substitutions at each step.
async function fill712(stream,out,progress,stale) {
  const reader=stream.getReader();
  let pos=0,complete=false;
  try {
    for (;;) {
      const {value,done}=await reader.read();
      if (stale && stale()) return false;
      if (done) break;
      require712(value.byteLength<=out.byteLength-pos);
      out.set(value,pos);
      pos+=value.byteLength;
      if (progress && value.byteLength) progress();
    }
    require712(pos===out.byteLength);
    complete=true;
    return true;
  } finally {
    if (!complete) reader.cancel().catch(()=>{});
    reader.releaseLock();
  }
}

async function inflate712(bytes,out,format,stale) {
  const stream=new ReadableStream({start(c){c.enqueue(bytes);c.close();}});
  return fill712(stream.pipeThrough(new DecompressionStream(format)),out,null,stale);
}

function transport712(digest,canvas) {
  const unique=new Set();
  let requests=0,requested=0,uniqueBytes=0,submitted=false;
  function stats() {
    Object.assign(canvas.dataset,{
      staticRequests:String(requests),staticRequestedBytes:String(requested),
      staticUniqueBytes:String(uniqueBytes)
    });
  }
  async function read(hash,bytes,retry) {
    // Paths consist solely of validated hex. A subdirectory needs no base URL.
    require712(validHash(hash) && validSize(bytes,64*MiB));
    const path='./stream712/'+hash+'.bin';
    const controller=new AbortController();
    let timer;
    const progress=()=>{
      clearTimeout(timer);
      timer=setTimeout(()=>controller.abort(),45000);
    };
    try {
      progress();
      ++requests;
      const r=await fetch(path,{credentials:'omit',redirect:'error',mode:'same-origin',
        cache:retry?'reload':'default',signal:controller.signal});
      if (r.status!==200 || !r.body) throw Error('校园资源暂不可用');
      const data=new Uint8Array(bytes);
      await fill712(r.body,data,progress);
      clearTimeout(timer);
      requested+=data.byteLength;
      require712(await digest(data)===hash);
      if (!unique.has(hash)) { unique.add(hash); uniqueBytes+=data.byteLength; }
      return data;
    } finally {
      clearTimeout(timer);
      stats();
    }
  }
  async function header([hash,size]) {
    try { return await read(hash,size,false); }
    catch { return read(hash,size,true); }
  }
  function firstFrame() {
    if (submitted) return;
    submitted=true;
    Object.assign(canvas.dataset,{
      staticFirstRequests:String(requests),staticFirstRequestedBytes:String(requested),
      staticFirstBytes:String(uniqueBytes)
    });
  }
  return {read,header,firstFrame};
}

// This pool is scoped to the verified manifest and inherits the existing
// maximum of three live shard jobs. It never starts an additional fetch.
function decodePool712(info,canvas) {
  const lanes=[],waiting=[];
  const threads=navigator.hardwareConcurrency||4,memory=navigator.deviceMemory||4;
  const capacity=memory<=2||threads<=2?1:threads<=4||memory<=4?2:3;
  let disabled=typeof Worker!=='function'||typeof Blob!=='function'||
    !globalThis.URL?.createObjectURL,generation=0,url=null,idle=0,inProgress=0;
  function clear(){
    ++generation;
    clearTimeout(idle);idle=0;
    for(const lane of lanes){
      lane.worker.terminate();
      if(lane.resolve)finish(lane,null);
    }
    lanes.length=0;
    while(waiting.length)waiting.pop()(null);
    if(url){URL.revokeObjectURL(url);url=null;}
  }
  function fail(){
    disabled=true;
    clear();
  }
  function finish(lane,value){
    clearTimeout(lane.timer);
    const resolve=lane.resolve;
    lane.resolve=null;
    if(resolve)resolve(value);
  }
  function open(){
    if(!url)url=URL.createObjectURL(new Blob(["'use strict';\nfunction require712(ok) {\n  if (!ok) throw Error('静态资源与校园版本不一致');\n}\n\nasync function fill712(stream,out,progress,stale) {\n  const reader=stream.getReader();\n  let pos=0,complete=false;\n  try {\n    for (;;) {\n      const {value,done}=await reader.read();\n      if (stale && stale()) return false;\n      if (done) break;\n      require712(value.byteLength<=out.byteLength-pos);\n      out.set(value,pos);\n      pos+=value.byteLength;\n      if (progress && value.byteLength) progress();\n    }\n    require712(pos===out.byteLength);\n    complete=true;\n    return true;\n  } finally {\n    if (!complete) reader.cancel().catch(()=>{});\n    reader.releaseLock();\n  }\n}\n\nasync function inflate712(bytes,out,format,stale) {\n  const stream=new ReadableStream({start(c){c.enqueue(bytes);c.close();}});\n  return fill712(stream.pipeThrough(new DecompressionStream(format)),out,null,stale);\n}\n\n// Restore one independently inflated geometry segment. The caller verifies\n// the original catalog digest before making this data visible to rendering.\nconst RAW=0, BYTE=1, HALF=2, WORD=3, XOR=4, DELTA=5, ZIG=6, TRI=7, SIX=8;\nconst QUAD=9, QUAD_Z=10, THREE_HALF=11, EIGHT_HALF=12, ZIG_WORD=13;\nconst TWELVE_WORD=14, UNIT=15, UNIT_BYTE=16, UNIT_HALF=17;\nconst methods712 = {\n  POSITION:[RAW,HALF,WORD,BYTE,XOR,ZIG_WORD,THREE_HALF,EIGHT_HALF,TWELVE_WORD],\n  index:[RAW,DELTA,ZIG,TRI,SIX,QUAD,QUAD_Z],\n  NORMAL:[RAW,BYTE,XOR,UNIT,UNIT_BYTE,UNIT_HALF],\n  _MATID:[RAW,HALF,BYTE,XOR],\n  TEXCOORD_0:[RAW,HALF,BYTE,XOR,DELTA],\n  COLOR_0:[RAW,HALF,BYTE,XOR,DELTA]\n};\n\nfunction check712(ok) {\n  if (!ok) throw Error('校园几何编码或分区长度有误');\n}\n\nfunction layout712(dst,mode,info,id) {\n  check712(dst instanceof Uint8Array && dst.length>0 && dst.length<=64*1048576 &&\n    Number.isInteger(mode) && mode>0 && mode<32768 && Number.isSafeInteger(id) && id>=0 &&\n    info && Array.isArray(info.segments) && id<info.segments.length &&\n    Array.isArray(info.segments[id]) && info.segments[id][2]===dst.length &&\n    Array.isArray(info.pieces));\n  const piece=info.pieces[Math.floor(id/2)];\n  const finish=id%2, section=piece && piece[finish?'finish':'basis'];\n  check712(Array.isArray(section) && section.length===2 && section[0]===id);\n  const ranges=section[1];\n  check712(ranges && typeof ranges==='object' && !Array.isArray(ranges));\n  const fields=[];\n  let pos=0;\n  function add(name,dim,width,vertices) {\n    const pair=ranges[name], method=mode&31;\n    check712(Array.isArray(pair) && pair.length===2 && pair[0]===pos &&\n      Number.isSafeInteger(pair[1]) && pair[1]>0 && pair[1]<=dst.length-pos &&\n      methods712[name].includes(method));\n    const length=pair[1], count=length/(width*dim);\n    check712(Number.isInteger(count) && (name==='index'\n      ? count%((method===QUAD || method===QUAD_Z)?6:3)===0\n      : !vertices || vertices===count));\n    fields.push({start:pos,end:pos+length,dim,width,method});\n    pos+=length;\n    mode>>>=5;\n    return count;\n  }\n  if (finish) {\n    const n=add('NORMAL',3,4);\n    add('_MATID',2,2,n);\n    if ('TEXCOORD_0' in ranges) add('TEXCOORD_0',2,4,n);\n    else if ('COLOR_0' in ranges) add('COLOR_0',3,4,n);\n  } else {\n    const n=add('POSITION',3,4);\n    add('index',1,n>65535?4:2);\n  }\n  check712(pos===dst.length && mode===0 && Object.keys(ranges).length===fields.length);\n  return fields;\n}\n\nconst byteOrder712=new Uint8Array(new Uint16Array([1]).buffer)[0]===1;\nfunction unshuffle712(src,tmp,{width,dim,method}) {\n  if (method===UNIT) {\n    tmp.set(src);\n    return;\n  }\n  const scalar=method===WORD || method===THREE_HALF || method===ZIG_WORD || method===TWELVE_WORD;\n  const stride=scalar?4:dim*width;\n  let from=0;\n  if(byteOrder712&&src.length%stride===0){\n   if(method===HALF||method===THREE_HALF||method===EIGHT_HALF||method===UNIT_HALF){\n    if(!(src.byteOffset&1)){\n      const half=new Uint16Array(src.buffer,src.byteOffset,src.length/2),out=new Uint16Array(tmp.buffer,0,half.length);\n      const n=src.length/stride;\n      if(stride===12){\n        const a=n*2,b=n*3,c=n*4,e=n*5;\n        for(let i=0,j=0;i<n;i++,j+=6){\n          out[j]=half[i];out[j+1]=half[i+n];out[j+2]=half[i+a];\n          out[j+3]=half[i+b];out[j+4]=half[i+c];out[j+5]=half[i+e];\n        }\n        return;\n      }\n      if(stride===8){\n        for(let i=0,j=0;i<n;i++,j+=4){\n          out[j]=half[i];out[j+1]=half[i+n];out[j+2]=half[i+2*n];out[j+3]=half[i+3*n];\n        }\n        return;\n      }\n      if(stride===4){\n        for(let i=0,j=0;i<n;i++,j+=2){out[j]=half[i];out[j+1]=half[i+n];}\n        return;\n      }\n    }\n   }else if(stride===4){\n    const n=src.length/4,a=2*n,b=3*n;\n    const out=new Uint32Array(tmp.buffer,0,n);\n    for(let i=0;i<n;i++)out[i]=src[i]|src[i+n]<<8|src[i+a]<<16|src[i+b]<<24;\n    return;\n   }else if(stride===12){\n    const n=src.length/12;\n    const out=new Uint32Array(tmp.buffer,0,n*3);\n    for(let lane=0;lane<3;lane++){\n      const off=lane*n*4;\n      for(let i=off,j=lane;i<off+n;i++,j+=3)\n       out[j]=src[i]|src[i+n]<<8|src[i+2*n]<<16|src[i+3*n]<<24;\n    }\n    return;\n   }\n  }\n  if (method===HALF || method===THREE_HALF || method===EIGHT_HALF || method===UNIT_HALF) {\n    for (let lane=0;lane<stride;lane+=2) {\n      for (let i=lane;i<src.length;i+=stride) {\n        tmp[i]=src[from++];\n        tmp[i+1]=src[from++];\n      }\n    }\n  } else {\n    for (let lane=0;lane<stride;lane++) {\n      for (let i=lane;i<src.length;i+=stride) tmp[i]=src[from++];\n    }\n  }\n  check712(from===src.length);\n}\n\nfunction unzig712(x) {\n  return (x>>>1)^-(x&1);\n}\n\nfunction deltas712(view,{start,end,width,dim,method}) {\n  let rows=1;\n  if (method===THREE_HALF || method===TRI) rows=3;\n  else if (method===SIX) rows=6;\n  else if (method===EIGHT_HALF) rows=8;\n  else if (method===TWELVE_WORD) rows=12;\n  const distance=rows*width*dim;\n  const wide=width===4, zig=method===ZIG || method===ZIG_WORD;\n  if(byteOrder712&&method===ZIG_WORD&&wide&&dim===3){\n    const out=new Uint32Array(view.buffer,view.byteOffset,(end-start)/4);\n    let x=0,y=0,z=0;\n    for(let i=0;i<out.length;i+=3){\n      x=(x+unzig712(out[i]))|0;y=(y+unzig712(out[i+1]))|0;z=(z+unzig712(out[i+2]))|0;\n      out[i]=x;out[i+1]=y;out[i+2]=z;\n    }\n    return;\n  }\n  for (let pos=0;pos<end-start;pos+=width) {\n    let x=wide?view.getUint32(pos,true):view.getUint16(pos,true);\n    if (zig) x=unzig712(x);\n    if (pos>=distance) {\n      const prev=wide?view.getUint32(pos-distance,true):view.getUint16(pos-distance,true);\n      x=method===XOR?x^prev:x+prev;\n    }\n    if (wide) view.setUint32(pos,x,true);\n    else view.setUint16(pos,x,true);\n  }\n}\n\n// Read one integer directly from its byte planes. All writes below wrap\n// modulo 2^16 or 2^32, including when bitwise operations return signed words.\nfunction planeWord712(src,i,n,wide) {\n  let x=src[i]|(src[i+n]<<8);\n  if (wide) x|=(src[i+n*2]<<16)|(src[i+n*3]<<24);\n  return x;\n}\n\nfunction quads712(src,view,{width,method}) {\n  const wide=width===4, zig=method===QUAD_Z;\n  const n=src.length/(6*width), step=n*width;\n  let a=0;\n  for (let i=0,pos=0;i<n;i++,pos+=6*width) {\n    const p0=planeWord712(src,i,n,wide);\n    const p1=planeWord712(src,i+step,n,wide);\n    const p2=planeWord712(src,i+step*2,n,wide);\n    const p3=planeWord712(src,i+step*3,n,wide);\n    const p4=planeWord712(src,i+step*4,n,wide);\n    const p5=planeWord712(src,i+step*5,n,wide);\n    a=(a+(zig?unzig712(p0):p0))>>>0;\n    const db=zig?unzig712(p1):p1;\n    const b=a+db;\n    const c=b+(zig?unzig712(p2):p2);\n    const d=a+(zig?unzig712(p3):p3);\n    const e=c+(zig?unzig712(p4):p4);\n    const f=e+(zig?unzig712(p5)-db:p5);\n    if (wide) {\n      view.setUint32(pos,a,true);\n      view.setUint32(pos+4,b,true);\n      view.setUint32(pos+8,c,true);\n      view.setUint32(pos+12,d,true);\n      view.setUint32(pos+16,e,true);\n      view.setUint32(pos+20,f,true);\n    } else {\n      view.setUint16(pos,a,true);\n      view.setUint16(pos+2,b,true);\n      view.setUint16(pos+4,c,true);\n      view.setUint16(pos+6,d,true);\n      view.setUint16(pos+8,e,true);\n      view.setUint16(pos+10,f,true);\n    }\n  }\n}\n\n// Convert a nonnegative IEEE-754 binary32 bit pattern to floor(x * 2^26).\n// Tiny values, including subnormals, give zero only in this predictor.\n// Their original words are retained unchanged.\nfunction q26(mag) {\n  const exp=mag>>>23;\n  if (exp<=100) return 0;\n  const mantissa=(mag&0x7fffff)|0x800000;\n  return exp>=124?mantissa<<(exp-124):mantissa>>>(124-exp);\n}\n\nfunction prediction712(a,b) {\n  const x=q26(a), y=q26(b);\n  const t=Math.max(0,4503599627370496-x*x-y*y);\n  // All values in the certificate are exact integers below 2^53.\n  // No assumption about the platform's sqrt rounding is needed.\n  let r=Math.floor(Math.sqrt(t)*0.25);\n  if (!(r>=0 && r<=16777216 && 16*r*r<=t && 16*(r+1)*(r+1)>t)) {\n    let lo=0,hi=16777217;\n    while (hi-lo>1) {\n      const mid=(lo+hi)>>>1;\n      if (16*mid*mid<=t) lo=mid;\n      else hi=mid;\n    }\n    r=lo;\n  }\n  return 0x3e800000+r;\n}\n\nfunction normals712(view,{start,end}) {\n  for (let i=0;i<end-start;i+=12) {\n    const u=view.getUint32(i,true),v=view.getUint32(i+4,true),tag=view.getUint32(i+8,true);\n    const a=u&0x7fffffff,b=v&0x7fffffff,axis=(tag>>>1)&3,code=tag>>>3;\n    check712(a<=0x3f800000 && b<=0x3f800000);\n    let mag=0;\n    if (axis===3) {\n      check712((a|b|code)===0);\n    } else {\n      mag=prediction712(a,b)+unzig712(code);\n      check712(mag>=0x3f000000 && mag<=0x40000000 && mag>=a && mag>=b);\n    }\n    const major=mag|(tag<<31);\n    if (axis===0) {\n      view.setUint32(i,major,true);\n      view.setUint32(i+4,u,true);\n      view.setUint32(i+8,v,true);\n    } else if (axis===1) {\n      view.setUint32(i+4,major,true);\n      view.setUint32(i+8,v,true);\n    } else {\n      view.setUint32(i+8,major,true);\n    }\n  }\n}\n\nconst tempCap712=2*1048576;\nlet tempStore712=null;\nfunction byteTemp712(size){\n  if(size>tempCap712)return new Uint8Array(size);\n  if(!tempStore712||tempStore712.length<size)\n   tempStore712=new Uint8Array(Math.min(tempCap712,Math.ceil(size/65536)*65536));\n  return tempStore712;\n}\nfunction unstrip712(dst,mode,info,id) {\n  if (mode===0) return dst;\n  const fields=layout712(dst,mode,info,id);\n  // Validate the whole layout first. Normals, the only field with constrained\n  // values, come first and are validated before the first write. Reuse one\n  // temporary allocation the size of the largest transformed field.\n  const size=fields.reduce((n,f)=>f.method===RAW?n:Math.max(n,f.end-f.start),0);\n  const tmp=byteTemp712(size);\n  const words=new DataView(tmp.buffer);\n  for (const field of fields) {\n    const m=field.method;\n    if (m===RAW) continue;\n    const src=dst.subarray(field.start,field.end);\n    if (m===QUAD || m===QUAD_Z) {\n      quads712(src,words,field);\n    } else {\n      unshuffle712(src,tmp,field);\n      if (m>=UNIT) normals712(words,field);\n      else if (m>=XOR) deltas712(words,field);\n    }\n    src.set(tmp.subarray(0,src.length));\n  }\n  return dst;\n}\n\n// A dedicated thread only receives independent, already hash-checked\n// compressed slices. It has no URL, fetch logic, scene or GL access.\n// The receiving pager checks every restored byte against the original SHA.\nself.onmessage=async({data:jobs})=>{\n try{\n  const result=[],transfer=[],layout={pieces:[],segments:[]};\n  for(const [id,mode,section,raw,input] of jobs){\n    require712(Number.isSafeInteger(id)&&id>=0&&id<200000&&Number.isSafeInteger(raw)&&raw>0&&raw<=67108864);\n    const dst=new Uint8Array(raw);\n    if(!await inflate712(input,dst,'deflate',null))throw Error('inflate');\n    if(mode){\n      layout.segments[id]=[0,0,raw];\n      layout.pieces[id>>1]={[id%2?'finish':'basis']:section};\n      unstrip712(dst,mode,layout,id);\n    }\n    result.push(dst);transfer.push(dst.buffer);\n  }\n  self.postMessage(result,transfer);\n }catch{self.postMessage(null);}\n};"],{type:'text/javascript'}));
    const worker=new Worker(url,{name:'Campus geometry'});
    const lane={worker,resolve:null,timer:0,held:false};
    lanes.push(lane);
    worker.onmessage=e=>{
      if(!lane.resolve)return;
      if(e.data===null)fail();
      else finish(lane,e.data);
    };
    worker.onerror=e=>{e.preventDefault();if(lanes.includes(lane))fail();};
    worker.onmessageerror=()=>{if(lanes.includes(lane))fail();};
    return lane;
  }
  function reserve(){
    const lane=lanes.find(w=>!w.held)||(lanes.length<capacity&&open());
    if(!lane)return new Promise(r=>waiting.push(r));
    lane.held=true;
    return lane;
  }
  async function run(bytes,parts,stopped){
    if(disabled||stopped())return null;
    const sizes=new Map();let amount=0;
    for(const [part] of parts)if(!sizes.has(part)){
      sizes.set(part,sizes.size);amount+=part.raw;
    }
    if(amount<32768)return null;
    const epoch=generation;
    ++inProgress;clearTimeout(idle);
    let lane;
    try{
      lane=await reserve();
      if(epoch!==generation||!lane||stopped())return null;
      const jobs=[],transfer=[];
      for(const {id,offset,length,raw} of sizes.keys()){
        const slice=bytes instanceof Map?bytes.get(id).slice():bytes.slice(offset,offset+length);
        jobs.push([id,info.stripMode712[id],info.pieces[id>>1][id&1?'finish':'basis'],raw,slice]);
        transfer.push(slice.buffer);
      }
      const data=await new Promise(resolve=>{
        lane.resolve=resolve;
        lane.timer=setTimeout(fail,20000);
        lane.worker.postMessage(jobs,transfer);
      });
      if(epoch!==generation||stopped())return null;
      if(!Array.isArray(data)||data.length!==sizes.size)throw Error('count');
      for(const [part,j] of sizes){
        const u=data[j];
        if(!(u instanceof Uint8Array)||u.byteOffset||u.length!==part.raw||u.buffer.byteLength!==u.length)throw Error('length');
      }

      return parts.map(([part,pos])=>[data[sizes.get(part)],pos]);
    }catch{
      if(epoch===generation)fail();
      return null;
    }finally{
      --inProgress;
      if(epoch===generation&&lane){
        if(waiting.length)waiting.shift()(lane);
        else lane.held=false;
      }
      if(!inProgress&&lanes.length)idle=setTimeout(clear,12000);
    }
  }
  return {run,clear};
}

function packets712(manifest,info,io,canvas) {
  const segments=info.segments;
  const modes=info.stripMode712;
  require712(Array.isArray(modes)&&modes.length===manifest.count&&modes.every(m=>Number.isSafeInteger(m)&&m>=0&&m<2147483648));
  require712(Array.isArray(segments) && segments.length===manifest.count &&
    segments.length===info.pieces.length*2 && Array.isArray(manifest.groups) &&
    manifest.groups.length>0 && manifest.groups.length<=segments.length);
  const bySHA=new Map(), shards=new Set();
  for (const group of manifest.groups) {
    const [hash,size,ids]=group;
    require712(validHash(hash) && !shards.has(hash) && validSize(size,32*MiB) &&
      Array.isArray(ids) && ids.length);
    shards.add(hash);
    let offset=0;
    for (const id of ids) {
      require712(Number.isSafeInteger(id) && id>=0 && id<segments.length);
      const [,length,raw,sha]=segments[id];
      require712(validHash(sha) && !bySHA.has(sha) && validSize(length,size) && validSize(raw,64*MiB));
      bySHA.set(sha,{group,offset,length,raw,id});
      offset+=length;
    }
    require712(offset===size);
  }
  // At most the two normal readers can keep a full staging buffer.
  // Staging is private. Every byte of the typed window is filled by
  // completed jobs before any integrity check or WebGL call.
  const spareY=[],limitY=12*MiB;
  let expiryY=0;
  function dropY(){
    clearTimeout(expiryY);expiryY=0;
    while(spareY.length){
      const b=spareY.pop();
      try{b.transfer?.(0);}catch{}
    }
  }
  function borrowY(size){
    if(size<MiB/8||size>limitY)return new Uint8Array(size);
    const reuse=spareY.pop();

    return new Uint8Array(reuse||new ArrayBuffer(limitY),0,size);
  }
  function recycleY(buffer){
    if(buffer.byteLength!==limitY||spareY.length>=2)return false;
    spareY.push(buffer);
    clearTimeout(expiryY);
    expiryY=setTimeout(dropY,4000);
    return true;
  }
  const offThread=decodePool712(info,canvas);
  const refs=segments.map(([,length,raw,sha],ordinal)=>{
    const item=bySHA.get(sha);
    require712(item && item.length===length && item.raw===raw && modes[ordinal]===modes[item.id]);
    return item;
  });
  bySHA.clear();
  // Only keep compressed bytes. Large singleton groups bypass a small cache.
  const cap=(navigator.deviceMemory>=8 ? 16 : 8)*MiB;
  const cache=new Map(),pending=new Map();
  let held=0,peak=0,generation=0;
  const update=()=>{
    peak=Math.max(held,peak);
    canvas.dataset.staticCacheBytes=String(held);
    canvas.dataset.staticPeakCacheBytes=String(peak);
  };
  function forget(hash) {
    const old=cache.get(hash);
    if (old) {held-=old.byteLength;cache.delete(hash);}
  }
  function clear(){
    ++generation;
    offThread.clear();dropY();
    dropRollY();
    cache.clear();
    held=0;
    update();
  }
  // The manifest hash and per-shard SHA have already been verified by
  // io.read. Partial entries are keyed by the private manifest group array.
  // Whole entries still use the original string hash. Both count in held.
  let rollOpenY=false,rollSerialY=0,rollHitsY=0,rollSavedY=0,rollPeakY=0;
  function rollStatsY() {
    let total=0;
    for(const [key,value] of cache)if(Array.isArray(key))total+=value.byteLength;
    rollPeakY=Math.max(rollPeakY,total);
    Object.assign(canvas.dataset,{rollBytesY:String(total),rollPeakY:String(rollPeakY),
      rollHitsY:String(rollHitsY),rollSavedBytesY:String(rollSavedY)});
    update();
  }
  function dropRollY() {
    if(!rollOpenY)return;
    rollOpenY=false;
    ++rollSerialY;
    for(const key of cache.keys())if(Array.isArray(key))forget(key);
    rollStatsY();
  }
  function liveRollY(plan) {
    return plan&&plan.serial===rollSerialY&&plan.p.marchOnlyY===plan.q&&
      plan.q.at===plan.at&&generation===plan.generation;
  }
  // Only a positively tagged fetchAll may create a plan. A foreground page
  // or ordinary idle request sharing the same pager never obtains this token.
  function planRollY(p,q,todo) {
    if(!q||p.marchOnlyY!==q||!Array.isArray(q.active)||!Number.isInteger(q.at)||
       q.at<0||q.at>=q.active.length||!todo.length||
       new URLSearchParams(location.search).get('shardRollY')==='off')return null;
    const next=new Map();
    for(let i=q.at;i<q.active.length;i++){
      const id=q.active[i].id;
      if(id===-1||p.cache.has(id))continue;
      if(!Number.isInteger(id)||(id&1)||!refs[id])return null;
      const key=refs[id].id;
      if(!next.has(key))next.set(key,todo.length+i-q.at);
    }
    // fetchAll's order is authoritative until its last packet. Keep the
    // final occurrence of aliases split across different 12 MiB packets.
    for(let i=0;i<todo.length;i++){
      const id=todo[i];
      if((id&1)||!refs[id])return null;
      next.set(refs[id].id,i);
    }
    rollOpenY=true;
    for(const [key,value] of cache){
      if(!Array.isArray(key))continue;
      value.near=Infinity;
      for(const [id,bytes] of value.parts){
        if(next.has(id))value.near=Math.min(value.near,next.get(id));
        else{value.parts.delete(id);value.byteLength-=bytes.byteLength;held-=bytes.byteLength;}
      }
      if(!value.byteLength)forget(key);
    }
    rollStatsY();
    return {p,q,at:q.at,next,cursor:0,serial:rollSerialY,generation};
  }
  function rollCostY(group,size,near,plan) {
    return size/group[1]*Math.sqrt(Math.max(1,near-plan.cursor+1));
  }
  function rememberRollY(plan,group,bytes) {
    // Never retain a subarray of the larger response. No copy is allocated
    // until there is room for every retained byte under the original cap.
    if(!liveRollY(plan)||cache.has(group[0]))return;
    const keep=[];
    let size=0,near=Infinity;
    for(const id of group[2]){
      const at=plan.next.get(id);
      if(at===undefined)continue;
      size+=refs[id].length;near=Math.min(near,at);keep.push(id);
    }
    if(!size||size>cap)return;
    const cost=rollCostY(group,size,near,plan);
    while(held+size>cap){
      let victim=null,worst=cost;
      for(const [key,value] of cache){
        if(!Array.isArray(key)){victim=key;break;}
        const score=rollCostY(key,value.byteLength,value.near,plan);
        if(score>worst){worst=score;victim=key;}
      }
      if(victim===null)return;
      forget(victim);
    }
    const parts=new Map();
    for(const id of keep){
      const {offset,length}=refs[id];
      parts.set(id,bytes.slice(offset,offset+length));
    }
    cache.set(group,{parts,byteLength:size,near});
    held+=size;
  }
  async function readRollY(plan,group,parts,stopped) {
    const saved=cache.get(group);
    if(saved&&parts.every(([ref])=>saved.parts.get(ref.id)?.length===ref.length)){
      const selected=new Map();
      for(const [ref] of parts)selected.set(ref.id,saved.parts.get(ref.id));
      // A worker copies these bytes before transfer. The main-thread
      // fallback may read the same bytes later, so never detach the source.
      saved.near=Infinity;
      for(const [id,data] of saved.parts){
        if(plan.next.has(id))saved.near=Math.min(saved.near,plan.next.get(id));
        else{saved.parts.delete(id);saved.byteLength-=data.length;held-=data.length;}
      }
      if(!saved.byteLength)forget(group);
      ++rollHitsY;rollSavedY+=group[1];rollStatsY();
      return selected;
    }
    if(saved)forget(group);
    const bytes=await load(group,false,true);
    if(!stopped()&&liveRollY(plan)){
      try{rememberRollY(plan,group,bytes);}
      catch{dropRollY();}
      rollStatsY();
    }
    return bytes;
  }

  async function load([hash,size],retry,rollingY=false) {
    if (retry) {dropRollY();forget(hash);}
    const hit=cache.get(hash);
    if (hit) {cache.delete(hash);cache.set(hash,hit);return hit;}
    if (pending.has(hash)) return pending.get(hash);
    const epoch=generation;
    const job=io.read(hash,size,retry).then(bytes=>{
      if (!rollingY && bytes.byteLength<=cap && epoch===generation) {
        while (held+bytes.byteLength>cap) forget(cache.keys().next().value);
        cache.set(hash,bytes);
        held+=bytes.byteLength;
        update();
      }
      return bytes;
    });
    pending.set(hash,job);
    try {return await job;}
    finally {pending.delete(hash);}
  }

  // The pager has two ordinary readers plus one optional idle reader. Limit
  // active shard fetch/decode jobs across them, including overlapping epochs.
  let active=0;
  const waiting=[];
  function enter(){
    if (active<3) {++active;return;}
    return new Promise(resolve=>waiting.push(resolve));
  }
  function leave(){
    if (waiting.length) waiting.shift()();
    else --active;
  }
  async function decode(ids,expected,stale,retry,rollPlanY=null) {
    if(!retry&&liveRollY(rollPlanY)){
      rollPlanY.cursor+=ids.length;
      for(const id of ids){
        const key=refs[id].id;
        if(rollPlanY.next.get(key)<rollPlanY.cursor)rollPlanY.next.delete(key);
      }
    }
    const work=new Map();
    let pos=0;
    for (const id of ids) {
      const ref=refs[id],group=ref.group;
      if (!work.has(group)) work.set(group,[]);
      work.get(group).push([ref,pos]);
      pos+=ref.raw;
    }
    require712(pos===expected && validSize(pos,64*MiB));
    let output=null;
    const jobs=work.entries();
    let failure;
    const stopped=()=>failure!==undefined || stale();
    async function worker() {
      for (;;) {
        if (stopped()) return;
        const next=jobs.next();
        if (next.done) return;
        const [group,parts]=next.value;
        await enter();
        try {
          if (stopped()) return;
          const bytes=!retry&&liveRollY(rollPlanY)?
            await readRollY(rollPlanY,group,parts,stopped):await load(group,retry);
          const decoded=retry?null:await offThread.run(bytes,parts,stopped);
          if(stopped())return;
          if(decoded){
            // Large singleton groups can hand their detached allocation
            // directly to the pager. Other jobs fill disjoint output slices.
            if(decoded.length===1&&decoded[0][0].length===expected&&decoded[0][1]===0){
              output=decoded[0][0];
            }else{
              if(!output)output=borrowY(expected);
              for(const [buf,at] of decoded)output.set(buf,at);
              // Copy all aliases before discarding transferred slices.
              for(const [buf] of decoded)if(buf.byteLength>=65536)
                try{buf.buffer.transfer?.(0);}catch{}
            }
            continue;
          }
          if(!output)output=borrowY(expected);
          const seen=new Map();
          for (const [part,start] of parts) {
            if (stopped()) return;
            if (seen.has(part)) {
              const from=seen.get(part);
              output.copyWithin(start,from,from+part.raw);
            } else {
              const data=bytes instanceof Map?bytes.get(part.id):bytes.subarray(part.offset,part.offset+part.length);
              const dst=output.subarray(start,start+part.raw);
              if (!await inflate712(data,dst,'deflate',stopped)) return;
              // Reconstruct the original bytes BEFORE pager.digest checks
              // the original uncompressed SHA-256 of each individual slice.
              if(modes[part.id])unstrip712(dst,modes[part.id],info,part.id);
              seen.set(part,start);
            }
          }
        } catch (error) {failure=error || Error('校园资源暂不可用');return;}
        finally {leave();}
      }
    }
    await Promise.all(Array.from({length:Math.min(work.size,2)},worker));
    if (failure) throw failure;
    if(stale())return null;
    require712(output&&output.length===expected);
    return output.byteLength===output.buffer.byteLength?output.buffer:output;
  }
  // Sort a disposable list of missing IDs, never the scene, draw queue,
  // indices, shadow batches, camera visibility or the complete wanted set.
  // Grouping aliases together lets simultaneous readers share even a shard
  // that is larger than the small compressed LRU.
  function order(ids) {
    return ids.sort((a,b)=>refs[a].group[2][0]-refs[b].group[2][0] || a-b);
  }
  return {decode,clear,order,recycleY,firstFrame:io.firstFrame,planRollY,dropRollY};
}

export async function openStatic712(meta,digest,canvas,status) {
  if (!meta || !globalThis.isSecureContext || !globalThis.crypto?.subtle ||
      !globalThis.DecompressionStream || !globalThis.ReadableStream ||
      (location.protocol!=='https:' && location.protocol!=='http:'))
    throw Error('请使用支持解压与 WebGL 2 的新版浏览器，通过 HTTPS 打开校园页面。');
  status('正在核对校园版本…');
  const io=transport712(digest,canvas);
  const manifestSize=Number(meta.dataset.bytes);
  require712(validSize(manifestSize,2*MiB));
  const decodeJSON=data=>JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(data));
  const manifest=decodeJSON(await io.header([meta.content,manifestSize]));
  require712(manifest.format==='sdz712-static-v1' && validHash(manifest.sha) &&
    validHash(manifest.archive) && validHash(manifest.data) && validSize(manifest.count,200000));
  const assets=[manifest.catalog,manifest.proof,manifest.walk];
  for (const entry of assets) require712(Array.isArray(entry) && entry.length===3 &&
    validHash(entry[0]) && validSize(entry[1],64*MiB) && validSize(entry[2],128*MiB));
  status('正在准备楼层、台阶和通行路线…');
  const files=await Promise.all(assets.map(io.header));
  async function extract(index) {
    const out=new Uint8Array(assets[index][2]);
    await inflate712(files[index],out,'gzip');
    try{files[index].buffer.transfer?.(0);}catch{}
    files[index]=null;
    return out.buffer;
  }
  const catalogY=await extract(0);
  const info=decodeJSON(catalogY);
  try{catalogY.transfer?.(0);}catch{}
  require712(info.version===1 && info.sha===manifest.sha && info.archiveSHA===manifest.archive &&
    info.metrics.proofBytes===manifest.proof[2]);
  // Hash the two large arrays one at a time to limit WebCrypto's copies.
  const proof=await extract(1);
  require712(await digest(proof)===info.proofSHA);
  const pack=await extract(2);
  require712(await digest(pack)===manifest.data);
  // The long-lived decoder needs only the segment layout and predictors.
  // Do not keep glTF nodes, accessors or bufferViews alive through this closure.
  const source=packets712(manifest,{
    pieces:info.pieces,segments:info.segments,stripMode712:info.stripMode712
  },io,canvas);
  canvas.dataset.staticVersion=meta.content;
  return {info,proof,pack,source};
}
