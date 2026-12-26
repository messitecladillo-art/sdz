"""Run with Blender 4.3 in background after loading campus_1640.blend.
Bake the on-site architecture, local placements and all on-site camera poses.
The detached study bench is deliberately not moved to a guessed site location.
"""
from pathlib import Path
import sys, json, re, hashlib, struct, time
from collections import Counter
import bpy, numpy as np
from mathutils import Vector
w=Path(__file__).resolve().parent
source=Path(bpy.data.filepath)
s=bpy.context.scene
assert s.get('sdz_build')=='danyang-1640-v7'
sys.path.insert(0,str(w))
import shutil, gc
start=time.time()
def write(name,obj):
 (w/name).write_text(json.dumps(obj,ensure_ascii=False,indent=1),encoding='utf8')
def pose(p):
 return [round(float(t),5) for t in (p.x+150,213-p.y,p.z)]
def world(x):
 return [float(t) for t in x.T.flatten()]
s.frame_set(48)
book_path=source.parent/'camera_book.json'
if not book_path.exists():book_path=w/'camera_book.json'
book=json.loads(book_path.read_text('utf-8-sig'))
cams={o['detail_key']:o for o in s.objects if o.type=='CAMERA' and 'detail_key' in o}
views=[]
for row in book:
 o=cams[row['key']] if not row.get('camera') else s.objects[row['camera']]
 if row.get('frame'):s.frame_set(row['frame'])
 a=o.matrix_world.translation
 if abs(a.x)>400 or a.z < -30:continue
 views.append(dict(row,eye=pose(a),aim=pose(a+o.matrix_world.to_quaternion()@Vector((0,0,-4))),lens=round(o.data.lens,3)))
write('views7.json',views)
s.frame_set(48)
dg=bpy.context.evaluated_depsgraph_get()
sha=hashlib.sha256()
with source.open('rb') as f:
 for block in iter(lambda:f.read(1048576),b''):sha.update(block)
sourceHash=sha.hexdigest()
s.render.use_simplify=False
dg.update()
info={'revision':s.get('sdz_geometry_revision'),'build':s.get('sdz_build'),'sourceSHA256':sourceHash,'full':True,'views':len(views)}
gl={'asset':{'version':'2.0','generator':'Danyang campus v7 / Blender '+bpy.app.version_string,'extras':info},'scene':0,
    'scenes':[{'name':'省丹中旧校区 · v7','nodes':[]}],'nodes':[],'meshes':[],'materials':[],'accessors':[],'bufferViews':[],'buffers':[]}
def append(k,v):
 i=len(gl[k]);gl[k].append(v);return i
def mat(name,metal,rough,opacity=1,glow=None):
 m={'name':name,'doubleSided':True,'pbrMetallicRoughness':{'metallicFactor':metal,'roughnessFactor':rough,'baseColorFactor':[1,1,1,opacity]}}
 if opacity<1:m['alphaMode']='BLEND'
 if glow:m['emissiveFactor']=glow
 return append('materials',m)
