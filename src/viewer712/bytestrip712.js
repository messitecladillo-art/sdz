// Restore one independently inflated geometry segment. The caller verifies
// the original catalog digest before making this data visible to rendering.
const RAW=0, BYTE=1, HALF=2, WORD=3, XOR=4, DELTA=5, ZIG=6, TRI=7, SIX=8;
const QUAD=9, QUAD_Z=10, THREE_HALF=11, EIGHT_HALF=12, ZIG_WORD=13;
const TWELVE_WORD=14, UNIT=15, UNIT_BYTE=16, UNIT_HALF=17;
const methods712 = {
  POSITION:[RAW,HALF,WORD,BYTE,XOR,ZIG_WORD,THREE_HALF,EIGHT_HALF,TWELVE_WORD],
  index:[RAW,DELTA,ZIG,TRI,SIX,QUAD,QUAD_Z],
  NORMAL:[RAW,BYTE,XOR,UNIT,UNIT_BYTE,UNIT_HALF],
  _MATID:[RAW,HALF,BYTE,XOR],
  TEXCOORD_0:[RAW,HALF,BYTE,XOR,DELTA],
  COLOR_0:[RAW,HALF,BYTE,XOR,DELTA]
};

function check712(ok) {
  if (!ok) throw Error('校园几何编码或分区长度有误');
}

function layout712(dst,mode,info,id) {
  check712(dst instanceof Uint8Array && dst.length>0 && dst.length<=64*1048576 &&
    Number.isInteger(mode) && mode>0 && mode<32768 && Number.isSafeInteger(id) && id>=0 &&
    info && Array.isArray(info.segments) && id<info.segments.length &&
    Array.isArray(info.segments[id]) && info.segments[id][2]===dst.length &&
    Array.isArray(info.pieces));
  const piece=info.pieces[Math.floor(id/2)];
  const finish=id%2, section=piece && piece[finish?'finish':'basis'];
  check712(Array.isArray(section) && section.length===2 && section[0]===id);
  const ranges=section[1];
  check712(ranges && typeof ranges==='object' && !Array.isArray(ranges));
  const fields=[];
  let pos=0;
  function add(name,dim,width,vertices) {
    const pair=ranges[name], method=mode&31;
    check712(Array.isArray(pair) && pair.length===2 && pair[0]===pos &&
      Number.isSafeInteger(pair[1]) && pair[1]>0 && pair[1]<=dst.length-pos &&
      methods712[name].includes(method));
    const length=pair[1], count=length/(width*dim);
    check712(Number.isInteger(count) && (name==='index'
      ? count%((method===QUAD || method===QUAD_Z)?6:3)===0
      : !vertices || vertices===count));
    fields.push({start:pos,end:pos+length,dim,width,method});
    pos+=length;
    mode>>>=5;
    return count;
  }
  if (finish) {
    const n=add('NORMAL',3,4);
    add('_MATID',2,2,n);
    if ('TEXCOORD_0' in ranges) add('TEXCOORD_0',2,4,n);
    else if ('COLOR_0' in ranges) add('COLOR_0',3,4,n);
  } else {
    const n=add('POSITION',3,4);
    add('index',1,n>65535?4:2);
  }
  check712(pos===dst.length && mode===0 && Object.keys(ranges).length===fields.length);
  return fields;
}

