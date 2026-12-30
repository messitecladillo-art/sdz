import * as T from 'three';
import {stampFieldY,bytesFieldY,archiveFieldY} from './fieldDataY.js';
const hallViewsY=[
 ['cdmatch','成达楼 · 三楼原反馈视角',[134.902020,114.608019,9.563044],[132.760132,112.507468,8.465299],26.018],
 ['cdlotus','成达楼 · 首层北侧莲纹墙',[133.729,107.341,2.379],[133.57,100.432,2.194],20],
 ['cdwest','成达楼 · 北侧西门',[132.791,103.413,2.379],[130.993,100.225,2.074],18],
 ['cdsight','成达楼 · 南梯门洞处',[133.75,113.98,2.379],[130.16,117.06,1.20],22],
 ['cdgate','成达楼 · 东厅望南梯',[136.176,109.518,2.379],[132.327,115.634,1.884],21],
 ['cdopen','成达楼 · 南侧开口',[134.17,113.16,2.379],[131.69,116.56,1.627],18],
 ['cdcross','成达楼 · 首层横廊',[132.946,116.324,2.379],[128.205,116.933,1.314],17],
 ['cdfirst','成达楼 · 南梯起步',[128.46,116.373,1.723],[127.874,121.68,2.185],16],
 ['cdservice','成达楼 · 南梯下方',[126.75,117.624,1.775],[126.66,120.387,1.49],17],
 ['cdturn','成达楼 · 南梯半层平台',[129.097,123.077,3.625],[126.955,119.732,4.10],17],
 ['cdsecond','成达楼 · 南梯二楼',[126.308,116.664,5.423],[127.881,120.234,5.318],17],
 ['cdthird','成达楼 · 南梯三楼',[128.417,116.213,9.175],[127.337,119.058,8.848],17],
 ['cdclass','成达楼 · 南侧教室入口',[134.499,114.517,2.379],[134.421,118.577,1.026],17],
 ['cdroom','成达楼 · 南翼教室',[138.14,125.14,1.723],[131.029,120.697,1.596],19],
 ['cdnentry','成达楼 · 北门短阶',[136.457,102.68,2.379],[136.505,99.33,1.407],18],

 ['cdfront','成达楼东厅 · 科创中心',[136.942,107.889,2.379],[131.58,107.84,4.598],14],
 ['cdtwilight','成达楼东厅 · 暮色',[136.942,107.889,2.379],[131.58,107.84,4.598],14],
 ['cdstep','成达楼 · 二楼南侧短阶',[134.54,113.69,6.145],[131.45,112.97,5.607],21],
 ['cdcorner','成达楼 · 二楼浮雕背后',[130.21,107.28,7.175],[130.44,113.68,6.50],18],
 ['cdhall','成达楼 · 报告厅后门',[128.351,107.848,7.175],[120.65,107.83,5.36],19],
 ['cdbridge','成达楼 · 三楼回廊',[133.924,102.327,9.555],[131.177,108.833,7.139],19],
 ['cdnorth','成达楼 · 二楼北侧短阶',[134.21,102.609,6.145],[130.74,102.3,5.793],20],
 ['cdreturn','成达楼 · 二楼回望门厅',[130.348,112.967,7.003],[134.889,113.699,5.337],20],
 ['cdup','成达楼 · 三楼柱后转角',[130.267,101.351,9.555],[130.871,109.887,8.837],21],
 ['cdacross','成达楼 · 三楼俯看短阶',[134.271,112.876,9.555],[132.108,103.024,5.502],24],
 ['cddoor','成达楼 · 从短阶看报告厅',[130.776,109.634,7.175],[128.104,106.57,6.225],19],
 ['cdfoyer','成达楼东厅 · 南翼入口',[134.68,110.769,2.379],[133.248,114.94,2.475],18],
 ['cdhigh','成达楼 · 浮雕上方回望',[130.735,107.84,9.555],[137.331,107.84,4.03],18],
 ['cdlanding','成达楼 · 二楼内转角',[130.11,100.89,6.145],[130.862,104.775,5.948],20]
].map(([key,title,eye,aim,lens])=>({key:'field712_'+key,title,eye,aim,lens,near712:true,evening:key==='cdtwilight',
 kind:'成达楼东厅 · 短阶位置与门扇细节部分推定',refs:['全景 46','全景 47','楼层存档']}));
