// The three environments share one full-resolution background cube. Keep the
// conversion program alive even when switching skies while Chrome has outstanding
// parallel-compile queries for the six faces. Lighting continues to use PMREM
// from the original floating-point equirectangular image.
import * as THREE from 'three';

export function makeBackground712(){
 const uniforms={sky:{value:null}};
 const mat=new THREE.ShaderMaterial({
    name:'CampusSkyConversion',depthTest:false,depthWrite:false,side:THREE.BackSide,blending:THREE.NoBlending,uniforms,
    vertexShader:`
      varying vec3 worldRay;
      void main(){
        worldRay=normalize((modelMatrix*vec4(position,0.)).xyz);
        #include <begin_vertex>
        #include <project_vertex>
      }`,
    fragmentShader:`
      #include <common>
      varying vec3 worldRay;
      uniform sampler2D sky;
      void main(){
        gl_FragColor=texture2D(sky,equirectUv(normalize(worldRay)));
      }`
 });
 const box=new THREE.Mesh(new THREE.BoxGeometry(5,5,5),mat);
 let cube,probe;
 function dispose(){
   uniforms.sky.value=null;
   cube?.dispose();cube=null;probe=null;
   mat.dispose();box.geometry.dispose();
 }
 function use(renderer,source,reset=false){
   const side=source.image.height;
   if(cube&&(cube.width!==side||cube.texture.type!==source.type||cube.texture.colorSpace!==source.colorSpace))dispose();
   if(!cube){
     cube=new THREE.WebGLCubeRenderTarget(side,{
       depthBuffer:false,stencilBuffer:false,type:source.type,colorSpace:source.colorSpace,generateMipmaps:source.generateMipmaps,
       minFilter:source.minFilter,magFilter:source.magFilter
     });
     probe=new THREE.CubeCamera(1,10,cube);
     cube.texture.name='全精度天空背景';
   }
   if(uniforms.sky.value!==source||reset){
     const saved=renderer.shadowMap.needsUpdate;
     try{
       renderer.shadowMap.needsUpdate=false;
       uniforms.sky.value=source;
       mat.uniformsNeedUpdate=true;
       probe.update(renderer,box);
     }finally{renderer.shadowMap.needsUpdate=saved;}
   }
   return cube.texture;
 }
 return {use,dispose};
}
