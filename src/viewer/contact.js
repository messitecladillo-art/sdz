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
  size:{value:dims},focal:{value:new THREE.Vector2()},logFar:{value:1}
 };
 const vertexShader='varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}';
 const header=/* glsl */`uniform highp sampler2D hdr,zMap;
 uniform vec2 size,focal;
 uniform float logFar;
 varying vec2 coord;
 float depthAt(vec2 p){return exp2(texture2D(zMap,p).r*logFar)-1.;}
 vec3 readPoint(vec2 p){
   float d=depthAt(p);
   return vec3((2.*p-1.)*d/focal,-d);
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
        vec3 b=max(texture2D(hdr,uv).rgb,vec3(0.));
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
    vec3 c=texture2D(hdr,coord).rgb;
    vec3 P=readPoint(coord);float depth=-P.z;
    if(depth<178.&&depth>.015){
      vec2 px=1./size;
      vec3 n=geometricNormal(P,px);
      float metres=2.*depth/(focal.y*size.y);
      float ww=1.3;
      vec4 vis=texture2D(soft,coord)*ww;
      for(int y=-2;y<=2;y++){
        for(int x=-2;x<=2;x++){
          if(x==0&&y==0)continue;
          vec2 u=coord+vec2(float(x),float(y))*px;
          vec3 d=readPoint(u)-P;
          float plane=dot(d,n)/(.00028+metres*.88);
          float weight=exp2(-.269*float(x*x+y*y)-plane*plane);
          // Never mix an edge between a near leg and a remote wall.
          weight*=1.-smoothstep(4.,20.,abs(d.z)/max(.0001,metres));
          vis+=texture2D(soft,u)*weight;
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
 return function draw(world,cam){
   renderer.getDrawingBufferSize(dims);
   if(target.width!==dims.x||target.height!==dims.y){
     target.setSize(dims.x,dims.y);indirect.setSize(dims.x,dims.y);
   }
   uniforms.focal.value.set(cam.projectionMatrix.elements[0],cam.projectionMatrix.elements[5]);
   uniforms.logFar.value=Math.log2(cam.far+1);
   renderer.setRenderTarget(target);renderer.render(world,cam);
   const {calls,triangles}=renderer.info.render;
   screen.material=gather;renderer.setRenderTarget(indirect);renderer.render(scene,camera);
   screen.material=compose;renderer.setRenderTarget(null);renderer.render(scene,camera);
   return {calls,triangles};
 };
}
