# Build an editable fourteen-scene Blender project from the Marketing Kit models.
# Geometry, surface, light setup, ortho camera and colour transform match the artwork.
import bpy as b,math,os,sys,time
from pathlib import Path
from mathutils import Matrix
base=Path(__file__).resolve().parent
names=['Growth Officer','CEO Brain','Sales Officer','Customer Copilot','Candidate Screener','Business Pulse','SEO War Room','Business Dashboard','Offer Letter Generator','Contract Sentinel','Procurement Officer','Cap Table Officer','Brand Radar','Signature Generator']
projects=[]
nframes=81
start=time.perf_counter()

from math import *
from mathutils import Vector
o=b.ops
# Run with factory settings in background mode only.
if not b.app.background: raise RuntimeError('Use Blender in background mode with factory settings')
o.object.select_all(action='SELECT');o.object.delete()
def studio(index):
 name=f'{index+1:02d}  {names[index]}'
 if index==0:
  scene=b.context.scene;scene.name=name
 else:
  scene=b.data.scenes.new(name)
  b.context.window.scene=scene
  scene.world=b.data.worlds.new('World '+names[index])
 projects.append(scene)
 s=scene
 s.render.engine='CYCLES';s.cycles.samples=10;s.cycles.use_denoising=True
 s.render.resolution_x=s.render.resolution_y=1600;s.render.resolution_percentage=100;s.render.film_transparent=True
 s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGBA'
 s.render.fps=30;s.frame_start=1;s.frame_end=160
 s.view_settings.view_transform='Khronos PBR Neutral'
 s.world.color=(.36,)*3
 s.world.use_nodes=True;s.world.node_tree.nodes.get('Background').inputs[0].default_value=(.42,.42,.42,1)
 def point(obj):obj.rotation_euler=(-obj.location).to_track_quat('-Z','Y').to_euler()
 o.object.camera_add(location=(0,-8,4));c=b.context.object;c.data.type='ORTHO';s.camera=c;point(c)
 c.name='Camera · '+names[index]
 for id,(p,e,z) in enumerate([((-4,-4,6),680,4),((4,-2,3),220,5),((1,3,4),800,3)]):
  o.object.light_add(type='AREA',location=p);l=b.context.object;l.data.energy=e;l.data.shape='DISK';l.data.size=z;point(l);l.name=names[index]+(' · key',' · fill',' · rim')[id]
 s.render.filepath='//renders/'+str(index)+'/'
 s.timeline_markers.new('Reference pose',frame=41)
 s.timeline_markers.new('Turn',frame=81)
 s.timeline_markers.new('Reference pose',frame=121)
 return s,c
def obj():
 a=b.context.object;a.parent=root;a.data.materials.append(m);o.object.shade_smooth();return a
def box(size,r):
 o.mesh.primitive_cube_add();a=b.context.object;a.dimensions=size;o.object.transform_apply(location=False,rotation=False,scale=True);obj()
 f=a.modifiers.new('round','BEVEL');f.width=r;f.segments=8;f.harden_normals=True;a.modifiers.new('norm','WEIGHTED_NORMAL');return a
def surface(fn,n,k):
 v=[fn(tau*i/n,tau*j/k) for i in range(n) for j in range(k)]
 def ix(i,j):return (i%n)*k+j%k
 faces=[(ix(i,j),ix(i+1,j),ix(i+1,j+1),ix(i,j+1)) for i in range(n) for j in range(k)]
 mesh=b.data.meshes.new('form');mesh.from_pydata(v,[],faces);mesh.update()
 a=b.data.objects.new('form',mesh);b.context.collection.objects.link(a);b.context.view_layer.objects.active=a;a.select_set(True);obj()
def linear(hex):
 return tuple(((int(hex[j:j+2],16)/255+.055)/1.055)**2.4 for j in [0,2,4])
