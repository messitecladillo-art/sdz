// Receiver-plane depth correction for horizontal exterior paving.
// Retain the installed Three.js Soft PCF kernel and its weights. Compare
// each sample against the depth at its texel, not the depth at the pixel.
// The light camera's up axis is the projection of +Y. All movement along
// a texel row is horizontal. The depth gradient along columns is cot(h).
export function levelPCF(chunk) {
  const start=chunk.indexOf('float getShadow(');
  const end=chunk.indexOf('vec2 cubeToUV',start);
  const fn=chunk.slice(start,end);
  const soft=fn.indexOf('#elif defined( SHADOWMAP_TYPE_PCF_SOFT )');
  const last=fn.indexOf('#elif defined( SHADOWMAP_TYPE_VSM )',soft);
  if(start<0||end<0||soft<0||last<0)throw Error('PCF 阴影段不可用');
  let taps=0;
  const body=fn.slice(soft,last).replace(/texture2DCompare\( shadowMap, (uv[^;]*?), shadowCoord\.z \)/g,
    (_,uv)=>{taps++;return 'texture2DCompare( shadowMap, '+uv+', shadowCoord.z + rise712*(('+uv+').y-shadowCoord.y) )';});
  if(taps!==16)throw Error('PCF 样本数变化');
  const copy=fn.slice(0,soft).replace('float getShadow(', 'float getLevelShadow712( float rise712, ')+body+fn.slice(last);
  return chunk.slice(0,end)+'\n#ifdef SDZ_LEVEL_712\n'+copy+`
  float planarShadow712(sampler2D tex,DirectionalLightShadow light,vec4 loc,float span,float uy, float ny){
    // Normal offset would shift the contact edge several centimetres on
    // flat ground. Project it back before filtering. Leave the original
    // bias on all other receivers. The camera depth span is 1390 - 5.
    float up=max(.125,uy),across=sqrt(max(0.,1.-uy*uy));
    float offset=light.shadowNormalBias*ny;
    loc.y-=across*offset/span;
    loc.z+=uy*offset/1385.;
    return getLevelShadow712(span*across/(1385.*up),tex,light.shadowMapSize,
      light.shadowIntensity,-.006/1385.,light.shadowRadius,loc);
  }
#endif
`+chunk.slice(end);
}
