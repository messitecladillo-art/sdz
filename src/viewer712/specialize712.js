// Per-draw proof of reachable fragment paths. _matid is a flat unsigned
// attribute, its complete set of values is recorded from the original vertex
// buffer. Every specialization takes the union over ALL meshes in its group.
// No material is inferred from the camera, distance, pixel size or visibility.
export function surfacePrograms(table,renderer){
 const meta=new WeakMap(), groups=new Map(), ids=new Map();
 const data=table.image.data;
 function inspect(g){
  if(meta.has(g))return meta.get(g);
  const ids=g.packet712?.ids||g.hallPaletteY;
  if(!ids?.length)return null;
  const masks=[0,0,0,0,0,0];
  for(const id of ids){
   const offset=4*((id>>8)*2048+(id&255));
   const k=data[offset],v=data[offset+7168+3];
   if(!Number.isInteger(v)||!Number.isInteger(k)||k<0||k>=31)return null;
   const mark=data[offset+2051],thin=data[offset+6146];
   if(!Number.isFinite(mark)||!Number.isFinite(thin))return null;
   if(mark===712)masks[5]|=1;
   if(mark=== -712)masks[5]|=2;
   if(mark===713)masks[5]|=4;
   if(mark=== -713)masks[5]|=8;
   // The negative 713 program can write non-zero z on a zero-thin input.
   if(thin!==0||mark=== -713)masks[5]|=16;
   masks[0]|=1<<k;masks[1]|=1<<(v%32);masks[2]|=1<<((v>>5)%16);
   masks[3]|=1<<((v>>9)%16);masks[4]|=1<<(v>>13);
  }
  // Limit permutations without making one enormous all-material fragment.
  // Outliers are included in the group's masks unconditionally.
  const k=masks[0];
  let family=k&((1<<21)|(1<<29))?6:k&(1<<20)?5:k&1022?1:
   k&((1<<11)|(1<<13)|(15<<16))?2:k&~1?3:0;
  const result={masks,family};
  meta.set(g,result);
  return result;
 }
 function classify(src,g){

  const p=inspect(g);
  if(!p||src.name==='Canopy')return null;
  const kind=src.name==='Glass'?1:src.name==='GlassClear'?2:0;
  let family=p.family;
  // Cases that would enlarge the heaviest shader go into the smaller
  // finishing group instead. Partial IDs or unknown layouts stay generic.
  if(family===2){
   const [k,a,,,d]=p.masks;
   family=(k&((1<<17)|(1<<18)))||(a&(1<<3))||(d&(1<<5))?3:1;
  }
  // Edge-bound and unbounded layouts already have different material
  // batches and Three defines. Never mix their reach sets just because
  // both have kind zero. Gather ALL masks again within each program.
  const familyKey=kind?('pane'+kind):family===0&&src.name!=="Campus"?'Metal0':'group'+family;
  const localKey=(familyKey==='group0'||familyKey==='Metal0')&&!g.packet712?.edgeLimit?
    familyKey+'Separate712':familyKey;
  // Offline grouping hints only. They are NEVER shader reach masks. We
  // recompute the true union over current, complete geometry packets.
  // Keep all existing wet, glass, city, plant, unguarded and Metal0 paths.
  let route712=-1;
  if(!kind&&g.packet712?.edgeLimit&&familyKey!=='Metal0'&&!(p.masks[0]&(1<<20))){
   route712=surfaceBins712.findIndex(bin=>p.masks.every((v,i)=>(v&~bin[i])===0));
  }
  const key=route712<0?localKey:'route712_'+route712;
  if(!groups.has(key))groups.set(key,{key,kind,reach:[0,0,0,0,0,0]});
  const group=groups.get(key);
  for(let j=0;j<6;j++)group.reach[j]|=p.masks[j];
  return group;
 }
 function sorted(m,key){
  if(!ids.has(key))ids.set(key,m.id);
  m.userData.painterId712=ids.get(key);
 }
 let installed=false;
 function install(){
  if(!ids.size||installed||!renderer.setOpaqueSort)return;
  installed=true;
  // Preserve the parent material's original sort key even across two shader
  // programs. Equal-depth opaque polygons must win in the exact same order.
  const id=m=>m.userData.painterId712??m.id;
  renderer.setOpaqueSort((a,b)=>a.groupOrder-b.groupOrder||a.renderOrder-b.renderOrder||
   id(a.material)-id(b.material)||a.z-b.z||
   (a.object.sdzLeafOrder712??a.id)-(b.object.sdzLeafOrder712??b.id));
 }
 return {classify,sorted,install,dispose(){if(installed)renderer.setOpaqueSort(null);}};
}
export function specialize712(source,group){
 if(!group)return source;
 const [k,a,b,c,d]=group.reach;
 // The declarations are shared by all shaders, including the original
 // non-streamed path. Replace only guards proven dead in a complete group.
 source=source.replace('uniform int sdzPane;','const int sdzPane='+group.kind+';');
 const test=(e,pass)=>{if(!pass)source=source.replaceAll('if('+e+')','if(false)');};
 test('sdzKind>=1&&sdzKind<=9',k&1022);
 test('sdzKind>=25&&sdzKind<=27',k&(7<<25));
 for(let i=7;i<=30;i++)test('sdzKind=='+i,k&(1<<i));
 test('patch76>0',a&~1);test('layer79!=0',b&~1);
 test('surface710>0',c&~1);test('surface711>0',d&~1);
 for(const [name,mask] of [['patch76',a],['layer79',b],['surface710',c],['surface711',d]]){
  for(let i=1;i<16;i++)test(name+'=='+i,mask&(1<<i));
 }
 test('surface710==1||surface710==2',c&6);
 test('surface711==4||surface711==5',d&48);
 test('surface711==6||surface711==13',d&((1<<6)|(1<<13)));
 if(!(k&~1))source=source.replace('int sdzKind=int(sdzBase.x);','const int sdzKind=0;');
 return source;
}


