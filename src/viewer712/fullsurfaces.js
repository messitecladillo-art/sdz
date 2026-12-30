// surface-perf/712:dark+fold+foot+plane+trim
import {returnOpening712} from './glassreturns712.js';
import {wingLightBounds712} from './wing-bindings712.js';
import {putRooms711} from './aperture711.js';
import * as THREE from 'three';

// Drop-in V7 path, same WebGL2 and Three r169 interface as fullsurfaces.js.
// No geometry, visibility, depth format, MSAA or AO settings change.

// Blender V7 exports scene-wide material indices. A single lookup keeps every
// original pigment, BSDF and finish even when one primitive spans many rooms.
// Counts, dimensions, seed units and ramp positions follow the .blend scripts.
const leaf = {
  香樟:['233d21','809450'], 法桐:['354421','a1a255'], 银杏:['83903c','e0b63a'],
  垂柳:['435e2c','a1ac5e'], 雪松:['1c3730','64816e'], 绿篱:['243a22','668044'],
  落叶:['976528','dfad42']
};
const bark = {
  香樟:['564d3e','78705a','918875'], 法桐:['6d6c56','8b8770','c4b797'],
  银杏:['504936','73634d','968671'], 垂柳:['474335','665b46','8e8167'],
  雪松:['534c41','6e6555','8e846f'], 绿篱:['493f31','675842','81705a']
};
const pebbleColors = {
  ash:[[.12,.126,.099],[.56,.545,.472]], light:[[.27,.263,.223],[.63,.609,.524]],
  edge:[[.122,.123,.097],[.40,.390,.332]], mortar:[[.104,.113,.084],[.227,.225,.182]],
  bank:[[.194,.176,.125],[.624,.563,.422]], bank2:[[.185,.18,.139],[.558,.513,.386]],
  wet:[[.052,.069,.04],[.39,.375,.275]], agedcap:[[.102,.122,.072],[.518,.503,.413]],
  script:[[.027,.034,.025],[.114,.125,.083]], engrave:[[.15,.149,.128],[.314,.303,.264]]
};
// Tile width, course height and half joint in metres from each _cladding call.
const tiles = {
  '成达露台·米黄竖条砖':[.055,.214,.0022], '成达露台·白釉内墙砖':[.269,.279,.00178],
  '成达·露台风化瓷砖':[.212,.214,.0032], '成达·廊内浅瓷砖':[.206,.209,.0018],
  '成达·内院淡赭条砖':[.067,.197,.0021], '成达·梯间小白砖':[.203,.203,.0014],
  '中廊梯口·釉面砖':[.22,.30,.0025], '教学平台·乳白墙裙':[.221,.298,.0025],
  '西廊·细釉砖':[.103,.103,.0026], '西廊·灰蓝色砖':[.103,.103,.0026],
  '西廊·釉面勒脚':[.101,.101,.0022], '大成·背光走廊釉砖':[.199,.299,.0028],
  '大成·蓝灰小砖':[.098,.098,.002], '大成·四层白釉砖':[.22,.30,.0025],
  '大成·浅灰外墙方砖':[.098,.098,.002], '大成·浅蓝腰线':[.098,.098,.002],
  '大成·象牙小砖':[.10,.10,.0022], '大成·蓝灰釉面小砖':[.10,.10,.0023],
  '大成·雨后花岗石':[4.45/6,4.45/6,.0026], '宿舍·方砖花池':[.139,.14,.004],
  '宿舍·米色地砖':[.6,.6,.0024], '宿舍·石阶踏面':[.762,.33,.002],
  '小院·pink':[.079,.079,.0019], '小院·tile':[.078,.078,.0019],
  '小院·blue':[.078,.078,.0019], '小院·paving':[.395,.395,.0028],
  '馆前廊·蓝灰小方砖':[.105,.105,.003], '馆前廊·横带灰板':[4.689,.413,.004],
  '外廊·乳白方砖':[.104,.104,.002], '外廊·雾蓝瓷砖':[.103,.103,.002],
  '外廊·石板路':[.742,.742,.0031], 'V7来秀·米白墙裙':[.231,.316,.0025],
  'V7来秀·浅蓝小砖':[.099,.099,.0018], '文昌·内墙釉砖':[.30,.30,.002],
  '文昌苑·小院蓝砖':[.11,.11,.002]
};
const finishes = {雨后柏油:1,青石铺装:2,水洗面砖:3,釉面小方砖:4,成达楼竖条釉砖:5,
  池岸湖石:6,林地:7,旧木:8,天然石材:9,glass:10};
const pitches = {红色塑胶面层:7.6,球场绿色面层:2.8,球场蓝色缓冲带:4.8,外围青绿塑胶:4.4,天然草坪斑驳:.245};
const brickColors = {
  tiles:[[.118,.118,.0036],'c9c7bf','cfccc4','777c77'],
  grid:[[.286,.286,.008],'c2b9a9','d5ccbb','736d62'],
  oldbrick:[[.367,.127,.005],'837c72','60564a','4b473e']
};
const color = hex => new THREE.Color('#'+hex).toArray();

const dusk79={value:0},cloud712={value:0};
export function setDusk79(evening,overcast=false){dusk79.value=Number(evening);cloud712.value=Number(overcast);}
function surfaceTable(materials,rooms711,windows711) {
  const rows=8, width=256, height=Math.ceil(materials.length/width)*rows;
  const data=new Float32Array(width*height*4);
  materials.forEach((m,i)=>{
    const put=(r,a)=>data.set(a,((i>>8)*rows*width+(i&255)+r*width)*4);
    const name=(m.name||'').replace(/\s/g,'').replace(/^教室·/,'').replace(/\.\d{3}$/,'');
    const key=name.split('·').pop(), nodes=(m.nodes||[]).join(' ');
    let kind=finishes[m.role] || 0, coat=m.coat||0, cr=m.coatRough??.03, thin=0;
    let param=[0,0,0,0], a=[0,0,0], b=[0,0,0], c=[0,0,0];
    if (!kind) for (const [k,value] of Object.entries(finishes)) {
      if(nodes.includes('材质库 · '+k)) kind=value;
    }
    if(m.tile==='vertical'||nodes.includes('成达楼竖条釉砖')) kind=5;
    else if(m.tile==='square'||nodes.includes('釉面小方砖')) kind=4;
    if(kind===4||kind===5) {coat=.145;cr=.291;}
    if(!kind) {
      if(tiles[name]) {kind=11;param=tiles[name];}
      else if(/拼接人造草坪|短绒草毯/.test(name)) kind=12;
      else if(name!=='水磨石分色线'&&/水磨石|乳白预制方台|斑点花岗石|磨石子踏步|磨石颗粒|花岗岩踏步|浅灰磨石地坪/.test(name)) kind=13;
      else if(name.startsWith('园林写实·')) {
        const species=key.replace(/(树皮|叶)$/,'');
        if (key.endsWith('树皮')&&bark[species]) {
          kind=14;[a,b,c]=bark[species].map(color);param=[+(species==='法桐'),...color('a49c7f')];
        } else if(key.endsWith('叶')&&leaf[species]) {
          kind=15;[a,b]=leaf[species].map(color);thin=.30;
        }
      } else if(name.startsWith('文昌实拍七·')&&/^(wood|honey|chair|walnut|skin)$/.test(key)) {
        kind=16;param=/wood|honey/.test(key)?[18,2,28]:[25,25,2];
      } else if(name.startsWith('成达楼门厅·')&&/香槟石墙|米色柱面|大堂磨石地坪|浮雕红棕石底/.test(key)) {
        kind=17;param=key==='浮雕红棕石底'?[24,.36]:key==='大堂磨石地坪'?[165,.35]:[3.4,.095];
        coat=.11;cr=.235;
      } else if(name==='宿舍·雨后水泥') kind=18;
      else if(name==='实拍门厅·lino'||name==='梯间对照·stone') {
        kind=19;const lino=key==='lino';param=lino?[196,.27,.71]:[235,.34,.66];
        a=lino?[.116,.099,.085]:[.111,.103,.098]; b=lino?[.61,.584,.514]:[.615,.599,.56];
      } else if(name.startsWith('体育区实拍·')&&pitches[key]) {
        kind=20;param=[pitches[key]];
        // Only the two active football surfaces carry a role. The original
        // unsuffixed slot and the separate .003 athletics islands stay at 0.
        if(key==='天然草坪斑驳')param.push(m.name.endsWith('.001')?1:m.name.endsWith('.002')?2:0);
        if(key==='天然草坪斑驳'&&m.name.endsWith('.003'))param[2]=3;
      }
      else if(name.startsWith('砚池复原·')&&pebbleColors[key]) {kind=21;[a,b]=pebbleColors[key];}
      else if(name.startsWith('砚池复原·')&&/^(leaf|reed)2?$/.test(key)) thin=.32;
      else if(name.startsWith('校史与纪念庭·')&&/^(bronze|patina|maroon|edge)$/.test(key)) {
        kind=22;param=/bronze|patina/.test(key)?[141,.0026]:[169,.00044];
      } else if(name.startsWith('外梯写生·')) {
        if(/^(rim|tile)$/.test(key)) kind=23;
        if(/^(stone|step|asphalt)$/.test(key)) {kind=24;param=[key==='asphalt'?28:92];}
        if(/^(glass|dusk)$/.test(key)){coat=.68;cr=.13;}
      } else if(name.startsWith('体育馆内·')&&/^(plank|board)$/.test(key)) {
        kind=25;param=key==='plank'?[1.72,.095,.0017,.49]:[.31,.31,.0045,0];
        [a,b,c]=key==='plank'?[[.89,.693,.372],[.657,.446,.206],[.24,.112,.063]]:
          [[.72,.68,.60],[.66,.64,.58],[.95,.92,.88]];
      } else if(name.startsWith('水巷与车院·')&&brickColors[key]) {
        kind=key==='grid'?26:27;
        const [dim,...rgb]=brickColors[key];param=[...dim,key==='oldbrick'?.5:0];[a,b,c]=rgb.map(color);
      } else if(name==='水巷与车院·water') {kind=28;coat=.48;cr=.087;}
      else if(/卵石折枝花心|白卵石与深色拼花/.test(name)) {
        kind=29;param=name.startsWith('环青桥')?[-52.35,-33.22,1]:[-84.50,-62.50,0];
      }
    }
    if(/^712横翼(雾蓝|珠白|银灰)方砖$/.test(name)) {
      kind=4;param=[.100,.110,.00228,712];coat=.132;cr=.255;
      a=color(name.includes('珠白')?'646b69':name.includes('雾蓝')?'4f595d':'606b71');
    }
    // 08..15 also occur on the straight return. A signed distance test
    // below selects only the real arc tiles and leaves that return intact.
    if(/^712弧廊外釉(0[0-9]|1[0-5])$/.test(name))param=[0,0,712,-712];
    if(/^体育区实拍·直道[白黄]漆$|^712直道(褪黄|蓝灰)短记$/.test(name)){
      kind=20;param=[7.6,0,1];coat=.022;cr=.645;
    }
    if(name.startsWith('浮床·菖蒲叶色'))thin=.32;
    // Physical grains and light transmission for the new materials. These are
    // full 3D blades and stone wedges, independent of the camera position.
    if(/^712南弯道板/.test(name)){kind=24;param=[97];}
    if(name==='712南弯土被'||name==='712南弯树盘土'||name==='712南弯浅腐叶'){kind=24;param=[36];}
    if(name==='712南弯沥青栅道'||name==='712混凝土边'||name==='712硅灰勒脚'){kind=24;param=[56];}
    if(/^712南弯草芽|^712棕丝叶面0[0-8]/.test(name))thin=.325;
    if(/^田径场·南弧草叶(?:\.00[1-3])?$/.test((m.name||'').replace(/\s/g,'')))param[3]=-713;
    if(name==='712南弯树干刷白'){kind=24;param=[19];}
    if(name.startsWith('屋面卷材·'))kind=30;
    if(name==='成达露台·南侧排窗蓝灰玻璃')coat=.38;
    if(name.startsWith('712会场北面褶帘'))param[3]=713;
    if(name.startsWith('顶廊·')){coat=.39;cr=.117;}
    put(0,[kind,m.rough??.5,m.metal??0,m.trans??(kind===10?1:0)]);
    const glow=/荧光管/.test(name)&&m.emit>0?[1.288,.946,.663]:m.glow||[0,0,0];
    // Flag the diffuser and new fixture lamps per material, including merged meshes.
    const lamp=name.startsWith('夜景79')?12:name==='Bridge79/opal'?8:name==='图书馆·阅览灯片'?1.35:0;
    put(1,[...glow.slice(0,3),lamp?-m.emit*lamp:m.emit||0]);
    put(2,param);put(3,a);put(4,b);put(5,c);
    const profiles={砂磨石材:1,木作:2,细拉丝:3,釉面:4,粉刷:5,压纹地面:6,镀膜玻璃:7,织物:8,烤漆:9,黑板:10};
    const profile=profiles[m.surface78]||profiles[m.surface76]||0;
    if(profile===7 && (m.trans??0)===0){coat=Math.max(coat,.39);cr=.12;}
    if(profile===1||profile===2||profile===4){coat=Math.max(coat,.11);cr=.22;}
    if(profile===9){coat=Math.max(coat,.16);cr=m.coatRough??.255;}
    const ior=Number.isFinite(m.ior)&&m.ior>1?m.ior:(kind===10?1.52:1.5);
    put(6,[coat,cr,thin,ior]);
    const layers79={'沿水石刻': 1, '林下卵石': 2, '砖面水痕': 3, '清漆木理': 4, '石面潮斑': 5, '墙粉颗粒': 6, '手触金属': 7, '路面骨料': 8};
    put(7,[...(m.rgb?.slice(0,3)||[1,1,1]),profile+32*(layers79[m.surface79]||0)+512*({ply:1,upright:2,hide:3,ink:4,alloy:5,boot:6,paper:7,enamel:8}[m.surface710]||0)+8192*({board:1,slate:2,powder:3,copper:4,nickel:5,reed:6,marble:7,cotton:8,brick:9,lacquer:10,paperwhite:11,watermark:12,blade:13}[m.surface711]||0)]);
  });
  const gallery711=putRooms711(data,materials,rooms711,windows711);
  const t=new THREE.DataTexture(gallery711.data,width,gallery711.data.length/(4*width),THREE.RGBAFormat,THREE.FloatType);
  t.userData={offset711:gallery711.offset,rooms:gallery711.rooms,windows:gallery711.windowCount};
  Object.assign(globalThis.document?.getElementById("view")?.dataset||{},{litRooms711:gallery711.rooms,litWindows711:gallery711.windowCount});
  t.name='V7 · Blender surface parameters';t.needsUpdate=true;
  return t;
}


// Survey rectangles from classrooms.BLOCKS. Reconstruct classroom partition
// positions from the centres of the lamps themselves, including the shifts
// of partitions to clear individual windows. Coordinates here are Three Y-up.
const classroomBlocks=[
  [111.04,213.27,59.55,9.04,5,3.84], [59.4,217.4,37.6,19.3,5,3.76],
  [72.6,177.67,58.2,9.34,5,3.84], [48.9,196,9.3,23.8,5,3.84],
  [124.45,155.1,29.2,30.2,4,4.05], [123,95,32,10,5,3.7],
  [123.1,121.5,32.4,11.65,5,3.7], [155.6,232.4,9.35,38,5,3.74],
  [177.6,253.9,47.7,12.1,5,3.74]
];
function classroomBounds(lights) {
  const areas=new Map(),rooms=lights.filter(l=>/教室.*4000/.test(l.name));
  for(const [east,south,w,d,levels,h] of classroomBlocks){
    const axis=w>=d?0:2, across=2-axis;
    const mid=axis===0?east-150:south-213, center=axis===0?213-south:east-150;
    const half=Math.min(w,d)*.5-.19, count=Math.round(Math.max(w,d)/8);
    const span=(Math.max(w,d)-.38)/count,low=mid-span*count*.5;
    const rows=half>7.31?[[-half,-.99],[.99,half]]:[[-half+1.44,half]];
    for(const [v0,v1] of rows) {
      const cross=(center+(v0+v1)*.5)*(axis===0?-1:1),side=(v1-v0)*.5;
      const matches=rooms.filter(({pos:p})=>Math.abs(p[across]-cross)<.76&&
        Math.abs(p[axis]-mid)<span*count*.5&&p[1]<h*levels&&
        Math.abs((p[1]+.432)/h-Math.round((p[1]+.432)/h))<.012);
      let left=low;
      for(let j=0;j<count;j++) {
        const range=matches.filter(l=>Math.floor((l.pos[axis]-low)/span)===j);
        let right=low+(j+1)*span;
        if(range.length&&j<count-1) {
          const boundary=2*range[0].pos[axis]-left;
          if(Math.abs(boundary-right)<1.02)right=boundary;
        }
        for(const l of range) {
          const y=l.pos[1]+.48-h-.035;
          const roomAxis=l.pos[across],halfRow=side+Math.abs(roomAxis-cross);
          areas.set(l,axis===0?[left,y,roomAxis-halfRow,right,l.pos[1],roomAxis+halfRow]:
            [roomAxis-halfRow,y,left,roomAxis+halfRow,l.pos[1],right]);
        }
        left=right;
      }
    }
  }
  return wingLightBounds712(areas,lights);
}

function actualFloor(l,terrain) {
  const [x,y,z]=l.pos;
  const back=/体育馆|比赛场|泳池/.test(l.name)&&y>6?Math.min(9,y):3.18;
  const hint=y-back, samples=[];
  if(terrain?.heightAt) {
    for(const [i,j] of [[0,0],[-1,0],[1,0],[0,1],[0,-1],[1,1],[-1,-1],[-1,1],[1,-1]]) {
      const floor=terrain.heightAt(x+i*1.17,z+j*1.17,hint);
      if(Number.isFinite(floor)&&floor<y-1.72&&floor>hint-1.65)samples.push(floor);
    }
  }
  // A median avoids choosing a chair seat, a stair nosing, or a flower bed.
  if(samples.length)return samples.sort((a,b)=>a-b)[samples.length>>1]-.04;
  return Math.abs(hint)<.7?-.08:hint-.24;
}

function areaClusters(source,terrain,intensity) {
  const lights=(source||[]).filter(l=>l.type==='AREA'&&l.energy>0);
  if(!lights.length||intensity===0)return null;
  const rooms=classroomBounds(lights),fields=[];
  // Blender keeps a detached set of reference interiors kilometres away.
  // Use separate coordinate ranges for its emitters and the surveyed campus.
  const grids=[0,1].map(()=>({lo:[Infinity,Infinity,Infinity],hi:[-Infinity,-Infinity,-Infinity],count:0}));
  const pi=Math.PI;
  for(const l of lights) {
    const [x,y,z]=l.pos, disk=l.shape==='DISK'||l.shape==='ELLIPSE';
    const w=Math.max(l.size,.001), d=Math.max((l.shape==='DISK'||l.shape==='SQUARE')?w:l.sizeY||w,.001);
    const axis=new THREE.Vector3().fromArray(l.toward).normalize();
    const u=new THREE.Vector3().fromArray(l.matrix,0).normalize().multiplyScalar(w*.5);
    const v=new THREE.Vector3().crossVectors(axis,u).normalize().multiplyScalar(d*.5);
    const bounds=rooms.get(l) || (() => {
      const floor=l.name.startsWith('夜景79')?
        (/南门/.test(l.name)?-.10:/阅览/.test(l.name)?y-3.75:/檐灯/.test(l.name)?6.98:-1.39):
        actualFloor(l,terrain);
      const strip79=l.name.startsWith('夜景79')&&floor===-1.39;
      const penumbra=strip79?6.4:Math.min(5,Math.max(1.8,(y-floor)*1.1));
      const rx=Math.abs(u.x)+Math.abs(v.x)+penumbra;
      const rz=Math.abs(u.z)+Math.abs(v.z)+penumbra;
      const ry=Math.abs(u.y)+Math.abs(v.y);
      return [x-rx,floor,z-rz,x+rx,y+ry+(strip79?4.8:axis.y>-.95?penumbra:0),z+rz];
    })();
    const grid=grids[+(Math.abs(x)>400||y< -30||Math.abs(z)>450)],{lo,hi}=grid;
    grid.count++;
    for(let j=0;j<3;j++){lo[j]=Math.min(lo[j],bounds[j]);hi[j]=Math.max(hi[j],bounds[j+3]);}
    const color=/教室.*4000/.test(l.name)&&l.color.every(k=>k===1)?[1.414,.924,.534]:l.color;
    const radiance=l.energy/(pi*w*d*(disk?pi/4:1));
    fields.push({bounds,grid,values:[x,y,z,Math.cos((l.spread||pi)*.5),
      ...axis.toArray(),bounds[1], ...u.toArray(),bounds[4], ...v.toArray(),+disk,
      ...color.map((c,i)=>c*radiance*(i===0&&l.name.startsWith('夜景79')?-1:1)),rooms.has(l)?.085:Math.min(1.45,Math.max(.35,.28*(y-bounds[1]))),
      bounds[0],bounds[2],bounds[3],bounds[5]]});
  }
  // Packed CSR grid. Keep every light ID even in heavily overlapping clusters.
  // The largest table occupies 8 MiB, plus at most 6 MiB during construction.
  let pitch=2,cells,refs;
  for(;;) {
    cells=0;refs=0;
    for(const grid of grids) {
      if(!grid.count){grid.lo=[0,0,0];grid.hi=[0,0,0];}
      const dims=grid.dims=grid.hi.map((v,i)=>1+Math.floor((v-grid.lo[i])/pitch));
      grid.start=cells;
      cells+=dims[0]*dims[1]*dims[2];
    }
    for(const f of fields) {
      const b=f.box=f.bounds.map((v,i)=>Math.floor((v-f.grid.lo[i%3])/pitch));
      refs+=(1+b[3]-b[0])*(1+b[4]-b[1])*(1+b[5]-b[2]);
    }
    if(cells<=1572864&&cells+1+refs+fields.length*24<=2097152)break;
    if(!Number.isFinite(cells+refs)||pitch>512)throw new Error('面灯坐标或范围无效');
    pitch*=1.25;
  }
  const start=fields.length*24, indices=start+cells+1;
  const width=1024,height=Math.ceil((indices+refs)/(width*4));
  const data=new Float32Array(width*height*4), ptr=new Uint32Array(cells+1);
  function visit(callback) {
    for(let id=0;id<fields.length;id++) {
      const [x0,y0,z0,x1,y1,z1]=fields[id].box;
      const grid=fields[id].grid,dims=grid.dims;
      for(let z=z0;z<=z1;z++) for(let y=y0;y<=y1;y++) {
        const row=grid.start+(z*dims[1]+y)*dims[0];
        for(let x=x0;x<=x1;x++)callback(row+x,id);
      }
    }
  }
  fields.forEach((f,i)=>data.set(f.values,24*i));
  visit(i=>ptr[i]++);
  for(let i=0,k=indices;i<=cells;i++){k+=ptr[i];ptr[i]=k;}
  visit((i,id)=>{data[--ptr[i]]=id;});
  // Zero = empty, negative = -(single light ID+1). Positive entries
  // contain (count,offset) in a single exactly representable float32 integer.
  // Both lists and iteration order are untouched. On larger inputs keep CSR.
  const bits=Math.max(1,Math.ceil(Math.log2(refs+1))), scale=2**bits;
  let peak=0;
  for(let i=0;i<cells;i++)peak=Math.max(peak,ptr[i+1]-ptr[i]);
  const packed=peak*scale+refs<16777216;
  if(packed) {
    for(let i=0;i<cells;i++){
      const first=ptr[i],count=ptr[i+1]-first;
      data[start+i]=!count?0:count===1?-1-data[first]:count*scale+first-indices;
    }
  } else data.set(ptr,start);
  const texture=new THREE.DataTexture(data,width,height,THREE.RGBAFormat,THREE.FloatType);
  texture.name='V7 · Blender area lights';texture.needsUpdate=true;
  return {texture,packed,bits,indices,count:lights.length,onsite:grids[0].count,rooms:rooms.size,uniforms:{
    sdzAreas:{value:texture}, sdzAreaPower:{value:intensity},
    sdzOriginStep:{value:new THREE.Vector4(...grids[0].lo,1/pitch)},
    sdzGrid:{value:new THREE.Vector4(...grids[0].dims,start)},
    sdzAnnexStep:{value:new THREE.Vector4(...grids[1].lo,1/pitch)},
    sdzAnnexGrid:{value:new THREE.Vector4(...grids[1].dims,start+grids[1].start)}
  }};
}

