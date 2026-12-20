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
from trees7 import get_trees
start=time.time()
def write(name,obj):
 (w/name).write_text(json.dumps(obj,ensure_ascii=False,indent=1),encoding='utf8')
def pose(p):
 return [round(float(t),5) for t in (p.x+150,213-p.y,p.z)]
def world(x):
 return [round(float(t),8) for t in x.T.flatten()]
s.frame_set(48)
book=json.loads((source.parent/'camera_book.json').read_text('utf8'))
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
sourceHash=hashlib.sha256(source.read_bytes()).hexdigest()
info={'build':s.get('sdz_build'),'sourceSHA256':sourceHash,'paintStride':4,'views':len(views)}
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
rules={}
for kind,colors in re.findall(r"paints\((\w+),'([^']+)'", (w/'surfaces.js').read_text('utf8')):
 for color in colors.split():rules[color.upper()]='OFF ROAD PAVER WALL STONE ROOF GRASS GLASS TRACK PAINT CLAY TIMBER EARTH PLASTER'.split().index(kind)
def finish(m):
 if not m:return [0.5]*3+[0,paint]
 name=m.name
 c=list(m.diffuse_color[:3])
 p=next((n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED'),None) if m.use_nodes else None
 met,rough,trans,emit=[p.inputs[k].default_value for k in ('Metallic','Roughness','Transmission Weight','Emission Strength')] if p else [0,.6,0,0]
 role=0
 typ=paint
 if '375845' in name:typ=water
 elif p and any(node.type=='BSDF_TRANSPARENT' for node in m.node_tree.nodes) and name=='文昌苑 · 小院内窗':
  typ=clear;role=7
 elif trans>.1:
  typ=glass;role=7
  if '水巷' in name:typ=shade
 elif emit>.25 or '光源 !' in name:typ=light
 elif re.search('玻璃|glass|幕墙',name,re.I):role=7;typ=shade
 elif met>.36:typ=metal
 elif name.startswith('#'):role=rules.get(name[1:7].upper(),0)
 elif re.search('地板|木纹|木饰|胡桃|木门|木框|木扶手|木椅|桦木|wood|walnut|timber|honey|oak|ply',name):role=11
 elif re.search('沥青|asphalt',name):role=1
 elif re.search('草坪|草地|turf|grass',name):role=6
 elif re.search('面砖|条砖|米灰小方砖|竖砖|墙砖|瓷砖|tilewall',name):role=3
 elif re.search('路砖|广场砖|步道|paver',name):role=2
 elif re.search('地砖|地面方砖|tilefloor',name):role=14
 elif re.search('白瓷|墙裙|釉砖|白砖|瓷片',name):role=15
 elif re.search('磨石|花岗|大理石|石材|granite|marble|terra[z]|石板|石阶|stone',name):role=4
 elif re.search('塑胶|跑道|track',name):role=8
 elif re.search('水泥|白墙|灰墙|粉墙|乳胶漆|砼|粉刷|仿石|石膏|涂料|plaster|wall|concrete',name):role=13
 elif re.search('瓦片|筒瓦|灰瓦',name):role=10
 return c+[role,typ]
palette={m.name:finish(m) for m in bpy.data.materials}
binbuf=bytearray()
def buffer(x,target,stride=0):
 while len(binbuf)%4: binbuf.append(0)
 d={'buffer':0,'target':target,'byteOffset':len(binbuf),'byteLength':x.nbytes}
 if stride:d['byteStride']=stride
 binbuf.extend(x.tobytes())
 return append('bufferViews',d)
def acc(b,comp,kind,n,**kw):
 return append('accessors',dict(bufferView=b,componentType=comp,count=n,type=kind,**kw))
def primitive(pos,cols,tri,material):
 n=len(pos)
 assert n>0 and len(tri)>0 and np.isfinite(pos).all() and tri.max()<n
 pos=np.ascontiguousarray(pos,dtype='<f4')
 rgb=np.empty((n,4),np.uint8)
 rgb[:,:3]=np.clip(np.round(cols[:,:3]*255),0,255)
 rgb[:,3]=cols[:,3]
 attrs={'POSITION':acc(buffer(pos,34962),5126,'VEC3',n,min=pos.min(axis=0).tolist(),max=pos.max(axis=0).tolist())}
 buf=buffer(rgb,34962,4)
 attrs['COLOR_0']=acc(buf,5121,'VEC3',n,normalized=True)
 # COLOR_0's padding byte stores the web surface ID, with no unaligned glTF accessor.
 ind=tri.astype('<u2' if n<65536 else '<u4',copy=False).ravel()
 return dict(attributes=attrs,indices=acc(buffer(ind,34963),5123 if n<65536 else 5125,'SCALAR',ind.size),material=int(material))
def mesh(me,name):
 me.calc_loop_triangles()
 n=len(me.loop_triangles)
 if not n:return None
 v=np.empty(len(me.vertices)*3,np.float32);me.vertices.foreach_get('co',v);v=v.reshape(-1,3)[:,[0,2,1]];v[:,2]*=-1
 idx=np.empty(n*3,np.int32);me.loop_triangles.foreach_get('vertices',idx);idx.shape=(-1,3)
 mid=np.empty(n,np.int32);me.loop_triangles.foreach_get('material_index',mid)
 pal=np.asarray([palette[mat.name] if mat else finish(None) for mat in me.materials] or [finish(None)],np.float32)
 group=pal[mid,4].astype('i4')
 parts=[]
 for kind in np.unique(group):
  mask=group==kind
  keys=idx[mask].astype(np.int64)*len(pal)+mid[mask,None]
  data,indices=np.unique(keys.ravel(),return_inverse=True)
  parts.append(primitive(v[data//len(pal)],pal[data%len(pal)],indices,kind))
 return append('meshes',dict(name=name,primitives=parts))
cache={};trees={};counts=Counter();skipped=Counter()
def add(o,key,isplant=False):
 transform=B@np.asarray(o.matrix_world)@B.T
 node=dict(name=o.name,mesh=key,matrix=world(transform),extras=dict(name=o.name,zone=o.users_collection[0].name if o.users_collection else ''))
 if isplant:node['extras']['plant']=True
 gl['scenes'][0]['nodes'].append(append('nodes',node))
 counts['trees' if isplant else 'meshes']+=1
B=np.array([[1,0,0,0],[0,0,1,0],[0,-1,0,0],[0,0,0,1]],np.float64)
for o in s.objects:
 if o.hide_render or not o.visible_camera:skipped['hidden']+=1;continue
 if o.type!='MESH' and not o.instance_collection:continue
 if o.type=='MESH':
  bounds=[o.matrix_world@Vector(v) for v in o.bound_box]
  if min(p.x for p in bounds)>400 or max(p.z for p in bounds)<-30:skipped['study']+=1;continue
  if o.name.startswith(('09 街景远景','底景 · 仅渲染')):skipped['skyline']+=1;continue
  if not len(o.data.polygons):skipped['particles/empty']+=1;continue
  if o.data.name not in cache:cache[o.data.name]=mesh(o.data,o.name)
  key=cache[o.data.name]
  if key is not None:add(o,key)
 else:
  p=o.matrix_world.translation
  if abs(p.x)>400 or p.z<-30:skipped['offsite plant']+=1;continue
  code=o.instance_collection.name.split(' · ')[1]
  if code not in trees:trees[code]=[]
  trees[code].append(o)
for code,(v,c,i) in get_trees().items():
 if code not in trees:continue
 colors=np.zeros((len(v),4),np.float32);colors[:,:3]=c
 key=append('meshes',dict(name='~'+code,primitives=[primitive(np.asarray(v),colors,np.asarray(i),plant)]))
 for o in trees.pop(code):add(o,key,True)
assert not trees,list(trees)
while len(binbuf)%4:binbuf.append(0)
gl['buffers']=[dict(byteLength=len(binbuf))]
info.update(counts);info.update(uniqueMeshes=len(gl['meshes']),skipped=dict(skipped))
info['campusTriangles']=sum(gl['accessors'][p['indices']]['count']//3 for o in gl['nodes'] if not o['extras'].get('plant') for p in gl['meshes'][o['mesh']]['primitives'])
j=json.dumps(gl,ensure_ascii=False,separators=(',',':')).encode('utf8');j+=b' '*(-len(j)%4)
with (w/'campus.part').open('wb') as f:
 f.write(struct.pack('<4s4I',b'glTF',2,28+len(j)+len(binbuf),len(j),0x4E4F534A));f.write(j);f.write(struct.pack('<II',len(binbuf),0x004e4942));f.write(binbuf)
(w/'campus.part').replace(w/'campus.glb')
write('export.json',info)
print(info,'MB',round((len(j)+len(binbuf))/1e6,2),'export seconds',round(time.time()-start,1))