// Operate only on the custom fragment source, before Three resolves its
// includes. Keep the shape of the if/else chain and every surviving expression.
function stripBotany712(source){
 const directive=/^[ \t]*#(if|ifdef|ifndef|elif|else|endif)\b(?:[ \t]+(\w+))?/gm;
 let depth=0, cursor=0, result='', t;
 while((t=directive.exec(source))){
  const [line,key,arg]=t;
  if(!depth){
   if(key==='ifndef'&&arg==='SDZ_BOTANY_ONLY'&&line.trim()==='#ifndef SDZ_BOTANY_ONLY'){
    result+=source.slice(cursor,t.index);
    depth=1;
   }
  }else if(key==='endif'){
   if(!--depth)cursor=directive.lastIndex;
  }else if(key==='elif'||key==='else'){
   if(depth===1)return source;
  }else depth++;
 }
 return depth?source:result+source.slice(cursor);
}
function emptyFalse712(source){
 const tokens=/\/\/[^\n]*|\/\*[\s\S]*?\*\/|\bif\(false\)\s*\{|[{}]/g;
 let cursor=0, depth=0, result='', t;
 while((t=tokens.exec(source))){
  const word=t[0];
  if(word[0]==='/')continue;
  if(!depth){
   if(word[0]==='i'){
    result+=source.slice(cursor,tokens.lastIndex);
    depth=1;
   }
  }else if(word!=='}')depth++;
  else if(!--depth)cursor=t.index;
 }
 return depth?source:result+source.slice(cursor);
}
export function trim712(source,group,defines){
 if(defines.SDZ_BOTANY_ONLY){
  source=stripBotany712(source);
  if(defines.SDZ_PROVEN_KIND===15)source=source.replaceAll('if(sdzKind==14)','if(false)');
  if(defines.SDZ_PROVEN_KIND===14)source=source.replaceAll('if(sdzKind==15)','if(false)');
  // Only the original Canopy path can receive SDZ_BOTANY_ONLY.
  source=source.replace('uniform int sdzPane;','const int sdzPane=0;');
  source=source.replaceAll('if(sdzPane==1)','if(false)').replaceAll('if(sdzPane==2)','if(false)');
 }else if(group&&group.reach.length===6){
  const [k,a,,,d,e]=group.reach;
  const test=(condition,live)=>{
   if(!live)source=source.replaceAll('if('+condition+')','if(false)');
  };
  test('sdzArg.w== -713.',e&8);
  test('sdzArg.w== -712.&&sdzArg.z==712.&&wp.z>.024&&wp.z<12.668',e&2);
  test('sdzArg.w== -712. && sp.y>226.48 && sp.x>154.28 && sp.z<12.671',e&2);
  test('sdzCloud712>.5&&sdzArg.w==713.',e&4);
  test('sdzKind==4&&sdzArg.w==712.',e&1);
  test('sdzArg.w==712.&&sdzKind==4',e&1);
  test('sdzFinish.z>0.',e&16);
  test('asphalt||paving',k&6);
  test('wall||paving',k&60);
  test('stone',k&64);
  test('sdzKind==4||sdzKind==5||sdzKind==11',k&(16|32|2048));
  test('patch76==8||surface711==8',(a|d)&256);
  for(let i=0;i<3;i++)test('sdzPane=='+i,group.kind===i);
 }else return source;
 return emptyFalse712(source);
}


// Masks of material classes, finish flags, surface layers and sentinels.
// No visibility, screen area or camera position participates in routing.
const surfaceBins712=[
 [1078204945,383,249,1,7945,2],
 [572531679,631,511,1,3721,24],
 [25897913,1975,249,511,16367,21]
];