const areaHeader= /* glsl */`
uniform highp sampler2D sdzAreas;
uniform vec4 sdzOriginStep;
uniform vec4 sdzGrid;
uniform vec4 sdzAnnexStep;
uniform vec4 sdzAnnexGrid;
uniform float sdzAreaPower;
vec4 sdzLightData(int i) {
  return texelFetch(sdzAreas,ivec2(i&1023,i>>10),0);
}
int sdzIndex(int i) {return int(sdzLightData(i>>2)[i&3]);}
vec3 sdzEdge(vec3 p,vec3 q) {
  vec3 edge=cross(p,q);
  float sine=max(1.e-10,length(edge));
  return edge*(atan(sine,dot(p,q))/sine);
}
// Integrate the area light's projected solid angle, avoiding point-source
// singularities at close range. Each edge contributes a great-circle arc.
vec3 sdzSolidAngle(vec3 d,vec3 u,vec3 v,bool disk) {
  vec3 solid=vec3(0.);
  if(disk) {
    vec2 dir=vec2(1.013001,0.);
    vec3 prev=normalize(d+dir.x*u);
    for(int j=0;j<16;j++) {
      dir=mat2(.92387953,-.38268343,.38268343,.92387953)*dir;
      vec3 nextDir=normalize(d+dir.x*u+dir.y*v);
      solid+=sdzEdge(prev,nextDir);
      prev=nextDir;
    }
  } else {
    vec3 a=normalize(d-u-v),b=normalize(d-u+v);
    vec3 c=normalize(d+u+v),e=normalize(d+u-v);
    solid=sdzEdge(a,b)+sdzEdge(b,c)+sdzEdge(c,e)+sdzEdge(e,a);
  }
  return .5*solid;
}
// Place in areaHeader after sdzSolidAngle. Plan P=(east,south,height).
// Measured model geometry in eastface712.canopy/shell, in metres.
// Neither the camera nor a screen cutout enters this visibility calculation.
#define SDZ_EAST_EAVE_712
bool sdzEastNear712(vec3 w) {
  // Broad phase includes the entire penumbra, with a zero-weight margin.
  return w.x>51.40 && w.x<54.75 && w.y< -33.0 && w.y> -47.86 &&
         w.z> -.03 && w.z<3.79;
}
float sdzEastWeight712(vec3 p) {
  // Blend across the actual wall thickness, across the side door to the
  // older cross-corridor, and into the open court under the two free edges.
  float hall=smoothstep(250.90,251.128,p.y);
  float blur=.12+.23*clamp(2.337-p.z,0.,2.337);
  float roof=smoothstep(201.842,201.998,p.x)*smoothstep(-blur,.067,204.06-p.x)
            *smoothstep(-blur,.067,p.y-246.69)*(1.-smoothstep(2.337,2.362,p.z));
  float turn=smoothstep(258.40,258.54,p.y)*(1.-smoothstep(259.56,259.70,p.y))
            *(1.-smoothstep(2.20,2.436,p.z))*(1.-smoothstep(201.41,202.52,p.x));
  float room=smoothstep(201.409,201.450,p.x)*(1.-smoothstep(203.514,203.74,p.x))
            *(1.-smoothstep(260.63,260.85,p.y))*(1.-smoothstep(3.577,3.788,p.z))*(1.-turn);
  return smoothstep(-.028,.033,p.z)*mix(roof,room,hall);
}
float sdzEastSkyRect712(vec3 n,vec3 d,vec3 u,vec3 v) {
  // Signed projected solid angle. Mean elevation for a first-order
  // overcast luminance law. Back-facing openings do not deliver direct sky.
  vec3 integral=sdzSolidAngle(d,u,v,false);
  float elevation=integral.z/max(1.e-6,length(integral));
  return max(0.,dot(integral,n))*clamp(.536+1.072*elevation,.53,1.25);
}
float sdzEastSky712(vec3 p,vec3 n) {
  // Actual north and east openings under the soffit. Seen from the
  // corridor, the two jambs clip both apertures by perspective projection.
  float x=clamp(p.x,201.45,204.04), y=max(p.y,246.71);
  float north=y-246.69, east=204.06-x;
  vec2 front=vec2(202.,204.06), side=vec2(246.69,250.90);
  float hall=smoothstep(250.90,251.128,y);
  if(hall>0.) {
    vec2 jamb=vec2(202.075,203.365)-x;
    float endY=max(.0001,y-250.90);
    front=mix(front,clamp(x+jamb*(north/endY),202.,204.06),hall);
    side=mix(side,clamp(y-endY*east/max(jamb,vec2(.0001)),246.69,250.90),hall);
  }
  // 0.094 is an estimated low skyline slope, independent of view.
  vec2 lo=max(p.z,.155)+.094*vec2(north,east);
  float sky=0.;
  if(lo.x<2.3369 && front.y>front.x) {
    vec3 d=vec3(.5*(front.x+front.y)-x,-north,.5*(2.3369+lo.x)-p.z);
    sky+=sdzEastSkyRect712(n,d,vec3(0.,0.,.5*(2.3369-lo.x)),
                              vec3(.5*(front.y-front.x),0.,0.));
  }
  if(lo.y<2.3369 && side.y>side.x) {
    vec3 d=vec3(east,.5*(side.x+side.y)-y,.5*(2.3369+lo.y)-p.z);
    sky+=sdzEastSkyRect712(n,d,vec3(0.,0.,.5*(2.3369-lo.y)),
                              vec3(0.,.5*(side.y-side.x),0.));
  }
  sky=clamp(sky/(3.14159265*max(.25,.5+.5*n.z)),0.,1.);
  // Indirect floor/tile return and spill at the open inner door are estimates.
  float bounce=mix(.045,.031,hall)+.05*(1.-smoothstep(0.,3.2,length(p.xy-vec2(201.45,259.05))));
  return mix(bounce,1.,sky);
}
float sdzEastFill712(vec3 p) {
  // viewer.js: the unshadowed fill's plan-space direction is (130,-95,65).
  // Compare its height at the first free edge to the actual soffit.
  float h=max(0.,min(.5*(204.06-p.x),(p.y-246.69)*(65./95.)));
  float pen=.05+.115*h;
  float lit=1.-smoothstep(2.3369-pen,2.3369+pen,p.z+h);
  vec2 atDoor=p.x+max(vec2(0.),p.y-vec2(251.128,250.90))*(130./95.);
  float through=smoothstep(202.,202.15,atDoor.x)*(1.-smoothstep(203.29,203.44,atDoor.y));
  return lit*mix(1.,through,smoothstep(250.90,251.128,p.y));
}
vec3 sdzAreaIrradiance(vec3 p,vec3 n) {
  bool annex=abs(p.x)>400.||p.y< -30.||abs(p.z)>450.;
  vec4 origin=annex?sdzAnnexStep:sdzOriginStep, grid=annex?sdzAnnexGrid:sdzGrid;
  vec3 cell=floor((p-origin.xyz)*origin.w);
  if(any(lessThan(cell,vec3(0.)))||any(greaterThanEqual(cell,grid.xyz)))return vec3(0.);
  int key=int(grid.w+cell.x+grid.x*(cell.y+grid.y*cell.z));
  #ifdef SDZ_PACK_BITS
    int record=sdzIndex(key);
    if(record==0)return vec3(0.);
    int first=record<0?0:SDZ_PACK_START+(record&((1<<SDZ_PACK_BITS)-1));
    int last=record<0?1:first+(record>>SDZ_PACK_BITS);
  #else
    int first=sdzIndex(key),last=sdzIndex(key+1);
  #endif
  vec3 irradiance=vec3(0.);
  for(int k=first;k<last;k++) {
    #ifdef SDZ_PACK_BITS
      int indexL=(record<0?-record-1:sdzIndex(k))*6;
    #else
      int indexL=sdzIndex(k)*6;
    #endif
    vec4 source=sdzLightData(indexL), forward=sdzLightData(indexL+1);
    vec4 halfU=sdzLightData(indexL+2),bounds=sdzLightData(indexL+5);
    vec3 d=source.xyz-p;
    float depth=-dot(d,forward.xyz);
    vec2 dist=min(p.xz-bounds.xy,bounds.zw-p.xz);
    float edge=min(dist.x,dist.y);
    if(p.y<forward.w||p.y>halfU.w||edge<=0.)continue;
    // Shallow amber spill from the coping hitting rough stone and water.
    // Area radiance times emitter width gives power per unit length.
    if(sdzDusk79>.5&&abs(forward.w+1.39)<.001){
      vec3 watts79=abs(sdzLightData(indexL+4).rgb)*length(halfU.xyz)*length(sdzLightData(indexL+3).xyz)*12.56637;
      float bounce79=.115*smoothstep(0.,2.,edge)*smoothstep(0.,1.,halfU.w-p.y);
      irradiance+=watts79*bounce79*(.45+.55*max(dot(n,normalize(d)),0.))/(.72+dot(d,d));
    }
    if(depth<.0001)continue;
    float spread=depth/max(length(d),.0001);
    if(spread<source.w)continue;
    vec4 halfV=sdzLightData(indexL+3),lum=sdzLightData(indexL+4);
    if(lum.r<0.){
      if(sdzDusk79<.5)continue;
      lum.r=-lum.r;
    }
    float fade=smoothstep(0.,lum.w,edge)*smoothstep(0.,.03,p.y-forward.w);
    vec3 integral=sdzSolidAngle(d,halfU.xyz,halfV.xyz,halfV.w>.5);
    irradiance+=lum.rgb*(fade*max(dot(n,integral),0.));
  }
  return irradiance*sdzAreaPower;
}
`;
const areaLight= /* glsl */`
  if(sdzAreaPower>0.) {
    vec3 sdzNN=normalize((vec4(normal,0.)*viewMatrix).xyz);
    vec3 sdzE=sdzAreaIrradiance(vec3(wp.x,wp.z,-wp.y),sdzNN);
    // The photographs were taken with the field-facing classroom banks
    // largely unlit. Keep all fixtures in place; change the power and
    // matching diffuser radiance together, only in the rainy-day preset.
    if(sdzCloud712>.5){
      // Limit the unlit interiors to the four actual volumes. In particular
      // the podium has a curved northern wall. Its open roof, ceramic fascia
      // and the external pipework must keep receiving the whole sky.
      if(wp.x>.44&&wp.x<51.46&&wp.y<-.12&&wp.y> -47.0&&wp.z>.01){
        // Same polynomial as arc712.line. On the screen the envelope
        // begins at the inner ceramic face, including its local slope.
        float south712=-wp.y, t712=clamp((wp.x-4.256)/35.055,0.,.406);
        float arcY712=13.885+t712*(13.872+t712*(.192+6.331*t712));
        float dy712=(13.872+.384*t712+18.993*t712*t712)/35.055;
        float arcInside712=(south712-arcY712)*inversesqrt(1.+dy712*dy712)-.289;
        // The narrow five-storey block, its projecting end and the three
        // storeys of the lower wing meet only behind the screen.
        float setback712=min(4.47-wp.x,south712-.15);
        float front712=min(min(10.296-wp.x,8.184-south712),south712-.15);
        float rear712=min(10.296-wp.x,south712-34.237);
        float wing712=min(max(setback712,max(front712,rear712)),min(wp.x-.68,18.66-wp.z));
        float frontDiag712=15.568+1.112*clamp((wp.x-7.550)/2.725,0.,1.);
        float neck712=min(min(10.296-wp.x,south712-frontDiag712),
                          min(28.992-south712,11.77-wp.z));
        float annex712=max(neck712,min(min(18.46-wp.x,arcInside712),
                           min(28.992-south712,11.77-wp.z)));
        float tower712=min(min(19.126-wp.x,wp.x-12.31),
                           min(south712-29.04,28.92-wp.z));
        float north712=min(min(south712-34.275,46.90-south712),
                           min(51.41-wp.x,26.1-wp.z));
        float side712=max(max(wing712,annex712),tower712);
        float inside712=smoothstep(.008,.214,max(min(side712,34.34-south712),north712));
        float inset712=max(north712,side712);
        sdzE*=mix(1.,.105,inside712);
        totalEmissiveRadiance*=mix(1.,.049,inside712);
        float bounce712=1.-.447*smoothstep(.56,2.43,inset712)*inside712;
        // The deep recesses below the beam face the trees, unlike the
        // top two storeys. Account for the missing outdoor obstruction
        // in Three's hemisphere contribution inside the reveals.
        if(wp.x>19.166&&wp.x<39.275&&south712>34.34&&south712<38.82){
          float bank712=smoothstep(34.34,34.79,south712)*(1.-smoothstep(36.37,38.82,south712));
          float shade712=1.-.773*bank712*(1.-smoothstep(10.8,19.64,wp.z));
          bounce712*=shade712;
          sdzE*=shade712;
        }
        reflectedLight.indirectDiffuse*=bounce712;
        reflectedLight.indirectSpecular*=bounce712;
      }
      // areaLight, inside if(sdzCloud712>.5), AFTER the older wing block.
      if(sdzEastNear712(wp)) {
        vec3 eastP712=vec3(wp.x+150.,213.-wp.y,wp.z);
        float eaveW712=sdzEastWeight712(eastP712);
        if(eaveW712>0.) {
          float eaveSky712=mix(1.,sdzEastSky712(eastP712,sdzNN.xzy),eaveW712);
          reflectedLight.indirectDiffuse*=eaveSky712;
          reflectedLight.indirectSpecular*=eaveSky712;
          #ifdef USE_CLEARCOAT
            clearcoatSpecularIndirect*=eaveSky712;
          #endif
          // Follow the existing unlit rain-day rooms. Preserve the actual
          // lamp meshes and match their radiance to their power setting.
          sdzE*=mix(1.,.105,eaveW712);
          totalEmissiveRadiance*=mix(1.,.049,eaveW712);
        }
      }
    }
    reflectedLight.directDiffuse+=sdzE*material.diffuseColor*RECIPROCAL_PI;
    #ifndef SDZ_BOTANY_ONLY
    vec3 view711=normalize((vec4(vViewPosition,0.)*viewMatrix).xyz);
    vec3 b711=sdzRoom711(wp,sdzNN,view711,material.roughness,material.specularColor,reflectedLight.directDiffuse,reflectedLight.indirectDiffuse,reflectedLight.indirectSpecular);
    reflectedLight.indirectSpecular+=b711;

    // Short wing, P235 / P203. All tests below are in building metres.
    // Faint changes in material response are confined to the overcast pass.
    if(sdzCloud712>.5 && sdzDusk79<.5 && wp.x>.68 && wp.x<20.89 &&
       wp.y<1.76 && wp.y> -34.49 && wp.z>.05 && wp.z<28.03){
      vec3 sp=vec3(wp.x+150.,213.-wp.y,wp.z);
      vec3 correction=vec3(1.);
      // The two finite perpendicular returns reduce available sky in the
      // upper stair recess. The silhouette and the new cap are real geometry.
      if(sp.x>162.616 && sp.x<168.781 && sp.y>242.14 && sp.y<242.201 &&
         sp.z>12. && sp.z<27.453 && abs(fn.y)>.90 && sdzPane==0){
        float dy=max(0.,27.452-sp.z), dx=max(0.,min(sp.x-162.617,168.78-sp.x));
        float occTop=.5*(1.-dy*inversesqrt(dy*dy+.422*.422));
        float occSide=.5*(1.-dx*inversesqrt(dx*dx+.193*.193));
        correction*=(1.-.94*occTop)*(1.-.78*occSide);
      }
      // Warm end return and the reveal behind the white leader.
      bool endTile=(abs(sp.x-161.109)<.009 && sp.y>211.42 && sp.y<218.03) ||
                   (abs(sp.y-211.298)<.009 && sp.x>156.46 && sp.x<161.12);
      if(endTile && sp.z<21.278 && sp.z>.605)
        correction*=sp.z>5.4584 ? vec3(.928,.898,.818) : vec3(.928,.961,.922);
      if(((abs(sp.x-160.532)<.017&&sp.y<221.235)||
           (abs(sp.x-160.300)<.017&&sp.y<219.64)||
           (abs(sp.x-160.225)<.012&&sp.y>221.225&&sp.y<222.685)) &&
          sp.y>218.01 && sp.z<19.102)
        correction*=vec3(.797,.779,.731);
      // The azimuthal wall shadow is already in the ceramic shader. Leave
      // the darkest corner untouched and temper only the exposed blue glaze.
      if(sdzArg.w== -712. && sp.y>226.48 && sp.x>154.28 && sp.z<12.671){
        float face=smoothstep(154.9,158.5,sp.x)*(1.-smoothstep(167.36,168.46,sp.x));
        correction*=mix(vec3(1.),vec3(.907,.892,.813),face);
      }
      if(sdzKind==4 && sdzArg.w==712. && sp.x>168.443 && sp.x<168.567 &&
         sp.y>232.24 && sp.y<241.99 && sp.z<11.87){
        float lowShade=1.-smoothstep(4.45,8.65,sp.z);
        correction*=mix(vec3(.811,.79,.752),vec3(.655,.604,.525),lowShade);
      }
      // Thin profile folds and the recess around the stepped jamb. Keep
      // the existing hardware, material profile, room shadows and glints.
      if(sp.x>154.473 && sp.x<154.759 && sp.y>221.19 && sp.y<247.14 &&
         sp.z>12.05 && sp.z<19.99 && sdzPane==0){
        float distPier=min(min(abs(sp.y-234.52),abs(sp.y-239.06)),abs(sp.y-243.57));
        float shade=.5*(1.-distPier*inversesqrt(distPier*distPier+.241*.241));
        correction*=vec3(.902,.897,.831)*(1.-.6*shade);
      }
      if(sdzPane==0){
        reflectedLight.directDiffuse*=correction;
        reflectedLight.indirectDiffuse*=correction;
        reflectedLight.indirectSpecular*=correction;
      }
      // Daylight through the actual re-hung windows. Limit each pane
      // by the inner partitions, deep knee wall, head, and transom.
      if(sdzPane==0 && sp.x>152.48 && sp.x<154.28 && sp.y>221.18 && sp.y<247.14 &&
         sp.z>.06 && sp.z<18.04 && (sp.z>11.268 || sp.y<228.568)){
        float jRoom=clamp(floor((sp.y-221.114)/7.524),0.,3.);
        float wall0=221.184+jRoom*7.524, wall1=min(247.237,wall0+7.384);
        float sill=.93+3.74*clamp(floor(sp.z/3.74),0.,4.);
        bool cloth=sp.x>154.139 && sp.x<154.257 && sp.z>sill && sp.z<sill+2.145;
        bool plaster=(abs(sp.y-wall0)<.016 || abs(sp.y-wall1)<.016 ||
                      (sp.x>152.484 && sp.x<152.627));
        if(cloth || plaster){
          float omega=0.;
          const vec2 wingWindows[6]=vec2[6](vec2(221.523,223.501),vec2(223.978,226.208),
            vec2(230.209,234.331),vec2(234.709,238.871),
            vec2(239.249,243.381),vec2(243.759,246.989));
          for(int k=0;k<6;k++){
            float lo=max(wingWindows[k].x,wall0),hi=min(wingWindows[k].y,wall1);
            if(hi<=lo)continue;
            float height=k<2?2.04578:1.266,center=k<2?1.02289:1.169;
            vec3 path=vec3(154.523,.5*(lo+hi),sill+center)-sp;
            float d2=dot(path,path)+.08, w=hi-lo;
            float facing=max(0.,dot(sdzNN.xzy,path)*inversesqrt(d2));
            float cone=height*w*path.x*inversesqrt(d2)/(d2+.1525*(w*w+height*height));
            float exposure=1.-.73*smoothstep(235.2,244.6,.5*(lo+hi));
            if(sill<11.2)exposure*=.452;
            omega+=cone*mix(.265,1.,facing)*exposure;
          }
          float diffuseSky=1.-exp(-.813*omega);
          reflectedLight.indirectDiffuse+=material.diffuseColor*vec3(.83,.889,.923)*diffuseSky;
        }
      }
      // The actual short-wing glass, including the last two narrow lights
      // on the north return. A finite tower and cross-wing occlude reflected
      // sky. One unpolarised Fresnel factor per modelled optical interface.
      bool eastPane=abs(sp.x-154.520)<.0048 && abs(fn.x)>.992 &&
                    sp.y>221.516 && sp.y<246.997 && view711.x>0. &&
                    ((sp.z>12.144 && sp.z<14.204)||(sp.z>15.884 && sp.z<17.944));
      bool tipPane=sp.x>152.70 && sp.x<160.35 && abs(fn.y)>.992 && view711.z<0. &&
                  ((sp.y>247.331 && sp.y<247.439 && sp.z>19.63 && sp.z<25.425) ||
                   (sp.x>155.18 && sp.x<159.99 && sp.y>247.307 && sp.y<247.321 && sp.z>12.16 && sp.z<17.927));
      if(sdzPane==1 && (eastPane||tipPane)){
        vec3 reflectedDir=reflect(-view711,sdzNN);
        vec3 rr=vec3(reflectedDir.x,-reflectedDir.z,reflectedDir.y);
        float spread=.013+1.53*material.roughness*material.roughness;
        float stairHit=sdzBlock712(wp,rr,vec3(12.295,-34.237,.04),vec3(19.166,-28.992,28.992),spread);
        // North-facing tip panes already belong to this box. Only the
        // east-facing windows can reflect the separate return across the gap.
        float farHit=tipPane
          ? sdzBlock712(wp,rr,vec3(.95,-34.237,0.),vec3(4.498,-.15,19.994),spread)
          : sdzBlock712(wp,rr,vec3(4.511,-46.99,.04),vec3(52.0,-34.237,27.053),spread);
        if(rr.y>0.)farHit=max(farHit,sdzBlock712(wp,rr,vec3(4.498,-8.184,0.),vec3(10.532,-.15,19.102),spread));
        vec3 sky=vec3(.936,.992,1.06);
        #if defined(USE_ENVMAP) && defined(ENVMAP_TYPE_CUBE_UV)
          sky=mix(sky,textureCubeUV(envMap,envMapRotation*reflectedDir,material.roughness).rgb,.514);
        #endif
        float up=smoothstep(.012,.145,rr.z);
        vec3 horizon=vec3(.067,.079,.077);
        vec3 skyOrWall=mix(sky*1.32,vec3(.448,.498,.536),farHit);
        vec3 radiance=mix(mix(horizon,skyOrWall,up),vec3(.022,.031,.034),stairHit);
        if(eastPane){
          // The innermost pair can see past the back edge of the stair,
          // but their reflection then meets the nearby shaded north wall.
          float reach=(247.237-sp.y)/max(.0005,-rr.y);
          float corner=farHit*(1.-smoothstep(2.15,11.4,reach));
          radiance*=1.-.925*corner;
          float head=(sp.z>15.?17.936:14.196)-(sp.y>230.0?.244:0.);
          float rise=.231*max(0.,rr.z)/max(.018,rr.x);
          radiance*=mix(.27,1.,smoothstep(-.03,.125,head-sp.z-rise));
        }
        float eta=max(sdzFinish.w,1.002), c=clamp(abs(dot(view711,sdzNN)),0.,1.);
        float ct=sqrt(max(1.e-5,1.-(1.-c*c)/(eta*eta)));
        vec2 fa=vec2(c,eta*c), fb=vec2(eta*ct,ct), diffF=(fa-fb)/(fa+fb);
        reflectedLight.indirectSpecular=radiance*(.5*dot(diffF,diffF));
        #ifdef USE_CLEARCOAT
          clearcoatSpecularIndirect=radiance*(.04+.96*pow(1.-c,5.));
        #endif
      }
    }

    // Walltone712 / upper-sky irradiance. No cast-sun term, pane, emissive
    // material or image-space darkening. The existing contact pass remains.
    if(sdzPane==0 && sdzCloud712>.5 && sdzDusk79<.5 && wp.x>19.166 && wp.x<39.2746){
      float wtBlock=0.;
      if(sdzKind==4 && sdzArg.w==712. && abs(fn.y)>.998 &&
         abs(wp.y+34.2335)<.0056 && wp.z>3.519 && wp.z<19.060){
        wtBlock=wt712Under(wp.x,wp.z);
      }
      // The last ashlar sleeve sits below a small projecting collar.
      // Bound to the actual inscribed cylinder and stone collar radii.
      if(wp.x>24.35 && wp.x<32.16 && wp.y< -22.91 && wp.y> -28.38 &&
         wp.z>4.17 && wp.z<4.635 && abs(fn.z)<.5){
        float wtRadius=min(length(wp.xy-vec2(24.71842799,-23.30703105)),
                           length(wp.xy-vec2(31.78762806,-27.96530497)));
        if(wtRadius>.307 && wtRadius<.340){
          float wtDepth=max(0.,4.543-wp.z);
          // 18 mm radial projection. Retain the short return beneath
          // the metal ring by the joint between the two finishes.
          float wtShade=1.-wtDepth*inversesqrt(wtDepth*wtDepth+.000324);
          float wtRecess=1.-smoothstep(.0,.31,wtDepth);
          float wtCollar=1.-smoothstep(4.543,4.558,wp.z);
          wtBlock=max(wtBlock,(.41*wtShade+.17*wtRecess)*wtCollar);
        }
      }
      if(wtBlock>0.){
        reflectedLight.indirectDiffuse*=1.-.74*wtBlock;
        reflectedLight.indirectSpecular*=1.-.52*wtBlock;
      }
    }
    // P203/P235 north bank. Evaluate the overcast sky on the specular
    // ray, not at the much lower diffuse environment intensity. Keep both
    // existing interfaces. The return wings shade the sky and contribute
    // a broad, low-contrast dielectric reflection when they cover it.
    if(sdzPane==1&&sdzCloud712>.5&&wp.x>19.166&&wp.x<39.275&&
       wp.y< -34.341&&wp.y> -34.425&&abs(fn.y)>.99&&view711.z<0.){
      vec3 r712=vec3(-view711.x,-view711.z,-view711.y);
      float visible712=sdzBank712(wp,r712,material.roughness);
      vec3 dome712=vec3(.936,.992,1.06);
      #if defined(USE_ENVMAP) && defined(ENVMAP_TYPE_CUBE_UV)
        vec3 env712=textureCubeUV(envMap,envMapRotation*vec3(r712.x,r712.z,-r712.y),material.roughness).rgb;
        dome712=mix(dome712,env712,.514);
      #endif
      float eta712=sdzFinish.w, c712=clamp(abs(dot(view711,sdzNN)),0.,1.);
      float ct712=sqrt(max(1.e-5,1.-(1.-c712*c712)/(eta712*eta712)));
      vec2 a712=vec2(c712,eta712*c712), b712=vec2(eta712*ct712,ct712);
      vec2 f712=(a712-b712)/(a712+b712);
      vec3 incoming712=mix(vec3(.019,.023,.022),dome712*1.348,visible712);
      reflectedLight.indirectSpecular=incoming712*(.5*dot(f712,f712));
      #ifdef USE_CLEARCOAT
        clearcoatSpecularIndirect=incoming712*(.04+.96*pow(1.-c712,5.));
      #endif
    }
    if(sdzCloud712>.5&&sdzArg.w==713.){
      // The two upper fabric panels are lit on both sides of their folds.
      float gather712=.62+.39*abs(sdzNN.z);
      reflectedLight.indirectDiffuse+=material.diffuseColor*gather712*.873;
    }
    #endif
  }
`;

