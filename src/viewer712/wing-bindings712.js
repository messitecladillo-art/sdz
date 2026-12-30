// Pair each re-hung pane with the clipped side of its room or gallery.
// Input rooms and windows are survey X/Y/Z. Exported lights are Three X/Y/Z.
const source712='教室 · 窗帘与教室构造 过街廊与文体楼';
// [original lamp711 bank, zero-based storey, zero-based bay, 4000K suffix]
const wingSchedule712=[
  [1,0,0,210],[4,1,0,215],[7,2,0,220],
  [12,3,0,225],[11,3,1,224],[10,3,2,223],[9,3,3,222],
  [17,4,0,230],[16,4,1,229],[15,4,2,228],[14,4,3,227]
];
const near712=(a,b)=>Math.abs(a-b)<.012;
const sillRoom712=bay=>[221.184+7.524*bay,bay===3 ? 247.445 : 228.568+7.524*bay];

export function wingRoomRows712(rooms,windows) {
  // An older, compatible GLB has no recessed bank. Leave it untouched.
  if (!windows?.some(p=>p[5] && Math.abs(p[0]-154.52)<.16 &&
                        p[1]>221.18 && p[1]<247.24)) return rooms||[];
  return (rooms||[]).flatMap(row=>{
    const [name,id,c,,top,,fans]=row;
    if (name!==source712 || !near712(c[0],156.32)) return [row];
    // These three classrooms retain their long windows but lose a triangular
    // corner to the diagonal masonry behind the athletics screen. Keep both
    // the original room key and the light openings intact.
    if (id===0 || id===3 || id===6) {
      if (!near712(c[1],232.4) || !near712(c[2],.048+3.74*id/3))
        throw Error('文昌转角教室索引不符 '+id);
      return [Object.assign(row.slice(),{bevel712:true})];
    }
    const spec=wingSchedule712.find(r=>r[0]===id);
    if (!spec) return [row];
    const [,k,bay]=spec, [lo,hi]=sillRoom712(bay);
    if (!near712(c[2],.048+3.74*k) || !near712(c[1],224.876+7.524*bay))
      throw Error('文昌退窗旧教室索引不符 '+id);
    const piece=(x,X,y,Y,n=0)=>
      [name,id,[(x+X)/2,(y+Y)/2,c[2]],[X-x,Y-y],top,1,n];
    const narrow=piece(152.620,154.280,lo,hi,fans);
    // Keep both the narrow bank and the broad south return. Exclude the
    // west passage beyond the elbow and the masonry at y=247.237..247.445.
    if (bay===3) return [narrow,
      piece(152.620,160.085,247.445,249.700),
      piece(155.510,160.085,249.700,251.210)];
    return [narrow];
  });
}

export function wingLightBounds712(areas,lights) {
  for (const lamp of lights) {
    if (lamp.type!=='AREA') continue;
    const [x,h,z]=lamp.pos, east=x+150, south=z+213;
    const k=Math.round((h-3.308)/3.74);
    if (k<0 || k>4 || !near712(h,3.308+3.74*k)) continue;
    const set=(x0,x1,y0,y1)=>areas.set(lamp,[x0-150,h-3.295,y0-213,x1-150,h,y1-213]);
    if (/^教室 · 西廊漫射 4000K(?:\.\d+)?$/.test(lamp.name) && near712(east,151.80)) {
      if (!near712(south,k<3?224.876:234.881))
        throw Error('文昌西廊面灯中心不符 '+lamp.name);
      set(151.115,152.490,221.114,k<3?228.638:248.648);
      continue;
    }
    const id=/^教室 · 室内漫射 4000K\.(\d+)$/.exec(lamp.name);
    if (!id || !near712(east,153.38)) continue;
    const spec=wingSchedule712.find(r=>r[3]===Number(id[1]));
    if (!spec) continue;
    const bay=spec[2], [lo,hi]=sillRoom712(bay);
    if (k!==spec[1] || !near712(south,bay===3?245.666:224.876+7.524*bay))
      throw Error('文昌室内面灯中心不符 '+lamp.name);
    // The long neck continues into the rear room at x<=154.28. The wider
    // part is not illuminated by a fictitious second copy of this emitter.
    set(152.620,154.280,lo,bay===3?249.700:hi);
  }
  return areas;
}
