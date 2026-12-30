import * as T from 'three';

// Consecutive ranges from the v7 exporter. These numbers only affect
// efficiency. Every bound is built from ALL vertices in the actual range.
const lengths={cam0:756,cam1:756,cam2:864,cedar:312,gold:702,willow:576,
  '岸坡低灌':336,'路边石砌花池和修剪绿篱':336};
function ranges(g,stride){
 const ix=g.index.array,p=g.attributes.position.array;
 const boxes=new Float32Array(ix.length/stride*6);
 for(let offset=0,k=0;offset<ix.length;offset+=stride){
  let l=Infinity,b=Infinity,n=Infinity,r=-Infinity,t=-Infinity,f=-Infinity;
  for(let j=offset;j<offset+stride;j++){
   const q=ix[j]*3,x=p[q],y=p[q+1],z=p[q+2];
   if(x<l)l=x;if(x>r)r=x;if(y<b)b=y;if(y>t)t=y;if(z<n)n=z;if(z>f)f=z;
  }
  boxes[k++]=(l+r)*.5;boxes[k++]=(b+t)*.5;boxes[k++]=(n+f)*.5;
  boxes[k++]=(r-l)*.5+.004;boxes[k++]=(t-b)*.5+.004;boxes[k++]=(f-n)*.5+.004;
 }
 return boxes;
}