const vertexHeader = /* glsl */`
attribute vec2 _matid;
flat out highp int sdzId;
flat out highp float sdzSeed;
out highp vec3 sdzWorld;
out highp vec3 sdzLocal;
out highp vec3 sdzLeaf;
`;
const vertexBody = /* glsl */`
  vec4 sdzPos = vec4(transformed, 1.0);
  vec4 sdzOrigin = vec4(0.0,0.0,0.0,1.0);
  #ifdef USE_INSTANCING
    sdzPos = instanceMatrix * sdzPos;
    sdzOrigin = instanceMatrix[3];
  #elif defined(USE_BATCHING)
    sdzPos = batchingMatrix * sdzPos;
    sdzOrigin = batchingMatrix[3];
  #endif
  sdzPos = modelMatrix * sdzPos;
  sdzOrigin = modelMatrix * sdzOrigin;
  // Inverse of Blender Z-up -> glTF Y-up, without normalising the campus bounds.
  sdzWorld = vec3(sdzPos.x, -sdzPos.z, sdzPos.y);
  sdzLocal = vec3(transformed.x, -transformed.z, transformed.y);
  sdzId = int(_matid.x);
  sdzLeaf = vec3(0.0, 0.0, _matid.y / 65535.0);
  sdzLeaf.xy = uv;
  sdzSeed=fract(dot(sdzOrigin.xyz,vec3(.1031,.11369,.13787)));
`;

const fragmentHeader = /* glsl */`
uniform float sdzDusk79;
uniform float sdzCloud712;
uniform highp sampler2D sdzSurface;
#ifdef SDZ_LATTICE_CACHE
  uniform highp usampler2D sdzLattice;
#endif
uniform bool sdzUsesUV;
uniform int sdzPane;
flat in highp int sdzId;
flat in highp float sdzSeed;
in highp vec3 sdzWorld;
in highp vec3 sdzLocal;
in highp vec3 sdzLeaf;
vec4 sdzRead(int r) {
  return texelFetch(sdzSurface,ivec2(sdzId&255,(sdzId>>8)*8+r),0);
}
float sdzRange(float v,float a,float b,float c,float d) {return mix(c,d,clamp((v-a)/(b-a),0.,1.));}
// Material 689 and its physical tips. Edges use the updated #94 plan.
float sdzGrassMargin712(vec2 plan) {
  if(plan.x<205.250000000) {
    vec4 m=plan.x*vec4(-0.000000000,0.935138767,0.610659717,-0.850499506)+plan.y*vec4(1.000000000,0.354281648,-0.791893118,-0.525975846)+vec4(-208.150000000,-245.201417931,54.029475655,283.627015953);
    vec2 n=plan.x*vec2(-0.944928838,-0.993649585)+plan.y*vec2(-0.327275863,-0.112518899)+vec2(259.427823811,223.585555790);
    return min(min(m.x,m.y),min(min(m.z,m.w),min(n.x,n.y)));
  } else {
    vec4 m=plan.x*vec4(0.000000000,-0.935138767,-0.610659717,0.850499506)+plan.y*vec4(1.000000000,0.354281648,-0.791893118,-0.525975846)+vec4(-208.150000000,138.673046069,304.705289569,-65.503031124);
    vec2 n=plan.x*vec2(0.944928838,0.993649585)+plan.y*vec2(-0.327275863,-0.112518899)+vec2(-128.465464384,-184.307598769);
    return min(min(m.x,m.y),min(min(m.z,m.w),min(n.x,n.y)));
  }
}

// Four lattice corners at a time. The 32-bit integer hash and 16 signed
// gradients keep the 3D noise continuous at negative world coordinates too.
uvec4 sdzRot(uvec4 x,uint k) {return (x<<k)|(x>>(32u-k));}
uvec4 sdzHash(uvec4 a,uvec4 b,uvec4 c) {
  const uint seed=0xdeadbeefu+12u+13u;
  a+=seed;b+=seed;c+=seed;
  c=(c^b)-sdzRot(b,14u);a=(a^c)-sdzRot(c,11u);
  b=(b^a)-sdzRot(a,25u);c=(c^b)-sdzRot(b,16u);
  a=(a^c)-sdzRot(c,4u);b=(b^a)-sdzRot(a,14u);
  return (c^b)-sdzRot(b,24u);
}
vec4 sdzLayer(uvec3 cell,vec3 f) {
  uvec4 h;
  #ifdef SDZ_LATTICE_CACHE
    if(all(lessThan(cell,uvec3(80u,80u,2u)))) {
      h=(texelFetch(sdzLattice,ivec2(cell.xy),0)>>(4u*cell.z))&15u;
    } else
  #endif
  {
    h=sdzHash(cell.x+uvec4(0,1,0,1),cell.y+uvec4(0,0,1,1),uvec4(cell.z))&15u;
  }
  vec4 x=f.x-vec4(0.,1.,0.,1.), y=f.y-vec4(0.,0.,1.,1.);
  vec4 a=mix(y,x,lessThan(h,uvec4(8u)));
  vec4 b=mix(mix(vec4(f.z),x,equal(h&13u,uvec4(12u))),y,lessThan(h,uvec4(4u)));
  return mix(a,-a,notEqual(h&1u,uvec4(0u)))+mix(b,-b,notEqual(h&2u,uvec4(0u)));
}
float sdzPerlin(vec3 p) {
  vec3 f=fract(p), w=f*f*f*(f*(6.*f-15.)+10.);
  uvec3 cell=uvec3(ivec3(floor(p)));
  #if defined(SDZ_BOTANY_ONLY) && defined(SDZ_PROVEN_KIND) && SDZ_PROVEN_KIND == 15
  vec4 layer=sdzLayer(cell,f);
  #else
  vec4 layer=mix(sdzLayer(cell,f),sdzLayer(cell+uvec3(0,0,1),f-vec3(0.,0.,1.)),w.z);
  #endif
  vec2 line=mix(layer.xy,layer.zw,w.y);
  return .982*mix(line.x,line.y,w.x);
}
// Normalised fBm, including the fractional octave of e.g. leaf veins and wet cement.
// Screen-space integration attenuates energy above Nyquist to prevent crawling.
float sdzNoise(vec3 p,float detail,float persistence) {
  float size=max(length(dFdx(p)),length(dFdy(p)));
  #ifdef SDZ_BOTANY_ONLY
  // Preserve derivatives, all live octave operations and the static loop.
  // At and beyond saturation every octave weight is exactly zero. Restrict
  // to finite lattice coordinates representable even through octave seven.
  if(size>1.101&&all(lessThan(abs(p),vec3(8388608.))))return .5;
  #endif
  float weight=1.,sum=0.,total=0.;
  float partial=fract(detail);
  for(int j=0;j<=int(ceil(detail));++j) {
    float octave=sdzPerlin(p)*(1.-smoothstep(.30,1.10,size));
    float prev=sum/max(total,.00001);
    sum+=weight*octave; total+=weight;
    if(float(j)>detail)return .5+.5*mix(prev,sum/total,partial);
    p*=2.;weight*=persistence;size*=2.;
  }
  return .5+.5*sum/total;
}
vec3 sdzRandom(vec3 cell) {
  uvec3 k=uvec3(ivec3(cell));
  return vec3(sdzHash(k.xyxz,k.yzzx,k.zxyy).xyz)/4294967295.;
}
float sdzTerrazzo(vec3 pos) {
  vec3 base=floor(pos), f=fract(pos);
  float r2=2.;
  for(int k=-1;k<=1;k++) for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++) {
    vec3 cell=vec3(i,j,k);
    vec3 d=cell+sdzRandom(base+cell)-f;
    r2=min(r2,dot(d,d));
  }
  float spot=sdzRange(sqrt(r2),.195,.245,1.,0.);
  return mix(spot,.045,smoothstep(.16,1.,length(fwidth(pos))));
}
// Distance from the centre of the recurrent mortar line, with filtered
// coverage in both axes so the physical spacing survives oblique views.
// Periodic box integral. The total width of a grout joint is conserved
// when it covers only a fraction of a pixel or several joints share it.
vec2 sdzBandIntegral712(vec2 uv,vec2 width){
  return floor(uv+.5)*width+clamp(fract(uv+.5)-.5,-.5*width,.5*width);
}
vec2 sdzJoint712(vec2 c,vec2 span,vec2 width) {
  vec2 w=max(span,vec2(.0003));
  return clamp((sdzBandIntegral712(c+.5*w,width)-sdzBandIntegral712(c-.5*w,width))/w,0.,1.);
}


// Walltone712: filtered width in world metres, measured separately on each axis.
// Integrate on the actual oblique pixel parallelogram. Projecting it onto
// the line normal yields a trapezoid with two triangular tails.
float wt712Cdf(float s,float a,float b){
  float t=max(0.,.5*(a+b)-abs(s));
  float q=min(t,b);
  float tail=(.5*q*q/b+max(0.,t-b))/a;
  return s<0.?tail:1.-tail;
}
float wt712Band(float d,float width,vec2 gradient){
  float a=max(.00002,max(abs(gradient.x),abs(gradient.y)));
  float b=min(abs(gradient.x),abs(gradient.y));
  if(b<.0000001){
    return clamp((.5*(width+a)-abs(d))/a,0.,min(1.,width/a));
  }
  return clamp(wt712Cdf(.5*width-d,a,b)+wt712Cdf(.5*width+d,a,b)-1.,0.,1.);
}
// Existing metal strips keep their actual width and occlusion. A recessed
// edge shades only the portion of the tile still visible beside a strip.
float wt712Lip(float d,float core,float outer,vec2 gradient){
  float cover=wt712Band(d,core,gradient);
  float reveal=wt712Band(d,outer,gradient)-cover;
  return clamp(reveal/max(.38,1.-cover),0.,1.);
}

// Isotropic upper-sky form factor of an installed condenser underside.
// Integrate h*y/(x*x+y*y+h*h)^2 over x=offset+[-.43,.43],
// y=[.01,.44] (wall clearance to outer edge), normalised by pi/2.
float wt712Sky(float offset,float h){
  float r0=inversesqrt(h*h+.0001);
  float r1=inversesqrt(h*h+.1936);
  float back=r0*(atan((offset+.43)*r0)-atan((offset-.43)*r0));
  float front=r1*(atan((offset+.43)*r1)-atan((offset-.43)*r1));
  return clamp(.31830988618*h*(back-front),0.,1.);
}
float wt712Under(float x,float z){
  float h=0., d=1.;
  // lights712.HVAC, J bases F[i]+LIFT[i]+.250. The 15th is trim712.
  if(z>3.519 && z<4.519){
    h=4.519-z;
    d=min(min(abs(x-38.218),abs(x-33.330)),
          min(min(abs(x-28.921),abs(x-26.701)),abs(x-22.382)));
  }else if(z>10.897 && z<11.897){
    h=11.897-z;
    d=min(abs(x-35.390),abs(x-22.382));
  }else if(z>14.536 && z<15.536){
    h=15.536-z;
    d=min(min(abs(x-37.680),abs(x-35.416)),
          min(min(abs(x-30.903),abs(x-26.854)),abs(x-24.177)));
  }else if(z>18.060 && z<19.060){
    h=19.060-z;
    d=min(min(abs(x-35.408),abs(x-26.854)),abs(x-20.197));
  }
  if(d>=.96 || h<=0.)return 0.;
  // Neighbouring support intervals do not overlap. Feather the small tail.
  return wt712Sky(d,h)*(1.-smoothstep(.65,1.,h))*(1.-smoothstep(.66,.96,d));
}
// SDZ712 ceramic courses | local analytic area only
vec2 ceramicP2(vec2 t,vec2 w){
  vec2 a=abs(fract(t+.5)-.5);
  vec2 edge=max(a-.5*w,vec2(0.));
  return .5*(w*(t*t-a*a)+a*a-edge*edge);
}
vec2 ceramicBands(vec2 phase,vec2 du,vec2 dv,vec2 width){
  vec2 p=fract(phase+.5)-.5;
  vec2 a=max(abs(du),abs(dv)), b=min(abs(du),abs(dv));
  vec2 h=.5*(a+b), k=.5*(a-b);
  vec2 area=a*b;
  vec2 full=((ceramicP2(p+h,width)-ceramicP2(p+k,width))
            +(ceramicP2(p-h,width)-ceramicP2(p-k,width)))/max(area,vec2(.000001));
  // Exact 1-D limit for a pixel axis parallel to the joint.
  vec2 one=sdzJoint712(p,a,width);
  return clamp(mix(one,full,smoothstep(vec2(.00005),vec2(.00030),area)),0.,1.);
}
float ceramicUnion(vec2 c){return c.x+c.y-c.x*c.y;}
float ceramicLots(vec2 c,vec2 span,float seed){
  vec2 t=floor(c), f=fract(c);
  vec2 s=mix(vec2(-1.),vec2(1.),step(vec2(.5),f));
  vec2 w=max(vec2(0.),.5-min(f,1.-f)/max(span,vec2(.00001)));
  float a=sdzRandom(vec3(t,seed)).x;
  float b=sdzRandom(vec3(t+vec2(s.x,0.),seed)).x;
  float d=sdzRandom(vec3(t+vec2(0.,s.y),seed)).x;
  float e=sdzRandom(vec3(t+s,seed)).x;
  float mean=mix(mix(a,b,w.x),mix(d,e,w.x),w.y);
  return (mean-.5)*(1.-smoothstep(.99,1.94,max(span.x,span.y)));
}
// Centreline from arc712.line in plan metres. The two sides and the
// terminal wall use their own measured length and integer course counts.
vec2 ceramicCurve(vec2 xy,out float offset,out float parameter){
  float u=clamp(dot(xy,vec2(.021294937,.012388741)),0.,1.);
  const vec2 A=vec2(35.055,13.872),B=vec2(0.,.192),C=vec2(0.,6.331);
  for(int k=0;k<3;++k){
    vec2 r=xy-u*(A+u*(B+u*C));
    vec2 t=A+u*(2.*B+3.*u*C);
    u=clamp(u+dot(r,t)/dot(t,t),0.,1.);
  }
  vec2 r=xy-u*(A+u*(B+u*C));
  vec2 t=normalize(A+u*(2.*B+3.*u*C));
  offset=dot(r,vec2(-t.y,t.x));
  parameter=u;
  return t;
}
float ceramicLength(float u,bool inside){
  float t=2.*u-1.;
  if(inside) return 19.1529178865+t*(19.8299047095+t*(1.1220797797+t*(0.533996688289+t*(0.100698639123+t*(0.00631679321882+t*(-0.00607700349511+t*(-0.000353408630702+t*(0.000294604350232+t*(4.90567398864e-05)))))))));
  return 19.2198060434+t*(19.9539330816+t*(1.16858206175+t*(0.519737951415+t*(0.0973593384209+t*(0.00697305332398+t*(-0.00563644114312+t*(-0.000329990693346+t*(0.00024467140464+t*(4.1534854408e-05)))))))));
}
float sdzJoint(vec2 xy,vec3 tile,float softness,float stagger) {
  vec2 fw=max(fwidth(xy),vec2(.000001));
  xy.x+=mod(floor(xy.y/tile.y),2.)*stagger*tile.x;
  vec2 d=abs(fract(xy/tile.xy+.5)-.5)*tile.xy;
  vec2 width=max(.5*fw,vec2(.5*softness*tile.z));
  float halfBand=tile.z*(1.-.5*softness);
  vec2 seam=smoothstep(-width,width,halfBand-d)-smoothstep(-width,width,-halfBand-d);
  seam=mix(seam,2.*halfBand/tile.xy,smoothstep(.40,1.,fw/tile.xy));
  return seam.x+seam.y-seam.x*seam.y;
}
vec3 sdzBump(vec3 n,vec3 pt,float height,float strength,float depth) {
  vec3 ex=dFdx(pt),ey=dFdy(pt);
  vec3 r1=cross(ey,n),r2=cross(n,ex);
  float det=dot(ex,r1);
  vec3 grad=sign(det)*(dFdx(height)*r1+dFdy(height)*r2);
  vec3 nn=normalize(max(abs(det),1.e-16)*n-depth*grad);
  return normalize(mix(n,nn,strength));
}
bool sdzBand(float x,float center,float width) {return abs(x-center)<width;}
// Eight-petal pebble inlay on the bridge and hillside. Select a whole pebble
// at once, so border curves follow the joints instead of bisecting stones.
vec3 sdzPebble(vec2 uv,out float relief,out float stoneRough) {
  vec2 p=uv*23.4, base=floor(p),f=fract(p), offset=vec2(0.), delta=vec2(0.);
  float near2=100.;
  for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++) {
    vec2 cell=vec2(i,j);
    vec2 d=cell+.91*sdzRandom(vec3(base+cell,12.)).xy-f;
    float r=dot(d,d);
    if(r<near2){near2=r;delta=d;offset=cell;}
  }
  float border=10.;
  for(int j=-2;j<=2;j++) for(int i=-2;i<=2;i++) {
    if(i==0&&j==0)continue;
    vec2 cell=offset+vec2(i,j);
    vec2 d=cell+.91*sdzRandom(vec3(base+cell,12.)).xy-f;
    border=min(border,dot(.5*(delta+d),normalize(d-delta)));
  }
  vec2 center=(p+delta)/23.4;
  float x=mod(center.x+.54,1.08)-.54, y=center.y;
  float rho=length(vec2(x,y));
  bool inlay=sdzBand(rho+cos(atan(y,x)*8.)*.067,.193,.027)||
    sdzBand(rho,.351,.018)||sdzBand(rho,.082,.018)||sdzBand(abs(y),.477,.027)||
    sdzBand(abs(y),.545,.015)||sdzBand(abs(y)+sin(x*11.6355)*.037,.672,.019);
  vec2 shade=sdzRandom(vec3(base+offset,93.)).xy;
  vec3 rock=mix(vec3(.215,.193,.166),vec3(.721,.658,.509),shade.x);
  vec3 coal=mix(vec3(.051,.047,.045),vec3(.194,.159,.111),shade.y);
  float edge=sdzRange(border,.033,.076,0.,1.);
  relief=edge*(.45+.55*sdzRange(sqrt(near2),.045,.71,1.,.19));
  stoneRough=sdzRange(edge,.02,.91,.812,.417);
  return mix(vec3(.302,.274,.232),inlay?coal:rock,edge);
}
`;

