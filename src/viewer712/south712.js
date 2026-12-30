// Plan coordinates (east, south, foot height). Same endpoints for guided and free walk tests.
export const floor712=[.155,3.788,7.528,11.268,15.008,18.748,22.488];
const H=floor712[5], T=floor712[6]+.017;
export function tower712(offset=0){
  const east=168.01+offset,west=163.216+offset,north=243.529+offset,south=245.946+offset;
  const points=[[east,241.17,.155],[east,north,.155]];
  for(let f=1;f<floor712.length;f++){
    const top=floor712[f],mid=(top+floor712[f-1])/2;
    points.push([west,north,mid],[west,south,mid],[east,south,top]);
    if(f<6)points.push([east,north,top]);
  }
  return points;
}
export function bend712(offset=0){
  const r=47.07+offset;
  return Array.from({length:65},(_,i)=>{
    const t=.405+1.105*i/64;
    return [205.25-r*Math.cos(t),187.55+r*Math.sin(t),.116];
  });
}
export function west712(offset=0){
  const y=258.985+offset;
  return [[162.58,y,15.008],[169.16,y,H],[189.27,y,H]];
}
export function east712(offset=0){
  const a=197.283+offset,b=198.752+offset,y=253.06+offset,m=(H+T)/2;
  const x=200.012+offset,l=248.8+offset,door=196.157+offset;
  const tail=197.21+offset,corner=254.506+offset;
  return [[189.27,258.985,H],[tail,258.985+offset,H],[tail,corner,H],[x,corner,H],[x,l,H],[a,l,H],[a,y,m],[b,y,m],
          [b,l,T],[door,l,T],[door,250.13+offset,T],[193,250.13+offset,T]];
}
export const southTours=[];
function add(id,title,ps,refs,aim) {
  const [x,y,z]=ps[0], [e,s,h]=ps[1];
  const length=ps.slice(1).reduce((d,[a,b,c],i)=>d+Math.hypot(a-ps[i][0],b-ps[i][1],c-ps[i][2]),0);
  const view={key:'south712_'+id,title,near712:true,evening:false,climb:true,walk73:true,
    kind:'实走导览 · '+Math.round(length)+' 米 · 线路推定',refs,eye:[x,y,z+1.675],
    aim:aim||[e,s,h+1.675-.11*Math.hypot(e-x,s-y)],lens:17};
  southTours.push({view,ps});
}
// Transfer from the split landing along an actual five/six-step flight.
// North and south openings have different landing heights.
export function printWing712(level=1,offset=0,short=false) {
  const x=161.378+offset, east=168.01+offset, h=level===1?4.89:8.374;
  const y=241.012+offset*0.7;
  const route=tower712(offset).slice(0,3+4*level);
  const m=route.at(-1)[2],w=route.at(-1)[0],b=244.407+offset;
  const approach=short ? [route.at(-1)] : [[170.02,y,.155],[east,y,.155],...route.slice(1)];
  return [...approach, [w,b,m],[x,b,m],[x,243.448,m],[x,241.195,h],
    [x,234.041+offset,h],[164.50+offset,234.041+offset,h],[164.50+offset,232.390,h]];
}
add('printshop','从弯道门厅到二楼油印室',printWing712(1),['两份存档','P235','2018 / 490'],[167.408,241.096,1.829]);
add('annex3','从玻璃梯间转到三楼低翼',printWing712(2,0,true),['P235','2018 / 490','两份存档'],[161.429,244.591,10.935]);
add('track','沿南弯步道看弧梁与横翼',bend712(),['P203','P235','2018 / 568'],[177.46,237.89,5.25]);
add('stairs','从玻璃梯厅一层走到七层',tower712(),['P235','两份存档']);
add('hall','五楼西梯经六楼会场至七楼东梯',[...west712(),...east712().slice(1)],['两份存档']);
add('aisle','从玻璃梯厅进入六楼会场',[[168.01,245.946,H],[168.01,251.3655,H],
  [189.27,251.3655,H],[189.27,256.808,H],[191.05,256.808,H+.526]],['两份存档']);

add('terrace','从三楼走廊到外挑平台',[[151.805,215.664,floor712[2]],[151.805,211.354,floor712[2]],[154.65,211.354,floor712[2]],[154.65,207.104,floor712[2]],[155.52,207.104,floor712[2]]],['P232','P235','V024']);
add('gate','从西侧入口走上跑道',[[159.98,201.26,.09],[163.484,201.26,.101],[165.088,201.26,.101]],['2018 / 490','P232']);

// P078 / P286. The floor is determined by the exported mesh at every step,
// including the half-height treads and the 90° landing. Coordinates in metres.
export function bleachers712(side=0) {
 const a=252.389+side*.21,b=197.575+side*.409,c=195.512+side*.212,d=252.157+side*.098,e=194.074+side*.344;
 return [[253.657,206.337,.134],[253.657,201.346,.134],[255.272,199.724,.134],
  [255.272,b,.134],[a,b,1.116],[a,c,1.116],[d,c,1.116],[d,e,1.116],[256.824,e,3.58],[256.824,190.72,3.58]];
}
export function bleacherFront712(side=0){
 const x=252.184+.12*side;
 return [[x,174.33,1.116],[x,192.102,1.116],[x,193.178,1.116],[x,195.465,1.116],
  [252.366,195.465,1.116],[252.366,197.591,1.116],[255.15,197.591,.134]];
}
add('bleachers','从篮球场沿南端短梯上看台',bleachers712(),['P078','P203','P286','P241'],[253.37,198.6,1.494]);
add('firstrow','沿看台首排走到球场',bleacherFront712(),['P078','P286','两份存档']);
// South gable, through the canopy and the actual new aperture into the 1F corridor.
add('eastwalk','从球场侧雨篷进东端一楼回廊',
 [[202.659,245.847,.037],[202.659,246.849,.155],[202.659,250.562,.155],[202.659,251.846,.048],
  [202.659,259.019,.048],[199.476,259.019,.048]],
 ['P203','P235','2018 / 490','门洞与转向推定'],[202.624,250.01,1.64]);

// Field side of the library. The stair profile is native geometry.
// At each turn, walk beyond the last nosing before moving across the landing.
export const libraryFloors=[.048,4.098,8.148,12.198,16.47];
export function libraryDoor712(level=0,offset=0) {
 const z=libraryFloors[level],y=160.16+offset;
 const tail=[[134.54,y,z],[135.927+offset,y,z]];
 return level===4 ? [[133.94,y,z],...tail] :
  [[124.5,156.02,z],[126.95,156.02,z],[134.54,156.02,z],...tail];
}
export function libraryFlight712(offset=0){
 const x=135.927+offset,w=137.193+offset,n=155.82+offset,s=160.16+offset;
 const ps=[[x,s,libraryFloors[0]]];
 for(let i=1;i<libraryFloors.length;i++){
  const h=libraryFloors[i],m=(libraryFloors[i-1]+h)*.5;
  ps.push([x,n,m],[w,n,m],[w,s,h],[x,s,h]);
 }
 return ps;
}
add('libeast','从四层教室的东梯口看窗外',
 [...libraryDoor712(3),...libraryFlight712().slice(-4),[134.21,160.16,16.47]],
 ['P109','P232','P349','背面梯口和屋面出入口推定'],[130.5,156.02,13.77]);
add('libclimb','沿图书馆东面玻璃折梯上楼',
 [...libraryFlight712(),[134.21,160.16,16.47]],['P109','P232','P349','门向及折梯尺寸推定'],
 [135.927,155.87,3.004]);