// Three r169 indexed batching path, sharing the original vertex and
// element buffers. Neither a reordered index nor an LOD is generated.
function makeDraw(o,capacity){
 const mesh=new T.Mesh(o.geometry,o.material);
 mesh.matrixAutoUpdate=false;mesh.matrix.copy(o.matrix);
 mesh.receiveShadow=o.receiveShadow;mesh.castShadow=false;
 mesh.frustumCulled=false;mesh.visible=false;
 mesh.isBatchedMesh=true;mesh._multiDrawInstances=null;
 mesh._colorsTexture=null;mesh.colorTexture=null;
 mesh._matricesTexture=new T.DataTexture(o.instanceMatrix.array.slice(),4,o.count,T.RGBAFormat,T.FloatType);
 mesh._matricesTexture.needsUpdate=true;
 mesh._multiDrawStarts=new Int32Array(capacity);
 mesh._multiDrawCounts=new Int32Array(capacity);
 const rows=Math.ceil(capacity/256);
 const ids=new Uint32Array(rows*256);
 mesh._indirectTexture=new T.DataTexture(ids,256,rows,T.RedIntegerFormat,T.UnsignedIntType);
 o.parent.add(mesh);
 return mesh;
}
export function leafRanges(){
 const cache=new Map(),created=[],view=new T.Matrix4();
 let starts=new Int32Array(0),counts,ids;
 function setup(o){
  const g=o.geometry,stride=3*lengths[o.userData.source];
  if(!stride||!o.isInstancedMesh||!g.attributes.uv||g.index.count%stride||o.material.name!=='Canopy')return null;
  // Keep draws with independent per-instance data, subranges or
  // non-opaque sorting in their original InstancedMesh.
  if(!Number.isInteger(o.material.userData?.painterId712)||o.material.transparent||
     o.material.transmission>0||o.instanceColor||o.morphTexture||o.children.length||
     g.drawRange.start!==0||g.drawRange.count<g.index.count)return null;
  // Freeze the centre of the full instance set before any compaction.
  if(o.boundingSphere===null&&g.boundingSphere)o.computeBoundingSphere();
  if(!o.boundingSphere||!Number.isFinite(o.boundingSphere.radius)||o.boundingSphere.radius<0)return null;
  if(g.packet712&&g.packet712.leaf?.[0]!==stride)throw Error('枝叶分区的范围无效');
  if(!cache.has(g))cache.set(g,g.packet712?.boxes??ranges(g,stride));
  const boxes=cache.get(g),capacity=boxes.length/6*o.count;
  if(capacity>starts.length){starts=new Int32Array(capacity);counts=new Int32Array(capacity);ids=new Uint32Array(capacity);}
  const ms=[];
  for(let i=0;i<o.count;i++){
   const m=new T.Matrix4();o.getMatrixAt(i,m);
   ms.push(m.premultiply(o.matrixWorld));
  }
  return {stride,boxes,ms,capacity,draw:null};
 }
 function select(group,keep,nY,vp,depth,w,h,width,height,cell,budget=0){
  const {o,leaf}=group,{stride,boxes,ms,capacity}=leaf;
  const rawCount=boxes.length/6*nY,bytes=o.geometry.index.elementSize??o.geometry.index.array.BYTES_PER_ELEMENT;
  let run=0,shown=0;
  for(let indexY=0;indexY<nY;indexY++){
   const id=keep[indexY];
   const a=view.multiplyMatrices(vp,ms[id]).elements;
   const a0=a[0],a1=a[1],a3=a[3],a4=a[4],a5=a[5],a7=a[7],a8=a[8],a9=a[9],a11=a[11],a12=a[12],a13=a[13],a15=a[15];
   const e0=Math.abs(a0),e1=Math.abs(a1),e3=Math.abs(a3),e4=Math.abs(a4),e5=Math.abs(a5),e7=Math.abs(a7),e8=Math.abs(a8),e9=Math.abs(a9),e11=Math.abs(a11);
   let start=-1;
   for(let j=0;j<boxes.length;j+=6){
    const x=boxes[j],y=boxes[j+1],z=boxes[j+2],dx=boxes[j+3],dy=boxes[j+4],dz=boxes[j+5];
    const d=x*a3+y*a7+z*a11+a15,sz=dx*e3+dy*e7+dz*e11;
    const near=d-sz,far=d+sz;
    const u=x*a0+y*a4+z*a8+a12,ex=dx*e0+dy*e4+dz*e8;
    const v=x*a1+y*a5+z*a9+a13,ey=dx*e1+dy*e5+dz*e9;
    let show=far>=0&&Math.abs(u)<=far+ex&&Math.abs(v)<=far+ey;
    if(show&&depth&&near>1){
     // Conservative interval division. Negative numerators swap which
     // endpoint of the positive w interval gives the greatest quotient.
     const l=(u-ex)/(u<ex?near:far),r=(u+ex)/(u>-ex?near:far);
     const b=(v-ey)/(v<ey?near:far),t=(v+ey)/(v>-ey?near:far);
     const x0=Math.max(0,Math.floor(((l+1)*width*.5-1)/cell)),x1=Math.min(w-1,Math.floor(((r+1)*width*.5+1)/cell));
     const y0=Math.max(0,Math.floor(((b+1)*height*.5-1)/cell)),y1=Math.min(h-1,Math.floor(((t+1)*height*.5+1)/cell));
     const limit=near-.12-budget;
     show=false;
     outer:for(let row=y0*w,stop=y1*w;row<=stop;row+=w)for(let i=row+x0,end=row+x1;i<=end;i++)
       if(depth[i]>=limit){show=true;break outer;}
    }
    if(show){
     if(start<0)start=j;
    }else if(start>=0){
     // Keep the original order, down to individual index runs.
     starts[run]=start/6*stride*bytes;counts[run]=(j-start)/6*stride;ids[run++]=id;
     shown+=(j-start)/6;start=-1;
    }
   }
   if(start>=0){
    starts[run]=start/6*stride*bytes;counts[run]=(boxes.length-start)/6*stride;ids[run++]=id;
    shown+=(boxes.length-start)/6;
   }
  }
  if(shown>.83*rawCount)return 0;
  if(run){
   if(!leaf.draw){leaf.draw=makeDraw(o,capacity);created.push(leaf.draw);}
   const m=leaf.draw;
   // r169 sorts an InstancedMesh by the union sphere, then the source id.
   // Its geometry sphere is only a template and may be far from that union.
   m.boundingSphere=o.boundingSphere;m.sdzLeafOrder712=o.id;
   m.renderOrder=o.renderOrder;m.layers.mask=o.layers.mask;
   m.matrix.copy(o.matrix);m.matrixWorld.copy(o.matrixWorld);
   m.matrixWorldAutoUpdate=o.matrixWorldAutoUpdate;
   m._multiDrawStarts.set(starts.subarray(0,run));
   m._multiDrawCounts.set(counts.subarray(0,run));
   m._indirectTexture.image.data.set(ids.subarray(0,run));
   m._indirectTexture.needsUpdate=true;
   m._multiDrawCount=run;m.visible=true;
  }
  o.visible=false;
  return (rawCount-shown)*stride/3;
 }
 function dispose(){
  for(const m of created){m.removeFromParent();m._matricesTexture.dispose();m._indirectTexture.dispose();}
  cache.clear();created.length=0;
 }
 return {setup,select,dispose};
}