const apertures711 = /* glsl */`#ifndef SDZ_BOTANY_ONLY
// sdzRoomOffset starts after the retained 8-row material palette. CSR
// lookup uses school plan metres (east, south, height).
uniform highp int sdzRoomOffset;
vec4 sdzMeta711(int index711){
  int i=sdzRoomOffset+index711;
  return texelFetch(sdzSurface,ivec2(i&255,i>>8),0);
}
// Local sky visibility for the north-facing bank (plan metres).
// The ray leaves a real pane. The classroom stair, returning wing and
// lower curved volume clip its reflection in the same space as the mesh.
float sdzBlock712(vec3 pos,vec3 ray,vec3 low,vec3 high,float width){
  vec3 inv=1./mix(min(ray,vec3(-.00001)),max(ray,vec3(.00001)),step(vec3(0.),ray));
  vec3 a=(low-pos)*inv,b=(high-pos)*inv;
  vec3 nearT=min(a,b),farT=max(a,b);
  float t=max(0.,max(nearT.x,max(nearT.y,nearT.z)));
  float e=min(farT.x,min(farT.y,farT.z));
  float pen=.034+min(1.20,t*width);
  return smoothstep(-pen,pen,e-t);
}
float sdzBank712(vec3 pos,vec3 ray,float rough){
  float spread=.013+rough*rough*1.53;
  float obscured=sdzBlock712(pos,ray,vec3(12.295,-34.237,0.),vec3(19.166,-28.992,28.992),spread);
  obscured=max(obscured,sdzBlock712(pos,ray,vec3(.95,-34.237,0.),vec3(4.498,-.15,19.994),spread));
  obscured=max(obscured,sdzBlock712(pos,ray,vec3(4.498,-8.184,0.),vec3(10.532,-.15,19.102),spread));
  obscured=max(obscured,sdzBlock712(pos,ray,vec3(4.498,-34.237,0.),vec3(10.275,-15.568,11.87),spread));
  obscured=max(obscured,sdzBlock712(pos,ray,vec3(10.275,-28.992,0.),vec3(18.46,-19.70,11.87),spread));
  // The low horizon is masked by the tree line and the cross-court fascia.
  float open=smoothstep(.062,.186,ray.z)*smoothstep(9.25,19.6,pos.z);
  return open*(1.-.751*obscured);
}
vec3 sdzRoom711(vec3 wp711,vec3 N,vec3 V,float rough,vec3 F0,inout vec3 diffuse, inout vec3 ambient, inout vec3 env){
 vec3 P=vec3(wp711.x+150.,213.-wp711.y,wp711.z);
 ivec3 bin711=ivec3(floor((P-vec3(0.,60.,-2.))/2.9));
 if(any(lessThan(bin711,ivec3(0)))||any(greaterThanEqual(bin711,ivec3(80,96,9))))return vec3(0.);
 vec4 lk=sdzMeta711(bin711.x+80*(bin711.y+96*bin711.z));
 if(lk.y<.5)return vec3(0.);
 for(int row711=0;row711<int(lk.y);row711++){
   int id711=int(sdzMeta711(int(lk.x)+(row711>>2))[row711&3]);
   vec4 ctr=sdzMeta711(id711),dim=sdzMeta711(id711+1);
   vec3 D=P-ctr.xyz;
   vec2 gap=dim.xy-abs(D.xy);
   float nearWall=min(gap.x,gap.y);
   float roof=ctr.w-P.z;
   if(nearWall<-.025||D.z<-.035||roof<-.027)continue;
   vec4 panes711=sdzMeta711(id711+2);
   if(panes711.w== -712.){
     // Centre of the 140 mm wall. A western straight run meets a bevel
     // at x 157.55. Signed distance follows the corner even on window glass.
     float dx=clamp(P.x-157.55,0.,2.725);
     float cut=(P.y-228.638-dx*(1.112/2.725))*.925878;
     nearWall=min(nearWall,cut);
     if(nearWall<-.025)continue;
   }
   float u=dim.z<.5?D.x:D.y;
   float v=(dim.z<.5?D.y:D.x)*dim.w;
   float dt=max(.01,panes711.x-v);
   vec3 dU=dim.z<.5?vec3(1,0,0):vec3(0,0,1);
   vec3 dV=dim.z<.5?vec3(0,0,dim.w):vec3(dim.w,0,0);
   float opening=0.,image711=0.;
   vec3 r=reflect(-V,N);
   float denom=dot(r,dV),range=dt/max(denom,.001);
   vec2 hit=vec2(u+range*dot(r,dU),D.z+range*r.y);
   float spread=.012+min(2.3,rough*rough*(.082+range*.44));
   for(int j=0;j<int(panes711.y);j++){
     vec4 wnd=sdzMeta711(id711+3+j);
     vec2 mid=(wnd.xz+wnd.yw)*.5,hw=(wnd.yw-wnd.xz)*.5;
     vec2 offset=mid-vec2(u,D.z);
     vec3 delta=dV*dt+dU*offset.x+vec3(0.,offset.y,0.);
     float d2=dot(delta,delta)+.2;
     float ndl=dot(N,delta)*inversesqrt(d2);
     opening+=4.*hw.x*hw.y*(.29+.71*max(0.,ndl))*dt*inversesqrt(d2)/(d2+.61*dot(hw,hw));
     if(denom>.02&&rough<.75){
       vec2 m=abs(hit-mid)-hw;
       float ap=1.-smoothstep(-spread,spread,max(m.x,m.y));
       float mullion=min(abs(hit.x-mid.x),abs(hit.y-mid.y-hw.y*.51));
       float edge=mix(.46,1.,smoothstep(.009,.018+spread*.32,mullion));
       image711+=ap*edge;
     }
   }
${returnOpening712}
   // Truncated cosine response and a shallow, warm floor return.
   float sun711=1.-sdzDusk79;
   float occlusion=mix(.64,1.,smoothstep(-.02,.465,nearWall));
   occlusion*=mix(.75,1.,smoothstep(-.02,.396,roof));
   occlusion*=mix(.78,1.,smoothstep(.023,.493,D.z));
   float sky=min(1.14,1.-exp(-opening*1.58));
   float aperture=sky*sun711;
   float coverage=smoothstep(-.03,.07,nearWall);
   vec3 indirect711=mix(vec3(.427,.405,.39),vec3(.628,.617,.615),sun711)
     +vec3(.52,.628,.749)*aperture+vec3(.119,.077,.036)*max(-N.y,0.);
   ambient*=mix(vec3(1.),indirect711*occlusion,coverage);
   env*=mix(1.,(.32+.53*aperture+.17*sun711)*occlusion,coverage);
   float bounce=(.035+.057*sky)*(.48+.52*max(N.y,0.));
   diffuse*=mix(1.,.902+.104*occlusion,coverage);
   // Screen-independent aperture reflections are traced to each measured
   // opening. The edge spread follows microfacet roughness and path length.
   float nv=clamp(dot(N,V),.0,1.);
   vec3 fresnel711=F0+(1.-F0)*pow(1.-nv,5.);
   vec3 sky711=mix(vec3(.084,.113,.18),vec3(1.31,1.53,1.79),sun711);
   float attenuation=max(0.,1.-smoothstep(.16,.72,rough));
   float flash=min(1.,image711)*attenuation*smoothstep(.04,.48,denom);
   return coverage*(sky711*fresnel711*flash*1.57+occlusion*diffuse*bounce);
 }
 return vec3(0.);
}
#endif

`;
const fragmentBody= /* glsl */`
  vec4 sdzBase=sdzRead(0), sdzLight=sdzRead(1), sdzArg=sdzRead(2), sdzFinish=sdzRead(6);
  #ifdef SDZ_PROVEN_KIND
    const int sdzKind=SDZ_PROVEN_KIND;
  #else
    int sdzKind=int(sdzBase.x);
  #endif
  roughnessFactor=sdzBase.y;metalnessFactor=sdzBase.z;
  totalEmissiveRadiance=sdzLight.rgb*(sdzLight.w<0.?-sdzLight.w*mix(.002,1.,sdzDusk79):sdzLight.w);
  vec3 sdzPigment=diffuseColor.rgb;
  #ifndef USE_COLOR
    sdzPigment=sdzRead(7).rgb;
  #endif
  vec3 wp=sdzWorld, op=sdzLocal;
  #ifdef SDZ_WET_TRACK
    float rainFilm712=0., rainBlur712=0.;
    vec2 rainRipple712=vec2(0.);
  #endif
  vec3 sdzViewN=cross(dFdx(vViewPosition),dFdy(vViewPosition))*faceDirection;
  vec3 sdzTrueN=normalize((vec4(sdzViewN,0.)*viewMatrix).xyz);
  vec3 fn=vec3(sdzTrueN.x,-sdzTrueN.z,sdzTrueN.y);
  #ifdef SDZ_LEVEL_712
    float ny712=dot(normal,viewMatrix[1].xyz)*faceDirection;
    bool flatReceiver712=abs(ny712)>.99998&&abs(fn.z)>.99998&&wp.z>-.023&&wp.z<.32;
  #endif
  float bh=0.,bs=0.,bd=0.;
  #ifndef SDZ_BOTANY_ONLY
  if(sdzKind>=1&&sdzKind<=9) {
    bool asphalt=sdzKind==1, paving=sdzKind==2, wall=sdzKind>=3&&sdzKind<=5;
    bool glaze=sdzKind==4||sdzKind==5, stone=sdzKind==6;
    float macro=sdzNoise(wp*(asphalt?.66:.42),6.,.68);
    float grain=sdzNoise(wp*(asphalt?165.:wall?96.:54.),3.,.67);
    float streak=sdzNoise(wp*vec3(4.35,4.35,.245)*1.4,4.,.64);
    float sill=sdzRange(mod(wp.z-.89,3.84),2.49,3.83,.02,1.);
    float crest=sdzRange(wp.z,13.6,20.,.03,1.);
    float fall=sdzRange(streak,.43,.72,0.,1.)*max(sill,crest);
    float wet=sdzRange(wp.z+(macro-.5)*.41,stone?-1.24:.06,stone?-.72:.71,1.,0.);
    // The contact pass supplies surrounding geometry occlusion. Here the wall
    // base and stone undercuts retain their separate damp pigment.
    float contact=clamp(1.-abs(wp.z)/(wall?.68:.32),0.,1.)*(1.-abs(fn.z));
    float moss=wet*(.24+.76*contact);
    sdzPigment*=sdzRange(macro,.19,.82,wall?.74:.51,1.08);
    sdzPigment*=mix(vec3(1.),vec3(.38,.31,.24),fall*(wall?.28:.17));
    sdzPigment*=mix(vec3(1.),vec3(.18,.26,.097),moss*(stone?.75:.51));
    sdzPigment*=mix(vec3(1.),vec3(.39,.395,.33),contact*.32);
    roughnessFactor=sdzRange(grain,.21,.76,wall?.415:.49,wall?.72:.87);
    bh=grain;bs=stone?.55:glaze?.58:.32;
    bd=stone?.017:glaze?.0024:wall?.00145:asphalt?.007:.005;
    if(wall||paving) {
      vec3 tile=sdzKind==5?vec3(.049,.168,.00184):glaze?vec3(.093,.093,.00272):
                wall?vec3(.095,.045,.0014):vec3(.89,.46,.0037);
      vec2 xy=wall?vec2(wp.x*fn.y-wp.y*fn.x,wp.z):wp.xy;
      float seam=sdzJoint(xy,tile,glaze?.35:.72,wall?0.:.5);
      if(wall)seam*=sdzRange(abs(fn.z),.1,.78,1.,0.);
      sdzPigment*=mix(vec3(1.),vec3(.36,.343,.303),seam*(glaze?.93:.31));
      bh=grain*.41-seam*(glaze?1.34:.75);
      if(glaze)roughnessFactor=mix(sdzRange(grain,.2,.8,.24,.386),.723,seam);
    }
    if(sdzKind==4&&sdzArg.w==712.){
      bool cap712=abs(fn.z)>.7;
      vec2 tc712=cap712?wp.xy:vec2(wp.x+wp.y,wp.z-.017);
      vec2 cell712=tc712/sdzArg.xy;
      vec2 du712=dFdx(cell712),dv712=dFdy(cell712);
      vec2 footprint712=abs(du712)+abs(dv712);
      vec2 mortar712=ceramicBands(cell712,du712,dv712,vec2(2.*sdzArg.z)/sdzArg.xy);
      vec2 bed712=ceramicBands(cell712,du712,dv712,vec2(.0106)/sdzArg.xy);
      float seam712=ceramicUnion(mortar712);
      float bevel712=max(0.,ceramicUnion(bed712)-seam712);
      vec2 scale712=vec2(19.,12.);
      vec2 joint712=ceramicBands(cell712/scale712,du712/scale712,dv712/scale712,
                                vec2(.00999)/(sdzArg.xy*scale712));
      float line712=ceramicUnion(joint712);
      // Only the double-slit gable and the adjoining round-opening return
      // carry this deep horizontal joint. It falls on the ninth course.
      float cut712=0.;
      if(!cap712&&wp.x>=39.270&&wp.x<52.10&&wp.y< -34.15&&wp.y> -38.60){
        vec2 step712=vec2(1.,34.);
        cut712=ceramicBands((cell712-vec2(0.,9.))/step712,du712/step712,dv712/step712,
                            vec2(.021)/(step712*sdzArg.xy)).y;
      }

      // Walltone712 / slit wall and exposed bay tiles. Keep the 100 x 110 mm
      // module, its filtered cement, gloss, bevel and Blender colour samples.
      bool wtFront=abs(fn.y)>.998 && abs(wp.y+34.2335)<.0056 &&
                   wp.x>19.166 && wp.x<51.9981;
      bool wtSide=abs(fn.x)>.998 && abs(wp.x-51.998)<.002 &&
                  wp.y< -34.513 && wp.y> -38.477;
      if(sdzPane==0 && (wtFront || wtSide) && wp.z>.642 && wp.z<26.998 &&
         (wp.x>=39.2746 || wp.z>=3.788)){
        vec2 wtX=vec2(du712.x,dv712.x)*sdzArg.x;
        vec2 wtZ=vec2(du712.y,dv712.y)*sdzArg.y;
        // The construction grid replaces the generic 19 x 12 batch lines.
        // Actual batch colour differences remain in the material below.
        line712=0.;
        float wtV=0., wtH=0.;
        if(wtSide || wp.x>=39.2746){
          float wtLevel=mod(wp.z-.048,3.74);
          // Retain the 21 mm core at 1.007 m + 34 courses. The 12 mm
          // weathered shoulders give 38 mm effective width at distance.
          float wtJoint=wtLevel-.959;
          wtH=mix(wt712Band(wtJoint,.021,wtZ),wt712Band(wtJoint,.045,wtZ),.71);
          if(wtFront){
            float wtEdge=min(min(abs(wp.x-44.130),abs(wp.x-45.733)),
                             min(abs(wp.x-46.249),abs(wp.x-47.857)));
            wtV=mix(wt712Band(wtEdge,.021,wtX),wt712Band(wtEdge,.053,wtX),.75);
            float wtSlit=min(abs(wtLevel-2.609),abs(wtLevel-3.057));
            wtH=max(wtH,.81*wt712Lip(wtSlit,.021,.046,wtZ));
          }
        }else if(wp.z>=3.788){
          // Nine axes only. Lower doors and the seven ground windows have
          // their own non-periodic geometry. Do not continue this grid there.
          float wtAxis=19.968+2.210*clamp(floor((wp.x-19.968)/2.210+.5),0.,8.);
          float wtEdge=abs(abs(wp.x-wtAxis)-.739);
          wtV=.82*wt712Lip(wtEdge,.044,.068,wtX);
          float wtRow=clamp(floor((wp.z-.048)/3.74),1.,6.);
          float wtLift=wtRow<1.5?.481:wtRow<2.5?.449:wtRow<3.5?.379:
                       wtRow<4.5?.278:wtRow<5.5?.062:-.121;
          float wtZ0=wp.z-(.048+3.74*wtRow+wtLift);
          wtH=.74*max(wt712Lip(wtZ0-.854,.024,.043,wtZ),
                      wt712Lip(wtZ0-2.936,.032,.052,wtZ));
        }
        // Take the union once, never compound the old and new gable cut.
        cut712=max(cut712,wtV+wtH-wtV*wtH);
        // Reuse the original filtered runoff field and the original dirt
        // mix. Concentrate it just below the folded coping, without a new map.
        float wtCap=1.-smoothstep(.04,.65,26.995-wp.z);
        fall=max(fall,wtCap*clamp((streak-.32)*2.9,0.,1.));
      }
      float batch712=ceramicLots(cell712,footprint712,17.08);
      float mesa712=sdzRandom(vec3(floor(cell712/scale712),77.1)).x-.5;
      vec3 clay712=sdzRead(7).rgb*(1.016+.149*batch712+.04*mesa712+.113*(macro-.5)+.031*(grain-.5));
      clay712*=mix(vec3(1.),vec3(.72,.698,.635),fall*.32+contact*.41);
      clay712*=mix(vec3(1.),vec3(.574,.61,.48),moss*.49);
      // Rough, porous cement and a weathered glaze lip, both in linear RGB.
      vec3 grout712=sdzRead(3).rgb*(.94-.094*fall+.089*(grain-.5));
      sdzPigment=mix(clay712,grout712,seam712);
      sdzPigment*=1.-bevel712*(.254+.163*fall)-.233*line712;
      sdzPigment=mix(sdzPigment,vec3(.028,.034,.033)*(.97+.20*(macro-.5)),cut712);
      bh=.071*grain-.92*seam712-.21*line712+.077*batch712-.195*bevel712-1.20*cut712;
      bs=.47;bd=.00212;
      float fill712=max(seam712,cut712);
      roughnessFactor=clamp(.33+.162*(grain-.5)+.058*batch712+.405*fill712+
                            .077*fall+.136*bevel712,.247,.862);
      sdzFinish.x*=1.-.92*fill712-.27*bevel712*(1.-fill712);
    }
    if(asphalt||paving) {
      float pool=sdzNoise(wp*vec3(.73,1.21,1.)*.69,5.,.65);
      float puddle=sdzRange(pool+macro*.32,asphalt?.718:.752,asphalt?.736:.785,0.,1.);
      roughnessFactor=mix(sdzRange(grain,.2,.8,.44,.66),.02,puddle);
      sdzPigment*=mix(vec3(1.),vec3(.39,.43,.445),puddle);
      bh=mix(bh,grain*.024,puddle);
    } else if(stone) {
      float pores=sdzNoise(wp*12.2,6.,.68);
      sdzPigment*=mix(1.,sdzRange(pores,.282,.70,.51,1.2),.68);
      roughnessFactor=mix(roughnessFactor,.105,wet);bh+=pores*2.54;
    } else if(sdzKind==7) {
      sdzPigment*=vec3(.45,.59,.347);roughnessFactor=sdzRange(macro,.2,.8,.67,.95);
    } else if(sdzKind==8) {
      bh=sdzNoise(wp*vec3(3.,3.,25.)*4.1,3.,.64);
      sdzPigment*=sdzRange(bh,.2,.82,.46,1.18);
    }
  } else if(sdzKind==10) {
    bh=sdzNoise(wp*vec3(1.62,1.62,.42)*5.08,5.,.68);bs=.12;bd=.00027;
    roughnessFactor=sdzRange(bh,.26,.73,.03,.08);
    float dust77=smoothstep(.51,.75,bh);
    float rise77=sdzPerlin(wp*vec3(.48,.48,.164));
    // The per-vertex linear RGB is the surveyed glass tint, even for
    // fully transmitting materials. Keep the low-frequency surface variation.
    sdzPigment*=.998+.024*rise77;
    roughnessFactor=clamp(roughnessFactor+.075*dust77+.026*rise77,.036,.196);
    bh+=.042*rise77;
  } else if(sdzKind==11) {
    vec2 tc=vec2(mix(wp.x,wp.y,abs(fn.x)),mix(wp.z,wp.y,abs(fn.z)));
    float seam=sdzJoint(tc,sdzArg.xyz,.46,0.);
    float wash=sdzNoise(wp*vec3(3.6,3.6,.35)*1.45,5.,.59);
    float fleck=sdzNoise(wp*61.,3.,.61);
    sdzPigment=mix(sdzPigment*sdzRange(wash,.21,.71,.75,1.05),vec3(.207,.181,.15),.78*seam);
    roughnessFactor=sdzRange(fleck,.2,.8,.32,.56);bh=fleck*.12-seam;bs=.30;bd=.0047;
    // Ceramic dust in recesses and rain runs below flashings.
    float width77=max(length(dFdx(tc)),length(dFdy(tc)));
    float bead77=smoothstep(.48,.77,wash)*(1.-abs(fn.z));
    float edge77=sdzPerlin(wp*vec3(1.7,1.7,.36));
    float base77=(1.-smoothstep(.04,.75,abs(wp.z)+.063*edge77))*(1.-abs(fn.z));
    sdzPigment*=vec3(1.,1.007,1.021)*(1.-.145*bead77-.174*base77+.069*edge77);
    roughnessFactor=mix(roughnessFactor,.762,clamp(.71*seam+.31*bead77,0.,1.));
    bh+=.13*(fleck-.5)*(1.-smoothstep(.005,.04,width77));
  } else if(sdzKind==12) {
    bh=sdzNoise(wp*vec3(.84,1.95,1.)*193.,3.,.56);bs=.53;bd=.0067;
    float broad=sdzNoise(wp*.96,5.,.57);
    sdzPigment*=sdzRange(bh,.17,.83,.54,1.48)*sdzRange(broad,.28,.75,.77,1.09);
  } else if(sdzKind==13) {
    bh=sdzNoise(wp*62.,3.,.58);bs=.22;bd=.00042;
    sdzPigment=mix(vec3(.741,.744,.712),vec3(.264,.298,.295),sdzTerrazzo(wp*131.))
                 *sdzRange(bh,.18,.8,.75,1.01);
  } else
  #endif
  if(sdzKind==14) {
    bool planeTree=sdzArg.x>.5;
    vec3 q=op*(planeTree?vec3(5.,5.,3.5):vec3(23.,23.,3.2));
    q+=.27*vec3(sdzPerlin(q+123.21),sdzPerlin(q+144.47),sdzPerlin(q+162.58));
    bh=sdzNoise(q,3.,.5);bs=.17;bd=planeTree?.014:.021;
    vec3 a=sdzRead(3).rgb,b=sdzRead(4).rgb,c=sdzRead(5).rgb;
    if(planeTree)sdzPigment=bh<.50?a:bh<.57?b:bh<.72?sdzArg.yzw:c;
    else sdzPigment=mix(mix(a,b,sdzRange(bh,.27,.50,0.,1.)),c,sdzRange(bh,.50,.72,0.,1.));
  } else if(sdzKind==15) {
    vec2 tc=sdzLeaf.xy;
    // Fade subpixel veins into their area means instead of aliasing as the
    // camera moves. The original leaf tint and all near detail remain.
    vec2 leafPixel=fwidth(tc);
    float edge=abs(tc.y-.5), phase=(tc.x-edge*.36)*8.;
    float midRaw=max(0.,1.-edge*49.), veinRaw=max(0.,1.-fract(phase)*10.);
    float midBlur=smoothstep(.012,.061,leafPixel.y), veinBlur=smoothstep(.05,.48,fwidth(phase));
    float mid=mix(midRaw,1./49.,midBlur), veins=mix(veinRaw,.05,veinBlur);
    float flecks=mix(sdzNoise(vec3(tc,0.)*9.,2.4,.5),.5,smoothstep(.036,.18,max(leafPixel.x,leafPixel.y)));
    float fac=sdzLeaf.z*.72+sdzSeed*.12+flecks*.22+mid*.22+veins*.08;
    sdzPigment=mix(sdzRead(3).rgb,sdzRead(4).rgb,clamp(fac,0.,1.));
    float canopy77=smoothstep(1.7,11.5,wp.z+.46*sdzSeed);
    sdzPigment*=mix(vec3(.835,.929,.884),vec3(1.025,1.09,1.035),canopy77);
    // Height goes through dFdx/dFdy inside sdzBump. Apply the footprint to
    // bump strength, never differentiate the derivatives themselves.
    bh=midRaw+veinRaw*.25;bs=.14;bd=.00032*(1.-max(midBlur,veinBlur));
  }
  #ifndef SDZ_BOTANY_ONLY
  else if(sdzKind==16) {
    sdzPigment*=mix(.50,1.39,sdzNoise(op*sdzArg.xyz*4.,2.,.5));
  } else if(sdzKind==17) {
    float chips=sdzNoise(wp*sdzArg.x,3.2,.61);
    sdzPigment*=sdzRange(chips,.29,.72,1.-sdzArg.y,1.+sdzArg.y);
  } else if(sdzKind==18) {
    bh=sdzNoise(op*2.8,6.2,.5);bs=1.;bd=.009;
    sdzPigment=mix(vec3(.107,.108,.097),vec3(.417,.398,.368),sdzRange(bh,.30,.69,0.,1.));
  } else if(sdzKind==19) {
    float chips=sdzNoise(op*sdzArg.x,2.,.5);
    sdzPigment=mix(sdzRead(3).rgb,sdzRead(4).rgb,sdzRange(chips,sdzArg.y,sdzArg.z,0.,1.));
  } else if(sdzKind==20) {
    bool grass=sdzArg.x<1.;
    float variation=grass?.35:.78;
    if(!grass)sdzPigment*=sdzRange(sdzNoise(wp*sdzArg.x,5.,.5),.265,.735,variation,2.-variation);
    if(!grass||sdzArg.y<=0.){bh=sdzNoise(wp*(grass?49.:235.),2.,.5);bs=.27;bd=grass?.011:.002;}
    if(!grass) {
      float broad712=sdzPerlin(wp*vec3(1.36,1.69,1.));
      float grit712=sdzPerlin(wp*vec3(84.1,102.3,78.));
      float field712=max(length(dFdx(wp)),length(dFdy(wp)));
      float edge712=(1.-smoothstep(.004,.042,field712));
      float chips712=grit712*edge712;
      float wear712=smoothstep(.13,.41,grit712+.138*broad712)*edge712;
      sdzPigment*=1.+.133*broad712+.24*chips712;
      if(sdzArg.z>.5)sdzPigment*=.95-.235*wear712;
      roughnessFactor=clamp(.821-.059*broad712+.068*chips712-.057*sdzArg.z,.702,.972);
      bh+=.74*chips712;bs=.33;bd=.00234;
      #ifdef SDZ_WET_TRACK
      if(sdzCloud712>.5&&sdzRainOn&&wp.z>.079&&wp.z<.147&&abs(fn.z)>.98&&
        ((wp.x>5.&&wp.x<104.&&wp.y<168.&&wp.y> -22.)||
         (wp.x>53.&&wp.x<140.&&wp.y<15.&&wp.y> -74.))){
      // Rain preset, inside the existing non-grass branch. rfP is plan XY
      // in metres. One water surface crosses every paint and rubber mesh.
      vec2 rfP = vec2(wp.x+150.,213.-wp.y);
      vec2 rfQ = rfP-vec2(240.,196.);
      float rfPaint = step(.5,sdzArg.z);
      float rfRun = step(6.,sdzArg.x);
      float rfRed = rfRun*(1.-rfPaint);
      // Only the distinct shoulder beside the bleachers has a measured
      // grain. P286 resolves about 165 ridges/m across the length.
      bool rfApronRib=rfRed>.5&&rfP.x>=250.&&rfP.x<251.711&&rfP.y>=131.36
                     &&rfP.y<219.51&&abs(wp.z-.1)<.00017;
      float rfPhase=165.*(wp.x-100.)+.58*(wp.y-24.);
      vec2 rfSpan=abs(vec2(dFdx(rfPhase),dFdy(rfPhase)));
      float rfBand=1.-smoothstep(.275,.546,max(rfSpan.x,rfSpan.y));
      float rfRidge=rfApronRib?cos(6.2831853*rfPhase+.29*broad712)*rfBand:0.;
      float rfApron = 1.-step(.16,abs(sdzArg.x-4.4));
      float rfCourt = 1.-rfRun-rfApron;
      float rfBlue = 1.-step(.16,abs(sdzArg.x-4.8));

      // Filter each octave at the current projected footprint. All ripples
      // are stationary after rain. No frame, camera or marking seeds.
      float rfWide = sdzPerlin(vec3(mat2(.343,-.071,.058,.177)*rfQ,.73))
                   * (1.-smoothstep(.85,2.75,field712));
      float rfWeft = sdzPerlin(vec3(mat2(.56,.43,-.38,.98)*rfQ,1.28))
                   * (1.-smoothstep(.25,.89,field712));
      float rfPatch = sdzPerlin(vec3(mat2(3.87,-1.6,1.18,2.63)*rfQ,2.41))
                    * (1.-smoothstep(.062,.23,field712));
      float rfSkin = sdzPerlin(vec3(mat2(12.1,9.6,-6.2,17.8)*rfQ,3.65));
      float rfFine = rfSkin*(1.-smoothstep(.013,.049,field712));
      float rfResolved = 1.-smoothstep(.0029,.010,field712);
      float rfChip = grit712*rfResolved;
      float rfBinder = broad712*(1.-smoothstep(.147,.59,field712));
      float rfPore = bh-.5-.74*chips712;

      // Survey proxies from P203 and P232. Weighted normalised distances
      // to shallow depressions, broken up by the same drainage field.
      vec2 rfBed = rfP+vec2(.26*rfWeft+.108*rfPatch,.25*rfWide+.121*rfPatch);
      float rfBowl = length((rfBed-vec2(245.86,215.07))*vec2(1.48,2.82));
      rfBowl = min(rfBowl,length((rfBed-vec2(245.39,211.21))*vec2(1.08,.89)));
      rfBowl = min(rfBowl,length(mat2(.50,-.48,.13,1.85)*(rfBed-vec2(231.59,212.42))));
      rfBowl = min(rfBowl,length(mat2(.64,-.36,.14,1.59)*(rfBed-vec2(233.08,205.23))));
      rfBowl = min(rfBowl,length(mat2(.78,.91,-.245,2.92)*(rfBed-vec2(240.79,197.66))));
      rfBowl = min(rfBowl,length((rfBed-vec2(241.57,183.18))*vec2(1.19,.94)));
      rfBowl = min(rfBowl,.28+length((rfBed-vec2(247.56,209.73))*vec2(.49,.82)));
      rfBowl = min(rfBowl,.30+length((rfBed-vec2(240.46,211.65))*vec2(1.17,.84)));
      rfBowl = min(rfBowl,.15+length((rfBed-vec2(222.02,222.43))*vec2(.34,.51)));
      float rfTrough = 1.-smoothstep(249.42,251.62,rfP.x);
      float rfOuter = (1.-rfTrough)*smoothstep(194.,200.,rfP.y)
                     *(1.-smoothstep(216.,222.,rfP.y));
      float rfInner = 1.-smoothstep(1.6,5.6,length((rfP-vec2(241.4,185.7))*vec2(1.,.46)));
      float rfLevel = .35*rfWide+.216*rfWeft+.148*rfPatch+.064*rfFine;
      float rfSoak = clamp(.43+1.52*rfLevel+.40*rfOuter+.27*rfInner
                     +.085*rfApron+.105*rfCourt,0.,1.);
      float rfDepth = rfLevel+.042*rfApron+.06*rfCourt+.056*rfOuter
                    +.67*max(0.,1.27-rfBowl);
      float rfSoft = .078+.32*min(.55,field712);
      float rfPool = smoothstep(.304-rfSoft,.304+rfSoft,rfDepth)
                   *(1.-smoothstep(.34,1.94,field712));
      float rfWet = mix(rfSoak,1.,rfPool);

      // Unpolarised air/water Fresnel. Compute against the plane, not
      // sparse individual grains. The caller composites radiance once.
      float rfCos = clamp(abs(cameraPosition.y-wp.z)/max(.0001,length(vViewPosition)),0.,1.);
      float rfRefr = sqrt(1.-(1.-rfCos*rfCos)/1.776889);
      vec2 rfA = vec2(rfCos,1.333*rfCos);
      vec2 rfB = vec2(1.333*rfRefr,rfRefr);
      vec2 rfR = (rfA-rfB)/(rfA+rfB);
      float rfFresnel = .5*dot(rfR,rfR);
      float rfCover = clamp(.255+.479*rfSoak+.038*rfApron+.078*rfCourt
                      -.16*rfPaint-.085*rfPatch-.13*rfChip, .11,.9);
      rainFilm712 = rfFresnel*mix(rfCover,.978,rfPool);
      rainBlur712 = mix(clamp(.377-.135*rfSoak-.04*rfCourt-.026*rfPaint
                         +.029*rfPatch,.19,.39),.042+.013*abs(rfWeft),rfPool);
      rainRipple712 = vec2(rfPatch+.57*rfFine+.27*rfWeft,
                         -rfFine+.63*rfWeft-.31*rfPatch)*mix(.0047,.00155,rfPool);

      // Existing frequencies, including the 235/m pore field, are retained.
      // Band-limit the wet aggregate and the openings in worn paint.
      float rfOld = max(.36,1.+.133*broad712+.24*chips712);
      float rfNew = 1.+.072*rfBinder+.208*rfChip+.207*rfPore+.049*rfFine;
      float rfWear = smoothstep(.125,.425,grit712+.14*broad712)*rfResolved;
      sdzPigment *= (rfNew/rfOld)*mix(1.,(.95-.355*rfWear)/(.95-.235*wear712),rfPaint);

      // Warm aged EPDM, cool green surround and distinct court colours.
      // Keep the pale stencil separate from the ochre lane arrows.
      vec3 rfRubber = mix(vec3(1.31,1.132,1.103),vec3(1.064,1.127,1.093),rfRun);
      rfRubber = mix(rfRubber,mix(vec3(1.15,1.087,1.092),vec3(1.08,1.09,1.018),rfBlue),rfCourt);
      float rfChalk = smoothstep(.52,.86,min(sdzPigment.b,sdzPigment.r)
                     /max(.0001,max(sdzPigment.r,sdzPigment.g)));
      vec3 rfInk = mix(vec3(1.033,.838,.935),vec3(1.335,1.049,.963),rfChalk);
      sdzPigment *= mix(rfRubber,rfInk,rfPaint);
      // P203: lighter aggregate on the turquoise apron at the south turn.
      // Exclude stripes and standing water. Leave the wet film intact.
      float turn712=smoothstep(178.,192.,rfP.y);
      float kG=rfApron*(1.-rfPaint)*(1.-rfPool)*turn712;
      sdzPigment=mix(sdzPigment,sdzPigment*vec3(1.38,1.22,1.13)+vec3(.033,.030,.024),kG);
      sdzPigment.r*=1.+turn712*rfRed*(1.145/1.064-1.);
      // Saturation darkens the aggregate, without darkening any paint.
      sdzPigment*=1.-(mix(.267,.18,turn712)+(rfApronRib?.137:0.))*rfRed+.104*rfRidge;
      sdzPigment *= mix(1.-.072*rfSoak,.635+.285*rfPaint,rfPool);
      sdzPigment = min(sdzPigment,vec3(1.));

      // This lobe is the granular substrate below the projected film.
      // Height must stay free of screen derivatives for the later sdzBump.
      roughnessFactor = clamp(.633-.207*rfWet-.054*rfPaint-.048*rfCourt
                        +.052*rfBinder+.055*rfChip,.329,.74);
      roughnessFactor-=.054*rfRidge;
      bh = .70*grit712+.19*rfSkin+.065*broad712+.22*rfRidge;
      bs = .315*(1.-.841*rfWet);
      bd = .00225*rfResolved;
      }
      #endif
    }
    if(grass&&sdzArg.y>0.) {
      // P235 + P232. World metres relative to the former T012 green area.
      // Keep XY continuous across the overlapping grass and chalk meshes.
      vec2 q712=vec2(wp.x-67.15,69.75-wp.y);
      float bed712=sdzNoise(vec3(mat2(.104,-.027,.041,.081)*q712,3.76),5.,.59)-.5;
      float wet712=sdzNoise(vec3(mat2(.231,.429,-.144,.923)*q712,5.12),3.,.61)-.5;
      float patch712=sdzNoise(vec3(mat2(2.24,-1.13,.69,3.95)*q712,8.19),3.,.60)-.5;
      // Integrate the five higher frequency fields along a long pixel
      // footprint. At grazing angles the across-blade detail remains visible.
      // Axis changes occur wholly in the isotropic range (aspect <= 1.18).
      vec3 field712[5];
      field712[0]=vec3(mat2(8.11,2.62,-3.75,5.19)*q712,7.70);
      field712[1]=vec3(mat2(20.25,-7.49,10.2,16.22)*q712,3.11);
      field712[2]=vec3(q712*52.,6.54);
      field712[3]=vec3(mat2(86.22,-4.98,22.43,20.12)*q712,1.90);
      field712[4]=vec3(mat2(39.87,-16.21,63.52,9.74)*q712,3.48);
      float detail712[5];
      for(int k712=0;k712<5;++k712) {
        vec3 pos712=field712[k712];
        vec3 du712=dFdx(pos712),dv712=dFdy(pos712);
        float u712=length(du712),v712=length(dv712);
        float major712=max(u712,v712),minor712=min(u712,v712);
        vec3 axis712=(u712>v712?du712:dv712)/3.;
        float elong712=smoothstep(1.18,2.10,major712/max(minor712,.00001));
        float fall712=k712==0?.56:k712==1?.57:k712==2?.58:k712==3?.52:.53;
        float value712=0.,norm712=0.,w712=1.;
        for(int j712=0;j712<=(k712==2?4:2);++j712) {
          float area712=elong712*smoothstep(.30,.72,major712);
          float a712=(1.-area712)*(1.-smoothstep(.30,1.10,major712));
          float b712=area712*(1.-smoothstep(.30,1.10,max(minor712,major712/3.)))/3.;
          if(a712+b712>0.) {
            float band712=(a712+b712)*sdzPerlin(pos712);
            if(b712>0.)band712+=b712*(sdzPerlin(pos712-axis712)+sdzPerlin(pos712+axis712));
            value712+=w712*band712;
          }
          // Retain each octave's DC weight even for subpixel wavelengths.
          norm712+=w712;w712*=fall712;
          pos712*=2.;axis712*=2.;major712*=2.;minor712*=2.;
        }
        detail712[k712]=.5*value712/norm712;
      }
      float tuft712=detail712[0],mat712=detail712[1],root712=detail712[2];
      float fibre712=detail712[3],reed712=detail712[4];
      float edge712=max(abs(q712.x)-12.45,abs(q712.y)-45.42);
      float strip712=smoothstep(-5.,7.,-edge712+10.*bed712+4.*wet712);
      vec2 goal712=(q712-vec2(20.9,36.))/vec2(12.,10.);
      float shoulder712=smoothstep(-1.10,-.02,-dot(goal712,goal712)+1.45*bed712+.81*wet712);
      // P235 / P232. Ground sections are fixed in the same metre frame as
      // the eight grass layers. Keep the eye only for foreshortening, tip
      // occlusion and pixel integration. No screen-space seeds or time.
      vec2 gtRay=q712-(cameraPosition.xz+vec2(-67.15,69.75));
      float gtRange=max(.00001,length(gtRay));
      vec2 gtD=gtRay/gtRange;
      vec2 gtU=dFdx(q712),gtV=dFdy(q712),gtT=vec2(-gtD.y,gtD.x);
      float gtW=length(vec2(dot(gtT,gtU),dot(gtT,gtV)));
      float gtL=length(vec2(dot(gtD,gtU),dot(gtD,gtV)));
      float gtSlope=abs(cameraPosition.y-.13)/gtRange;
      float gtSide=smoothstep(2.2,4.8,gtRange)*(1.-smoothstep(.31,.52,gtSlope));
      float gtGrazing=1.-smoothstep(.041,.088,gtSlope);
      float gtCover=gtSide*smoothstep(.0018,.0063,gtL)*(1.-smoothstep(.052,.096,gtW))
                   *(1.-smoothstep(.80,1.80,gtL));
      // The green remnant at the near left of P235 projects to y+.133x
      // near 8.41 m. Its damp edge, the second distant growth and the
      // outer shoulder near the small goal remain irregular in plan.
      float ridge712=abs(q712.y-8.41+.133*q712.x+.89*wet712+.39*patch712);
      float trace712=smoothstep(-.61,-.04,-ridge712)
                    *smoothstep(-26.,-15.,-abs(q712.x+6.))
                    *(.57+.43*smoothstep(-7.,3.,q712.x));
      float gtApron=smoothstep(5.,20.,q712.x+3.*bed712)
                   *smoothstep(40.,53.,q712.y+2.3*wet712);
      gtApron*=.54+.56*gtApron;
      vec2 gtBend=vec2(q712.x-5.8,q712.y-30.04+.18*q712.x)/vec2(8.8,1.65);
      float gtRemnant=smoothstep(-1.13,-.08,-dot(gtBend,gtBend)+1.65*bed712+1.44*wet712);
      float gtDamp=smoothstep(-17.,-6.,-abs(q712.y-9.+2.4*bed712+1.9*wet712))
                  *smoothstep(-24.,-10.,-abs(q712.x-2.));
      gtDamp*=1.-.76*smoothstep(1.,6.,q712.x)*smoothstep(-4.,-1.,-abs(q712.y-5.2+1.75*bed712));
      float gtVisible=smoothstep(.055,.202,gtSlope);
      // Coarser growth persists on the southern half in P232. Only where
      // upright tips resolve can they shelter the soil-level microcontrast.
      float gtSouth=smoothstep(26.,41.,q712.y+4.*bed712)*(1.-smoothstep(.02,.68,shoulder712));
      float gtShelter=gtVisible*(1.-gtSouth)*gtCover;
      float gtRoot=.493+.363*gtVisible+.447*shoulder712+.454*gtGrazing
                  +gtSouth*(.21+.50*gtGrazing)-.089*gtShelter;
      float growth712=smoothstep(.018,.23,.5*bed712+(.57*wet712+.68*patch712)*gtRoot+
        .57*tuft712+.48*mat712+.029*strip712+.119*shoulder712+.154*trace712+
        .066*gtApron+.128*gtRemnant+.019*(1.-gtVisible));
      float fresh712=clamp(.07+.06*strip712+.68*growth712+.092*shoulder712+.22*gtApron,0.,1.);
      float straw712=smoothstep(-.16,.16,.65*bed712-(.31*wet712+.29*patch712)*gtRoot*(1.+.255*gtSouth)+
        .24*tuft712+.55*mat712);
      vec3 dry712=mix(vec3(.230,.156,.050),vec3(.416,.291,.103),straw712);
      vec3 green712=mix(vec3(.035,.074,.016),vec3(.123,.172,.044),straw712);
      float fibreGain712=sdzCloud712>.5?.617:1.;
      float blades712=clamp(1.+(.36*tuft712+(.91*mat712+1.16*root712+1.51*fibre712+
                            1.54*reed712)*fibreGain712)*(1.-.29*gtShelter),.39,1.75);
      sdzPigment=mix(dry712,green712,fresh712)*blades712;
      vec3 gtTips=mix(vec3(1.034,.917,.849),vec3(1.436,1.296,1.24),
                      1.-smoothstep(.052,.201,gtSlope));
      gtTips*=mix(vec3(1.),vec3(.930,.964,.992),smoothstep(.217,.334,gtSlope));
      sdzPigment*=mix(vec3(1.),gtTips,gtSide*(1.-.70*smoothstep(.16,.86,fresh712)));
      sdzPigment*=1.+gtApron*vec3(.134,.256,.237)-gtDamp*vec3(.077,.074,.084)
                  +.032*gtSouth*(1.-smoothstep(.40,.92,gtApron))
                  -gtShelter*vec3(.018,.004,.006);
      if(gtCover>0.) {
        vec2 gtLog=log2(max(vec2(gtW,gtL),vec2(.00001))/vec2(.00375,.012));
        float gtLevel=clamp(max(1.7095113*gtLog.x,gtLog.y),0.,8.);
        float gtStep=smoothstep(0.,1.,fract(gtLevel));
        vec2 gtSignal=vec2(0.);
        float gtEnergy=0.;
        for(int gtK=0;gtK<4;++gtK) {
          float gtBand=floor(gtLevel)+(gtK<2?0.:1.);
          vec2 gtN=mod(gtBand,2.)<.5?vec2(.92718385,.37460659):vec2(.9945219,.10452846);
          bool gtCross=(gtK&1)!=0;
          if(gtCross)gtN=vec2(-gtN.y,gtN.x);
          float gtDot=dot(gtD,gtN);
          float gtFace=smoothstep(.42,.88,abs(gtDot))*(gtK<2?1.-gtStep:gtStep);
          if(gtFace>0.) {
            vec2 gtA=vec2(-gtN.y,gtN.x);
            vec2 gtCell=exp2(vec2(.5849625,1.)*gtBand)
                       *(gtCross?vec2(.0045,.025):vec2(.00605,.0145));
            vec2 gtSpan=vec2(gtW/(gtCell.x*abs(gtDot)),gtL*abs(gtDot)/gtCell.y);
            gtFace*=1.-smoothstep(.67,1.18,max(gtSpan.x,gtSpan.y));
            if(gtFace<=0.)continue;
            float gtRow=dot(gtN,q712)/gtCell.y;
            vec2 gtPair=vec2(0.,1.)-fract(gtRow);
            vec2 gtX=(dot(gtA,q712)+gtPair*(gtCell.y*dot(gtA,gtD)/gtDot))/gtCell.x;
            // Each physical section keeps one stagger, even across a cell
            // or level boundary. C1 interpolation avoids a moving seam.
            gtX+=fract((floor(gtRow)+vec2(0.,1.))*.75487767+gtBand*.5698403);
            uvec4 gtCells=uvec4(ivec2(floor(gtX)).xxyy)+uvec4(0,1,0,1);
            uvec4 gtRows=uvec4(int(floor(gtRow)))+uvec4(0,0,1,1);
            uvec4 gtBits=sdzHash(gtCells,gtRows,uvec4(7123+int(gtBand)*2+(gtK&1)));
            vec2 gtF=fract(gtX);
            vec2 gtEase=smoothstep(0.,1.,gtF);
            float gtRise=smoothstep(0.,1.,-gtPair.x);
            vec4 gtWeights=vec4(1.-gtEase.x,gtEase.x,1.-gtEase.y,gtEase.y)
                          *vec4(1.-gtRise,1.-gtRise,gtRise,gtRise)*gtFace;
            // Reuse the same four 32-bit samples for a local value and
            // two slopes. The three coefficients have unit squared norm.
            // Fade each slope with the actual projected pixel footprint.
            vec2 gtRate=vec2(4.34,3.82)*(1.-smoothstep(.507,1.025,gtSpan));
            vec4 gtDX=(gtF.xxyy-vec4(0.,1.,0.,1.))*gtRate.x;
            vec4 gtDY=-gtPair.xxyy*gtRate.y;
            vec4 gtInv=1./(1.+.25*(gtDX*gtDX+gtDY*gtDY));
            uvec4 gtSpin=(gtBits*0x9e3779b9u)^(gtBits>>13u);
            vec4 gtValue=vec4(gtBits&65535u)/32767.5-1.;
            vec4 gtGradX=vec4(gtSpin&65535u)/32767.5-1.;
            vec4 gtGradY=vec4(gtSpin>>16u)/32767.5-1.;
            vec4 gtLightness=(2.*gtInv-1.)*gtValue+gtInv*(gtDX*gtGradX+gtDY*gtGradY);
            gtSignal+=vec2(dot(gtWeights,gtLightness),
                           dot(gtWeights,vec4(gtBits>>16u)/32767.5-1.));
            gtEnergy+=dot(gtWeights,gtWeights);
          }
        }
        gtSignal*=inversesqrt(max(.0025,gtEnergy));
        vec3 gtTint=mix(vec3(.84,.985,.87),vec3(1.105,1.012,.96),
                        smoothstep(-.65,-.02,gtSignal.y));
        gtTint=mix(gtTint,vec3(.987,.99,1.14),smoothstep(.22,.72,gtSignal.y));
        float gtContrast=(.145+.176*smoothstep(.04,.142,gtSlope)
                         +.194*smoothstep(.12,.296,gtSlope)+.025*shoulder712+.025*gtGrazing
                         +.026*gtShelter-.046*gtApron)
                         *(sdzCloud712>.5?1.:1.105);
        float gtLight=clamp(1.+gtContrast*gtSignal.x,.23,1.93);
        sdzPigment*=mix(vec3(1.),gtLight*gtTint,gtCover);
      }
      sdzPigment=min(sdzPigment,vec3(.98));
      if(sdzArg.y==2.)sdzPigment=mix(sdzPigment,vec3(.54,.54,.35),.13);
      bh=.50+.085*patch712+.20*tuft712+.38*mat712+.41*root712+.38*fibre712+.36*reed712;
      bs=.39;bd=.0104;
      roughnessFactor=clamp(.955-.075*fresh712+.03*mat712+.081*tuft712,.87,.995);
    } else if(grass) {
      // Old campus, stadium footage 10–18s. Fade the mowing ridges before aliasing at distance.
      vec2 pitch77=vec2(wp.x+150.,213.-wp.y);
      float broad77=sdzNoise(vec3(pitch77*vec2(.115,.081),3.76),4.,.59);
      float grain77=sdzNoise(vec3(pitch77*vec2(1.52,.95),5.12),2.,.51);
      float px77=max(fwidth(pitch77.x),fwidth(pitch77.y));
      float lip77=(grain77-.5)*.24+(broad77-.5)*.49;
      vec2 d77=abs(pitch77-vec2(217.15,143.25))-vec2(12.45,45.42);
      float fill77=1.-smoothstep(-.09-px77,.09+px77,max(d77.x,d77.y)+lip77);
      float wear77=smoothstep(.30,.69,broad77+.39*(grain77-.5));
      float row77=sin(30.05*pitch77.x+1.86*lip77+.081*pitch77.y)*(1.-smoothstep(.035,.126,px77));
      float side77=smoothstep(228.6,232.,pitch77.x)+1.-smoothstep(172.,179.,pitch77.x);
      vec3 dry77=mix(vec3(.143,.172,.038),vec3(.424,.286,.132),wear77);
      dry77=mix(dry77,vec3(.382,.309,.184),.49*side77);
      vec3 wet77=mix(vec3(.065,.125,.032),vec3(.142,.244,.059),wear77);
      vec3 turf77=mix(dry77,wet77,fill77);
      if(pitch77.y>204.) turf77=mix(vec3(.065,.095,.028),vec3(.205,.245,.08),wear77);
      // Slot .003 alone. Retain tufts, root grain, rows, relief and the
      // original darker border along the six surveyed island edges.
      if(sdzArg.z==3.) {
        float gtBank=sdzGrassMargin712(pitch77);
        float gtCore=smoothstep(-.34,1.38,gtBank+2.9*lip77);
        float gtTone=smoothstep(.18,.81,wear77+.42*(grain77-.5));
        vec3 gtHay=mix(vec3(.572,.323,.099),vec3(.754,.445,.159),gtTone);
        turf77=mix(turf77,gtHay,.31+.69*gtCore);
      }
      // Thin retained pitch markings are only weakly visible on the flight.
      if(wp.z>.14&&pitch77.y<198.)turf77=mix(turf77,vec3(.54,.54,.35),.13);
      float tuft77=sdzPerlin(vec3(pitch77*vec2(9.2,5.4),7.7));
      float blades77=1.+.86*(bh-.5)*(1.-smoothstep(.018,.11,px77))+.265*tuft77*(1.-smoothstep(.064,.245,px77));
      sdzPigment=turf77*blades77*(.919+.151*grain77+.066*row77*(1.-.83*fill77));
      bs=.34;bd=.008;roughnessFactor=.925;
    }
  } else if(sdzKind==21) {
    float stain=sdzNoise(wp*2.8,5.,.74);
    sdzPigment=mix(mix(sdzRead(3).rgb,sdzPigment,sdzRange(stain,.22,.55,0.,1.)),
                   sdzRead(4).rgb,sdzRange(stain,.55,.77,0.,1.));
    bh=sdzNoise(wp*153.,2.7,.5);bs=.22;bd=.0028;
  } else if(sdzKind==22) {
    bh=sdzNoise(wp*sdzArg.x,4.7,.5);bs=.36;bd=sdzArg.y;
    sdzPigment*=mix(.52,1.62,bh);
  } else if(sdzKind==23) {
    vec2 st=sdzLeaf.xy;
    if(!sdzUsesUV)st=vec2(mix(op.x,op.y,abs(fn.x)),mix(op.z,op.y,abs(fn.z)));
    float seam=sdzJoint(st,vec3(.096,.096,.0026),.28,0.);
    sdzPigment*=mix(mix(1.,.92,sdzRandom(vec3(floor(st/.096),2.)).x),.32,seam);
    bh=-seam;bs=.38;bd=.002;
  } else if(sdzKind==24) {
    bh=sdzNoise(op*sdzArg.x,3.,.5);bs=.235;bd=.006;sdzPigment*=mix(.52,1.4,bh);
  } else if(sdzKind>=25&&sdzKind<=27) {
    vec2 tc=sdzKind==27?vec2(op.x+op.y,op.z):op.xy;
    bh=sdzJoint(tc,sdzArg.xyz,0.,sdzArg.w);
    tc/=sdzArg.xy;tc.x+=mod(floor(tc.y),2.)*sdzArg.w;
    float rnd=sdzRandom(vec3(floor(tc),7.)).x;
    sdzPigment=mix(mix(sdzRead(3).rgb,sdzRead(4).rgb,rnd),sdzRead(5).rgb,bh);
    if(sdzKind==25&&sdzArg.w>0.)sdzPigment*=mix(1.,sdzNoise(op*vec3(1.,44.,2.)*4.5,2.,.5),.26);
    bs=sdzKind==25?.24:.23;bd=sdzKind==25?.0012:.002;
  } else if(sdzKind==28) {
    bh=sdzNoise(op*3.57,2.6,.5);bs=.156;bd=.0072;
  } else if(sdzKind==30) {
    // Granulated roll roofing. Vary the brightness along individual strips.
    float span77=max(length(dFdx(wp)),length(dFdy(wp)));
    float close77=1.-smoothstep(.007,.055,span77);
    float age77=sdzNoise(wp*vec3(.51,1.24,.46),4.,.58);
    float worn77=sdzPerlin(wp*vec3(.82,6.46,.43));
    float gran77=sdzPerlin(wp*145.)*close77;
    float roll77=sdzRandom(vec3(floor(wp.y/.94),floor(wp.x/8.),13.)).x-.5;
    sdzPigment*=clamp(.93+.78*(age77-.42)+.41*worn77+.35*gran77+roll77*.119,.47,1.56);
    roughnessFactor=clamp(.837+.23*gran77-.24*(age77-.52),.57,.965);
    bh=.25*age77+.53*gran77;bs=.27;bd=.006;
  } else if(sdzKind==29) {
    vec2 tc=wp.xy-sdzArg.xy;
    if(sdzArg.z>.5)tc=vec2(-tc.y,tc.x);
    tc.y*=1.18;
    sdzPigment=sdzPebble(tc,bh,roughnessFactor);bs=.52;bd=.0046;
    float sand=sdzNoise(vec3(tc,0.)*267.,3.,.62);
    sdzPigment*=sdzRange(sand,.24,.75,.71,1.09);
    normal=sdzBump(normal,-vViewPosition,sand,.3,.00128);
  }
  // Only the four physical blade materials inside the .003 footprint.
  // Keep their individual albedos and normals. Route transmission through
  // the shared shadowed-light calculation that already handles thin leaves.
  if(sdzArg.w== -713.) {
    vec2 gtPlan=vec2(wp.x+150.,213.-wp.y);
    float gtBank=sdzGrassMargin712(gtPlan);
    float gtTip=smoothstep(.122,.207,wp.z);
    float gtSun=.28+.72*smoothstep(-.34,1.38,gtBank);
    vec3 gtHay=sdzPigment*vec3(.94,.81,.90)
              +mix(vec3(.318,.108,.022),vec3(.577,.251,.082),gtTip);
    sdzPigment=mix(sdzPigment,min(vec3(.965),gtHay),gtSun);
    sdzFinish.z=max(sdzFinish.z,(.09+.25*gtTip)*gtSun);
  }
  if(sdzArg.w== -712.&&sdzArg.z==712.&&wp.z>.024&&wp.z<12.668){
    vec2 xy712=vec2(wp.x-4.256,-13.885-wp.y);
    float d712,u712;
    vec2 tangent712=ceramicCurve(xy712,d712,u712);
    bool beam712=wp.z>11.064;
    bool inside712=d712>0.;
    float rate712=beam712?(inside712?9.72021785473:9.7166281555):(inside712?9.7057830105:9.67888201023);
    float height712=beam712?9.98751560549:9.87408279735;
    vec2 freq712=vec2(rate712,height712);
    vec2 c712=vec2(ceramicLength(u712,inside712),wp.z-(beam712?11.064:.025))*freq712;
    vec3 dx712=dFdx(wp),dy712=dFdy(wp);
    vec2 du712=vec2(dot(dx712.xy*vec2(1.,-1.),tangent712),dx712.z)*freq712;
    vec2 dv712=vec2(dot(dy712.xy*vec2(1.,-1.),tangent712),dy712.z)*freq712;
    if(abs(abs(d712)-.291)<.005&&u712>.000001&&u712<.999999&&(beam712||u712<.381974)){
      vec2 f712=abs(du712)+abs(dv712);
      vec2 inner712=ceramicBands(c712,du712,dv712,vec2(.00460,.00488)*freq712);
      vec2 outer712=ceramicBands(c712,du712,dv712,vec2(.0111,.0116)*freq712);
      float lip712=max(0.,ceramicUnion(outer712)-ceramicUnion(inner712));
      float lot712=ceramicLots(c712,f712,144.);
      float runoff712=sdzNoise(wp*vec3(3.91,3.91,.313),3.,.62)-.5;
      float dust712=sdzNoise(wp*vec3(.714,.714,1.04),4.,.59)-.5;
      float damp712=1.-smoothstep(.07,.81,wp.z+.084*dust712);

      // Walltone712 / exposed span. Leave the screen and its return alone.
      float wtSpan=(beam712 && !inside712)?smoothstep(.39896,.42096,u712):0.;
      float wtRim=wtSpan*(1.-smoothstep(.014,.51,12.666-wp.z));
      if(wtRim>0.){
        runoff712=clamp(runoff712+wtRim*(.145+1.35*runoff712),-.5,.5);
      }
      float wear712=clamp(.48+.58*runoff712+.094*damp712,.24,.77);
      sdzPigment*=1.054+.177*lot712+.123*dust712-.138*runoff712-wear712*lip712-.104*damp712;
      roughnessFactor=clamp(roughnessFactor+.193*lip712+.071*lot712+.051*runoff712,.239,.80);
      // The glazed screen is set into the shadow of the west return.
      // Curvilinear distance to the real jamb avoids a floating dark band.
      float wall712=(1.-smoothstep(.0,beam712?3.65:6.60,abs(c712.x)/rate712))*(inside712?.55:1.);
      sdzPigment*=1.-mix(.481,.255,float(beam712))*wall712;
      sdzFinish.x*=1.-.407*lip712;

      // Existing 42 mm dark strip centred 99 mm above the beam soffit.
      // Only the weathered lips beyond its real width receive a correction.
      if(wtSpan>0.){
        float wtLip=wtSpan*wt712Lip(wp.z-11.163,.042,.071,vec2(dx712.z,dy712.z));
        sdzPigment*=1.-.62*wtLip;
        sdzFinish.x*=1.-.58*wtLip;
        roughnessFactor=mix(roughnessFactor,.69,.65*wtLip);
      }
      bh=.09*dust712+.10*lot712-.62*lip712;bs=.38;bd=.00063;
    }
  }
  #endif
  // Profile index lives in the previously unused alpha of row seven.
  // All distances are world metres. Filtered detail is applied over existing finishes.
  #ifndef SDZ_BOTANY_ONLY
  int code79=int(sdzRead(7).w+.1), layer79=(code79/32)%16, surface710=(code79/512)%16,surface711=code79/8192;
  int patch76=code79%32;
  if(patch76>0){
    vec2 uv76=abs(fn.z)>.7?wp.xy:vec2(wp.x*fn.y-wp.y*fn.x,wp.z);
    vec2 footprint=max(fwidth(uv76),vec2(.00001));
    float px=max(footprint.x,footprint.y);
    float detail=1.-smoothstep(.0028,.016,px);
    float coarse=1.-smoothstep(.023,.14,px);
    float f76=0.;
    if(patch76==1) {
      // Pale and dark mineral chips at two scales, kept out of the joints.
      float chip76=sdzPerlin(wp*122.5+2.);
      float sand76=sdzPerlin(wp*247.);
      float dark76=1.-smoothstep(-.34,-.22,chip76);
      float pale76=smoothstep(.19,.31,chip76);
      f76=(pale76*.36-dark76*.58+sand76*.37)*detail;
      float haze76=sdzPerlin(wp*5.6)*coarse;
      sdzPigment*=vec3(.91,.906,.89)*(1.+f76+.077*haze76);
      roughnessFactor=clamp(roughnessFactor*.87+.062*f76+.058*haze76,.193,.81);
      if(sdzKind!=11&&sdzKind!=4)bh+=.12*f76;
    } else if(patch76==2) {
      vec2 grain76=uv76*vec2(2.6,17.2);
      float step76=sdzPerlin(vec3(grain76*.34,2.3));
      grain76.y+=step76*1.9;
      float stripe76=sin(grain76.y*7.8+step76)*.085+sdzPerlin(vec3(grain76*vec2(1.,2.4),7.))*.34;
      f76=coarse*.2*step76+detail*stripe76;
      sdzPigment*=vec3(1.05,.99,.93)*(1.+f76);
      roughnessFactor=clamp(roughnessFactor+.14*f76,.205,.77);
      if(bs==0.){bh=f76;bs=.22;bd=.00048;}
    } else if(patch76==3) {
      f76=sdzPerlin(vec3(uv76*vec2(16.,302.),4.))*detail;
      sdzPigment*=1.+f76*.134;
      roughnessFactor=clamp(roughnessFactor+.105*f76,.142,.58);
    } else if(patch76==4) {
      // Preserve dedicated ceramic grids and existing modelled joints.
      vec2 tile76=sdzKind==11?sdzArg.xy:sdzKind==5?vec2(.049,.168):vec2(.093);
      if(sdzArg.w==712.&&sdzKind==4){
        tile76=sdzArg.xy;
        uv76=abs(fn.z)>.7?wp.xy:vec2(wp.x+wp.y,wp.z-.017);
        footprint=max(fwidth(uv76),vec2(.00001));
      }
      if(sdzKind==4||sdzKind==5||sdzKind==11){
        float batch76=sdzRandom(vec3(floor(uv76/tile76),31.)).x-.5;
        f76=batch76*(1.-smoothstep(.24,.91,max(footprint.x/tile76.x,footprint.y/tile76.y)));
      }
      float flow76=sdzPerlin(wp*vec3(4.6,4.6,.89));
      sdzPigment*=1.+f76*.107+.058*flow76;
      roughnessFactor=clamp(roughnessFactor+.084*f76+.061*flow76,.23,.81);
    } else if(patch76==5) {
      float plaster76=sdzPerlin(wp*35.)*detail;
      float wash76=sdzPerlin(wp*vec3(1.6,1.6,.48))*.115;
      sdzPigment*=1.+wash76+.12*plaster76;
      roughnessFactor=clamp(.72+.14*plaster76,.49,.89);
      if(bs==0.){bh=plaster76;bs=.35;bd=.0018;}
    } else if(patch76==6) {
      float fleck76=sdzPerlin(wp*116.)*detail;
      sdzPigment*=1.+fleck76*.3;
      roughnessFactor=clamp(roughnessFactor+fleck76*.086,.02,1.);
    } else if(patch76==7) {
      float ribbon76=sdzPerlin(wp*vec3(.75,.75,.36));
      if(sdzPane==0){
        vec3 v76=normalize(vViewPosition);
        float fres76=pow(1.-clamp(abs(dot(normal,v76)),0.,1.),3.);
        sdzPigment=mix(sdzPigment,vec3(.167,.246,.268),fres76*.38);
        roughnessFactor=clamp(.81*roughnessFactor+.03*ribbon76,.068,.43);
      }
      sdzPigment*=1.+.049*ribbon76;
    } else if(patch76==8) {
      // Alternating warp and weft, measured in metres. Filter each axis
      // independently so the foreshortened thread disappears first.
      vec2 freq78=vec2(294.,273.42);
      vec2 resolved78=1.-smoothstep(vec2(.18),vec2(.49),footprint*freq78);
      vec2 raw78=cos(uv76*freq78*6.2831853);
      vec2 wave78=raw78*resolved78;
      float thread78=.38*(wave78.x+wave78.y)+.24*wave78.x*wave78.y;
      roughnessFactor=clamp(max(roughnessFactor,.729)+.073*thread78,.63,.965);
      if(bs==0.){bh=.38*(raw78.x+raw78.y)+.24*raw78.x*raw78.y;bs=.27;bd=.000195*min(resolved78.x,resolved78.y);}
    } else if(patch76==9) {
      // Orange peel changes the clear lobe and the base lobe together.
      float raw78=sdzPerlin(wp*244.), resolved78=1.-smoothstep(.00094,.0039,px);
      float peel78=raw78*resolved78;
      roughnessFactor=clamp(roughnessFactor+.069*peel78,.085,.89);
      sdzFinish.y=clamp(sdzFinish.y+.065*peel78,.079,.65);
      if(bs==0.){bh=raw78;bs=.27;bd=.000061*resolved78;}
    } else if(patch76==10) {
      float raw78=sdzPerlin(wp*245.), resolved78=1.-smoothstep(.00094,.00392,px);
      float grit78=raw78*resolved78;
      float grain78=sdzPerlin(wp*65.)*detail;
      roughnessFactor=clamp(max(.596,roughnessFactor)+.116*grit78+.053*grain78,.48,.949);
      if(bs==0.){bh=raw78;bs=.27;bd=.000089*resolved78;}
    }
  }
    // Underlying v7.6-8 ceramic, aggregate and varnish models remain active.
    // The high bits index the same world-space tints and scales as Blender.
    if(layer79!=0) {
      vec3 rate79,low79,mid79,high79;
      float depth79,contrast79;
      if(layer79==1){
        rate79=vec3(3.3,3.3,3.9);low79=vec3(0.209,0.228,0.158);mid79=vec3(0.756,0.731,0.671);high79=vec3(1.14,1.11,1.07);
        depth79=0.00127;contrast79=0.26;
      }
      else if(layer79==2){
        rate79=vec3(1.6,1.6,2.4);low79=vec3(0.088,0.075,0.057);mid79=vec3(0.317,0.277,0.239);high79=vec3(0.585,0.553,0.461);
        depth79=0.00072;contrast79=0.29;
      }
      else if(layer79==3){
        rate79=vec3(5.8,5.8,0.73);low79=vec3(0.604,0.571,0.498);mid79=vec3(0.947,0.933,0.91);high79=vec3(1.05,1.05,1.02);
        depth79=9.1e-05;contrast79=0.138;
      }
      else if(layer79==4){
        rate79=vec3(1.66,1.61,13.2);low79=vec3(0.524,0.411,0.358);mid79=vec3(0.924,0.898,0.862);high79=vec3(1.12,1.085,1.03);
        depth79=9.7e-05;contrast79=0.202;
      }
      else if(layer79==5){
        rate79=vec3(1.32,1.32,1.71);low79=vec3(0.421,0.407,0.384);mid79=vec3(0.861,0.843,0.808);high79=vec3(1.07,1.053,1.023);
        depth79=0.000411;contrast79=0.414;
      }
      else if(layer79==6){
        rate79=vec3(5.9,5.9,5.43);low79=vec3(0.76,0.738,0.72);mid79=vec3(0.975,0.97,0.947);high79=vec3(1.068,1.065,1.061);
        depth79=0.000181;contrast79=0.105;
      }
      else if(layer79==7){
        rate79=vec3(7.8,8.6,8.0);low79=vec3(0.736,0.702,0.64);mid79=vec3(0.952,0.939,0.911);high79=vec3(1.082,1.067,1.053);
        depth79=1.3e-05;contrast79=0.314;
      }
      else {
        rate79=vec3(1.03,1.03,2.25);low79=vec3(0.403,0.366,0.327);mid79=vec3(0.896,0.871,0.847);high79=vec3(1.16,1.159,1.141);
        depth79=0.00068;contrast79=0.327;
      }

      vec3 p79=wp*rate79;
      float width79=max(length(dFdx(p79)),length(dFdy(p79)));
      float damp79=sdzPerlin(p79);
      float fines79=sdzPerlin(p79*3.97+1.613);
      float amount79=.5+.20*damp79*(1.-smoothstep(.3,1.10,width79))+.109*fines79*(1.-smoothstep(.08,.27,width79));
      vec3 tint79=amount79>.5?mix(mid79,high79,clamp((amount79-.5)/.27,0.,1.)):
                              mix(low79,mid79,clamp((amount79-.245)/.255,0.,1.));
      if(layer79==1){
        float ripple79=sdzNoise(wp*19.6,2.25,.63);
        float lichen79=(1.-smoothstep(.247,.376,amount79+.23*(ripple79-.5)));
        float tidemark79=1.-smoothstep(-1.23,-.76,wp.z+.11*fines79);
        tint79*=mix(vec3(1.),vec3(.57,.605,.451),max(lichen79,tidemark79));
        tint79*=1.+.68*(ripple79-.5);
        roughnessFactor*=1.-tidemark79*.26;
      }
      if(layer79==2){
        // Dark paths under the trees show damp margins and a brighter worn centre.
        float rim79=smoothstep(.48,1.194,abs(wp.y+62.5));
        tint79*=mix(vec3(1.05,1.025,1.),vec3(.569,.578,.47),rim79);
      }
      sdzPigment*=tint79;
      roughnessFactor=clamp(roughnessFactor+(amount79-.50)*contrast79,.055,.98);
      if(width79<.18 && bs==0.){bh=amount79;bs=.39;bd=depth79;}
    }
  // Fine-scale colour and roughness. Object grain with slow world variation
  // breaks repetition without baking light into a texture. Filter against pixel footprint.
  if(surface710>0){
    float step710=max(length(dFdx(op)),length(dFdy(op)));
    float amt710=1.-smoothstep(.0018,.013,step710);
    float fine710=1.-smoothstep(.00052,.0029,step710);
    if(amt710>0.){
      vec3 key710=vec3(.1,1.42,.35)*sdzPerlin(wp*.73);
      float cloud710=sdzPerlin(wp*7.1);
      float detail710=0.,relief710=.00002,light710=.12,scat710=.08;
      if(surface710==1||surface710==2){
        // One long-grain coordinate frame per piece. Suppress the crossing
        // bands of older coatings where the camera can resolve veneer pores.
        vec3 p710=surface710==1?op.xzy:op.xyz;
        vec3 base710=sdzRead(7).rgb;
        sdzPigment=mix(sdzPigment,base710*vec3(.942,.909,.876),amt710*.77);
        float sweep710=sdzPerlin(p710*vec3(3.1,4.2,.84)+key710);
        float bend710=sdzPerlin(p710*vec3(19.,28.,2.3)+.73*key710);
        p710.xy+=vec2(.014,.012)*sweep710+vec2(.0025,.003)*bend710;
        float fibre710=sdzPerlin(p710*vec3(136.,143.,4.4)+key710);
        float ring710=sin(598.*length(p710.xy+vec2(.819,1.243))+2.06*fibre710+.9*bend710);
        float late710=smoothstep(.25,.98,ring710);
        float pore710=sdzPerlin(p710*vec3(724.,655.,62.));
        float grain710=sdzPerlin(p710*vec3(267.,222.,7.8)+key710);
        detail710=(.61*fibre710+.35*bend710+.30*sweep710+.25*grain710+(.39-late710)*.225)*amt710+.43*pore710*fine710;
        relief710=.000083;light710=surface710==2?.493:.382;scat710=.17;
        sdzPigment*=vec3(1.)+cloud710*vec3(.065,.101,.132)*amt710;
        roughnessFactor=mix(roughnessFactor,.402+roughnessFactor*.075,.47*amt710);
      }else if(surface710==3){
        float crease710=sdzPerlin(op*vec3(133.,133.,185.)+.7*cloud710);
        float pore710=sdzPerlin(op*vec3(523.,508.,561.));
        detail710=amt710*.46*crease710+fine710*(.81*pore710-.33*abs(crease710));
        light710=.265;scat710=.192;relief710=.000168;
        // Polished seams glint more strongly than the broad leather panels.
        roughnessFactor=mix(roughnessFactor,.236+roughnessFactor*.243,.63*amt710);
      }else if(surface710==5){
        vec3 q710=abs(fn.z)>.6?wp.xzy:wp;
        float brushed710=sdzPerlin(q710*vec3(491.,410.,13.));
        float sm710=sdzPerlin(wp*35.);
        detail710=brushed710*fine710+.52*sm710*amt710;
        light710=.117;scat710=.192;relief710=.000011;
      }else if(surface710==7){
        float sheets710=sdzPerlin(op*vec3(26.,23.,709.));
        detail710=sheets710*fine710+.3*cloud710*amt710;
        light710=.26;relief710=.00003;
      }else{
        float speck710=sdzPerlin(op*(surface710==8?134.:243.));
        detail710=(.26*cloud710+.61*speck710)*amt710;
        relief710=surface710==6?.000133:surface710==8?.000044:.000015;
        light710=surface710==6?.22:.137;scat710=.143;
      }
      sdzPigment*=1.+light710*detail710;
      roughnessFactor=clamp(roughnessFactor-scat710*detail710,.068,.979);
      normal=sdzBump(normal,-vViewPosition,detail710,.475,relief710);
    }
  }
  // Substrate responses are specified in metres. Coarse grime, fibre and
  // grazing highlights vary independently. Keep the earlier layers and
  // anti-alias all new detail against the local-space pixel footprint.
  if(surface711>0){
    float px711=max(length(dFdx(op)),length(dFdy(op)));
    float med711=1.-smoothstep(.005,.036,px711);
    float fine711=1.-smoothstep(.00055,.0045,px711);
    float grain711=1.-smoothstep(.0018,.011,px711);
    if(med711>0.){
      float cloud=sdzPerlin(wp*3.73+vec3(.027,1.66,-.295));
      vec3 qc=op+vec3(.0012,.002,.0015)*cloud;
      float micron=0.,amp=.000075,sc=.17,pig=.134;
      if(surface711==1){
        // Board felt, broad eraser sweeps and chalk residue along the bottom.
        vec2 q=vec2(abs(fn.x)>abs(fn.y)?wp.y:wp.x,wp.z);
        float wash=sdzPerlin(vec3(q*vec2(.6,8.4),1.41)+cloud*.22);
        float powder=sdzPerlin(qc*63.);
        float swipe=sdzPerlin(vec3(q*vec2(1.9,49.)+wash*1.64,.59));
        float trace=smoothstep(.04,.57,wash+.48*cloud+.11*swipe);
        sdzPigment+=vec3(.018,.022,.021)*trace*med711;
        micron=med711*(.7*wash+.39*cloud)+grain711*(.52*swipe+.38*powder)+fine711*.4*sdzPerlin(qc*327.);
        pig=.188;sc=.16;amp=.000065;
      }else if(surface711==2){
        vec3 p=wp*vec3(3.1,3.4,5.6);
        float split=sdzPerlin(p*vec3(2.11,2.41,6.2)+.38*cloud);
        float mica=sdzPerlin(qc*58.6);
        float cut=1.-smoothstep(.041,.165,abs(sdzPerlin(p*1.64)+.13*split));
        micron=med711*(.57*cloud+.56*split-.43*cut)+grain711*mica*.74+fine711*.39*sdzPerlin(qc*308.);
        amp=.0015;sc=.305;pig=.449;
        sdzPigment*=vec3(1.)+med711*vec3(.107,.078,.021)*cloud;
      }else if(surface711==4||surface711==5){
        vec3 p=surface711==4?qc.yzx:qc.xzy;
        float brush=sdzPerlin(p*vec3(419.,455.,5.6));
        float mill=sdzPerlin(p*vec3(111.,134.,6.7)+cloud*.14);
        micron=brush*fine711*.85+.61*mill*grain711+.37*cloud*med711;
        amp=.000018;sc=.186;pig=.127;
      }else if(surface711==6||surface711==13){
        float striation=sdzPerlin(qc*vec3(76.,72.,6.));
        micron=grain711*(striation+.63*cloud)+fine711*sdzPerlin(qc*vec3(345.,325.,12.1));
        amp=.000112;sc=.159;pig=.226;
      }else if(surface711==7){
        float chip=abs(sdzPerlin(qc*vec3(131.,107.,127.)));
        float quartz=smoothstep(.316,.52,chip);
        float mineral=sdzPerlin(qc*46.);
        micron=med711*.28*cloud+grain711*(.5*mineral+.51*quartz)+fine711*.62*sdzPerlin(qc*366.);
        sdzPigment*=1.+(.042-quartz*.238)*grain711;
        amp=.000315;sc=.25;pig=.21;
      }else if(surface711==8){
        vec2 p=(abs(fn.z)>.73?wp.xy:vec2((abs(fn.x)>abs(fn.y)?wp.y:wp.x),wp.z))*273.;
        float weft=cos(6.2832*p.y+.46*sin(p.x*1.7));
        float warp=cos(6.2832*p.x+.48*sin(p.y*1.4));
        float fleck=sdzPerlin(op*vec3(69.,93.,71.));
        micron=.55*cloud*med711+.45*fleck*grain711+.21*(weft+warp)*fine711;
        amp=.00023;sc=.14;pig=.217;
      }else if(surface711==9){
        float kiln=sdzPerlin(wp*vec3(9.6,8.73,12.14));
        micron=(.193*cloud+.182*kiln)*med711+.34*sdzPerlin(qc*48.)*grain711+.32*sdzPerlin(qc*278.)*fine711;
        amp=.00021;sc=.153;pig=.151;
      }else if(surface711==10){
        // Unwrapped grain on the polished rail, end grain in the stem.
        vec3 p=abs(fn.z)>.64?op.xzy:op.xyz;
        float bend=sdzPerlin(p*vec3(5.3,9.7,.91));
        p.xy+=.013*bend+.002*cloud;
        float ribbon=sdzPerlin(p*vec3(47.,52.,2.69));
        float strand=sdzPerlin(p*vec3(166.,151.,5.69)+vec3(.36*cloud));
        float ring=sin(403.*length(p.xy+vec2(1.91,1.21))+2.85*ribbon+.81*strand);
        micron=med711*(.58*ribbon+.425*bend)+grain711*(.148*ring+.57*strand)+fine711*.52*sdzPerlin(p*vec3(536.,548.,31.));
        amp=.000097;sc=.153;pig=.355;
      }else if(surface711==11){
        micron=.47*cloud*med711+fine711*sdzPerlin(qc*vec3(21.,22.,595.));
        amp=.000025;sc=.102;pig=.112;
      }else if(surface711==12){
        float streak=sdzPerlin(wp*vec3(13.,13.,.67)+.17*cloud);
        micron=(.26*cloud+.74*streak)*med711+.38*sdzPerlin(qc*49.)*grain711;
        amp=.000003;sc=.081;pig=.036;
      }else{
        micron=cloud*.24*med711+sdzPerlin(qc*161.)*.56*grain711+sdzPerlin(qc*452.)*.38*fine711;
        amp=.000067;sc=.153;pig=.135;
      }
      sdzPigment=max(vec3(0.),sdzPigment*(1.+micron*pig));
      roughnessFactor=clamp(roughnessFactor+micron*sc,.048,.996);
      normal=sdzBump(normal,-vViewPosition,micron,.46,amp);
    }
  }


  #endif

  #ifndef SDZ_BOTANY_ONLY
  if(sdzCloud712>.5&&wp.x>101.07&&wp.x<111.72&&wp.y>16.88&&wp.y<81.75&&wp.z>.081&&wp.z<6.17){
    // Compare against original linear material colours, not shaded colour.
    // No rail, ironwork, drain or programme sign is a porous surface.
    vec3 albedo712=sdzRead(7).rgb;
    bool tread712=distance(albedo712,vec3(.355,.31,.268))<.001;
    bool riser712=distance(albedo712,vec3(.51,.344,.259))<.001;
    if(tread712||riser712){
      float damp712=sdzPerlin(wp*vec3(3.1,1.13,4.6));
      sdzPigment*=.61+.12*damp712;
      roughnessFactor=clamp(roughnessFactor-.079+.059*damp712,.32,.89);
    }
  }
  #endif
  if(bs>0.)normal=sdzBump(normal,-vViewPosition,bh,bs,bd);
  diffuseColor.rgb=sdzPigment;
  float sdzR0=0.;
  float sdzScatter=0.;
  if(sdzPane==1){
    sdzR0=pow2((sdzFinish.w-1.)/(sdzFinish.w+1.));
    float sdzCos=clamp(dot(normal,normalize(vViewPosition)),0.,1.);
    if(sdzKind==28){
      // The water-lane mesh shares the transparent draw group. Its original
      // interface stays separate from the new pane absorption model.
      float sdzF=sdzR0+(1.-sdzR0)*pow(1.-sdzCos,5.);
      diffuseColor.a=1.-sdzBase.w*(1.-sdzF);
      diffuseColor.a+=.062*(1.-diffuseColor.a)*(.36+.64*smoothstep(.42,.69,bh));
    } else {
      // Snell path length and unpolarised dielectric Fresnel at the entry
      // surface. Each modelled face already contributes its own interface.
      float eta78=sdzFinish.w;
      float ct78=sqrt(max(1.e-5,1.-(1.-sdzCos*sdzCos)/(eta78*eta78)));
      vec2 a78=vec2(sdzCos,eta78*sdzCos), b78=vec2(eta78*ct78,ct78);
      vec2 r78=(a78-b78)/(a78+b78);
      float fresnel78=.5*dot(r78,r78);
      float coat78=sdzFinish.x*(.04+.96*pow(1.-sdzCos,5.));
      // A single alpha channel approximates absorption by luminance. Preserve
      // chroma in the small scattered component and in coated specular tints.
      float light78=clamp(dot(sdzPigment,vec3(.2126,.7152,.0722)),0.,1.);
      float dust78=smoothstep(.42,.69,bh);
      float density78=.026+.31*pow2(1.-sqrt(light78))+.029*dust78;
      float loss78=1.-exp(-density78/ct78);
      float through78=(1.-fresnel78)*(1.-coat78)*(1.-metalnessFactor);
      diffuseColor.a=1.-sdzBase.w*through78*(1.-loss78);
      sdzScatter=through78*loss78*(.118+.039*dust78);
    }
  }
  if(sdzPane==2){
    diffuseColor.a=.055;
  }
`;

