"""Movable auditorium fit-out for the former arts building.

The function of the room is documented. Its seating layout, finishes and fittings
are an architectural interpretation. Local X runs from the screen to the rear.
"""
import math, bpy
from math import pi, sin, cos
from mathutils import Vector
from streetlife import Parts,mat
from laixiu import palette

def glowing(title,kelvin,strength):
    m=mat(title,(.72,.71,.64));nt=m.node_tree
    blk=nt.nodes.new('ShaderNodeBlackbody');blk.inputs[0].default_value=kelvin;blk.location=(-310,0)
    bs=nt.nodes.get('Principled BSDF')
    nt.links.new(blk.outputs[0],bs.inputs['Emission Color']);bs.inputs['Emission Strength'].default_value=strength
    return m

def install(s,position,angle=0.):
    c=bpy.data.collections.new('14 成达楼 · 原艺术楼报告厅（推演）');s.collection.children.link(c)
    root=bpy.data.objects.new('成达楼 · 报告厅定位点',None);c.objects.link(root)
    root.location=(position[0]-150,213-position[1],position[2]);root.rotation_euler.z=-math.radians(angle)
    root['史料']='2023-03-29 南大讲座。室内尺寸、座位数、面材和灯具推定。'
    def link(ob,point=(0,0,0)):
        c.objects.link(ob);ob.parent=root;ob.location=(point[0],-point[1],point[2]);return ob
    p=palette();wood=mat('剧场 · 白蜡木',(.346,.165,.075),0,.34)
    wenge=mat('剧场 · 深胡桃',(.124,.056,.022),0,.51)
    oak=mat('剧场 · 枫木台板',(.461,.275,.147),0,.43)
    for m in (wood,wenge,oak):m['sdz_surface']='旧木'
    seat=mat('报告厅 · 枣红绒布',(.284,.021,.027),0,.83)
    seat.node_tree.nodes.get('Principled BSDF').inputs['Sheen Weight'].default_value=.4
    felt=mat('吸音毡',(.053,.047,.044),0,.89);carpet=mat('石墨地毯',(.111,.103,.085),0,.91)
    fabric=mat('侧幕 · 暗绯丝绒',(.161,.008,.014),0,.85)
    panel=mat('微孔吸声板',(.528,.423,.325),0,.58)
    light=glowing('报告厅 · 乳白灯罩',4000,5.7);strip=glowing('台口 · 暖色灯槽',3200,2.6)
    b=Parts()
    def box(x,y,z,w,d,h,m,rot=0):b.box(x,y,z+h/2,w,d,h,m,rot)
    # Shell, recessed acoustical side cheeks and staggered wool baffles.
    box(0,0,-.084,22.8,10.16,.084,carpet)
    box(0,0,5.91,22.8,10.14,.16,p['ivory'])
    for side in (-1,1):
        box(side*11.32,0,0,.13,10.16,6.03,felt)
        for x,w in [(-8.06,6.48),(0,6.41),(6.09,5.7),(10.8,1.06)]:
            box(x,side*5.025,0,w,.08,5.98,felt)
        for j in range(27):
            x=-10.83+.831*j
            if -4.92<x<-3.16 or 8.96<x<10.65:
                box(x,side*5.026,2.46,.829,.12,3.49,panel)
            else:
                box(x,side*4.961,0,.82,.119,1.21,wenge)
                box(x,side*4.96,1.23,.808,.125,4.51,panel)
                for z in [1.24,3.68,5.68]:box(x,side*4.886,z,.813,.035,.052,wood)
                for k in range(4):box(x-.316+k*.21,side*4.884,1.397,.009,.012,2.19,wenge)
        for x in (-4.12,9.81):
            for sign in (-1,1):
                box(x+sign*.40,side*5.018,.006,.792,.085,2.426,wood)
                box(x+sign*.393,side*4.97,1.273,.223,.018,.877,p['dark'])
                box(x+sign*.115,side*4.91,.85,.031,.061,.304,p['steel'])
            box(x,side*4.924,2.524,.538,.047,.139,p['dark'])
        for j in range(13):
            x=-10.6+j*1.735
            box(x,side*2.34,5.656,1.685,4.555,.19,p['ivory'])
            box(x,side*2.34,5.644,.048,4.14,.033,light)
            for y in (1.04,3.94):
                box(x+.514,side*y,5.628,.219,.638,.034,felt)
                for n in range(7):box(x+.514,side*y+(n-3)*.078,5.621,.203,.019,.013,p['steel'])
        box(0,side*4.723,5.587,22.28,.064,.086,strip)
    # Stage and ribbed wooden proscenium. No projected image or fabricated event.
    box(-8.814,0,0,4.76,9.6,.514,wenge)
    for j in range(25):box(-11.094+.19*j,0,.514,.186,9.6,.022,oak)
    box(-6.432,0,.422,.043,9.59,.034,strip)
    box(-10.941,0,.56,.208,9.49,5.24,wood)
    box(-10.763,0,1.02,.13,7.294,4.11,p['dark'])
    box(-10.686,0,1.115,.036,7.07,3.929,p['paper'])
    for side in (-1,1):
        for j in range(8):
            b.tube((-10.515+.073*cos(j*pi),side*(3.784+j*.141),.553),
                   (-10.515+.073*cos(j*pi),side*(3.784+j*.141),5.57),.112,fabric,12)
        for j in range(3):box(-5.638-.311*j,side*4.07,0,.312,1.24,.179*(j+1),oak)
        for j in range(4):
            box(-7.506,side*4.154,3.77+j*.267,.39,.469,.245,felt)
            box(-7.295,side*4.154,3.796+j*.267,.021,.414,.201,p['dark'])
    box(-7.52,-2.235,.54,.56,.812,1.03,wood)
    box(-7.52,-2.235,1.57,.709,.922,.066,wenge)
    for y in (-2.36,-2.11):
        b.tube((-7.222,y,1.631),(-7.491,y,1.934),.012,p['dark'])
        b.tube((-7.491,y,1.934),(-7.582,y,1.956),.023,felt)
    # Stepped seats, with a centre aisle and two exit aisles. One reusable seat mesh.
    chair=Parts()
    chair.box(.008,0,.46,.438,.496,.103,seat)
    chair.box(.21,0,.781,.096,.488,.622,seat)
    chair.box(.263,0,.737,.03,.456,.561,wenge)
    for side in (-1,1):
        y=side*.258
        chair.box(.029,y,.273,.087,.038,.511,p['dark'])
        chair.box(.014,y,.021,.366,.046,.042,p['dark'])
        chair.box(0,y,.652,.467,.055,.052,oak)
        chair.tube((.057,y,.344),(-.081,y,.626),.022,p['dark'])
    mesh=chair.mesh('报告厅折椅 · 共享')
    for row in range(14):
        x=-4.29+row*.976;z=.104*row
        box(x,0,-.015,.976,9.688,z+.026,carpet)
        for side in (-1,1):
            for y in (0,4.36*side):box(x-.454,y,z+.011,.043,.98,.007,p['gold'])
            for j in range(6):link(bpy.data.objects.new('成达楼 · 折椅',mesh),(x,side*(.876+j*.562),z+.014))
    box(9.972,0,-.016,2.48,9.688,1.386,carpet)
    shell=link(bpy.data.objects.new('成达楼 · 讲台、阶梯席、侧幕及吸声吊顶',b.mesh('成达楼 · 报告厅内构')))
    shell['sdz_bevel']=True
    fixture=bpy.data.lights.new('报告厅 · 讲座照明','AREA');fixture.shape='RECTANGLE'
    fixture.color=(1.,.759,.535);fixture.energy=214;fixture.size=3.47;fixture.size_y=3.16
    for i in range(5):
        for y in (-2.21,2.21):link(bpy.data.objects.new('报告厅 · 嵌灯',fixture),(-8.9+4.36*i,y,5.53))
    camdata=bpy.data.cameras.new('原艺术楼 · 观众席');camdata.lens=28;camdata.sensor_width=36
    camdata.dof.use_dof=True;camdata.dof.aperture_fstop=3.5;camdata.dof.focus_distance=17.5
    cam=link(bpy.data.objects.new('成达楼 · 报告厅后排',camdata),(9.81,.06,3.020))
    cam.rotation_euler=Vector((-18.0,.06,-.965)).to_track_quat('-Z','Y').to_euler()
    cam['grade_m']=position[2]+1.37;cam['eye_above_grade_m']=1.65
    return root

