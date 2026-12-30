import {packReturns712} from './glassreturns712.js';
import {wingRoomRows712} from './wing-bindings712.js';
// Independent of the display mesh. Bind the exported panes to each measured
// bank of luminaires. Apertures outside the bay, on another floor, facing
// a different axis or behind the opposite corridor must not light the desks.
function opening711(row,windows,axis){
  const [, ,centre,span,top]=row;
  const across=1-axis,half=span.map(v=>v*.5);
  const sides=[[],[]];
  for(const p of windows||[]){
   if(!p[5+across])continue;
   const h=p[2]-centre[2];
   if(h<.18||h>1.75||p[2]+p[4]>top+.26)continue;
   const pos=p[axis]-centre[axis],d=p[across]-centre[across];
   const u=Math.max(-half[axis]+.055,pos-p[3]*.5),v=Math.min(half[axis]-.055,pos+p[3]*.5);
   if(v-u<.31||Math.abs(Math.abs(d)-half[across])>1.27)continue;
   sides[+(d>0)].push({left:u,right:v,d:Math.abs(d),sill:h,height:p[4]});
  }
  const score=a=>a.reduce((t,b)=>t+(b.right-b.left)*b.height/(1+Math.abs(b.d-half[across])),0);
  const direction=score(sides[1])>=score(sides[0])?1:-1;
  const chosen=sides[+(direction>0)];
  if(!chosen.length)return null;
  const reach=Math.min(...chosen.map(p=>p.d));
  const panes=chosen.filter(p=>p.d-reach<.301).sort((a,b)=>a.left-b.left);
  return {centre,half,axis,direction,reach,panes,top};
}
export function bindRooms711(rooms,windows){
 const result=[];
 for(const row of wingRoomRows712(rooms,windows)){
  // The two classrooms at the east end have a gable window instead of
  // an intact window bay along the luminaires. Require an outward facing
  // pane adjacent to the end wall, not a second row across the corridor.
  const field=opening711(row,windows,row[5])||opening711(row,windows.filter(p=>{
    const d=p[row[5]]-row[2][row[5]];
    return p[5+row[5]]*d>0 && Math.abs(Math.abs(d)-row[3][row[5]]*.5)<.4;
  }),1-row[5]);
  if(field){
    if(row.bevel712)field.bevel712=true;
    result.push(field);
  }
 }
 return result;
}
export function putRooms711(table,materials,rooms,windows){
 const fields=bindRooms711(rooms,windows);
 const nx=80,ny=96,nz=9,pitch=2.9,start=[0,60,-2];
 const cells=new Map(),meta=[],links=[];
 const idx=(val,axis)=>Math.max(0,Math.min([nx,ny,nz][axis]-1,Math.floor((val-start[axis])/pitch)));
 const first=nx*ny*nz;
 const pack=(...a)=>meta.push(...a);
 const rear=packReturns712(fields,windows,first+meta.length/4,pack);
 for(const room of fields){
  const {centre:c,half:h,axis,direction,reach,panes,top}=room;
  const key=first+meta.length/4;
  pack(c[0],c[1],c[2],top,h[0],h[1],axis,direction,reach,panes.length,rear.get(room)||0,rear.has(room)?712:room.bevel712?-712:0);
  for(const p of panes)pack(p.left,p.right,p.sill,p.sill+p.height);
  for(let z=idx(c[2]-.06,2);z<=idx(top+.03,2);z++)
   for(let y=idx(c[1]-h[1]-.03,1);y<=idx(c[1]+h[1]+.03,1);y++)
    for(let x=idx(c[0]-h[0]-.03,0);x<=idx(c[0]+h[0]+.03,0);x++){
     const index=x+nx*(y+ny*z);
     if(!cells.has(index))cells.set(index,[]);
     cells.get(index).push(key);
    }
 }
 const grid=new Float32Array(first*4);
 for(const [cell,a] of cells){
  grid[cell*4]=first+meta.length/4+links.length/4;
  grid[cell*4+1]=a.length;
  for(const id of a)links.push(id);
  while(links.length%4)links.push(0);
 }
 const n=table.length+grid.length+meta.length+links.length;
 const data=new Float32Array(Math.ceil(n/1024)*1024);
 data.set(table);data.set(grid,table.length);data.set(meta,table.length+grid.length);
 data.set(links,table.length+grid.length+meta.length);
 return {data,offset:table.length/4,rooms:fields.length,windowCount:fields.reduce((t,f)=>t+f.panes.length,0)};
}