for i,col in enumerate(map(linear,['895cdf','11c5ce','f0a204','5986d8','ec0eb3','3dc34a','53bef6','5986d8','11c5ce','f0a204','53bef6','3dc34a','ec0eb3','895cdf'])):
 s,c=studio(i)
 o.object.empty_add();root=b.context.object;root.name=names[i]+' · turntable'
 m=b.data.materials.new(names[i]+' · satin');m.use_nodes=True;bs=m.node_tree.nodes.get('Principled BSDF').inputs;bs['Base Color'].default_value=(*col,1);bs['Roughness'].default_value=.32;bs['Metallic'].default_value=.16
 if i==0:
  def curve(t):return Vector((sin(t)+2*sin(2*t),cos(t)-2*cos(2*t),-1.14*sin(3*t)))
  def knot(t,u):
   p=curve(t);d=(curve(t+.001)-curve(t-.001)).normalized();x=d.cross(Vector((0,0,1))).normalized();y=x.cross(d)
   return p+(.846+.034*cos(156*t))*(x*cos(u)+y*sin(u))
  surface(knot,1872,72);root.rotation_euler=(1.21,.13,.29);scale=8.25
 if i==1:
  for j in range(-8,9):
   a=box((2.22,2.22,.113),.054);a.location.z=j*.141;a.rotation_euler.z=j*.113
  root.rotation_euler=(.12,-.48,.33);scale=4.05
 if i==2:
  for j in range(78):
   z=1-(2*j+1)/78;r=sqrt(1-z*z);d=Vector((r*cos(j*2.4),r*sin(j*2.4),z))
   o.mesh.primitive_uv_sphere_add(segments=32,ring_count=24);a=obj();a.location=d*.88;a.scale=(.188,.188,.68);a.rotation_euler=d.to_track_quat('Z','Y').to_euler()
  scale=3.45
 if i==3:
  for x in (-1,0,1):
   for y in (-1,0,1):
    for z in (-1,0,1):
     o.mesh.primitive_uv_sphere_add(segments=48,ring_count=32,location=(x,y,z),radius=.56);obj()
  root.rotation_euler=(.18,.21,.55);scale=4.98
 if i==4:
  def loop(t,u):
   v=u+t*1.5;w=.7*(1+.055*cos(88*t));r=1.12+w*cos(v)*cos(1.5*t)+.255*sin(v)*sin(1.5*t)
   return r*cos(t),r*sin(t),w*cos(v)*sin(1.5*t)-.255*sin(v)*cos(1.5*t)
  surface(loop,1056,80);root.rotation_euler=(.59,.25,.3);scale=4
 if i==5:
  for j in range(22):
   a=box((2.65,.19,1.9),.09);a.rotation_euler.z=j*pi/22
  root.rotation_euler=(.1,.5,0);scale=3.65
 if i==6:
  for j in range(-5,6):
   o.mesh.primitive_torus_add(major_radius=sqrt(1.3-(j*.202)**2),minor_radius=.125,major_segments=96,minor_segments=32,location=(0,0,j*.212));obj()
  root.rotation_euler=(.4,.66,0);scale=2.87
 if i==7:
  for x in range(3):
   for y in range(3):
    z=[.8,1.3,2,1.1,1.7,2.6,1.6,2.25,2.9][3*x+y];a=box((.82,.82,z),.19);a.location=(x-1,y-1,z/2-1.22)
  root.rotation_euler=(.27,0,.64);scale=5.26
 if i==8:
  for j in range(-8,9):
   t=j*.101;a=box((1.44,.12,2.13),.057);a.rotation_euler.y=t;a.location=(.82*sin(t),j*.142,.76*cos(t)-.59)
  root.rotation_euler=(.27,.21,.46);scale=4.65
 if i==9:
  for j in range(11):
   z=(j-5)*.225
   o.mesh.primitive_cylinder_add(vertices=6,radius=1.6-abs(z)*.28,depth=.203,location=(0,0,z));a=obj();f=a.modifiers.new('round','BEVEL');f.width=.088;f.segments=7;a.modifiers.new('norm','WEIGHTED_NORMAL')
  root.rotation_euler=(.42,.21,.19);scale=4.15
 if i==10:
  for j in range(6):
   t=j*pi/3
   o.mesh.primitive_torus_add(major_radius=.7,minor_radius=.24,major_segments=96,minor_segments=32,location=(.97*cos(t),.97*sin(t),0));a=obj();a.rotation_euler=(pi*.3,0,t+pi/2)
  root.rotation_euler=(.92,.25,.31);scale=4.2
 if i==11:
  for j in range(28):
   t=j*2*pi/28;a=box((1.01,.20,1.37),.098);a.location=(1.2*cos(t),1.2*sin(t),.2*sin(2*t));a.rotation_euler=(0,.2,t)
  root.rotation_euler=(.38,-.48,0);scale=4.08
 if i==12:
  for j in range(5):
   o.mesh.primitive_torus_add(major_radius=.28+.32*j,minor_radius=.136,major_segments=96,minor_segments=32,location=(0,0,(2-j)*.21));a=obj()
  o.mesh.primitive_uv_sphere_add(radius=.37,location=(0,0,.8));obj()
  root.rotation_euler=(.48,.4,.15);scale=4.18
 if i==13:
  def helix(t,u):
   a=3*t;return (1.35+.48*cos(a)+.23*cos(u))*cos(t),(1.35+.48*cos(a)+.23*cos(u))*sin(t),.64*sin(a)+.23*sin(u)
  for j in range(4):
   surface(helix,360,48);b.context.object.location.z=.165*(j-1.5)
  root.rotation_euler=(.48,-.34,.28);scale=4.35
 c.data.ortho_scale=scale*1.135
 initial=root.rotation_euler.to_matrix()
 children=[(a,a.rotation_euler.copy(),a.location.copy()) for a in root.children]
 for timecode in range(161):
  frame=80-abs(80-timecode)
  t=pi*(frame/(nframes-1)-.5)
  # Oscillate on three axes through the kit's reference pose.
  def rot(v,axis):return Matrix.Rotation(v,3,axis)
  twist=sin(t)*[.41,.58,.55,.53,.47,.62,.51][i%7]
  roll=sin(t)*[.23,.16,.16,.135,-.23,.23,.24][i%7]
  tilt=.116*sin(t*2)
  root.rotation_euler=(rot(twist,'Z')@rot(roll,'Y')@rot(tilt,'X')@initial).to_euler()
  for a,r,p in children:
   if i==1:
    a.rotation_euler.z=r.z*(1.+.42*sin(t))
    a.location.z=p.z*(1.+.073*(1.-cos(t)))
   if i==3:
    a.location=p*(1.+.087*(1.-cos(t)))
   if i==6:
    a.location.z=p.z*(1.+.089*(1.-cos(t)))
   if i==1:a.keyframe_insert(data_path="rotation_euler",frame=timecode+1)
   if i in (1,3,6):a.keyframe_insert(data_path="location",frame=timecode+1)
  root.keyframe_insert(data_path='rotation_euler',frame=timecode+1)
 s.frame_set(41)
 for elem in s.objects:
  if elem.type=='MESH':elem.color=(*col,1)
 o.object.select_all(action='DESELECT')
 root.select_set(True);b.context.view_layer.objects.active=root
b.context.window.scene=projects[0]
for screen in b.data.screens:
 for area in screen.areas:
  if area.type=='VIEW_3D':
   space=area.spaces.active
   space.region_3d.view_perspective='CAMERA'
   space.region_3d.view_camera_zoom=10
   space.shading.type='SOLID';space.shading.color_type='OBJECT'
   space.shading.show_cavity=True
   space.overlay.show_overlays=False
b.context.preferences.filepaths.save_version=0
dest=base
dest.mkdir(parents=True,exist_ok=True)
o.wm.save_as_mainfile(filepath=str(dest/'Revent-Agent-Forms.blend'),compress=True)
print('Saved fourteen campaign forms',[(s.name,len(s.objects)) for s in projects])

