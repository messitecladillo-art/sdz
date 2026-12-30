import * as THREE from 'three';
import { levelPCF } from './level712.js';

// The zero-energy second sun stores the fixed wide map. The first light
// shades both cascades, so diffuse, clearcoat and leaf transmission agree.
export function installCampusShadows() {
  THREE.ShaderChunk.shadowmap_pars_fragment=levelPCF(THREE.ShaderChunk.shadowmap_pars_fragment);
  const chunk=THREE.ShaderChunk.lights_fragment_begin;
  const line=chunk.split('\n').find(l=>l.includes('getShadow( directionalShadowMap[ i ]'));
  if(!line)throw Error('Three r169 阴影着色器与本版不兼容');
  THREE.ShaderChunk.lights_fragment_begin=chunk.replace(line,`
  #if NUM_DIR_LIGHT_SHADOWS == 2 && UNROLLED_LOOP_INDEX == 0
    if(directLight.visible && receiveShadow){
      vec4 loc78=vDirectionalShadowCoord[0];
      vec2 edge78=abs(2.*loc78.xy/max(loc78.w,1.e-5)-1.);
      float fade78=smoothstep(.73,.985,max(edge78.x,edge78.y));
      float close78=1.,campus78=1.;
      #ifdef SDZ_LEVEL_712
      float uy712=dot(directLight.direction,viewMatrix[1].xyz);
      if(flatReceiver712 && uy712>.125){
        if(fade78<1.)close78=planarShadow712(directionalShadowMap[0],directionalLightShadow,loc78,178.,uy712,ny712);
        if(fade78>0.)campus78=planarShadow712(directionalShadowMap[1],directionalLightShadows[1],vDirectionalShadowCoord[1],598.,uy712,ny712);
      }else
      #endif
      {
      if(fade78<1.) close78=getShadow(directionalShadowMap[0],directionalLightShadow.shadowMapSize,
        directionalLightShadow.shadowIntensity,directionalLightShadow.shadowBias,directionalLightShadow.shadowRadius,loc78);
      if(fade78>0.){
        DirectionalLightShadow wide78=directionalLightShadows[1];
        campus78=getShadow(directionalShadowMap[1],wide78.shadowMapSize,wide78.shadowIntensity,
          wide78.shadowBias,wide78.shadowRadius,vDirectionalShadowCoord[1]);
      }
      }
      directLight.color*=mix(close78,campus78,fade78);
    }
  #else
    ${line}
  #endif`);
}

export function sunDirection(evening,solar){
  if(evening)return new THREE.Vector3(-.74,.39,.69).normalize();
  return (solar ? new THREE.Vector3(...solar.toward).negate() : new THREE.Vector3(.67,.93,.59)).normalize();
}
export function aimSun(light,point,dir,radius,normalBias,bias){
  light.position.copy(point).addScaledVector(dir,658);
  light.target.position.copy(point);
  const shadow=light.shadow;
  Object.assign(shadow.camera,{left:-radius,right:radius,top:radius,bottom:-radius,near:5,far:1390});
  shadow.normalBias=normalBias;shadow.bias=bias;
  shadow.camera.updateProjectionMatrix();
  light.target.updateMatrixWorld();
  light.updateMatrixWorld();
  shadow.needsUpdate=true;
}