paint=mat('Campus',.018,.69)
metal=mat('Metal',.42,.36)
glass=mat('Glass',.18,.17,.235)
clear=mat('GlassClear',.03,.12,.055)
water=mat('Water375845',.06,.24)
light=mat('Light',0,.41,1,[.65,.58,.44])
plant=mat('Canopy',0,.81)
shade=mat('TintedGlass',.25,.215)
B=np.asarray([[1,0,0,0],[0,0,1,0],[0,-1,0,0],[0,0,0,1]],np.float64)
def transform(o):return B@np.asarray(o.matrix_world)@B.T
def finish(m):
 name=m.name if m else ''
 c=list(m.diffuse_color[:3]) if m else [.5]*3
 p=next((n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED'),None) if m and m.use_nodes else None
 met,rough,trans,emit=[p.inputs[k].default_value for k in ('Metallic','Roughness','Transmission Weight','Emission Strength')] if p else [0,.6,0,0]
 typ=paint
 if '375845' in name:typ=water
 elif name=='文昌苑 · 小院内窗':typ=clear
 elif trans>.01:typ=glass
 elif emit>.1 or '光源 !' in name:typ=light
 elif re.search('玻璃|glass|幕墙',name,re.I):typ=shade
 elif met>.36:typ=metal
 elif name.startswith('园林写实'):typ=plant
 groups=[n.node_tree.name for n in m.node_tree.nodes if n.type=='GROUP' and n.node_tree] if m and m.use_nodes else []
 def specular(key,default):
  if not p or p.inputs[key].is_linked:return default
  return round(float(p.inputs[key].default_value),5)
 finish78=m.get('sdz_surface78','') if m else ''
 return dict(ior=specular('IOR',1.5),coat=specular('Coat Weight',0.),coatRough=specular('Coat Roughness',.2),surface711=m.get("sdz_surface711","") if m else "",surface710=m.get("sdz_surface710","") if m else "",surface79=m.get('sdz_surface79','') if m else '',surface78=finish78,surface76=(m.get('sdz_surface76','') or finish78) if m else '',name=name,rgb=c,metal=met,rough=rough,trans=trans,emit=emit,glow=list(p.inputs['Emission Color'].default_value[:3]) if p else [0]*3,
  role=m.get('sdz_role','') if m else '',tile=('vertical' if m.get('sdz_vertical_tile') else 'square' if m.get('sdz_square_tile') else '') if m else '',nodes=groups,group=typ)
mats=[finish(None)]+[finish(m) for m in bpy.data.materials]
from release_bin import FullBIN
binbuf=FullBIN(w)

assert mats[0]['name']==''
matid={m['name']:i for i,m in enumerate(mats)}
groups=np.asarray([m['group'] for m in mats],np.int32);rgb=np.asarray([m['rgb'] for m in mats],np.float32)
lights=[]
for o in s.objects:
 if o.type!='LIGHT' or o.hide_render:continue
 ma=transform(o)
 l=o.data
 lights.append(dict(name=o.name,matrix=world(ma),pos=list(ma[:3,3]),toward=list(-ma[:3,1]),type=l.type,color=list(l.color),energy=l.energy,
     size=getattr(l,'size',0),sizeY=getattr(l,'size_y',0),shape=getattr(l,'shape',''),spread=getattr(l,'spread',0),angle=getattr(l,'angle',0)))
windows711=[]
for o in s.objects:
 if 'pane711' in o and not o.hide_render:
  x,y,z=o.matrix_world.translation
  n=o.matrix_world.to_3x3().col[0]
  windows711.append([round(x+150,4),round(213-y,4),round(z,4),o['pane711width'],o['pane711height'],round(n.x),-round(n.y)])
assert len(windows711)==907
gl['scenes'][0]['extras']=dict(windows711=windows711,rooms711=json.loads(s['classrooms711']),materials=mats,lights=lights,world=s.world.name,exposure=s.view_settings.exposure)
cache={};counts=Counter();skipped=Counter();triangles=[];evaluated={};allplants={};inventory=[]
reserve=0
def appendbuf(a,target=34962):
 pos=binbuf.store(memoryview(np.ascontiguousarray(a)).cast('B'))
 return append('bufferViews',dict(buffer=0,target=target,byteOffset=pos,byteLength=a.nbytes))
def attribute(a,ctype,kind,element=False,**kw):
 return append('accessors',dict(bufferView=appendbuf(a,34963 if element else 34962),componentType=ctype,count=len(a),type=kind,**kw))
def data(arr,prop,shape,dtype=np.float32):
 d=np.empty((len(arr),shape),dtype);arr.foreach_get(prop,d.ravel());return d
def convert(a):return np.column_stack((a[:,0],a[:,2],-a[:,1]))
def geometry(o,me):
 me.calc_loop_triangles()
 if not len(me.loop_triangles):return []
 verts=convert(data(me.vertices,'co',3))
 pal=np.asarray([matid[m.name] if m else 0 for m in me.materials] or [0],np.uint16)
 faceMat=pal[data(me.loop_triangles,'material_index',1,np.int32).ravel()]
 cat=groups[faceMat]
 tint=me.attributes.get('botany_tint')
 leaf=tint is not None
 if leaf:
  # Leaf templates have smooth normals and a single UV coordinate per vertex.
  ind=data(me.loop_triangles,'vertices',3,np.int32)
  nm=convert(data(me.vertices,'normal',3))
  uv=np.zeros((len(verts),2),np.float32)
  if me.uv_layers.active:uv[data(me.loops,'vertex_index',1,np.int32).ravel()]=data(me.uv_layers.active.uv,'vector',2)
  assert len(np.unique(faceMat))==1 and tint.domain=='POINT',o.name
  tt=data(tint.data,'value',1).ravel()
 else:
  ind=data(me.loop_triangles,'loops',3,np.int32)
  vi=data(me.loops,'vertex_index',1,np.int32).ravel()
  nm=convert(data(me.corner_normals,'vector',3))
  # Split only where the actual point, normal, material or UV changes.
  uv=data(me.uv_layers.active.uv,'vector',2) if me.uv_layers.active else None
  shadeid=np.empty(len(vi),np.uint16);shadeid[ind]=faceMat[:,None]
 parts=[]
 for t in np.unique(cat):
  mask=cat==t
  if leaf and np.all(mask):
   sel=slice(None);xyz=verts;tri=ind.ravel()
   mi=np.full(len(verts),faceMat[0],np.uint16)
  else:
   loops=ind[mask].ravel()
   if leaf:raise AssertionError(o.name)
   used,idx=np.unique(loops,return_inverse=True)
   fields=[vi[used,None],nm[used].view(np.int32),shadeid[used,None].astype(np.int32)]
   if uv is not None:fields.append(uv[used].view(np.int32))
   keys=np.column_stack(fields)
   _,unique,back=np.unique(keys.view(np.dtype((np.void,keys.dtype.itemsize*keys.shape[1]))).ravel(),return_index=True,return_inverse=True)
   sel=used[unique];xyz=verts[vi[sel]];mi=shadeid[sel]
   tri=back.ravel()[idx.ravel()]
  n=len(xyz)
  matAttr=np.zeros((n,2),np.uint16);matAttr[:,0]=mi
  if leaf:matAttr[:,1]=np.round(np.clip(tt,0,1)*65535)
  assert np.isfinite(xyz).all() and tri.max()<n
  attrs={'POSITION':attribute(xyz,5126,'VEC3',min=xyz.min(axis=0).tolist(),max=xyz.max(axis=0).tolist()),
         'NORMAL':attribute(nm[sel],5126,'VEC3'),'_MATID':attribute(matAttr,5123,'VEC2'),
         'COLOR_0':attribute(rgb[mi],5126,'VEC3')}
  if uv is not None:attrs['TEXCOORD_0']=attribute(uv[sel],5126,'VEC2')
  small=n<65536
  indices=attribute(tri.astype(np.uint16 if small else np.uint32),5123 if small else 5125,'SCALAR',True)
  parts.append(dict(attributes=attrs,indices=indices,material=int(t)))
  counts['uniqueTris']+=len(tri)//3
  counts['uniqueVertices']+=n
 return parts
def getmesh(o):
 dep=o.evaluated_get(dg);me=dep.data
 code=('710',o.data.name) if o.get('shared_bevel710') else ('mod',o.name) if o.modifiers else ('shared',me.name)
 if code in cache:return cache[code]
 parts=geometry(o,me)
 if not parts:
  skipped['empty']+=1;return None
 mesh=append('meshes',dict(name=o.name,primitives=parts))
 cache[code]=mesh
 tris=sum(gl['accessors'][p['indices']]['count']//3 for p in parts)
 assert tris==len(me.loop_triangles),(o.name,tris,len(me.loop_triangles))
 triangles.append(tris)
 if len(cache)%90==0 or o.modifiers and o.modifiers[0].type=='NODES':print('WROTE',len(cache),o.name,tris,binbuf.tell(),flush=True)
 return mesh
def add(o,geo,ma,code=None):
 if geo is None:return
 extras=dict(name=o.name,zone=o.users_collection[0].name if o.users_collection else '')
 if 'shoot_parent78' in o:extras.update(plant=True,part=o.data.name,source=o['shoot_parent78'])
 if code:extras['plant']=True;extras['source']=code;extras['name']=code;extras['part']=gl['meshes'][geo]['name']
 node=dict(name=o.name,mesh=geo,matrix=world(ma),extras=extras)
 gl['scenes'][0]['nodes'].append(append('nodes',node))
 counts['treeParts' if code else 'meshes']+=1
 counts['plantTris' if code else 'sceneTris']+=triangles[geo]
for o in s.objects:
 if o.hide_render or not o.visible_camera:continue
 if o.type=='MESH':
  bounds=[o.matrix_world@Vector(v) for v in o.bound_box]
  if min(p.x for p in bounds)>400 or max(p.z for p in bounds)<-30:skipped['offsite']+=1;continue
  if o.modifiers:counts['evaluated']+=1
  add(o,getmesh(o),transform(o))
 elif o.instance_collection:
  p=o.matrix_world.translation
  if abs(p.x)>400 or p.z<-30:skipped['offsite plant']+=1;continue
  allplants.setdefault(o.instance_collection,[]).append(o)
for col,objs in allplants.items():
 assert col.instance_offset.length==0
 key=col.name.split(' · ')[1]
 counts['trees']+=len(objs)
 for branch in col.all_objects:
  if branch.type!='MESH' or branch.hide_render:continue
  mid=getmesh(branch)
  if mid is None:continue
  for o in objs:
   add(o,mid,transform(o)@transform(branch),key)
while binbuf.tell()%4:binbuf.write(b'\0')
length=binbuf.tell()-reserve;binbuf.close()
info.update(counts);info.update(uniqueMeshes=len(gl['meshes']),skipped=dict(skipped),blenderMaterials=len(mats)-1,lights=len(lights))
gl['buffers']=[dict(byteLength=length)]
j=json.dumps(gl,ensure_ascii=False,separators=(',',':'),allow_nan=False).encode('utf8');j+=b' '*(-len(j)%4)
header=struct.pack('<4s4I',b'glTF',2,28+len(j)+length,len(j),0x4E4F534A)+j+struct.pack('<II',length,0x004e4942)
binbuf.finish(header,length)
write('export.json',info)
print(info,'MB',round((len(header)+length)/1e6,2),'export seconds',round(time.time()-start,1))
