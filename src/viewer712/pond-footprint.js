// The reflection is rendered at the FULL drawing buffer dimensions. Only
// mirror rays that cannot feed any water sample may be excluded. A failed
// proof means the original unconstrained reflection is drawn.
export function pondFootprint(){
 const tile=16;
 let mask=new Int32Array(0),occupied=new Uint8Array(0);
 let nx=0,ny=0,step=0,rect=null;
 function measure(camera,data,w,h,width,height,cell){
   rect=null;
   // Centered perspective and the horizontal reflection in pond.js map the
   // water plane to (u,1-v). Oblique clipping affects only clip-space z.
   const a=camera.projectionMatrix.elements;
   if(!camera.isPerspectiveCamera||a[8]!==0||a[9]!==0||a[1]||a[4]||
      width<256||height<256||cell!==2||camera.position.y<-.42)return;
   nx=Math.ceil(width/tile);ny=Math.ceil(height/tile);step=nx+1;
   if(mask.length<step*(ny+1)){
    mask=new Int32Array(step*(ny+1));occupied=new Uint8Array(mask.length);
   }else{mask.fill(0);occupied.fill(0);}
   // Sum the absolute amplitudes of ALL four components of slopes78.
   // Multiplying by the view rotation cannot increase the vector length.
   // Include the two caustic taps, bilinear footprint, edge helpers, readback
   // cell width and rounding even for odd device-pixel sizes.
   const slope=Math.hypot(.005+.009+.013+.006,.018+.013+.008+.010)*(.83+.21+.133);
   const sx=Math.ceil((slope*(.095*1.6+.00019)+.002)*width)+8;
   const sy=Math.ceil((slope*.17*1.6+.0024+.003)*height)+8;
   const dx=Math.ceil(sx/tile),dy=Math.ceil(sy/tile);
   let x0=width,x1=0,y0=height,y1=0;
   for(let y=0;y<h;y++){
    const inv=height-1-y*cell,iy=Math.floor(inv/tile);
    for(let x=0,i=4*y*w;x<w;x++,i+=4){
     if(!data[i+1])continue;
     // The lower face, cut edges, or an incomplete readback cannot be
     // treated as a flat top. Render the full target for this view.
     if(data[i+2])return;
     const u=x*cell,ix=Math.floor(u/tile),at=iy*step+ix;
     if(occupied[at])continue;
     occupied[at]=1;
     const left=Math.max(0,ix-dx),right=Math.min(nx,ix+dx+1);
     const low=Math.max(0,iy-dy),high=Math.min(ny,iy+dy+1);
     x0=Math.min(x0,left*tile);x1=Math.max(x1,right*tile);
     y0=Math.min(y0,low*tile);y1=Math.max(y1,high*tile);
     mask[low*step+left]++;mask[low*step+right]--;
     mask[high*step+left]--;mask[high*step+right]++;
    }
   }
   if(x1<=x0||y1<=y0)return;
   for(let y=0;y<ny;y++){
    let sum=0;
    for(let x=0,i=y*step;x<nx;x++,i++){
     sum+=mask[i];mask[i]=sum+(y?mask[i-step]:0);
    }
   }
   rect=[x0,y0,Math.min(width,x1)-x0,Math.min(height,y1)-y0];
 }
 function constrain(depth,w,h){
   if(!rect)return;
   // Only used by geometric visibility tests, never sampled as a colour.
   const cells=tile/2;
   for(let row=0;row<ny;row++){
     const stop=Math.min(h,(row+1)*cells);
     for(let x=0;x<nx;){
       if(mask[row*step+x]){x++;continue;}
       const start=x*cells;
       while(x<nx&&!mask[row*step+x])x++;
       const end=Math.min(w,x*cells);
       for(let y=row*cells;y<stop;y++)depth.fill(0,y*w+start,y*w+end);
     }
   }
 }
 return {measure,constrain,get rect(){return rect;}};
}
