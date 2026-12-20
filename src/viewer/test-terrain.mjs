// From a checkout with Three.js r169: node src/viewer/test-terrain.mjs [campus.glb]
// An esbuild --bundle --platform=node --format=esm build accepts the same GLB argument.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import test from 'node:test';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { createTerrain } from './terrain.js';

const local = new URL('campus.glb', import.meta.url);
const model = process.argv[2] ?? (existsSync(local) ? local : new URL('../../campus.glb', import.meta.url));
const bytes = await readFile(model);
const { scene, asset } = await new GLTFLoader().parseAsync(
  bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength), ''
);
const v7 = asset.extras?.build === 'danyang-1640-v7' || /Danyang campus v7\b/i.test(asset.generator);
scene.updateMatrixWorld(true);
const terrain = createTerrain(scene);

// Use survey-plan coordinates here so landmarks can be checked against the model source.
function checkSurface(p) {
  // The multilevel query favours the highest face within 25 cm of its
  // hint. End that band at the sole so the next step in a legacy stair
  // cannot mask the current tread. Keep the original 4 cm tolerance.
  const surface = terrain.heightAt(p.x, p.z, p.y - .25);
  assert.ok(Number.isFinite(surface), `no legal ground at (${p.x + 150}, ${p.z + 213})`);
  assert.ok(Math.abs(p.y - surface) < .04, `foot ${p.y} differs from surface ${surface}`);
}

function checkFeet(p, x, z) {
  assert.ok(p, `missing walker at (${x}, ${z})`);
  const distance = Math.hypot(p.x + 150 - x, p.z + 213 - z);
  assert.ok(distance < .10, `(${x}, ${z}) missed by ${distance.toFixed(2)} m`);
  checkSurface(p);
}

function start(x, z) {
  const p = terrain.spawn(x - 150, z - 213);
  checkFeet(p, x, z);
  return p;
}

function walkTo(p, x, z) {
  terrain.move(p, x - 150 - p.x, z - 213 - p.z);
  checkFeet(p, x, z);
}

function street(p) {
  assert.ok(p.y >= -.05 && p.y < .32, `expected street level, got ${p.y} m`);
}

test('south gate from the public street to the main campus road', () => {
  const p = start(123, 381);
  walkTo(p, 124.2, 372);
  street(p);
  walkTo(p, 125.4, 363);
  street(p);
});

test('main road passes beneath the elevated teaching corridor', () => {
  const p = start(145.76, 225);
  walkTo(p, 145.76, 214.95);
  street(p);
  walkTo(p, 145.76, 200);
  street(p);
});

// The rebuilt paths follow the modelled north and east stairs. Keep the
// previous routes and heights when exercising a legacy lightweight GLB.
const bridges = v7 ? [
  { name: '锁翠桥', x: 80.04, north: 237, crown: 246.76, y: 1.155,
    ascent: [[80.45, 257.45], [79.1, 266.3], [79.42, 273.81]] },
  { name: '环青桥', x: 97.68, north: 238.5, crown: 246.22, y: .512,
    ascent: [[95, 258.35], [90.94, 266.75], [86.83, 272.38], [81.34, 275.5]] }
] : [
  { name: '锁翠桥', x: 80.04, north: 237, crown: 246.76,
    ascent: [[76.08, 262.24], [78.96, 275.56]] },
  { name: '环青桥', x: 97.68, north: 238.5, crown: 246.22,
    ascent: [[81.48, 269.08], [80.40, 271.24], [80.04, 271.24], [78.96, 275.56]] }
];

for (const bridge of bridges) {
  test(`${bridge.name} from the north bank to the eastern hilltop pavilion`, () => {
    const p = start(bridge.x, bridge.north);
    street(p);
    walkTo(p, bridge.x, bridge.crown);
    if (v7) assert.ok(Math.abs(p.y - bridge.y) < .04, `expected arch crown ${bridge.y} m, got ${p.y} m`);
    else assert.ok(p.y > 1.05 && p.y < 1.25, `expected arch crown, got ${p.y} m`);
    walkTo(p, bridge.x, 251.08);
    assert.ok(p.y < .36, `expected island landing, got ${p.y} m`);
    for (const [x, z] of bridge.ascent) walkTo(p, x, z);
    assert.ok(p.y > 6.9 && p.y < 7.5, `expected pavilion floor, got ${p.y} m`);
  });
}

test('a long move stops outside the classroom block', () => {
  const p = start(143, 155);
  if (v7) {
    const floor = terrain.heightAt(125 - 150, 155 - 213);
    assert.ok(Number.isFinite(floor) && Math.abs(floor - .048) < .01, `clock tower classroom floor, got ${floor}`);
  } else assert.equal(terrain.heightAt(125 - 150, 155 - 213), null, 'solid building interior');
  terrain.move(p, -41, 0);
  assert.ok(p.x + 150 > 139 && p.x + 150 < 141, `expected east wall, got x=${p.x + 150}`);
  assert.ok(Math.abs(p.z + 213 - 155) < .6, 'unexpected displacement along the wall');
  checkSurface(p);
  street(p);
});

test('open water cannot support the walker or provide a shortcut between banks', () => {
  const p = start(89, 238);
  assert.equal(terrain.heightAt(89 - 150, 246 - 213), null, 'open water between the bridges');
  terrain.move(p, 0, 17);
  assert.ok(p.z + 213 > 239.7 && p.z + 213 < 241.5, `expected north bank, got z=${p.z + 213}`);
  assert.ok(Math.abs(p.x + 150 - 89) < .6, 'unexpected displacement along the bank');
  checkSurface(p);
  street(p);
});