const physical= /* glsl */`
  #ifdef USE_CLEARCOAT
    material.clearcoat=sdzFinish.x;
    material.clearcoatRoughness=clamp(sdzFinish.y+geometryRoughness,.0525,1.);
  #endif
  #ifdef USE_SHEEN
    material.sheenColor=sdzKind==12?vec3(.149):vec3(0.);
  #endif
  if(sdzKind==15)material.specularColor*=.56;
  if(sdzKind==20) {
    if(sdzArg.x<1.&&sdzArg.y>0.) {
      // The tangled canopy hides most of the broad dielectric reflection.
      // Scale both Schlick endpoints, just as the two Blender lobes are mixed.
      material.specularColor*=.048;
      material.specularF90*=.048;
    }else if(sdzArg.x>1.){
      // The granular rubber surface traps grazing reflections between
      // binder and grains, including the recessed paint on the lane.
      material.specularColor*=.31;
      material.specularF90*=.26;
    }
  }
  #ifdef USE_SHEEN
    #ifndef SDZ_BOTANY_ONLY
      if(patch76==8||surface711==8){
        material.sheenColor=.12*sdzPigment;
        material.sheenRoughness=.825;
      }
    #endif
  #endif
  if(sdzPane==1){
    material.specularColor=mix(vec3(sdzR0),diffuseColor.rgb,metalnessFactor);
    material.diffuseColor*=1.-sdzBase.w*(1.-sdzScatter);
  }
`;

