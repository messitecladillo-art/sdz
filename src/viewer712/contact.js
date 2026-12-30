import * as THREE from 'three';

// Scene colour is never spatially filtered. A second, native-resolution
// buffer contains only contact visibility and a small, bounded diffuse return.
// All distances in the filter are recovered from the same log depth as the
// full campus. A tilted table can therefore keep a crisp printed page edge.
export function makeContact(renderer) {
 const dims=new THREE.Vector2();
 const target=new THREE.WebGLRenderTarget(1,1,{
   minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,type:THREE.HalfFloatType,
   samples:Math.min(4,renderer.capabilities.maxSamples),
   depthTexture:new THREE.DepthTexture(1,1,THREE.UnsignedIntType)
 });
 const indirect=new THREE.WebGLRenderTarget(1,1,{
   minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,type:THREE.HalfFloatType,
   depthBuffer:false,stencilBuffer:false
 });
 indirect.texture.name='7.11 ambient visibility and bounce';
 const scene=new THREE.Scene(),camera=new THREE.OrthographicCamera(-1,1,1,-1,0,2);
 const uniforms={
  hdr:{value:target.texture},zMap:{value:target.depthTexture},
  size:{value:dims},focal:{value:new THREE.Vector2()},centre712:{value:new THREE.Vector2()},logFar:{value:1}
 };
 const vertexShader='varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}';
 const header=/* glsl */`uniform highp sampler2D hdr,zMap;
 uniform vec2 size,focal,centre712;
 uniform float logFar;
 varying vec2 coord;
 float depthAt(vec2 p){return exp2(textureLod(zMap,p,0.).r*logFar)-1.;}
 vec3 readPoint(vec2 p){
   float d=depthAt(p);
   return vec3((2.*p-1.+centre712)*d/focal,-d);
 }
 vec3 geometricNormal(vec3 P,vec2 px){
   vec3 a=readPoint(coord+vec2(px.x,0.))-P,b=P-readPoint(coord-vec2(px.x,0.));
   vec3 d=readPoint(coord+vec2(0.,px.y))-P,e=P-readPoint(coord-vec2(0.,px.y));
   vec3 N=cross(abs(a.z)<abs(b.z)?a:b,abs(d.z)<abs(e.z)?d:e);
   N*=inversesqrt(max(1.e-29,dot(N,N)));
   return dot(N,P)>0.?-N:N;
 }
 `;
 const gather=new THREE.ShaderMaterial({uniforms,depthWrite:false,depthTest:false,toneMapped:false,
  vertexShader,
  fragmentShader:header+`
  void main(){
    vec3 P=readPoint(coord);float depth=-P.z;
    if(depth>=178.||depth<.015){gl_FragColor=vec4(0.);return;}
    vec2 px=1./size;
    vec3 n=geometricNormal(P,px);
    float metres=2.*depth/(focal.y*size.y);
    float radius=clamp(.296+depth*.048,.385,2.96);
    float range=clamp(radius/max(.00001,metres),4.,clamp(size.y*.078,64.,161.));
    float occlusion=0.,nearBlock=0.;
    float seed=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    vec2 v=vec2(cos(6.283185*seed),sin(6.283185*seed));
    vec3 diffuse=vec3(0.);
    for(int j=0;j<32;j++){
      float k=(float(j)+.45+.25*seed)/32.;
      vec2 ofst=round(v*(1.16+range*k*k));
      vec2 uv=coord+ofst*px;
      vec3 delta=readPoint(uv)-P;
      float r2=dot(delta,delta)+.00000016;
      float bias=.046+.06*clamp(metres*.91,0.,1.);
      float facing=max(0.,(dot(delta,n)-metres*.074)*inversesqrt(r2)-bias);
      float w=facing*(1.-smoothstep(.018,1.,r2/(radius*radius)));
      w*=1.-smoothstep(.49,.502,max(abs(uv.x-.5),abs(uv.y-.5)));
      occlusion+=w;
      nearBlock+=w*(1.-smoothstep(.008,.057,sqrt(r2)));
      if(w>.0025 && (j&1)==0){
        vec3 b=max(textureLod(hdr,uv,0.).rgb,vec3(0.));
        diffuse+=w*b/(1.+max(max(b.r,b.g),b.b)*.54);
      }
      v=mat2(-.73737,.67549,-.67549,-.73737)*v;
    }
    float fall=1.-smoothstep(78.,178.,depth);
    float visibility=1.-exp(-.102*occlusion-.042*nearBlock);
    gl_FragColor=vec4(diffuse*.019*fall,clamp(visibility,0.,.68)*fall);
  }
  `});
 const compose=new THREE.ShaderMaterial({uniforms:{...uniforms,soft:{value:indirect.texture}},depthWrite:false,depthTest:false,
  vertexShader,
  fragmentShader:header+`
  uniform highp sampler2D soft;
  void main(){
    vec3 c=textureLod(hdr,coord,0.).rgb;
    vec3 P=readPoint(coord);float depth=-P.z;
    if(depth<178.&&depth>.015){
      vec2 px=1./size;
      vec3 n=geometricNormal(P,px);
      float metres=2.*depth/(focal.y*size.y);
      float ww=1.3;
      vec4 vis=textureLod(soft,coord,0.)*ww;
      for(int y=-2;y<=2;y++){
        for(int x=-2;x<=2;x++){
          if(x==0&&y==0)continue;
          vec2 u=coord+vec2(float(x),float(y))*px;
          vec3 d=readPoint(u)-P;
          float plane=dot(d,n)/(.00028+metres*.88);
          float weight=exp2(-.269*float(x*x+y*y)-plane*plane);
          // Never mix an edge between a near leg and a remote wall.
          weight*=1.-smoothstep(4.,20.,abs(d.z)/max(.0001,metres));
          vis+=textureLod(soft,u,0.)*weight;
          ww+=weight;
        }
      }
      vis/=ww;
      c*=max(vec3(.28),vec3(1.-vis.a)+min(vis.rgb,vec3(.115)));
    }
    vec2 edge=coord-.5;
    c*=1.018-.33*dot(edge,edge);
    c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.017);
    gl_FragColor=vec4(max(c,vec3(0.)),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
  `});
 const screen=new THREE.Mesh(new THREE.PlaneGeometry(2,2),gather);screen.frustumCulled=false;scene.add(screen);
 const dc712=new URLSearchParams(location.search).getAll('deviceCheck'),measure712=dc712.length===1&&dc712[0]==='1';
 if(measure712)renderer.domElement.addEventListener('webglcontextrestored',()=>{draw.quality=null;});
 function draw(world,cam){
   renderer.getDrawingBufferSize(dims);
   // The proof pass can resize target before draw(), even on a pending page.
   if(target.width!==dims.x||target.height!==dims.y)target.setSize(dims.x,dims.y);
   if(indirect.width!==dims.x||indirect.height!==dims.y)indirect.setSize(dims.x,dims.y);
   uniforms.focal.value.set(cam.projectionMatrix.elements[0],cam.projectionMatrix.elements[5]);
   uniforms.centre712.value.set(cam.projectionMatrix.elements[8],cam.projectionMatrix.elements[9]);
   uniforms.logFar.value=Math.log2(cam.far+1);
   renderer.setRenderTarget(target);
   if(measure712&&(!draw.quality||draw.quality.w!==target.width||draw.quality.h!==target.height)){
     const gl=renderer.getContext();
     // Inspect the actual framebuffer before resolve. The canvas AA setting
     // alone does not describe the offscreen MSAA in this renderer.
     draw.quality={w:target.width,h:target.height,requested:target.samples,
       actual:gl.getParameter(gl.SAMPLES),bits:gl.getParameter(gl.RED_BITS),
       hdr:target.texture.type===THREE.HalfFloatType};
   }
   renderer.render(world,cam);
   const {calls,triangles}=renderer.info.render;
   screen.material=gather;renderer.setRenderTarget(indirect);renderer.render(scene,camera);
   screen.material=compose;renderer.setRenderTarget(null);renderer.render(scene,camera);
   return {calls,triangles};
 }
 draw.warm=(world,cam,lights=world)=>{
   const old=renderer.getRenderTarget();
   try{
     renderer.setRenderTarget(target);
     return renderer.compile(world,cam,lights);
   }finally{renderer.setRenderTarget(old);}
 };
 // The proof precedes the scene. r169 clears colour and depth for each
 // render. Keep the HDR sampler linear; the proof reads only texelFetch.
 draw.borrowHDR712=r=>r===renderer?target:null;
 draw.contextLost712=()=>{target.dispose();indirect.dispose();};
 return draw;
}
