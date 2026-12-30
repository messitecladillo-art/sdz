// One deterministic reflection of the actual surroundings. The stored image
// has a 1:1 viewport. Its mip chain integrates the angular lobe of wet EPDM.
// Never bind this texture during its own draw or any off-screen scene pass.
import * as THREE from 'three';
export const rainInputs={
  sdzRainOn:{value:false},sdzRain:{value:null},sdzRainVP:{value:new THREE.Matrix4()},
  sdzRainLens:{value:0}
};
export const rainDecl= /* glsl */`
  #ifdef SDZ_WET_TRACK
   uniform bool sdzRainOn;
   uniform highp sampler2D sdzRain;
   uniform highp mat4 sdzRainVP;
   uniform highp float sdzRainLens;
  #endif
`;
export const rainRadiance= /* glsl */`
  #ifdef SDZ_WET_TRACK
   if(rainFilm712>0. && sdzRainOn){
     vec3 pt=vec3(wp.x,0.105,-wp.y);
     vec4 centre=sdzRainVP*vec4(pt,1.);
     vec2 st=centre.xy/max(.0001,centre.w)*.5+.5;
     vec3 I=normalize(pt-cameraPosition);
     vec3 N=normalize(vec3(-rainRipple712.x,1.,rainRipple712.y));
     vec3 outgoing=reflect(I,N);
     vec4 qRain=sdzRainVP*vec4(outgoing,0.);
     // Directional offset shrinks for nearby posts. Damp it where an
     // off-axis ray leaves the attachment so the frame cannot smear.
     vec2 slope=qRain.xy/max(.0001,qRain.w)*.5+.5-st;
     vec2 rim=min(st,1.-st);
     float edge=smoothstep(0.,.025,min(rim.x,rim.y));
     vec2 uv=st+slope*edge*.61;
     vec2 texel=1./vec2(textureSize(sdzRain,0));
     float gloss=rainBlur712*rainBlur712;
     float sigma=max(.38,sdzRainLens*gloss*.24);
     float major=sigma*(1.+.4*abs(I.y));
     float minor=sigma*(.39+.61*abs(I.y));
     vec2 stretch=normalize(vec2(viewMatrix[1].x,viewMatrix[1].y+.00001));
     vec2 offset=stretch*texel*sqrt(max(0.,major*major-minor*minor))*.83;
     offset*=smoothstep(0.,length(offset)+.003,min(rim.x,rim.y));
     float lod=max(0.,log2(max(1.,minor*1.38)));
     vec3 film=textureLod(sdzRain,uv,lod).rgb*.382;
     film+=(textureLod(sdzRain,uv+offset,lod).rgb+textureLod(sdzRain,uv-offset,lod).rgb)*.241;
     film+=(textureLod(sdzRain,uv+1.88*offset,lod+.27).rgb+textureLod(sdzRain,uv-1.88*offset,lod+.27).rgb)*.068;
     outgoingLight=mix(outgoingLight,film,rainFilm712);
   }
  #endif
`;

const planarY=.105;
function rect(x,y,X,Y){
 return new THREE.Box3(new THREE.Vector3(x-150,.06,y-213),new THREE.Vector3(X-150,.16,Y-213));
}
export function makeRain712(hdr){
 const boxes=[rect(155,45,254,235),rect(203,198,290,287)];
 const mirror=new THREE.PerspectiveCamera(),vp=new THREE.Matrix4(),frustum=new THREE.Frustum();
 const dir=new THREE.Vector3(),up=new THREE.Vector3(),clip=new THREE.Vector4(),q=new THREE.Vector4();
 const plane=new THREE.Plane(new THREE.Vector3(0,1,0),-.148);
 const refPoint=new THREE.Vector3(),look=new THREE.Quaternion(),lastProjection=new THREE.Matrix4();
 const target=new THREE.WebGLRenderTarget(1,1,{
    type:hdr?THREE.HalfFloatType:THREE.UnsignedByteType,depthBuffer:true,
    magFilter:THREE.LinearFilter,minFilter:THREE.LinearMipmapLinearFilter,generateMipmaps:true
 });
 target.texture.name='7.12 · 雨后田径场 · 场景倒影';
 const {sdzRainVP,sdzRain,sdzRainOn,sdzRainLens}=rainInputs;
 let valid=false;
 function unbind(){sdzRain.value=null;sdzRainOn.value=false;}
 function attach(){sdzRain.value=target.texture;sdzRainOn.value=true;return true;}
 function reset(){valid=false;unbind();}
 function release(){reset();target.dispose();}
 function update(renderer,scene,cam,enabled,force,visibility,pager){
   unbind();
   if(!enabled||!cam.isPerspectiveCamera||cam.position.y<=.158){
     if(valid||target.width>1){reset();target.setSize(1,1);}
     return false;
   }
   cam.updateMatrixWorld();
   frustum.setFromProjectionMatrix(vp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
   if(!boxes.some(box=>frustum.intersectsBox(box)&&(!visibility||visibility.rainVisible(box)))||
      visibility?.dryTrackProofY?.(cam,boxes)===true){
     if(force)valid=false;
     return false;
   }
   const {width,height}=renderer.domElement;
   if(!force&&valid&&refPoint.equals(cam.position)&&look.equals(cam.quaternion)&&
       lastProjection.equals(cam.projectionMatrix)&&target.width===width&&target.height===height){
      pager?.rememberMirror712('rain');return attach();
   }
   valid=false;
   target.setSize(width,height);
   lastProjection.copy(cam.projectionMatrix);refPoint.copy(cam.position);look.copy(cam.quaternion);
   mirror.position.copy(cam.position);mirror.position.y=2*planarY-cam.position.y;
   cam.getWorldDirection(dir);dir.y*=-1;
   up.set(0,1,0).applyQuaternion(cam.quaternion);up.y*=-1;
   mirror.up.copy(up).negate();mirror.lookAt(dir.add(mirror.position));
   mirror.near=cam.near;mirror.far=cam.far;mirror.updateMatrixWorld();
   mirror.projectionMatrix.copy(cam.projectionMatrix);
   mirror.projectionMatrix.elements[9]*=-1;
   sdzRainVP.value.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse);
   const p=plane.clone().applyMatrix4(mirror.matrixWorldInverse);
   clip.set(p.normal.x,p.normal.y,p.normal.z,p.constant);
   const a=mirror.projectionMatrix.elements;
   sdzRainLens.value=height*a[5]*.5;
   q.set((Math.sign(clip.x)+a[8])/a[0],(Math.sign(clip.y)+a[9])/a[5],-1,(1+a[10])/a[14]);
   const d=clip.dot(q);
   if(d<=.000001)return false;
   clip.multiplyScalar(2/d);a[2]=clip.x;a[6]=clip.y;a[10]=clip.z+1-.000035;a[14]=clip.w;
   mirror.projectionMatrixInverse.copy(mirror.projectionMatrix).invert();
   const old=renderer.getRenderTarget(),sh=renderer.shadowMap.needsUpdate;
   renderer.shadowMap.needsUpdate=false;
   try{
     const draw=()=>{
       if(pager&&(!pager.camera(mirror,'rain')||pager.compiling))return;
       renderer.setRenderTarget(target);renderer.clear();renderer.render(scene,mirror);
       valid=true;
     };
     if(visibility)visibility.renderMirror(mirror,cam,draw,false);
     else draw();
   }finally{
     renderer.setRenderTarget(old);renderer.shadowMap.needsUpdate=sh;
   }
   return valid?attach():'pending';
 }
 return {update,unbind,reset,dispose:release};
}