// Read the active r169 chunk at compile time. A scene may have installed
// additional shadow cascades since module initialisation. Accumulate the
// already-shadowed incoming radiance immediately before the direct BRDF.
function shadowedLeafLight(){
  let chunk=THREE.ShaderChunk.lights_fragment_begin;
  const marker712='getDirectionalLightInfo( directionalLight, directLight );';
  const pos712=chunk.indexOf(marker712), from712=pos712+marker712.length;
  const direct712=chunk.indexOf('RE_Direct(',from712);
  const end712=chunk.indexOf(';',direct712)+1;
  if(pos712>=0&&direct712>=from712&&end712>direct712&&chunk.includes('float fade78=')){
    const slot712='\n#if NUM_DIR_LIGHT_SHADOWS == 2 && UNROLLED_LOOP_INDEX == 1\n';
    chunk=chunk.slice(0,from712)+slot712+
      'if(any(notEqual(directLight.color,vec3(0.)))){\n#endif\n'+
      chunk.slice(from712,end712)+slot712+'}\n#endif\n'+chunk.slice(end712);
  }
  const start=chunk.indexOf('getDirectionalLightInfo(');
  const at=chunk.indexOf('RE_Direct(',start);
  if(start<0||at<0)throw new Error('缺少 Three.js 定向光着色段');
  return 'vec3 sdzBack=vec3(0.);\n'+chunk.slice(0,at)+
    `
#ifdef SDZ_EAST_EAVE_712
  if(sdzCloud712>.5 && sdzEastNear712(wp)) {
    // Only the supplemental fill. Existing key-light shadow maps, the
    // second cascade and every local area light keep their own visibility.
    if(dot(directLight.direction,mat3(viewMatrix)*normalize(vec3(130.,65.,-95.)))>.99999) {
      vec3 eastF712=vec3(wp.x+150.,213.-wp.y,wp.z);
      directLight.color*=mix(1.,sdzEastFill712(eastF712),sdzEastWeight712(eastF712));
    }
  }
#endif
`+
    'if(sdzFinish.z>0.)sdzBack+=directLight.color*max(0.,dot(-normal,directLight.direction));\n'+
    chunk.slice(at);
}