// Half-float radiance is shared by the background, metal and coat reflections.
// A curved cloud deck compresses towards the horizon, without a panorama seam.
function hash(x,y){
  let h=Math.imul(x,374761393)+Math.imul(y,668265263);
  h=Math.imul(h^(h>>>13),1274126177);
  return ((h^(h>>>16))>>>0)/4294967296;
}
function noise(x,y) {
  const i=Math.floor(x),j=Math.floor(y);
  let u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);
  const a=hash(i,j),b=hash(i,j+1);
  return (a+u*(hash(i+1,j)-a))*(1-v)+(b+u*(hash(i+1,j+1)-b))*v;
}
function cloud(x,y){
  let s=0,w=.479;
  for(let i=0;i<6;i++){
    s+=w*noise(x,y);w*=.53;
    const b=1.645*x-1.246*y+8.97;
    y=1.246*x+1.645*y+1.28;x=b;
  }
  return s;
}
const smooth=THREE.MathUtils.smoothstep;
export function makeSky(evening,light,overcast=false){
  const w=2048,h=1024,buffer=new Uint16Array(w*h*4);
  const az=Math.atan2(light.z,light.x),alt=Math.asin(light.y);
  const stops=(overcast?[[0,'#adb9cb'],[.21,'#bcc7d6'],[.36,'#c9d4df'],[.47,'#d0d9e4'],[.505,'#ced6de'],[.612,'#9b9d98'],[1,'#767b6f']]:evening?[[0,'#1b2a59'],[.205,'#354e82'],[.372,'#736991'],[.462,'#f3a373'],[.506,'#c98e79'],[.65,'#807976'],[1,'#564d43']]:
   [[0,'#406da1'],[.265,'#76a2c9'],[.402,'#acc9dc'],[.495,'#d9e2e9'],[.55,'#b9c3bd'],[.68,'#899786'],[1,'#6b7462']])
    .map(([v,c])=>[v,new THREE.Color(c)]);
  const white=evening?[1,.594,.35]:[1,.984,.97];
  const warm=evening?[1,.381,.14]:[1,.886,.72];
  const c=new THREE.Color(),toHalf=THREE.DataUtils.toHalfFloat;
  const cs=[],sn=[],offset=[];
  for(let x=0;x<w;x++){
    const phi=Math.PI*(2*(x+.5)/w-1);
    cs.push(Math.cos(phi));sn.push(Math.sin(phi));offset.push(Math.cos(phi-az));
  }
  let stop=1;
  for(let y=0;y<h;y++){
    const f=(y+.5)/h;
    if(f>stops[stop][0])stop++;
    const a=stops[stop-1],b=stops[stop];
    c.copy(a[1]).lerp(b[1],(f-a[0])/(b[0]-a[0]));
    const ang=Math.PI*(.5-f),up=Math.sin(ang),flat=Math.cos(ang);
    const range=4.5*flat/(.085+Math.max(0,up)),blend=smooth(up,0,.132);
    const s=up*Math.sin(alt),u=flat*Math.cos(alt);
    for(let x=0;x<w;x++){
      let r=c.r,g=c.g,b0=c.b;
      if(overcast&&up>0.) {
        // P235. A continuous layer of stratus, with a much broader lobe than
        // a clear sun. World-space angular frequencies stay stable on turns.
        const x0=cs[x]*range*.38+7.63,y0=sn[x]*range*.294+1.713;
        const haze=noise(x0*.28,y0*.32);
        const field=cloud(x0+haze*.9,y0-.38*haze);
        const angle=Math.max(0.,1.-s-u*offset[x]);
        const spread=1./(1.+angle*3.1),halo=1./(1.+angle*18.);
        // The lower rain bank is bluer and darker than the luminous
        // cloud sheet above it. Derive the transition from elevation, not
        // the image plane. The same field lights glass and the playing field.
        const bank=1.-smooth(up,.197+haze*.063,.385+field*.112);
        const ridge=cloud(x0*.815+field*.205,y0*.757-.39*field);
        const lifted=smooth(up,.26,.56);
        const optical=blend*((field-.5)*.313+(ridge-.5)*.365+(haze-.5)*.159+.053*spread+.038*halo);
        const diffuse=1.+.492*lifted-.359*bank;
        r=Math.max(.064,r*diffuse*.955+optical*.972);
        g=Math.max(.078,g*diffuse*1.015+optical);
        b0=Math.max(.106,b0*diffuse*1.148+optical*1.038);
      }else if(up>0.){
        const separation=Math.max(0,1.-s-u*offset[x]);
        // A warm western horizon and cooler scattered light opposite the sunset.
        const blueHour=evening?1.-smooth(offset[x],.27,.954):0;
        if(evening){
          const band=1.-smooth(up,-.07,.79);
          r+=(.019+.089*band-r)*blueHour;
          g+=(.046+.148*band-g)*blueHour;
          b0+=(.131+.214*band-b0)*blueHour;
        }
        const px=cs[x]*range+14.38,py=sn[x]*range*.83+8.63;
        const field=cloud(px,py);
        const optical=blend*smooth(field,.507,.685);
        const glint=1./(1+separation*9.);
        const edge=smooth(field,.45,.60)*(1.-smooth(field,.60,.78));
        const shade=.81+.41*edge+.25*glint+.16*noise(px*7,py*8);
        const glow=smooth(up,0,.073)*(.35*glint+.54*Math.exp(-separation*85.)+1.16*Math.exp(-separation*1440.)+
          14.8*(1.-smooth(separation,.000006,.000024)))*(1.-.80*optical);
        const level=shade*optical*(evening?.459-.272*blueHour:1.09);
        r=r*(1-optical)+(white[0]-.51*blueHour)*level+glow*warm[0];
        g=g*(1-optical)+(white[1]+.05*blueHour)*level+glow*warm[1];
        b0=b0*(1-optical)+(white[2]+.64*blueHour)*level+glow*warm[2];
      }
      const i=4*((h-1-y)*w+x);
      buffer[i]=toHalf(r);buffer[i+1]=toHalf(g);buffer[i+2]=toHalf(b0);buffer[i+3]=15360;
    }
  }
  const sky=new THREE.DataTexture(buffer,w,h,THREE.RGBAFormat,THREE.HalfFloatType);
  sky.minFilter=sky.magFilter=THREE.LinearFilter;
  sky.wrapS=THREE.RepeatWrapping;sky.mapping=THREE.EquirectangularReflectionMapping;
  sky.colorSpace=THREE.LinearSRGBColorSpace;sky.needsUpdate=true;
  sky.name=overcast?'阴天 · 南弯':evening?'落日 · 西南':'日间 · 校园';
  return sky;
}