const byteOrder712=new Uint8Array(new Uint16Array([1]).buffer)[0]===1;
function unshuffle712(src,tmp,{width,dim,method}) {
  if (method===UNIT) {
    tmp.set(src);
    return;
  }
  const scalar=method===WORD || method===THREE_HALF || method===ZIG_WORD || method===TWELVE_WORD;
  const stride=scalar?4:dim*width;
  let from=0;
  if(byteOrder712&&src.length%stride===0){
   if(method===HALF||method===THREE_HALF||method===EIGHT_HALF||method===UNIT_HALF){
    if(!(src.byteOffset&1)){
      const half=new Uint16Array(src.buffer,src.byteOffset,src.length/2),out=new Uint16Array(tmp.buffer,0,half.length);
      const n=src.length/stride;
      if(stride===12){
        const a=n*2,b=n*3,c=n*4,e=n*5;
        for(let i=0,j=0;i<n;i++,j+=6){
          out[j]=half[i];out[j+1]=half[i+n];out[j+2]=half[i+a];
          out[j+3]=half[i+b];out[j+4]=half[i+c];out[j+5]=half[i+e];
        }
        return;
      }
      if(stride===8){
        for(let i=0,j=0;i<n;i++,j+=4){
          out[j]=half[i];out[j+1]=half[i+n];out[j+2]=half[i+2*n];out[j+3]=half[i+3*n];
        }
        return;
      }
      if(stride===4){
        for(let i=0,j=0;i<n;i++,j+=2){out[j]=half[i];out[j+1]=half[i+n];}
        return;
      }
    }
   }else if(stride===4){
    const n=src.length/4,a=2*n,b=3*n;
    const out=new Uint32Array(tmp.buffer,0,n);
    for(let i=0;i<n;i++)out[i]=src[i]|src[i+n]<<8|src[i+a]<<16|src[i+b]<<24;
    return;
   }else if(stride===12){
    const n=src.length/12;
    const out=new Uint32Array(tmp.buffer,0,n*3);
    for(let lane=0;lane<3;lane++){
      const off=lane*n*4;
      for(let i=off,j=lane;i<off+n;i++,j+=3)
       out[j]=src[i]|src[i+n]<<8|src[i+2*n]<<16|src[i+3*n]<<24;
    }
    return;
   }
  }
  if (method===HALF || method===THREE_HALF || method===EIGHT_HALF || method===UNIT_HALF) {
    for (let lane=0;lane<stride;lane+=2) {
      for (let i=lane;i<src.length;i+=stride) {
        tmp[i]=src[from++];
        tmp[i+1]=src[from++];
      }
    }
  } else {
    for (let lane=0;lane<stride;lane++) {
      for (let i=lane;i<src.length;i+=stride) tmp[i]=src[from++];
    }
  }
  check712(from===src.length);
}

function unzig712(x) {
  return (x>>>1)^-(x&1);
}

function deltas712(view,{start,end,width,dim,method}) {
  let rows=1;
  if (method===THREE_HALF || method===TRI) rows=3;
  else if (method===SIX) rows=6;
  else if (method===EIGHT_HALF) rows=8;
  else if (method===TWELVE_WORD) rows=12;
  const distance=rows*width*dim;
  const wide=width===4, zig=method===ZIG || method===ZIG_WORD;
  if(byteOrder712&&method===ZIG_WORD&&wide&&dim===3){
    const out=new Uint32Array(view.buffer,view.byteOffset,(end-start)/4);
    let x=0,y=0,z=0;
    for(let i=0;i<out.length;i+=3){
      x=(x+unzig712(out[i]))|0;y=(y+unzig712(out[i+1]))|0;z=(z+unzig712(out[i+2]))|0;
      out[i]=x;out[i+1]=y;out[i+2]=z;
    }
    return;
  }
  for (let pos=0;pos<end-start;pos+=width) {
    let x=wide?view.getUint32(pos,true):view.getUint16(pos,true);
    if (zig) x=unzig712(x);
    if (pos>=distance) {
      const prev=wide?view.getUint32(pos-distance,true):view.getUint16(pos-distance,true);
      x=method===XOR?x^prev:x+prev;
    }
    if (wide) view.setUint32(pos,x,true);
    else view.setUint16(pos,x,true);
  }
}

// Read one integer directly from its byte planes. All writes below wrap
// modulo 2^16 or 2^32, including when bitwise operations return signed words.
function planeWord712(src,i,n,wide) {
  let x=src[i]|(src[i+n]<<8);
  if (wide) x|=(src[i+n*2]<<16)|(src[i+n*3]<<24);
  return x;
}