const trackViewsY=[
 ['shop','北门小卖部 · 店前',[149.26,73.62,1.764],[150.445,63.74,2.019]],
 ['counter','北门小卖部 · 店内',[150.47,62.222,1.836],[148.929,60.979,1.39]],
 ['shelves','北门小卖部 · 陈列架',[155.59,62.432,1.836],[151.67,58.901,1.313]],
 ['corner','北门小卖部 · 从场内看',[164.382,69.687,1.759],[153.24,60.222,1.867]],
 ['east','操场 · 东直道向北',[247.455,116.115,1.781],[250.06,78.4,1.548]],
 ['eastgate','操场 · 东侧出入口',[244.68,89.42,1.784],[251.76,83.05,1.42]],
 ['north','操场 · 北边转角',[242.22,66.79,1.773],[247.22,52.149,1.383]],
 ['west','操场 · 林荫道入口',[166.3,141.2,1.781],[159.958,129.11,1.42]],
 ['dusk','北门小卖部 · 暮色',[148.23,69.75,1.764],[150.89,63.184,1.937]]
].map(([key,title,eye,aim])=>({key:'field712_'+key,title,eye,aim,near712:true,evening:key==='dusk',lens:24,
 ...(['east','eastgate','north','west'].includes(key)?
 {kind:'操场围栏 · 分段和细部依实拍与存档推定',refs:['P203','P286','9 月存档','10 月存档']}:
 {kind:'小卖部 · 招牌、尺寸及内装为推定',refs:['9 月存档','10 月存档']})}));
const standVisitsY=[
 ['standcourt','操场 · 从篮球场看南梯',[252.69,216.24,1.813],[253.96,191.193,3.431],27],
 ['standtop','看台南梯 · 最高平台',[256.80,194.12,5.255],[257.24,190.66,4.418],21],
 ['standlane','看台 · 背巷入口',[257.82,198.48,1.809],[257.87,191.63,2.16],23],
 ['podium','操场 · 主席台北梯',[249.65,154.365,1.777],[255.52,154.72,3.281],23]
].map(([key,title,eye,aim,lens])=>({key:'field712_'+key,title,eye,aim,lens,near712:true,evening:false,
 kind:'看台与背巷 · 树位和尺寸为推定',refs:['P078','T009','2018 年航拍']}));