const translucency= /* glsl */`
  if(sdzFinish.z>0.) {
    reflectedLight.directDiffuse=mix(reflectedLight.directDiffuse,sdzBack*sdzPigment*RECIPROCAL_PI,sdzFinish.z);
    reflectedLight.directSpecular*=1.-sdzFinish.z;
    reflectedLight.indirectSpecular*=1.-sdzFinish.z;
  }
`;

// Straight-alpha compositing attenuates the destination. Compensate the
// reflected light once, after Three has added its clearcoat lobe as well.
const paneOutput= /* glsl */`
  if(sdzPane==1)outgoingLight/=max(diffuseColor.a,.001);
`;


// Cache the low 4 bits of the exact 32-bit sdzHash. A texel holds the
// four XY corners, with z=0 in the low nibble and z=1 in the high nibble.
// This is a memo table of integers, never a filtered noise/leaf image.
function gradientTable(){
  const size=80,pixels=new Uint8Array(size*size*4);
  const rot=(v,k)=>(v<<k)|(v>>>(32-k));
  function hash(x,y,z){
    const seed=0xdeadbeef+12+13;
    let a=(seed+x)|0,b=(seed+y)|0,c=(seed+z)|0;
    c=((c^b)-rot(b,14))|0;a=((a^c)-rot(c,11))|0;
    b=((b^a)-rot(a,25))|0;c=((c^b)-rot(b,16))|0;
    a=((a^c)-rot(c,4))|0;b=((b^a)-rot(a,14))|0;
    return ((c^b)-rot(b,24))&15;
  }
  for(let j=0;j<size;j++)for(let i=0;i<size;i++)for(let k=0;k<4;k++){
    const x=i+(k&1),y=j+(k>>1);
    pixels[(j*size+i)*4+k]=hash(x,y,0)|(hash(x,y,1)<<4);
  }
  const t=new THREE.DataTexture(pixels,size,size,THREE.RGBAIntegerFormat,THREE.UnsignedByteType);
  t.name='V7 · exact 3D lattice';t.internalFormat='RGBA8UI';
  t.magFilter=t.minFilter=THREE.NearestFilter;t.generateMipmaps=false;t.needsUpdate=true;
  return t;
}

// A batch can use a constant material kind only after every referenced
// geometry has been checked. Read each shared template once, never once per
// leaf instance. The ordinary program handles mixed/unknown/nonstandard data.
function proveCanopy(g,table){
  const attr=g.attributes._matid;
  if(!attr||attr.normalized||attr.isInterleavedBufferAttribute||attr.itemSize!==2||
     !(attr.array instanceof Uint16Array)||attr.count===0)return 0;
  const a=g.packet712?g.packet712.ids.flatMap(id=>[id,0]):attr.array, data=table.image.data;
  let last=-1,mask=0;
  for(let j=0;j<a.length;j+=2){
    const id=a[j];
    if(id===last)continue;
    last=id;
    const i=((id>>8)*8*256+(id&255))*4;
    const k=data[i];
    if((k!==14&&k!==15)||data[i+6*256*4]!==0)return 0;
    mask|=(k===14?1:2);
  }
  return mask;
}

