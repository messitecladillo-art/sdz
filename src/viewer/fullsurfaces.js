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

const dusk79={value:0};
export function setDusk79(evening){dusk79.value=Number(evening);}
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
      else if(/水磨石|乳白预制方台|斑点花岗石|磨石子踏步|磨石颗粒|花岗岩踏步|浅灰磨石地坪/.test(name)) kind=13;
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
      } else if(name.startsWith('体育区实拍·')&&pitches[key]) {kind=20;param=[pitches[key]];}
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
    if(name.startsWith('浮床·菖蒲叶色'))thin=.32;
    if(name.startsWith('屋面卷材·'))kind=30;
    if(name==='成达露台·南侧排窗蓝灰玻璃')coat=.38;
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
  return areas;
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
    reflectedLight.directDiffuse+=sdzE*material.diffuseColor*RECIPROCAL_PI;
    #ifndef SDZ_BOTANY_ONLY
    vec3 view711=normalize((vec4(vViewPosition,0.)*viewMatrix).xyz);
    vec3 b711=sdzRoom711(wp,sdzNN,view711,material.roughness,material.specularColor,reflectedLight.directDiffuse,reflectedLight.indirectDiffuse,reflectedLight.indirectSpecular);
    reflectedLight.indirectSpecular+=b711;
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
  vec4 layer=mix(sdzLayer(cell,f),sdzLayer(cell+uvec3(0,0,1),f-vec3(0.,0.,1.)),w.z);
  vec2 line=mix(layer.xy,layer.zw,w.y);
  return .982*mix(line.x,line.y,w.x);
}
// Normalised fBm, including the fractional octave of e.g. leaf veins and wet cement.
// Screen-space integration attenuates energy above Nyquist to prevent crawling.
float sdzNoise(vec3 p,float detail,float persistence) {
  float size=max(length(dFdx(p)),length(dFdy(p)));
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
  vec3 sdzViewN=cross(dFdx(vViewPosition),dFdy(vViewPosition))*faceDirection;
  vec3 sdzTrueN=normalize((vec4(sdzViewN,0.)*viewMatrix).xyz);
  vec3 fn=vec3(sdzTrueN.x,-sdzTrueN.z,sdzTrueN.y);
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
    sdzPigment*=sdzRange(sdzNoise(wp*sdzArg.x,5.,.5),.265,.735,variation,2.-variation);
    bh=sdzNoise(wp*(grass?49.:235.),2.,.5);bs=.27;bd=grass?.011:.002;
    if(grass) {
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
  const chunk=THREE.ShaderChunk.lights_fragment_begin;
  const start=chunk.indexOf('getDirectionalLightInfo(');
  const at=chunk.indexOf('RE_Direct(',start);
  if(start<0||at<0)throw new Error('缺少 Three.js 定向光着色段');
  return 'vec3 sdzBack=vec3(0.);\n'+chunk.slice(0,at)+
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
  const a=attr.array, data=table.image.data;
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

function makeMaterial(source,geometry,table,areas,optim) {
  const name=source.name;
  const glass=name==='Glass'||name==='GlassClear';
  const m=new THREE.MeshPhysicalMaterial({
    name, color:0xffffff, side:THREE.DoubleSide, vertexColors:!!geometry.attributes.color,
    flatShading:!geometry.attributes.normal, transparent:glass, depthWrite:!glass,
    clearcoat:.145, clearcoatRoughness:.291, sheen:.149,
    sheenColor:0xffffff, sheenRoughness:.5
  });
  // Three sorts glTF primitives by their opaque/transparent batch. A pane
  // is rendered once, with its own material's transmission and Fresnel term.
  m.forceSinglePass=true;
  m.defaultAttributeValues={uv:[0,0]};
  if(areas)m.defines.SDZ_AREA_LIGHTS=1;
  if(areas?.packed) {
    m.defines.SDZ_PACK_BITS=areas.bits;
    m.defines.SDZ_PACK_START=areas.indices;
  }
  m.customProgramCacheKey=()=> 'sdz-v78-blender-surfaces-cached';
  m.onBeforeCompile=shader=>{
    shader.uniforms.sdzDusk79=dusk79;
    shader.uniforms.sdzSurface={value:table};
    shader.uniforms.sdzRoomOffset={value:table.userData.offset711};
    if(m.defines.SDZ_LATTICE_CACHE)shader.uniforms.sdzLattice={value:optim.lattice};
    shader.uniforms.sdzUsesUV={value:!!geometry.attributes.uv};
    shader.uniforms.sdzPane={value:name==='Glass'?1:name==='GlassClear'?2:0};
    if(areas)Object.assign(shader.uniforms,areas.uniforms);
    shader.vertexShader=shader.vertexShader
      .replace('#include <common>','#include <common>\n'+vertexHeader)
      .replace('#include <project_vertex>','#include <project_vertex>\n'+vertexBody);
    shader.fragmentShader=shader.fragmentShader
      .replace('#include <common>','#include <common>\n'+fragmentHeader+apertures711+(areas?areaHeader:''))
      .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+fragmentBody)
      .replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\n'+physical)
      .replace('#include <lights_fragment_begin>',shadowedLeafLight())
      .replace('#include <aomap_fragment>','#include <aomap_fragment>\n'+(areas?areaLight:'')+translucency)
      .replace('#include <opaque_fragment>',paneOutput+'\n#include <opaque_fragment>');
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
  const proofs=new WeakMap(),masks=new Map(),optim={lattice:null};
  function assign(src,g) {
    if(!src||src.name==='Water375845')return src;
    const key=[src.name,!!g.attributes.uv,!!g.attributes.normal,!!g.attributes.color].join('/');
    if(!cache.has(key))cache.set(key,makeMaterial(src,g,table,areas,optim));
    const mat=cache.get(key);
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
  return {areaCount:areas?.count??0,onsiteAreaCount:areas?.onsite??0,areaBytes:areas?.texture.image.data.byteLength??0,
    setAreaIntensity(gain){if(areas)areas.uniforms.sdzAreaPower.value=Math.max(0,gain);},
    dispose(){
    for(const [o,m] of restore)o.material=m;
    for(const m of cache.values())m.dispose();
    restore.clear();cache.clear();table.dispose();areas?.texture.dispose();optim.lattice?.dispose();
  }};
}