export const shotsFieldY=[...trackViewsY,...hallViewsY,...standVisitsY];
async function unpack(){
 const response=await fetch('./stream712/'+archiveFieldY+'.bin',{credentials:'same-origin'});
 if(!response.ok||!response.body)throw Error('场地分区读取失败');
 const source=response.body;
 const rd=source.pipeThrough(new DecompressionStream('gzip')).getReader();
 const out=new Uint8Array(bytesFieldY);let n=0;
 for(;;){
  const {value,done}=await rd.read();if(done)break;
  out.set(value,n);n+=value.length;
 }
 const sum=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',out)),x=>x.toString(16).padStart(2,'0')).join('');
 if(n!==out.byteLength||sum!==stampFieldY)throw Error('北门与运动场数据校验失败');
 return out.buffer;
}
function surface(m,glass,leaves){
 const s=new T.MeshStandardMaterial({name:glass?'橱窗与玻璃门':leaves?'门口枝叶':'北门与场边 · 实体',
   transparent:glass,depthWrite:!glass,opacity:glass?.265:1,
   roughness:1,metalness:1,side:glass?T.FrontSide:T.DoubleSide});
 const tones=new Float32Array(m.flatMap(row=>row.slice(0,6)));
 // Preserve all facets in the colour and depth-mask passes. The glass is
 // intentionally excluded from the mask. Keep its far grazing reflections.
 const tagY='varying vec3 albedoY; varying vec3 pbrY; varying vec3 localY; varying float finishY; varying vec3 posY;';
 const finishesY=[
  'float idY=floor(finishY+.5);',
  'float resinY=0.;',
  'if((idY>=6.&&idY<=12.)||idY==44.||idY==45.||idY==47.){',
  ' vec3 w=posY*vec3(14.362,8.127,17.31);',
  ' float cloud=sin(w.x+.51*sin(w.z+w.y))*sin(w.z*.78+sin(w.y+1.))*.63+sin(dot(w,vec3(.237,.32,.484)))*.37;',
  ' float grainRange=1.-smoothstep(.003,.034,length(fwidth(posY)));',
  ' resinY=grainRange*(cloud*.11+fleckY*.15);',
  ' diffuseColor.rgb*=1.+.31*resinY;',
  ' if(idY==7.||idY==11.)diffuseColor.rgb*=.86+.14*smoothstep(.13,.42,posY.y);',
  '}',
  'if(idY==26.||idY==27.){',
  ' float t=posY.z*6.21+posY.x*2.67; float band=posY.y*52.+posY.x*9.;',
  ' float phase=band+sin(t)*.54+.445*cos(2.51*t+band*.25);',
  ' float grain=sin(phase*6.28)*.44+.31*cos(phase*3.08)+.25*sin(phase*13.25+.16*t);',
  ' resinY+=grain*(1.-smoothstep(.15,.55,fwidth(phase)))*.106;',
  ' diffuseColor.rgb*=1.+resinY+vec3(.012,0.,-.01)*cos(t+band);',
  '}'
 ];
 const bounceY=glass?[]:[
  // Low-frequency indirect light and contact around floor/wall joints.
  // Use the plan coordinate in metres, independent of camera direction.
  'vec3 siteY=posY+vec3(150.,0.,213.);',
  'float htY=siteY.y;',
  'if(siteY.x>147.01 && siteY.x<156.99 && siteY.z>56.20 && siteY.z<63.997 && htY<3.88){',
  ' vec2 edge=max(vec2(0.),min(siteY.xz-vec2(147.19,56.235),vec2(156.81,63.8)-siteY.xz));',
  ' vec3 pointY=vec3(siteY.x-148.928,3.744-htY,siteY.z-57.74);',
  ' pointY.x-=clamp(floor(pointY.x/3.09+.5),0.,2.)*3.09;',
  ' pointY.z-=clamp(floor(pointY.z/2.44+.5),0.,2.)*2.44;',
  ' vec3 nY=inverseTransformDirection(normal,viewMatrix);',
  ' float coneY=clamp(dot(nY,normalize(vec3(-pointY.x,max(.13,pointY.y),-pointY.z))),0.,1.);',
  ' float glowY=(.07+.19*coneY)/(1.+dot(pointY,pointY)*.14);',
  ' float jambY=mix(.70,1.,smoothstep(.0,.155,min(edge.x,edge.y)));',
  ' float footY=mix(.66,1.,smoothstep(.148,.308,htY));',
  ' float indirectY=mix(footY,jambY,abs(nY.y));',
  ' reflectedLight.indirectDiffuse=(reflectedLight.indirectDiffuse+material.diffuseColor*vec3(.989,.984,.928)*glowY)*indirectY;',
  ' reflectedLight.indirectSpecular*=mix(.65,1.,indirectY);',
  '}'
 ];
 s.onBeforeCompile=q=>{
  q.uniforms.fieldTones={value:tones};
  q.vertexShader='attribute float fieldIndex; uniform vec3 fieldTones['+2*m.length+']; '+tagY+'\n'+q.vertexShader.replace('#include <begin_vertex>',[
   '#include <begin_vertex>','int paletteY = 2 * int(fieldIndex+0.5);',
   'albedoY = fieldTones[paletteY];pbrY=fieldTones[paletteY+1]; localY=position; finishY=fieldIndex;',
   'vec4 modelY=vec4(position,1.);','#ifdef USE_INSTANCING','modelY=instanceMatrix*modelY;','#endif',
   'posY=(modelMatrix*modelY).xyz;'
  ].join('\n'));
  q.fragmentShader=tagY+'\n'+q.fragmentShader
   .replace('#include <color_fragment>',[
    '#include <color_fragment>',
    'vec3 grainY = fract(localY*vec3(119.31,134.11,142.7));',
    'grainY += dot(grainY,grainY.yxz+31.32);',
    'float fleckY = fract((grainY.x+grainY.y)*grainY.z)-.5;',
    'float coverY = 1.0 - smoothstep(.002,.009, length(fwidth(localY)));',
    'diffuseColor.rgb *= albedoY*(1.0+coverY*fleckY*.061*pbrY.g);',...finishesY
   ].join('\n'))
   .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(pbrY.g-.17*resinY,.04,1.);')
   .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor=pbrY.r;')
   .replace('#include <aomap_fragment>', ['#include <aomap_fragment>',...bounceY].join('\n'))
   .replace('#include <opaque_fragment>', glass?'diffuseColor.a=clamp((finishY<15.5?.268:.182)+.54*pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),4.),.0,.91);\n#include <opaque_fragment>':'#include <opaque_fragment>')
   .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=albedoY*pbrY.b;');
 };
 s.customProgramCacheKey=()=> 'fieldYv2/'+m.length;
 return s;
}
export async function mountFieldY(root,canvas){
 const raw=await unpack(),len=new DataView(raw).getUint32(0,true),base=(len+7)&~3;
 const a=JSON.parse(new TextDecoder().decode(new Uint8Array(raw,4,len)));
 const m=a.m.slice(0,a.cd.material),mats=[surface(m,false,false),surface(m,true,false),surface(m,false,true)];
 const reference=[[1376,"成达楼门厅 · 香槟石墙"],[1363,"成达楼门厅 · 米色柱面"],[1338,"成达楼门厅 · 大堂磨石地坪"],[1361,"成达楼门厅 · 石板嵌缝"],[1348,"成达楼门厅 · 楼梯花岗石"],[1351,"成达楼门厅 · 浅白跌级吊顶"],[1357,"成达楼门厅 · 深色踢脚石"],[1377,"成达楼门厅 · 黑色卷花铁艺"],[1364,"成达楼门厅 · 红榉木扶手"],[1373,"成达楼门厅 · 门套暗影"],[1365,"成达楼门厅 · 绛红木门"],[1374,"成达楼门厅 · 门板压线"],[2485,"711 黄铜"],[2485,"711 黄铜"],[1346,"成达楼门厅 · 暗灰退台"],[787,"吸音毡"],[2799,"712 踏步压条"],[2485,"711 黄铜"],[1342,"成达楼门厅 · 拉丝不锈钢"],[1359,"成达楼门厅 · 灯罩"],[1322,"成达楼门厅 · 上层走廊墙"],[1342,"成达楼门厅 · 拉丝不锈钢"],[1358,"成达楼门厅 · 深色钢板"],[1338,"成达楼门厅 · 大堂磨石地坪"],[1361,"成达楼门厅 · 石板嵌缝"],[2063,"石墨地毯"],[600,"#F7F4EA"],[1468,"教室 · 内墙粉刷"],[1467,"教室 · 六十公分水泥勒脚"],[587,"#EADCC8"],[1692,"教室 · 水磨石地面"],[1697,"教室 · 白灰顶棚"],[1696,"教室 · 灰绿烤漆钢脚"],[2799,"712 踏步压条"],[1337,"成达楼门厅 · 墨绿铝框"],[1418,"成达露台 · 粉刷天棚"],[675,"中廊梯口 · 釉面砖"],[674,"中廊梯口 · 浅灰斑点花岗石"],[1427,"成达露台 · 黑钢框"],[2002,"玻璃 @486674"],[1419,"成达露台 · 红色横幅布"],[1363,"成达楼门厅 · 米色柱面"],[1376,"成达楼门厅 · 香槟石墙"],[1361,"成达楼门厅 · 石板嵌缝"],[1338,"成达楼门厅 · 大堂磨石地坪"],[1348,"成达楼门厅 · 楼梯花岗石"],[1357,"成达楼门厅 · 深色踢脚石"],[1359,"成达楼门厅 · 灯罩"],[1342,"成达楼门厅 · 拉丝不锈钢"],[1358,"成达楼门厅 · 深色钢板"],[1364,"成达楼门厅 · 红榉木扶手"],[2485,"711 黄铜"],[1377,"成达楼门厅 · 黑色卷花铁艺"],[528,"#D7DBD7"],[2001,"玻璃 @46616E"],[1346,"成达楼门厅 · 暗灰退台"],[1693,"教室 · 浅灰绿窗帘"],[1351,"成达楼门厅 · 浅白跌级吊顶"],[1365,"成达楼门厅 · 绛红木门"],[1374,"成达楼门厅 · 门板压线"],[1569,"教室 · 成达楼 · 白灰粉刷"],[1302,"成达 · 花岗岩踏步"],[1564,"教室 · 成达楼 · 椅脚胶帽"],[1579,"教室 · 成达楼 · 金属嵌条"],[1555,"教室 · 成达楼 · 实木桌斗"],[1301,"成达 · 梯间小白砖"],[1552,"教室 · 成达楼 · 古铜色门窗"],[641,"CD79 / iron"],[642,"CD79 / lead"],[1423,"成达露台 · 走廊地砖旧色"],[2468,"711 铝窗"],[2452,"711 胶边"],[2470,"711 银色阳极铝"],[2409,"711 树脂"],[2472,"711 镀锌板"],[2379,"711 拉丝钢"],[2469,"711 铝绿"],[2445,"711 缝"],[2485,"711 黄铜"],[2275,"710 Door / brass"],[2283,"710 Door / seal"],[2281,"710 Door / plum"],[2274,"710 Door / alloy"],[1364,"成达楼门厅 · 红榉木扶手"],[1356,"成达楼门厅 · 浮雕阴面"],[1353,"成达楼门厅 · 浮雕底框"],[1374,"成达楼门厅 · 门板压线"],[1373,"成达楼门厅 · 门套暗影"],[1337,"成达楼门厅 · 墨绿铝框"],[1377,"成达楼门厅 · 黑色卷花铁艺"],[1371,"成达楼门厅 · 透明玻璃 @"],[1362,"成达楼门厅 · 磨砂上亮"],[1376,"成达楼门厅 · 香槟石墙"],[1342,"成达楼门厅 · 拉丝不锈钢"],[1361,"成达楼门厅 · 石板嵌缝"],[1322,"成达楼门厅 · 上层走廊墙"],[1351,"成达楼门厅 · 浅白跌级吊顶"],[1365,"成达楼门厅 · 绛红木门"],[1357,"成达楼门厅 · 深色踢脚石"],[1341,"成达楼门厅 · 帘后室内"]];
 if(a.south?.material!==26||a.south.sha!=='27a19257660b1411eb01dc8f1d65089f01efc7d0f70a22786a76ad9e433f7829')throw Error('新楼梯数据校验失败');
 if(a.north?.material!==78||a.north?.sha!=='d6e61234ce77b90b612c8b16f6d0c4a4f5778d5456332b5f1f00b3b4ed362564')throw Error('门厅门窗校验失败');
 const glaze=new T.MeshStandardMaterial({name:'Glass',side:T.DoubleSide,transparent:true,depthWrite:false});
 const stone=new T.MeshStandardMaterial({name:'Campus',side:T.DoubleSide});
 for(const [id,title]of reference)if(root.userData.materials[id]?.name!==title)throw Error('成达楼材质与总模型不一致');
 const field=new T.Group();field.name='成达楼东厅、北门与运动场';
 if(a.cd?.mesh!==50||a.cd?.material!==48||a.cd?.trim!==31636)throw Error('成达楼扩展校验失败');
 let triangles=0,shapes=0;
 const mat=new T.Matrix4();
 for(const [label,glass,count,offset,ix,io,transforms] of a.shapes){
  const src=new Float32Array(raw,base+offset,count*7),geo=new T.BufferGeometry();
  // Preserve independent, tightly packed xyz for the conservative occluder and
  // common depth shader. No interleaved arrays passed to the legacy walker.
  const pos=new Float32Array(count*3),nor=new Float32Array(count*3),mid=new Float32Array(count);
  for(let i=0;i<count;i++){
   const j=i*3,b=i*7;
   pos[j]=src[b];pos[j+1]=src[b+1];pos[j+2]=src[b+2];
   nor[j]=src[b+3];nor[j+1]=src[b+4];nor[j+2]=src[b+5];
   mid[i]=src[b+6]+(shapes>=a.north.mesh?a.north.material:shapes>=a.south.mesh?a.south.material:0);
  }
  const Index=count<65536?Uint16Array:Uint32Array;
  geo.setIndex(new T.BufferAttribute(new Index(raw,base+io,ix).slice(),1));
  geo.setAttribute('position',new T.BufferAttribute(pos,3));
  geo.setAttribute('normal',new T.BufferAttribute(nor,3));
  const plate=shapes>=a.cd.mesh;
  if(plate){
   const ids=new Uint16Array(count*2),keys=new Set();
   for(let t=0;t<count;t++){
    const id=reference[mid[t]][0];
    ids[t*2]=id;keys.add(id);
   }
   geo.setAttribute('_matid',new T.BufferAttribute(ids,2));
   geo.hallPaletteY=Array.from(keys);
  }else geo.setAttribute('fieldIndex',new T.BufferAttribute(mid,1));
  geo.computeBoundingBox();geo.computeBoundingSphere();
  geo.fieldSealY=stampFieldY;geo.fieldIdY=shapes++;
  const material=plate?(glass?glaze:stone):mats[glass?1:label.includes('盆栽')?2:0];
  const o=transforms.length===1?new T.Mesh(geo,material):new T.InstancedMesh(geo,material,transforms.length);
  if(o.isInstancedMesh){
   for(let i=0;i<transforms.length;i++)o.setMatrixAt(i,mat.fromArray(transforms[i]));
   o.computeBoundingBox();o.computeBoundingSphere();
  }else o.matrix.fromArray(transforms[0]);
  o.matrixAutoUpdate=false;o.matrixWorldNeedsUpdate=true;
  o.name='712 · '+label;o.castShadow=!glass;o.receiveShadow=true;
  field.add(o);triangles+=ix*transforms.length/3;
 }
 if(triangles!==a.total)throw Error('北门与场地几何不完整');
 root.add(field);root.updateMatrixWorld(true);
 Object.assign(canvas.dataset,{cdHall:String(a.cd.tris),cdSouth:String(a.south.tris),cdNorth:String(a.north.tris),cdCut:String(a.cd.trim+a.south.trim+a.north.trim),fieldTris:String(triangles),fieldMeshes:String(shapes),fieldSource:stampFieldY});
}