import {rainInputs,rainDecl,rainRadiance} from './rain712.js';
import {surfacePrograms,specialize712,trim712} from './specialize712.js';
function makeMaterial(source,geometry,table,areas,optim,group) {
  const name=source.name;
  const glass=name==='Glass'||name==='GlassClear';
  const lookup=!!geometry.packet712?.lookupColor||!!geometry.hallPaletteY;
  const m=new THREE.MeshPhysicalMaterial({
    name, color:0xffffff, side:THREE.DoubleSide, vertexColors:lookup||!!geometry.attributes.color,
    flatShading:!geometry.attributes.normal, transparent:glass, depthWrite:!glass,
    clearcoat:.145, clearcoatRoughness:.291, sheen:.149,
    sheenColor:0xffffff, sheenRoughness:.5
  });
  // Three sorts glTF primitives by their opaque/transparent batch. A pane
  // is rendered once, with its own material's transmission and Fresnel term.
  m.forceSinglePass=true;
  m.defaultAttributeValues={uv:[0,0]};
  if(areas)m.defines.SDZ_AREA_LIGHTS=1;
  if(name!=='Canopy'&&!glass)m.defines.SDZ_LEVEL_712=1;
  if(areas?.packed) {
    m.defines.SDZ_PACK_BITS=areas.bits;
    m.defines.SDZ_PACK_START=areas.indices;
  }
  if(!group||(group.reach[0]&(1<<20)))m.defines.SDZ_WET_TRACK=1;
  m.customProgramCacheKey=()=> 'sdz-v78-blender-surfaces-cached_sp712_dark_fold_foot_plane_trim'+(m.userData.sdzBound712?'_finite':m.userData.rigidBound712?'_behind':m.userData.citySpan712?'_city712_70_2013_8486':'')+(lookup?'_exactRGB':'')+(m.userData.vertexCycle712?'_vertex712_grouped':'')+(group?'_s712_'+group.key+'_'+group.reach.join('_'):'');
  m.onBeforeCompile=shader=>{
    if(m.userData.sdzBound712)shader.uniforms.sdzDepthSpan712={value:m.userData.sdzBound712};
    if(!m.userData.citySpan712&&m.userData.rigidBound712)shader.uniforms.sdzRigidBound712={value:m.userData.rigidBound712};
    Object.assign(shader.uniforms,optim.occlusion);
    shader.uniforms.sdzDusk79=dusk79;
    shader.uniforms.sdzCloud712=cloud712;
    if(!group||(group.reach[0]&(1<<20))){
      Object.assign(shader.uniforms,rainInputs);
    }
    shader.uniforms.sdzSurface={value:table};
    shader.uniforms.sdzRoomOffset={value:table.userData.offset711};
    if(m.defines.SDZ_LATTICE_CACHE)shader.uniforms.sdzLattice={value:optim.lattice};
    shader.uniforms.sdzUsesUV={value:!!geometry.attributes.uv};
    shader.uniforms.sdzPane={value:name==='Glass'?1:name==='GlassClear'?2:0};
    if(areas)Object.assign(shader.uniforms,areas.uniforms);
    if(m.userData.vertexCycle712)shader.uniforms.sdzOther712={value:m.userData.otherCycle712};
    // Per-material uniforms above stay individual, including tint, weather,
    // depth extent and vertex cycles. Only identical shader *strings* can
    // be reused, only for this turn of the event loop and Three r169.
    const memoY=THREE.REVISION==='169'&&
     (!group||group.reach.length===6)&&typeof shader.vertexShader==='string'&&typeof shader.fragmentShader==='string';
    const vertY=shader.vertexShader,fragY=shader.fragmentShader;
    const codeY=memoY?JSON.stringify([
      group?.kind,group?.reach,!!m.userData.citySpan712,!!m.userData.rigidBound712,
      !!m.userData.sdzBound712,!!m.userData.vertexCycle712,!!areas,!!(lookup&&m.vertexColors),
      !!m.defines.SDZ_BOTANY_ONLY,m.defines.SDZ_PROVEN_KIND,name
    ]):null;
    const oldY=codeY&&assemblyY?.get(codeY);
    const reuseY=oldY&&oldY.input===vertY&&oldY.source===fragY&&oldY.color===THREE.ShaderChunk.color_vertex;
    if(reuseY){
     shader.vertexShader=oldY.vert;shader.fragmentShader=oldY.frag;
     return;
    }
    if(m.userData.sdzBound712){
      // Thin branches can cover a subsample even when the pixel centre
      // is metres outside the triangle along the viewing ray. A flat
      // depth from one real vertex and the verified world diameter
      // bound the triangle. Prefer a covered interpolant on MSAA edges.
      const cf='flat varying highp vec2 sdzAnchorBudget712;centroid varying highp float sdzSample712;\n';
      shader.vertexShader=cf+'uniform highp float sdzDepthSpan712;\n'+shader.vertexShader.replace('#include <project_vertex>',
        '#include <project_vertex>\n'+
        'float budget712=sdzDepthSpan712;\n'+
        'sdzAnchorBudget712=vec2(1.+gl_Position.w,budget712);sdzSample712=1.+gl_Position.w;\n');
      shader.fragmentShader=cf+shader.fragmentShader.replace('#include <logdepthbuf_fragment>',`
#ifdef USE_LOGDEPTHBUF
  float sdzAnchor712=sdzAnchorBudget712.x, budget712=sdzAnchorBudget712.y;
  float lo712=max(1.,sdzAnchor712-budget712);
  float hi712=max(lo712,sdzAnchor712+budget712);
  // Use an interpolant covered by this primitive for log depth. The
  // material still shades at the original sample frequency with its
  // original derivatives. Resolve a pathological, sub-pixel extrapolation
  // by falling back to one of the triangle's actual three depths.
  float surfaceZ712=sdzSample712;
  if(!(surfaceZ712>=lo712&&surfaceZ712<=hi712)){
    surfaceZ712=vFragDepth>=lo712&&vFragDepth<=hi712?vFragDepth:max(sdzAnchor712,1.);
  }
  gl_FragDepth=vIsPerspective==0.?gl_FragCoord.z:log2(surfaceZ712)*logDepthBufFC*.5;
  if(sdzRangeValid){
      ivec2 px712=ivec2(gl_FragCoord.xy);
      ivec2 low712=max(px712-ivec2(1),ivec2(0))>>ivec2(1);
      ivec2 high712=min((px712+ivec2(1))>>ivec2(1),textureSize(sdzRanges,0)-ivec2(1));
      float proof712=max(max(texelFetch(sdzRanges,low712,0).r,texelFetch(sdzRanges,high712,0).r),
        max(texelFetch(sdzRanges,ivec2(low712.x,high712.y),0).r,texelFetch(sdzRanges,ivec2(high712.x,low712.y),0).r));
      float upper712=exp2(proof712*8.5)*1.065+.23;
      if(proof712>0.&&proof712<.94&&lo712>1.+upper712)discard;
  }
#endif
      `);
    }

    if(m.userData.citySpan712){
      const cf='flat varying highp float sdzLo712;\n';
      // All incident faces were checked for all 543016 vertices. Reuse
      // their original non-normalized uint16 ids without any extra binding.
      shader.vertexShader=cf+shader.vertexShader.replace('#include <project_vertex>',
       '#include <project_vertex>\n'+
       '  highp float cityEdge712=(_matid.x==258.)?2013.:((_matid.x==462.)?8486.:70.);\n'+
       '  sdzLo712=gl_Position.w-cityEdge712;\n');
      shader.fragmentShader=cf+shader.fragmentShader;
    }else if(m.userData.rigidBound712){
      const cf='flat varying highp float sdzLo712;\n';
      shader.vertexShader=cf+'uniform highp float sdzRigidBound712;\n'+shader.vertexShader.replace('#include <project_vertex>',
       '#include <project_vertex>\n  sdzLo712=gl_Position.w-sdzRigidBound712;\n');
      shader.fragmentShader=cf+shader.fragmentShader;
    }
    shader.vertexShader=shader.vertexShader
      .replace('#include <common>','#include <common>\n'+vertexHeader)
      .replace('#include <project_vertex>','#include <project_vertex>\n'+vertexBody);
    // The archive writer has proved every vertex colour bit-identical
    // to the Float32 lookup. Keep Three's vertex interpolation unchanged.
    if(m.userData.vertexCycle712){
      const select712=[
       'uniform highp sampler2D sdzSurface;',
       'uniform bool sdzOther712;',
       'highp int cycleIndex712(highp int id,highp int v){',
       ' if(id==799||id==792){',
       '  if(sdzOther712)return 68+v%8;',
       '  return (id==799?100:76)+v%24;',
       ' }',
       ' if(id==790||(id==794&&sdzOther712))return 33+v%35;',
       ' if(id==797)return 124+v%76;',
       ' if(id==788)return 200+v%27;',
       ' return 4+v%29;',
       '}',
       ''
      ].join('\n');
      shader.vertexShader=select712+shader.vertexShader.replace('sdzLeaf.xy = uv;',
        'sdzLeaf.xy = texelFetch(sdzSurface,ivec2(cycleIndex712(int(_matid.x),gl_VertexID),88),0).xy;');
    }
    if(lookup&&m.vertexColors){
      shader.vertexShader='uniform highp sampler2D sdzSurface;\n'+shader.vertexShader
        .replace('#include <color_vertex>',THREE.ShaderChunk.color_vertex.replace('vColor *= color;',
          'int ci712=int(_matid.x); vColor *= texelFetch(sdzSurface,ivec2(ci712&255,(ci712>>8)*8+7),0).rgb;'));
    }
    shader.fragmentShader=shader.fragmentShader
      .replace('#include <common>','#include <common>\n'+rainDecl+fragmentHeader+apertures711+(areas?areaHeader:''))
      .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+fragmentBody)
      .replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\n'+physical)
      .replace('#include <lights_fragment_begin>',shadowedLeafLight())
      .replace('#include <aomap_fragment>','#include <aomap_fragment>\n'+(areas?areaLight:'')+translucency)
      .replace('#include <opaque_fragment>',rainRadiance+paneOutput+'\n#include <opaque_fragment>');
    shader.fragmentShader=preparedSurface712(shader.fragmentShader,group,m.defines);
    shader.fragmentShader='uniform highp sampler2D sdzRanges;\nuniform bool sdzRangeValid;\n'+shader.fragmentShader.replace('#include <logdepthbuf_fragment>',`
    #include <logdepthbuf_fragment>
    // Same camera, same sample locations, conservative upper bound for
    // every sample in this 2x2 quad. The reciprocal w plane is affine.
    // Extend to all helper lanes so live edge fragments keep derivatives.
    if(sdzRangeValid){
      ivec2 px712=ivec2(gl_FragCoord.xy);
      float inv712=gl_FragCoord.w;
      // A platform may anchor a derivative quad at either edge of the
      // attachment. Cover the UNION of all 2x2 quads containing this lane,
      // including every outer MSAA sample and helper fragment (odd sizes too).
      vec2 change712=abs(vec2(dFdx(inv712),dFdy(inv712)));
      float delta712=1.525*(change712.x+change712.y);
      ivec2 low712=max(px712-ivec2(1),ivec2(0))>>ivec2(1);
      ivec2 high712=min((px712+ivec2(1))>>ivec2(1),textureSize(sdzRanges,0)-ivec2(1));
      float proof712=max(max(texelFetch(sdzRanges,low712,0).r,texelFetch(sdzRanges,high712,0).r),
        max(texelFetch(sdzRanges,ivec2(low712.x,high712.y),0).r,texelFetch(sdzRanges,ivec2(high712.x,low712.y),0).r));
      float upper712=exp2(proof712*8.5)*1.065+.23;
      #ifdef SDZ_BEHIND712
      // Only eliminate a false MSAA extrapolation through a wall if the
      // solid covers every sample of the surrounding derivative quad.
      if(proof712>0.&&proof712<.94&&sdzLo712>upper712)discard;
      #endif
      if(proof712>0.&&proof712<.94&&inv712-delta712>.00001&&upper712*(inv712+delta712)<.999
        &&vFragDepth>1.&&vFragDepth<5000.&&abs(inv712*(vFragDepth-1.)-1.)<.005
        &&vFragDepth>1.+upper712)discard;
    }
    `);
    if(codeY){
     if(!assemblyY){
      assemblyY=new Map();
      Promise.resolve().then(()=>{assemblyY=null;});
     }
     if(assemblyY.size<64)assemblyY.set(codeY,{input:vertY,source:fragY,color:THREE.ShaderChunk.color_vertex,
       vert:shader.vertexShader,frag:shader.fragmentShader});
    }
  };
  return m;
}

// Does not touch index buffers, object visibility, cut-off distances, or the
// normal, color and leaf UV streams. Water is owned by the pond renderer.
export function applyFullSurfaces(model,renderer,{terrain,areaIntensity=1}={}) {
  const materials=model.userData?.materials;
  if(!materials?.length)throw new Error('缺少 v7 Blender 材质索引');
  const areas=areaClusters(model.userData.lights,terrain,areaIntensity);
  const table=surfaceTable(materials,model.userData.rooms711,model.userData.windows711), cache=new Map(), restore=new Map();
  const proofs=new WeakMap(),masks=new Map(),optim={lattice:null,occlusion:{sdzRangeValid:{value:false},sdzRanges:{value:null}}};
  const programs=surfacePrograms(table,renderer);
  let cycles712=THREE.REVISION==='169'&&materials.length===2819;
  model.traverse(o=>{
    if(!cycles712||!o.isMesh)return;
    const g=o.geometry,s=g?.packet712;
    if(!s?.cycleClaim712&&!(o.material?.name==='Canopy'&&g?.attributes?.uv))return;
    if(!s?.cycleClaim712||s.geometry!==g||s.layout.uv!==g.attributes.uv||
       s.layout._matid!==g.attributes._matid||s.layout.index!==g.index||
       o.material?.name!=='Canopy'||o.material.transparent||o.material.alphaTest||
       o.material.map||o.material.alphaMap||o.material.displacementMap||o.isSkinnedMesh||
       o.morphTargetInfluences||o.customDepthMaterial||o.customDistanceMaterial||
       g.attributes.color||g.attributes.tangent||o.instanceColor||o.morphTexture){
      cycles712=false;return;
    }
    if(!proofs.has(g))proofs.set(g,proveCanopy(g,table));
    if(proofs.get(g)!==2)cycles712=false;
  });
  if(cycles712)cycles712=atlasCycle712(table,materials);

  function assign(src,g) {
    if(!src||src.name==='Water375845')return src;
    const key=[src.name,!!g.attributes.uv,!!g.attributes.normal,!!g.attributes.color].join('/');
    const group=programs.classify(src,g);
    const edge=src.name==='Canopy'?g.packet712?.leafLimit:0;
    const proven=[.4,1.75,3.65,6.9,28.5].includes(edge)?edge:0;
    const edgeGuard=g.packet712?.edgeLimit||0;
    const citySpan712=!edgeGuard&&!proven&&src.name==='Campus'&&g.userData?.citySpan712===true;
    const batch=key+'/'+(group?.key||'generic')+(proven?'/'+proven:(edgeGuard?'/e'+edgeGuard:''));
    const cycle712=cycles712&&g.packet712?.cycleClaim712;
    if(cycle712)g.packet712.vertexCycle712=cycle712;
    const otherCycle712=cycle712&&[1022,2894,2898].includes(g.packet712.basis[0]);
    const target712=batch+(cycle712?(otherCycle712?'/vertex712_alt':'/vertex712'):'');
    if(!cache.has(target712)){
      const m=makeMaterial(src,g,table,areas,optim,group);
      if(proven)m.userData.sdzBound712=proven;
      if(edgeGuard){m.userData.rigidBound712=edgeGuard;m.defines.SDZ_BEHIND712=1;}
      if(citySpan712){m.userData.citySpan712=true;m.defines.SDZ_BEHIND712=1;}
      programs.sorted(m,key);
      if(cycle712)m.userData.vertexCycle712=cycle712;
      if(cycle712)m.userData.otherCycle712=otherCycle712;
      cache.set(target712,m);
    }
    const mat=cache.get(target712);
    // A mixed batch cannot inherit a certificate. Assignment finishes
    // before compilation. Keep the exact original batch and painter id.
    if(mat.userData.citySpan712&&!citySpan712){
      delete mat.userData.citySpan712;delete mat.defines.SDZ_BEHIND712;
    }
    if(src.name==='Canopy'){
      if(!proofs.has(g))proofs.set(g,proveCanopy(g,table));
      const mask=proofs.get(g);
      masks.set(mat,(masks.get(mat)||0)|(mask||4));
    }
    return mat;
  }
  model.traverse(o=>{
    if(!o.isMesh||!o.geometry?.attributes._matid)return;
    const src=o.material;
    const mat=Array.isArray(src)?src.map(m=>assign(m,o.geometry)):assign(src,o.geometry);
    if(mat!==src){restore.set(o,src);o.material=mat;}
  });
  programs.install();
  // No extra draws or new sorting keys. A proven bark/leaf group uses
  // exactly the same two branches, both of which replace the base RGB and
  // have zero clear-coat and zero sheen. All fBm/vein/light samples remain.
  for(const [mat,mask] of masks){
    if(mask&4)continue;
    mat.defines.SDZ_BOTANY_ONLY=1;
    if(mask!==3)mat.defines.SDZ_PROVEN_KIND=mask===1?14:15;
    mat.clearcoat=0;mat.sheen=0;mat.vertexColors=false;
    if(mask&2){
      optim.lattice??=gradientTable();
      mat.defines.SDZ_LATTICE_CACHE=1;
    }
  }
  return {occlusion:optim.occlusion,areaCount:areas?.count??0,onsiteAreaCount:areas?.onsite??0,areaBytes:areas?.texture.image.data.byteLength??0,
    setAreaIntensity(gain){if(areas)areas.uniforms.sdzAreaPower.value=Math.max(0,gain);},
    dispose(){
    for(const [o,m] of restore)o.material=m;
    for(const m of cache.values())m.dispose();
    programs.dispose();restore.clear();cache.clear();table.dispose();areas?.texture.dispose();optim.lattice?.dispose();
  }};
}

// JS-only reuse within one synchronous compile. Every onBeforeCompile still
// installs its own uniforms and vertex code, and Three owns the GL objects.
// The pinned non-botany reducer reads only the string, kind and six masks.
let surfaceMemo712=null,assemblyY=null;
function preparedSurface712(source,group,defines){
 const reduce=()=>trim712(specialize712(source,group),group,defines);
 if(!group||defines.SDZ_BOTANY_ONLY||group.reach.length!==6)return reduce();
 if(!surfaceMemo712){
  surfaceMemo712=new WeakMap();
  Promise.resolve().then(()=>{surfaceMemo712=null;});
 }
 const match=group.kind+'/'+group.reach.join('/');
 const prior=surfaceMemo712.get(group);
 if(prior&&prior.match===match&&prior.source===source)return prior.text;
 const text=reduce();
 surfaceMemo712.set(group,{match,source,text});
 return text;
}

// The recorded material count leaves 253 blank RGBA32F texels at
// the end of row 88, before any room data. Copy only the XY words
// of 223 of these texels. No extra texture, colour, or filter state.
function atlasCycle712(table,materials){
 const img=table.image,d=img.data;
 if(THREE.REVISION!=='169'||materials.length!==2819||
    table.userData?.offset711!==24576||img.width!==256||
    !(d instanceof Float32Array)||d.length<24576*4||
    table.format!==THREE.RGBAFormat||table.type!==THREE.FloatType||
    table.magFilter!==THREE.NearestFilter||table.minFilter!==THREE.NearestFilter||
    table.flipY||table.generateMipmaps)return false;
 const words=new Uint32Array(d.buffer,d.byteOffset,d.length);
 const at=(88*256+4)*4;
 for(let j=at;j<at+223*4;j++)if(words[j]!==0)return false;
 const bits=[1051595899,1056964608,1045220557,1056964608,1052266988,1053609165,1058977874,1039516303,1060991140,0,1063339950,1031127695,1064178811,1041865114,1064514355,1045891645,1064514355,1048576000,1065185444,1051260355,1065353216,1052602532,1065017672,1054615798,1065185444,1055454659,1061997773,1056964608,1065185444,1057704483,1065017672,1058115525,1065353216,1059102025,1065185444,1059759692,1064514355,1061075026,1064514355,1061732693,1064178811,1062719193,1063339950,1064198944,1060991140,1065185444,1058977874,1063212443,1052266988,1058608775,0,1056533634,1051595899,1056656769,1051595899,1057118527,0,1057180095,1051595899,1056964608,1039516303,1056964608,1034147594,1052602532,1043878380,1051595899,1041194025,1045891645,1049582633,1047233823,1052602532,1028443341,1055957975,1038174126,1057971241,0,1058306785,1043207291,1057300152,1050589266,1059481190,1048911544,1061830001,1041194025,1061997773,1050253722,1060991140,1053609165,1063339950,1053944709,1065353216,1056964608,1063339950,1058444358,1060991140,1058608775,1061997773,1060252942,1061830001,1062883610,1059481190,1060910609,1057300152,1060088526,1058306785,1062390360,1057971241,1065185444,1055957975,1063376860,1052602532,1064363360,1049582633,1061403859,1041194025,1061732693,1043878380,1059595275,1034147594,1059102025,0,1056684988,1051595899,1056764879,1051595899,1057064472,0,1057104418,0,1056964608,1052602532,1017370378,1052602532,1056964608,1052602532,1065017672,1060152279,1017370378,1060152279,1056964608,1060152279,1065017672,1065353216,1056964608,0,1056494846,0,1056964608,0,1057199489,1041385765,1048875614,1041385765,1057282187,1041385765,1061772851,1049774373,1035737242,1049774373,1057498858,1049774373,1065209668,1054567863,1024320255,1054567863,1057545776,1054567863,1065802493,1058162981,1033668457,1058162981,1057408032,1058162981,1065053120,1060559726,1042524259,1060559726,1057129394,1060559726,1062891305,1062956471,1051599021,1062956471,1056632186,1062956471,1059211886,1065353216,1055673162,1065353216,1056075815,1065353216,1056461093,0,1056629064,0,1056964608,0,1057132380,1041385765,1051895513,1041385765,1057282187,1041385765,1060218390,1049774373,1042659938,1049774373,1057498858,1049774373,1063982948,1054567863,1027004609,1054567863,1057545776,1054567863,1065715433,1058162981,1027485065,1058162981,1057408032,1058162981,1065458004,1060559726,1042524259,1060559726,1057129394,1060559726,1062891305,1062956471,1051263477,1062956471,1056632186,1062956471,1059372785,1065353216,1055740271,1065353216,1056075815,1065353216,1056396880,0,1056372471,1065353216,1056727753,1065353216,1057083035,0,1057260677,1024265578,1056964608,1047106221,1044394724,1031812962,1056964608,1024265578,1056964608,1047106221,1062204231,1031812962,1056964608,1037762966,1056964608,1050273807,1040423115,1040865570,1056964608,1037762966,1056964608,1050273807,1063197133,1040865570,1056964608,1043840572,1056964608,1052706503,1033533260,1045730962,1056964608,1043840572,1056964608,1052706503,1064087830,1045730962,1056964608,1048640982,1056964608,1055139200,1023322765,1049586177,1056964608,1048640982,1056964608,1055139200,1064831660,1049586177,1056964608,1051073678,1056964608,1057268252,3138705870,1052018874,1056964608,1051073678,1056964608,1057268252,1065372269,1052018874,1056964608,1053506375,1056964608,1058484600,3166453802,1054451570,1056964608,1053506375,1056964608,1058484600,1065545985,1054451570,1056964608,1055939071,1056964608,1059700948,3170222735,1056884266,1056964608,1055939071,1056964608,1059700948,1065604874,1056884266,1056964608,1057668188,1056964608,1060917296,3166453802,1058140785,1056964608,1057668188,1056964608,1060917296,1065545985,1058140785,1056964608,1058884536,1056964608,1062133645,3138705870,1059357134,1056964608,1058884536,1056964608,1062133645,1065372269,1059357134,1056964608,1060100884,1056964608,1063349993,1023322765,1060573482,1056964608,1060100884,1056964608,1063349993,1064831660,1060573482,1056964608,1061317232,1056964608,1064566341,1033533260,1061789830,1056964608,1061317232,1056964608,1064566341,1064087830,1061789830,1056964608,1062533580,1056964608,1065567953,1040423115,1063006178,1056964608,1062533580,1056964608,1065567953,1063197133,1063006178,1056964608,0,1056293519,0,1056964608,0,1057300152,1040187392,1051487850,1040187392,1057246128,1040187392,1060345539,1048576000,1041828303,1048576000,1057458722,1048576000,1064106319,1052770304,1029761983,1052770304,1057550340,1052770304,1065651184,1056964608,1026248991,1056964608,1057498550,1056964608,1065646999,1059061760,1036958989,1059061760,1057316032,1059061760,1064367724,1061158912,1047565287,1061158912,1057047474,1061158912,1061460813,1063256064,1053197203,1063256064,1056552646,1063256064,1058365108,1065353216,1055807380,1065353216,1056075815,1065353216,1056332667];
 for(let k=0;k<bits.length;k+=2){
  words[at+2*k]=bits[k];words[at+2*k+1]=bits[k+1];
 }
 return true;
}
