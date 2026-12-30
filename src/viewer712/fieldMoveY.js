// Re-site five source parts in plan metres. They retain every vertex,
// material, index and bevel. The verified source file remains immutable.
export function fieldPositionsY(id,a,cover=false){
 let hit=0;
 if(id===145){
  for(let i=2;i<a.length;i+=3){
   const y=a[i]+213;
   let py=y<140?132.5+(y-60)*66.5/71:y<190?y-71.3:y-131;
   const h=a[i-1];
   if((Math.abs(h-.11)<.001||Math.abs(h-1.3)<.001)&&(y<140||y>190)){
    const q=y<140?60:191,center=q+Math.round((y-q)/2.5)*2.5;
    py=(y<140?132.5:60)+(center-q)*(y<140?66.5/70:8/7.5)+(y-center);
   }
   a[i]=py-213;
   hit++;
  }
 }else if(id===148||id===149){
  // This owner stores native plan coordinates, unlike the centred rail group.
  // The board, rear brackets and bolt heads move as a single rigid assembly.
  for(let i=2;i<a.length;i+=3){
   if(a[i]>127&&a[i]<128){a[i]-=3.37;hit++;}
  }
  if(hit!==(id===148?(cover?8:24):288))throw Error('西侧栏牌坐标不符 '+id+'/'+hit);
  return;
 }else if(id===72||id===73){
  const wall=id===72;
  const x0=wall?-3:-3.19,x1=wall?7:-.81;
  const y0=wall?-157:-157.45,y1=wall?-149:-150.55;
  const h0=wall?.1:2.12,h1=wall?4.06:3.38;
  for(let i=0;i<a.length;i+=3){
   const x=a[i],h=a[i+1],y=a[i+2];
   if(y<y0-.006||y>y1+.006||x<x0-.006||x>x1+.006)continue;
   if(Math.min(Math.abs(x-x0),Math.abs(x-x1))>.006||
      Math.min(Math.abs(h-h0),Math.abs(h-h1))>.006||
      Math.min(Math.abs(y-y0),Math.abs(y-y1))>.006)continue;
   if(wall){if(y>-153)a[i+2]=y-7.8;}
   else {a[i]=x+(x<-2?.26:-2.06);if(y<-155)a[i+2]=y+1.15;}
   hit++;
  }
 }else return;
 if(hit!==(id===145?(cover?1248:14952):(cover?24:384)))throw Error('北苑位置校验失败 '+id+'/'+hit);
}

// A verified run of adjacent basis segments is packed without padding.
// A 16-bit index tail can put the next float stream on a two-byte boundary.
// Never pad, reorder or reinterpret a neighbouring segment.
export function fieldBasisY(slot,buffer,offset,bytes){
 if(bytes%12||offset<0||offset+bytes>buffer.byteLength)throw Error('场地坐标范围错误');
 if(!(offset&3)){
  fieldPositionsY(slot,new Float32Array(buffer,offset,bytes/4));
 }else{
  const source=new Uint8Array(buffer,offset,bytes);
  const aligned=source.slice();
  fieldPositionsY(slot,new Float32Array(aligned.buffer));
  source.set(aligned);
  try{aligned.buffer.transfer?.(0);}catch{}
 }
}
