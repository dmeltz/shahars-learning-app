import * as THREE from 'three';
import { boxesGroup } from './voxel.js';
import { TOWN, STREET } from './world.js';

/**
 * Cars driving around the town: on the ring road (both ways) and up and down the two crossing
 * streets. They keep to their lane and stop when someone is standing in front of them.
 */
const UB = (x, y, z, w, h, d, c, kind) => [x * 16, y * 16, z * 16, w * 16, h * 16, d * 16, c, kind];

function carModel(color, bus) {
  // Built facing +z.
  const L = bus ? 5 : 2.6, W = bus ? 1.6 : 1.4;
  const b = [];
  b.push(UB(0, 0.25, 0, W, bus ? 1.6 : 0.6, L, color));
  if (bus) {
    for (let k = 0; k < 5; k++) for (const s of [-1, 1]) b.push(UB(s * (W / 2 + 0.02), 1.05, -L / 2 + 0.7 + k * 0.9, 0.05, 0.5, 0.7, '#BDE7FF', 'glow'));
    b.push(UB(0, 1.05, L / 2 + 0.02, W - 0.3, 0.6, 0.05, '#BDE7FF', 'glow'));
  } else {
    b.push(UB(0, 0.85, -0.15, W - 0.2, 0.5, 1.4, '#FFFFFF'));
    b.push(UB(0, 0.9, 0.56, W - 0.3, 0.4, 0.04, '#BDE7FF', 'glow'), UB(0, 0.9, -0.86, W - 0.3, 0.4, 0.04, '#BDE7FF', 'glow'));
  }
  for (const [x, z] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) b.push(UB(x * (W / 2 - 0.05), 0, z * (L / 2 - 0.55), 0.3, 0.5, 0.5, '#2E2E36'));
  b.push(UB(-W / 2 + 0.3, 0.45, L / 2 + 0.01, 0.3, 0.18, 0.04, '#FFF3B0', 'glow'), UB(W / 2 - 0.3, 0.45, L / 2 + 0.01, 0.3, 0.18, 0.04, '#FFF3B0', 'glow'));
  b.push(UB(-W / 2 + 0.3, 0.45, -L / 2 - 0.01, 0.3, 0.18, 0.04, '#FF4D4D', 'glow'), UB(W / 2 - 0.3, 0.45, -L / 2 - 0.01, 0.3, 0.18, 0.04, '#FF4D4D', 'glow'));
  const g = boxesGroup(b, { seed: color.length * 7, jitter: 0.02 });
  return { g, L };
}

/** A closed path (list of points) and where a car is on it. */
function loopOf(pts) {
  const segs = [];
  let total = 0;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length];
    const len = Math.hypot(b.x - a.x, b.z - a.z);
    segs.push({ a, b, len, from: total });
    total += len;
  }
  return {
    total,
    at(d) {
      d = ((d % total) + total) % total;
      const s = segs.find((q) => d >= q.from && d < q.from + q.len) || segs[segs.length - 1];
      const t = (d - s.from) / s.len;
      return { x: s.a.x + (s.b.x - s.a.x) * t, z: s.a.z + (s.b.z - s.a.z) * t, dx: (s.b.x - s.a.x) / s.len, dz: (s.b.z - s.a.z) / s.len };
    },
  };
}

export function createTraffic(scene) {
  if (STREET < 0 || !TOWN.ring) return { update() {}, cars: [] };
  const r = TOWN.ring, o = 1.25;
  const P = (x, z) => ({ x, z });
  // Clockwise (seen from above) keeps to the inner lane, the other way to the outer lane.
  const cw = loopOf([P(r.x0 + o, r.z0 + o), P(r.x1 - o, r.z0 + o), P(r.x1 - o, r.z1 - o), P(r.x0 + o, r.z1 - o)]);
  const ccw = loopOf([P(r.x0 - o, r.z0 - o), P(r.x0 - o, r.z1 + o), P(r.x1 + o, r.z1 + o), P(r.x1 + o, r.z0 - o)]);
  const v = TOWN.lines[4], h = TOWN.lines[5];
  const vLoop = loopOf([P(v.c - o, v.a + 1), P(v.c - o, v.b - 1), P(v.c + o, v.b - 1), P(v.c + o, v.a + 1)]);
  const hLoop = loopOf([P(h.a + 1, h.c + o), P(h.b - 1, h.c + o), P(h.b - 1, h.c - o), P(h.a + 1, h.c - o)]);
  const list = [
    [cw, 0, '#E53935'], [cw, 0.5, '#3FA9F5'], [ccw, 0.2, '#FFD43B', true], [ccw, 0.7, '#2EC27E'],
    [vLoop, 0.1, '#FF9F43'], [hLoop, 0.3, '#8E6CFF'], [hLoop, 0.8, '#FFFFFF'],
  ];
  const cars = list.map(([loop, f, color, bus]) => {
    const { g, L } = carModel(color, bus);
    scene.add(g);
    return { loop, d: loop.total * f, speed: 0, max: bus ? 3.2 : 4.5, g, L };
  });
  function update(dt, people) {
    for (const c of cars) {
      const p = c.loop.at(c.d);
      // Someone (or another car) right in front: slow down and wait.
      let blocked = false;
      for (const q of people) {
        const rx = q.x - p.x, rz = q.z - p.z;
        const ahead = rx * p.dx + rz * p.dz, side = Math.abs(rx * p.dz - rz * p.dx);
        if (ahead > 0 && ahead < c.L / 2 + 2.2 && side < 1.3) { blocked = true; break; }
      }
      for (const o2 of cars) {
        if (o2 === c || o2.loop !== c.loop) continue;
        const gap = ((o2.d - c.d) % c.loop.total + c.loop.total) % c.loop.total;
        if (gap > 0 && gap < (c.L + o2.L) / 2 + 2) { blocked = true; break; }
      }
      const want = blocked ? 0 : c.max;
      c.speed += (want - c.speed) * Math.min(1, dt * (blocked ? 6 : 1.5));
      c.d += c.speed * dt;
      const q = c.loop.at(c.d);
      c.g.position.set(q.x, 0, q.z);
      const yaw = Math.atan2(q.dx, q.dz);
      let diff = yaw - c.g.rotation.y;
      diff = Math.atan2(Math.sin(diff), Math.cos(diff));
      c.g.rotation.y += diff * Math.min(1, dt * 8);
    }
  }
  return { update, cars };
}