function quads712(src,view,{width,method}) {
  const wide=width===4, zig=method===QUAD_Z;
  const n=src.length/(6*width), step=n*width;
  let a=0;
  for (let i=0,pos=0;i<n;i++,pos+=6*width) {
    const p0=planeWord712(src,i,n,wide);
    const p1=planeWord712(src,i+step,n,wide);
    const p2=planeWord712(src,i+step*2,n,wide);
    const p3=planeWord712(src,i+step*3,n,wide);
    const p4=planeWord712(src,i+step*4,n,wide);
    const p5=planeWord712(src,i+step*5,n,wide);
    a=(a+(zig?unzig712(p0):p0))>>>0;
    const db=zig?unzig712(p1):p1;
    const b=a+db;
    const c=b+(zig?unzig712(p2):p2);
    const d=a+(zig?unzig712(p3):p3);
    const e=c+(zig?unzig712(p4):p4);
    const f=e+(zig?unzig712(p5)-db:p5);
    if (wide) {
      view.setUint32(pos,a,true);
      view.setUint32(pos+4,b,true);
      view.setUint32(pos+8,c,true);
      view.setUint32(pos+12,d,true);
      view.setUint32(pos+16,e,true);
      view.setUint32(pos+20,f,true);
    } else {
      view.setUint16(pos,a,true);
      view.setUint16(pos+2,b,true);
      view.setUint16(pos+4,c,true);
      view.setUint16(pos+6,d,true);
      view.setUint16(pos+8,e,true);
      view.setUint16(pos+10,f,true);
    }
  }
}

// Convert a nonnegative IEEE-754 binary32 bit pattern to floor(x * 2^26).
// Tiny values, including subnormals, give zero only in this predictor.
// Their original words are retained unchanged.
function q26(mag) {
  const exp=mag>>>23;
  if (exp<=100) return 0;
  const mantissa=(mag&0x7fffff)|0x800000;
  return exp>=124?mantissa<<(exp-124):mantissa>>>(124-exp);
}

function prediction712(a,b) {
  const x=q26(a), y=q26(b);
  const t=Math.max(0,4503599627370496-x*x-y*y);
  // All values in the certificate are exact integers below 2^53.
  // No assumption about the platform's sqrt rounding is needed.
  let r=Math.floor(Math.sqrt(t)*0.25);
  if (!(r>=0 && r<=16777216 && 16*r*r<=t && 16*(r+1)*(r+1)>t)) {
    let lo=0,hi=16777217;
    while (hi-lo>1) {
      const mid=(lo+hi)>>>1;
      if (16*mid*mid<=t) lo=mid;
      else hi=mid;
    }
    r=lo;
  }
  return 0x3e800000+r;
}

function normals712(view,{start,end}) {
  for (let i=0;i<end-start;i+=12) {
    const u=view.getUint32(i,true),v=view.getUint32(i+4,true),tag=view.getUint32(i+8,true);
    const a=u&0x7fffffff,b=v&0x7fffffff,axis=(tag>>>1)&3,code=tag>>>3;
    check712(a<=0x3f800000 && b<=0x3f800000);
    let mag=0;
    if (axis===3) {
      check712((a|b|code)===0);
    } else {
      mag=prediction712(a,b)+unzig712(code);
      check712(mag>=0x3f000000 && mag<=0x40000000 && mag>=a && mag>=b);
    }
    const major=mag|(tag<<31);
    if (axis===0) {
      view.setUint32(i,major,true);
      view.setUint32(i+4,u,true);
      view.setUint32(i+8,v,true);
    } else if (axis===1) {
      view.setUint32(i+4,major,true);
      view.setUint32(i+8,v,true);
    } else {
      view.setUint32(i+8,major,true);
    }
  }
}

const tempCap712=2*1048576;
let tempStore712=null;
function byteTemp712(size){
  if(size>tempCap712)return new Uint8Array(size);
  if(!tempStore712||tempStore712.length<size)
   tempStore712=new Uint8Array(Math.min(tempCap712,Math.ceil(size/65536)*65536));
  return tempStore712;
}
export function unstrip712(dst,mode,info,id) {
  if (mode===0) return dst;
  const fields=layout712(dst,mode,info,id);
  // Validate the whole layout first. Normals, the only field with constrained
  // values, come first and are validated before the first write. Reuse one
  // temporary allocation the size of the largest transformed field.
  const size=fields.reduce((n,f)=>f.method===RAW?n:Math.max(n,f.end-f.start),0);
  const tmp=byteTemp712(size);
  const words=new DataView(tmp.buffer);
  for (const field of fields) {
    const m=field.method;
    if (m===RAW) continue;
    const src=dst.subarray(field.start,field.end);
    if (m===QUAD || m===QUAD_Z) {
      quads712(src,words,field);
    } else {
      unshuffle712(src,tmp,field);
      if (m>=UNIT) normals712(words,field);
      else if (m>=XOR) deltas712(words,field);
    }
    src.set(tmp.subarray(0,src.length));
  }
  return dst;
}
