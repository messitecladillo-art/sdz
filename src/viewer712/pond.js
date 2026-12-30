import * as THREE from 'three';

// A single image of the reflected scene can be reused as the water ripples.
export function makePond(root,clock,hdr=false){
 let surface;
 root.traverse(o=>{if(o.isMesh&&o.material?.name?.includes('375845'))surface=o;});
 if(!surface)return {update:()=>false,dispose:()=>{}};
 const mirror=new THREE.PerspectiveCamera(),matrix=new THREE.Matrix4(),dir=new THREE.Vector3(),up=new THREE.Vector3();
 const target=new THREE.WebGLRenderTarget(1,1,{type:hdr?THREE.HalfFloatType:THREE.UnsignedByteType,depthBuffer:true,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter});
 const mat=surface.material.clone();
 surface.material=mat;surface.castShadow=false;mat.metalness=.02;mat.roughness=.223;
 const visible={value:0},waterY=-1.194;
 const refPoint=new THREE.Vector3(),look=new THREE.Quaternion(),lastProjection=new THREE.Matrix4();
 const plane=new THREE.Plane(new THREE.Vector3(0,1,0),-waterY);
 const clip=new THREE.Vector4(),q=new THREE.Vector4();
 const frustum=new THREE.Frustum(),vp=new THREE.Matrix4();
 if(!surface.geometry.boundingBox)surface.geometry.computeBoundingBox();
 const bounds=surface.geometry.boundingBox.clone().applyMatrix4(surface.matrixWorld);
 let hasImage=false;
 mat.customProgramCacheKey=()=> 'yan-pond-79';
 mat.onBeforeCompile=shader=>{
   Object.assign(shader.uniforms,{uWaterTime:clock,uRefl:{value:target.texture},uReflMat:{value:matrix},uBlend:visible});
   shader.vertexShader='varying vec3 vWave;\n'+shader.vertexShader.replace('#include <project_vertex>',
    '#include <project_vertex>\nvWave=(modelMatrix*vec4(transformed,1.)).xyz;');
   shader.fragmentShader=`varying vec3 vWave;
     uniform mat4 uReflMat;
     uniform sampler2D uRefl;
     uniform float uWaterTime;
     uniform float uBlend;
     // Wave derivatives drive both lighting and the projected reflection.
     vec2 slopes78(vec2 p,float t){
       vec2 wind=vec2(.84,.55);
       float q=dot(wind,p);
       float span=max(length(dFdx(p)),length(dFdy(p)));
       vec2 g=vec2(.005,.018)*cos(p.x*1.26+p.y*4.62-2.51*t+.7*sin(q*.49));
       g+=vec2(-.009,.013)*cos(-p.x*5.37+p.y*8.3+3.38*t);
       g+=vec2(.013,.008)*cos(q*17.6-4.8*t+sin(p.y*2.6))*(1.-smoothstep(.066,.172,span));
       g+=vec2(-.006,.010)*cos(-p.x*24.+p.y*37.3-6.15*t+sin(q*7.1))*(1.-smoothstep(.016,.067,span));
       return g*(.83+.21*sin(q*.91-.67*t)+.133*cos(p.x*.75+t*.22));
     }
     `+shader.fragmentShader.replace('#include <normal_fragment_maps>',
     `#include <normal_fragment_maps>
      vec2 slope78=slopes78(vWave.xz,uWaterTime);
      vec3 wn78=normalize(vec3(-slope78.x,1.,-slope78.y));
      normal=normalize(mat3(viewMatrix)*wn78);`).replace('#include <opaque_fragment>',
     `vec3 eye78=normalize(cameraPosition-vWave);
      vec4 ref=uReflMat*vec4(vWave,1.);
      vec2 source=ref.xy/max(.0001,ref.w)*.5+.5;
      vec2 waveDir=(mat3(viewMatrix)*vec3(slope78.x,0.,slope78.y)).xy;
      float horizon78=1.-clamp(dot(wn78,eye78),0.,1.);
      vec2 diff78=vec2(.095,.17)*waveDir*(1.+.6*horizon78);
      float border78=min(min(source.x,source.y),min(1.-source.x,1.-source.y));
      vec2 uv=clamp(source+diff78*smoothstep(0.,.019,border78),vec2(.0001),vec2(.9999));
      vec3 reflection=texture2D(uRefl,uv).rgb;
      // Preserve a thin caustic streak at grazing incidence for HDR shore lights.
      vec2 dv=vec2(.00019*waveDir.x,.0015+.0009*horizon78);
      vec3 streak=(texture2D(uRefl,uv+dv).rgb+texture2D(uRefl,uv-dv).rgb)*.5;
      reflection+=max(vec3(0.),streak-vec3(1.))*.135;
      float fr=.02037+.97963*pow(horizon78,5.);
      float blend=(.145+.815*fr)*uBlend;
      vec3 jade=outgoingLight*vec3(.74,.93,.85)+vec3(.005,.015,.012);
      outgoingLight=mix(jade,reflection*vec3(.94,.984,.966),blend);
      #include <opaque_fragment>`);
 };
 function update(renderer,scene,cam,now,enabled,force,visibility,pager){
   if(!enabled||cam.position.y<waterY+.24){
     visible.value=0;hasImage=false;return false;
   }
   cam.updateMatrixWorld();
   frustum.setFromProjectionMatrix(vp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
   if(!frustum.intersectsBox(bounds)){hasImage=false;visible.value=0;return false;}
   visible.value=1;
   if(hasImage&&!force){
     if(refPoint.equals(cam.position)&&look.equals(cam.quaternion)&&lastProjection.equals(cam.projectionMatrix)
       &&target.width===renderer.domElement.width&&target.height===renderer.domElement.height){
       pager?.rememberMirror712('pond');return true;
     }
   }
   target.setSize(renderer.domElement.width,renderer.domElement.height);lastProjection.copy(cam.projectionMatrix);refPoint.copy(cam.position);look.copy(cam.quaternion);
   mirror.position.copy(cam.position);mirror.position.y=2*waterY-cam.position.y;
   cam.getWorldDirection(dir);dir.y*=-1;
   up.set(0,1,0).applyQuaternion(cam.quaternion);up.y*=-1;
   mirror.up.copy(up).negate();mirror.lookAt(dir.add(mirror.position));
   mirror.far=cam.far;mirror.near=cam.near;mirror.updateMatrixWorld();mirror.projectionMatrix.copy(cam.projectionMatrix);
   mirror.projectionMatrix.elements[9]*=-1;
   matrix.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse);
   const p=plane.clone().applyMatrix4(mirror.matrixWorldInverse);
   clip.set(p.normal.x,p.normal.y,p.normal.z,p.constant);
   const a=mirror.projectionMatrix.elements;
   q.set((Math.sign(clip.x)+a[8])/a[0],(Math.sign(clip.y)+a[9])/a[5],-1,(1+a[10])/a[14]);
   clip.multiplyScalar(2/clip.dot(q));a[2]=clip.x;a[6]=clip.y;a[10]=clip.z+1-.00012;a[14]=clip.w;
   mirror.projectionMatrixInverse.copy(mirror.projectionMatrix).invert();
   const old=renderer.getRenderTarget(),sh=renderer.shadowMap.needsUpdate;
   surface.visible=false;renderer.shadowMap.needsUpdate=false;
   try{
     let ready=true;
     const draw=()=>{
      if(pager&&(!pager.camera(mirror,'pond')||pager.compiling)){ready=false;return;}
      // Scissor writes only. No cropped projection, tracking lag or resampling.
      const rect=visibility?.mirrorWindow;
      target.scissorTest=!!rect;
      if(rect)target.scissor.set(...rect);
      renderer.setRenderTarget(target);renderer.clear();renderer.render(scene,mirror);
     };
     if(visibility)visibility.renderMirror(mirror,cam,draw);
     else draw();
     hasImage=ready;
     if(!ready)return 'pending';
   }finally{
     renderer.setRenderTarget(old);renderer.shadowMap.needsUpdate=sh;surface.visible=true;
   }
   return true;
 }
 return {update,reset(){hasImage=false;},contextLost712(){target.dispose();},dispose(){target.dispose();mat.dispose();}};
}
