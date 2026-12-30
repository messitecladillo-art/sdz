// Two orthogonal, north-facing banks from wing712.rear(). The ordinary
// east-facing openings stay in place. Both pieces of each L-shaped room
// point to the SAME three records (absolute survey Xmin, Xmax, Zmin, Zmax).
const back712=[[155.197,156.803],[157.164,158.716],[159.057,159.971]];
export function packReturns712(fields,windows,first,pack) {
  const keys=new Map(), pairs=[];
  if(windows?.length!==907) return keys;
  const near=(a,b)=>Math.abs(a-b)<.012;
  for(const k of [3,4]) {
    const z=k*3.74;
    const east=(x,y,w)=>windows.filter(p=>p[5]===1 && !p[6] && near(p[0],x) &&
      near(p[1],y) && near(p[2],z+.93) && near(p[3],w)).length===1;
    // Guard against old or partially rebuilt packages, repeated anchors
    // and a future exporter which already includes any of these panes.
    if(!east(154.520,245.374,3.230) || !east(160.325,249.08478,2.93156) ||
       windows.some(p=>p[6] && p[0]>155.18 && p[0]<159.99 &&
         Math.abs(p[1]-247.314)<.15 && Math.abs(p[2]-z-.945)<.12)) return keys;
    const piece=(x,y,Y)=>fields.filter(({centre:c,half:h,axis,direction,reach,top,panes})=>
      axis===1 && direction===1 && panes.length && near(c[0]+reach,160.325) &&
      near(c[2],z+.048) && top>z+2.958 && top<z+3.74 &&
      near(c[0]-h[0],x) && near(c[0]+h[0],160.085) &&
      near(c[1]-h[1],y) && near(c[1]+h[1],Y));
    const a=piece(152.620,247.445,249.700), b=piece(155.510,249.700,251.210);
    if(a.length!==1 || b.length!==1) return keys;
    pairs.push([a[0],b[0],z+.945]);
  }
  for(const [a,b,z] of pairs) {
    keys.set(a,first); keys.set(b,first);
    for(const [lo,hi] of back712) pack(lo,hi,z,z+2.013);
    first+=back712.length;
  }
  return keys;
}

// Insert once after the primary pane loop inside sdzRoom711. The two
// faces of the 208 mm reveal and the west passage crop the visible cone.
// The old bounce uses sky even at dusk. Leave that preset untouched.
export const returnOpening712=/* glsl */`
   if(panes711.w==712. && panes711.z>.5 && sdzDusk79<.5 && D.z>=0. && roof>=0. &&
      P.x>=152.620 && P.x<=160.085 && P.y>247.445 && P.y<=251.210 &&
      (P.y<249.700 || P.x>=155.510)){
     float dn=P.y-247.314, si=dn/(P.y-247.445), so=dn/(P.y-247.237);
     for(int j712=0;j712<3;j712++){
       vec4 rect=sdzMeta711(int(panes711.z)+j712);
       float a=rect.x-P.x, b=rect.y-P.x, c=rect.z-P.z, d=rect.w-P.z;
       a=max(a*si,a*so); b=min(b*si,b*so);
       c=max(c*si,c*so); d=min(d*si,d*so);
       if(P.y>249.700) a=max(a,(155.510-P.x)*dn/(P.y-249.700));
       if(b<=a || d<=c) continue;
       vec3 delta=vec3(.5*(a+b),.5*(c+d),-dn);
       float d2=dot(delta,delta)+.2, w=b-a, h=d-c;
       float ndl=max(0.,dot(N,delta)*inversesqrt(d2));
       opening+=w*h*(.29+.71*ndl)*dn*inversesqrt(d2)/(d2+.1525*(w*w+h*h));
     }
   }`;