def build(s):
    # This is an explicit working hypothesis. It adds no unobserved building
    # footprint to the site. The furniture is under a single relocatable parent.
    root=install(s,(189.5,253.9,3.884))
    s['成达楼定位说明']='原艺术楼，报告厅有文字记录。试放于过街廊东翼，楼址、楼层、立面均待确认。'
    c=root.users_collection[0]
    root['暂定楼翼']='L形教学翼东侧，试排于二、三层。请勿作为确定楼名引用。'
    b=Parts();m=palette()
    # The road-facing side of the old L-shaped wing has almost no articulation
    # in the web mesh. Add sill courses, cantilevered eyebrows and narrow metal
    # mullions, based on the window grid visible in the central-axis aerial.
    for j in range(5):
        z=j*3.74
        for k in range(9):
            y=232.4+(k-4)*37/9
            if j or k!=4:
                b.box(150.702,y,z+.897,.494,3.605,.099,m['base'])
                b.box(150.418,y,z+3.082,1.002,3.779,.115,m['ivory'])
                b.box(149.916,y,z+3.067,.039,3.766,.114,m['joint'])
                for off in (-1.39,1.39):
                    b.tube((150.165,y+off,z+3.13),(150.887,y+off,z+3.585),.016,m['steel'])
        for k in range(12):
            x=177.6+(k-5.5)*46.7/12
            if k==6 and j==0:continue
            b.box(x,260.129,z+.891,3.427,.376,.094,m['base'])
            b.box(x,260.186,z+3.08,3.55,.637,.103,m['ivory'])
            b.box(x,260.502,z+3.051,3.55,.03,.078,m['joint'])
    # A recessed sign band at the extant ground-floor entrance. The identity
    # of this wing is kept as an editorial property, not cut into its facade.
    x0=177.6+46.7/24
    b.box(x0,262.129,3.244,5.14,.168,.365,m['dark'])
    b.box(x0,262.206,3.446,5.215,.086,.042,m['steel'])
    for k in (-1,1):
        x=x0+k*3.53
        b.box(x,260.649,1.498,1.481,.118,1.13,m['base'])
        b.box(x,260.73,1.491,1.408,.048,1.045,m['dark'])
        for i in (-1,0,1):
            b.box(x+i*.448,260.767,1.494,.412,.015,.903,m['paper'])
            b.box(x+i*.448,260.778,1.816,.372,.007,.072,m['cyan'] if k>0 else m['red'])
            for t in range(5):b.box(x+i*.448,260.78,1.22+t*.084,.287,.006,.017,m['stone'])
        b.box(x,260.791,1.493,1.439,.006,1.089,m['glass'])
    for k in range(3):
        b.box(x0,261.07+.53*k,.091-k*.02,5.973,.545,.096,m['stone'])
    # Geometry on the hall's stage side is kept independent from the old masonry.
    mesh=b.mesh('临街外窗与南入口 · 影像推演')
    o=bpy.data.objects.new('成达楼候选翼 · 窗楣、压顶与南入口',mesh);c.objects.link(o)
    o.location=(-150,213,0);o['sdz_bevel']=True
    for ob in s.objects:
        if '跨路过街廊与文体楼' in ob.name:
            ob['楼名核对']='成达楼（原艺术楼）候选。尚无题字与全景同框证据。'

def shoot(s,camera):
    from settings import JOB
    from south_route import ground_at
    floor=ground_at(s)
    views=[((138.92,265.73),(139.12,263.55),(156.18,241.6,7.25)),
           ((161.37,269.56),(163.48,269.64),(179.28,259.98,5.58))]
    for idx,spec in enumerate(JOB['chengda_shots'],1):
        name=f"C{idx:02} · "+spec['name']
        if idx<3:
            a,b,target=views[idx-1]
            ob=camera(name,(*a,floor(*a)),target,spec['lens_mm'],spec['f_stop'])
            pts=[Vector((x-150,213-y,1.65+floor(x,y))) for x,y in (a,b)]
        else:
            ob=s.objects['成达楼 · 报告厅后排'];ob.name=name
            pts=[Vector((10.273,-.118,3.02)),Vector((9.227,.109,3.02))]
        ob['sequence']='chengda'
        for pt,f in zip(pts,(spec['start'],spec['end'])):
            ob.location=pt;ob.keyframe_insert('location',frame=f)
        for curve in ob.animation_data.action.fcurves:
            for key in curve.keyframe_points:key.interpolation='LINEAR'
