// node src/viewer/test-items711.mjs
import assert from 'node:assert/strict';
import { itemShot711 as get, nextItem711 as step } from './itemviews711.js';

const names = new Set();
for (const [group, count] of Object.entries({D:321, S:7857, B:2471})) {
  const id = n => group + String(n).padStart(4,'0');
  for (let i=1; i<=count; ++i) {
    const uid = id(i);
    const shot = get(uid);
    assert.equal(shot.item711,uid);
    assert.equal(shot.key,'item711_'+uid);
    assert.ok(shot.title.startsWith(uid+' · ') && !shot.title.includes('undefined'));
    assert.equal(get(shot.key.toLowerCase()).item711,uid);
    assert.equal(shot.eye.length,3);
    assert.equal(shot.aim.length,3);
    assert.ok([...shot.eye,...shot.aim,shot.lens].every(Number.isFinite));
    assert.ok(shot.lens>0 && Math.hypot(...shot.eye.map((x,j)=>x-shot.aim[j]))>.01);
    assert.equal(step(uid,1).item711,id(i===count ? 1 : i+1));
    assert.equal(step(uid,-1).item711,id(i===1 ? count : i-1));
    assert.ok(!names.has(uid));
    names.add(uid);
  }
  assert.equal(get(id(0)),undefined);
  assert.equal(get(id(count+1)),undefined);
}
assert.equal(get(' Ｄ００１１ ').item711,'D0011');
for (const bad of [undefined,null,[],0,'D_1234','D1','X0134','S12345','B0001.','s1234!'])
  assert.equal(get(bad),undefined);
assert.equal(names.size,10649);
console.log(names.size,'object IDs, poses and next/previous transitions passed');
