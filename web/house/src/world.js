import * as THREE from 'three';
import { boxesGroup, rng } from './voxel.js';

import LAYOUT_FILE from '../../../app/src/main/assets/house/layouts.json';

// The house, in floor tiles (1 unit = 16 pixels). Rooms keep the app's numbering:
// 0 bedroom, 1 dining room, 2 living room, 3 bathroom, 4 garden.
// The shape comes from the kid's house template (layouts.json). The app tells us which one
// before anything is drawn; when it changes, the app loads the page again.
export const LAYOUTS = LAYOUT_FILE.layouts;
const byId = (id) => LAYOUTS.find((l) => l.id === id) || LAYOUTS[0];
function chosenLayout() {
  let id = null;
  try { if (window.Android && window.Android.layout) id = window.Android.layout(); } catch (e) { /* plain browser */ }
  if (!id) id = new URLSearchParams(location.search).get('layout');
  return byId(id);
}
export const LAYOUT = chosenLayout();

/**
 * The world: the kid's own house, the other kids' houses next to it, and the street in front of
 * them, all one place to walk around in. The app says who lives on the street (Android.world());
 * without it (shop pictures, old screens) it is just the kid's own house.
 *
 * Room numbers: house h has rooms h*5 .. h*5+4 (in the app's order: bedroom, dining, living,
 * bathroom, garden). House 0 is always the kid's own, so its rooms (and saved spots) are unchanged.
 * The street is one more outdoor room after all the houses. Each garden has a gate onto the street.
 */
function worldConfig() {
  let cfg = null;
  try { if (window.Android && window.Android.world) cfg = JSON.parse(window.Android.world()); } catch (e) { cfg = null; }
  const q = new URLSearchParams(location.search).get('world');
  if (!cfg && q) cfg = { houses: q.split(',').map((id, i) => ({ layout: id, name: i ? 'הבית של תומר' : 'הבית של שחר' })), lots: [{ title: '🛋️ חנות רהיטים', color: '#FFB86B' }, { title: '🔤 בית ספר לאנגלית', color: '#8EC5FF' }] };
  if (!cfg || !cfg.houses || !cfg.houses.length) return { houses: [{ layout: LAYOUT.id }], street: false };
  cfg.houses[0].layout = cfg.houses[0].layout || LAYOUT.id;
  cfg.street = true;
  return cfg;
}
export const WORLD = worldConfig();
const boundsOf = (rooms) => ({
  x0: Math.min(...rooms.map((r) => r.x0)), z0: Math.min(...rooms.map((r) => r.z0)),
  x1: Math.max(...rooms.map((r) => r.x1)), z1: Math.max(...rooms.map((r) => r.z1)),
});
const HOUSE_GAP = 7;
export const STREET_D = 9; // pavement, road, pavement
const front = boundsOf(byId(WORLD.houses[0].layout).rooms).z1;
export const FRONT = front;
export const ROOMS = [];
export const DOORS = [];
const WINDOWS = {};
export const HOUSES = [];
{
  let cursor = 0;
  WORLD.houses.forEach((h, i) => {
    const L = byId(i === 0 ? WORLD.houses[0].layout : h.layout);
    const b = boundsOf(L.rooms);
    const ox = i === 0 ? 0 : cursor + HOUSE_GAP - b.x0;
    const oz = front - b.z1;
    const first = i * 5;
    L.rooms.forEach((r, k) => ROOMS.push({ x0: r.x0 + ox, x1: r.x1 + ox, z0: r.z0 + oz, z1: r.z1 + oz, garden: !!r.garden, kind: k, house: i }));
    L.doors.forEach((d) => DOORS.push({ a: d.a + first, b: d.b + first, axis: d.axis, c: d.c + (d.axis === 'x' ? ox : oz), p: d.p + (d.axis === 'x' ? oz : ox) }));
    Object.entries(L.windows || {}).forEach(([key, v]) => {
      const k = Number(key[0]), side = key.slice(1);
      const sh = side === 'N' || side === 'S' ? ox : oz;
      WINDOWS[`${k + first}${side}`] = Array.isArray(v) ? v.map((p) => p + sh) : v + sh;
    });
    const hb = { x0: b.x0 + ox, x1: b.x1 + ox, z0: b.z0 + oz, z1: b.z1 + oz };
    HOUSES.push({ ...h, layout: L.id, first, ox, oz, ...hb, garden: first + L.rooms.findIndex((r) => r.garden) });
    cursor = Math.max(cursor, hb.x1);
  });
}
export const STREET = WORLD.street ? ROOMS.length : -1;
if (WORLD.street) {
  const x0 = Math.min(...HOUSES.map((h) => h.x0)) - 10, x1 = Math.max(...HOUSES.map((h) => h.x1)) + 10;
  ROOMS.push({ x0, x1, z0: front, z1: front + STREET_D, garden: true, street: true, kind: -1, house: -1 });
  // A gate in the front fence of every garden.
  for (const h of HOUSES) {
    const g = ROOMS[h.garden];
    DOORS.push({ a: h.garden, b: STREET, axis: 'z', c: front, p: Math.round((g.x0 + g.x1) / 2), gate: true });
  }
}
/** Which house a room belongs to (-1 = the street). */
export const houseOf = (room) => (room >= 0 && ROOMS[room] ? ROOMS[room].house : -1);
/** Everything there is (for walking). */
export const HOUSE = boundsOf(ROOMS);
/** The kid's own house: where its things may be moved. */
export const HOME = { x0: HOUSES[0].x0, x1: HOUSES[0].x1, z0: HOUSES[0].z0, z1: HOUSES[0].z1 };
export const HOUSE_CENTER = { x: (HOME.x0 + HOME.x1) / 2, z: (HOME.z0 + HOME.z1) / 2 };
export const WALL_H = 3;
const T = 0.16; // wall thickness (each room has its own wall layer)
export const DOOR_W = 1.7;
const DOOR_H = 2.3;
export const WALL_T = 0.16;

/**
 * Where the starter furniture (the move-in gift) stands at first, worked out from each room's size
 * so it fits every template. The furniture itself is a normal item now (items.js), so the kids can
 * move it, store it and buy more.
 */
export function giftSpot(id, first = 0) {
  const R = (k) => ROOMS[first + k];
  const c = (k) => ({ x: (R(k).x0 + R(k).x1) / 2, z: (R(k).z0 + R(k).z1) / 2 });
  switch (id) {
    case 'nightstand': return { x: R(0).x1 - 0.85, z: R(0).z0 + 0.8 };
    case 'bedrug': return { x: c(0).x, z: c(0).z + 0.6 };
    case 'table': return { x: c(1).x, z: c(1).z + 0.2 };
    case 'livrug': return { x: c(2).x, z: c(2).z + 0.6 };
    case 'coffee': return { x: c(2).x, z: c(2).z + 1.05 };
    case 'sink': return { x: R(3).x1 - 2.05, z: R(3).z0 + 0.75 };
    default: return null;
  }
}

/** A house's garden gate onto the street: the spot just inside it, and just outside on the pavement. */
export function gateOf(h) {
  const d = DOORS.find((q) => q.gate && q.a === HOUSES[h].garden);
  if (!d) return null;
  return { x: d.p, z: d.c, inside: { x: d.p, z: d.c - 1.0 }, outside: { x: d.p, z: d.c + 1.2 } };
}

export function roomAt(x, z) {
  for (let i = 0; i < ROOMS.length; i++) {
    const r = ROOMS[i];
    if (x >= r.x0 && x < r.x1 && z >= r.z0 && z < r.z1) return i;
  }
  return -1;
}

export function roomCenter(i) {
  const r = ROOMS[i];
  return new THREE.Vector3((r.x0 + r.x1) / 2, 0, (r.z0 + r.z1) / 2);
}

/**
 * Tops that small items can stand on: { x0, x1, z0, z1, y }. Filled by the house from the tables
 * and counters that are in the rooms right now (they can be moved, so this changes).
 */
export const SURFACES = [];

export function surfaceAt(x, z) {
  let y = 0;
  for (const s of SURFACES) if (x > s.x0 && x < s.x1 && z > s.z0 && z < s.z1) y = Math.max(y, s.y);
  return y;
}

/** Each room's four walls. side: N (z=z0), S (z=z1), W (x=x0), E (x=x1). */
function wallList() {
  const out = [];
  ROOMS.forEach((r, i) => {
    if (r.garden) return;
    for (const side of ['N', 'S', 'W', 'E']) {
      const axis = side === 'N' || side === 'S' ? 'z' : 'x';
      const c = side === 'N' ? r.z0 : side === 'S' ? r.z1 : side === 'W' ? r.x0 : r.x1;
      const from = axis === 'z' ? r.x0 : r.z0;
      const to = axis === 'z' ? r.x1 : r.z1;
      const doors = DOORS.filter((d) => (d.a === i || d.b === i) && d.axis === axis && d.c === c && d.p > from && d.p < to)
        .map((d) => d.p).sort((a, b) => a - b);
      const inward = side === 'N' || side === 'W' ? 1 : -1;
      out.push({ room: i, side, axis, c, from, to, doors, inward, lowered: false, k: 1 });
    }
  });
  return out;
}

/** Where a wall item sits and which way it faces, for a point near a wall of room i. */
export function snapToWall(i, x, z) {
  const r = ROOMS[i];
  const d = { N: z - r.z0, S: r.z1 - z, W: x - r.x0, E: r.x1 - x };
  let side = 'N';
  for (const s of ['S', 'W', 'E']) if (d[s] < d[side]) side = s;
  const m = 0.7;
  const cx = Math.min(r.x1 - m, Math.max(r.x0 + m, x));
  const cz = Math.min(r.z1 - m, Math.max(r.z0 + m, z));
  if (side === 'N') return { side, x: cx, z: r.z0 + T, rotY: 0 };
  if (side === 'S') return { side, x: cx, z: r.z1 - T, rotY: Math.PI };
  if (side === 'W') return { side, x: r.x0 + T, z: cz, rotY: Math.PI / 2 };
  return { side, x: r.x1 - T, z: cz, rotY: -Math.PI / 2 };
}

export function buildWorld(scene) {
  const world = { walls: wallList(), wallGroups: [] };
  const R = rng(7);
  const HC = HOUSE_CENTER;

  // Ground around everything, and the floors of the rooms.
  const floor = [];
  const W = HOUSE;
  floor.push([((W.x0 + W.x1) / 2) * 16, -6, ((W.z0 + W.z1) / 2) * 16, (W.x1 - W.x0 + 70) * 16, 2, (W.z1 - W.z0 + 64) * 16, '#8ED16F']);
  const pick = (arr) => arr[Math.floor(R() * arr.length)];
  ROOMS.forEach((r) => {
    if (r.street) return;
    for (let x = r.x0; x < r.x1; x++) {
      for (let z = r.z0; z < r.z1; z++) {
        let col;
        if (r.kind === 0) col = pick(['#E8B98A', '#E2B080', '#EDC296']);
        else if (r.kind === 1) col = (x + z) % 2 ? '#B8C7E0' : '#FFFFFF';
        else if (r.kind === 2) col = pick(['#D29E6C', '#C99463', '#D8A673']);
        else if (r.kind === 3) col = (x + z) % 2 ? '#CDEBFF' : '#FFFFFF';
        else col = pick(['#7ED957', '#74CF4E', '#86DE60', '#6FC94A']);
        floor.push([(x + 0.5) * 16, -3, (z + 0.5) * 16, 16, 3, 16, col]);
      }
    }
  });

  const fence = [];
  const post = (x, z) => fence.push([x * 16, 0, z * 16, 2, 11, 2, '#FFFFFF'], [x * 16, 11, z * 16, 1.4, 1.4, 1.4, '#F2EEE8']);
  for (const h of HOUSES) {
    const gi = h.garden;
    const g = ROOMS[gi];
    // Garden: a path from the house door, and one to the street gate.
    const gd = DOORS.find((d) => (d.a === gi || d.b === gi) && !d.gate);
    const gate = DOORS.find((d) => d.gate && d.a === gi);
    const pathPts = [];
    if (gd) {
      const p = gd.axis === 'x' ? { x: gd.c, z: gd.p } : { x: gd.p, z: gd.c };
      const into = gd.axis === 'x' ? { x: gd.c === g.x0 ? 1 : -1, z: 0 } : { x: 0, z: gd.c === g.z0 ? 1 : -1 };
      // Straight out of the house door, then towards the gate (or across the garden if there is none).
      const to = gate ? { x: gate.p, z: gate.c } : { x: p.x + into.x * (g.x1 - g.x0), z: p.z + into.z * (g.z1 - g.z0) };
      const mid = gd.axis === 'x' ? { x: to.x, z: p.z } : { x: p.x, z: to.z };
      for (const [a, b] of [[p, mid], [mid, to]]) {
        const n = Math.ceil(Math.hypot(b.x - a.x, b.z - a.z) / 0.9);
        for (let k = 0; k <= n; k++) pathPts.push({ x: a.x + ((b.x - a.x) * k) / Math.max(n, 1), z: a.z + ((b.z - a.z) * k) / Math.max(n, 1) });
      }
      pathPts.forEach((q, k) => {
        if (roomAt(q.x, q.z) !== gi && !(gate && Math.abs(q.z - gate.c) < 0.6)) return;
        floor.push([q.x * 16, -2.8, q.z * 16, 14, 3, 14, k % 2 ? '#D8D2C4' : '#CFC8B8']);
      });
    }
    const onPath = (x, z) => pathPts.some((q) => Math.abs(q.x - x) < 0.8 && Math.abs(q.z - z) < 0.8);
    const gArea = (g.x1 - g.x0) * (g.z1 - g.z0);
    for (let n = 0; n < Math.round(gArea / 5); n++) {
      const x = g.x0 + 0.3 + R() * (g.x1 - g.x0 - 0.6), z = g.z0 + 0.3 + R() * (g.z1 - g.z0 - 0.6);
      if (onPath(x, z)) continue;
      floor.push([x * 16, 0, z * 16, 1.2, 2 + R() * 2, 1.2, '#5CB83A']);
    }
    // Fence: along every garden side that does not touch the house, with gaps at gates.
    const houseRoomAt = (x, z) => { const i = roomAt(x, z); return i >= 0 && !ROOMS[i].garden; };
    for (const side of ['N', 'S', 'W', 'E']) {
      const along = side === 'N' || side === 'S';
      const from = along ? g.x0 : g.z0, to = along ? g.x1 : g.z1;
      const edge = side === 'N' ? g.z0 : side === 'S' ? g.z1 : side === 'W' ? g.x0 : g.x1;
      const line = side === 'N' ? g.z0 + 0.1 : side === 'S' ? g.z1 - 0.1 : side === 'W' ? g.x0 + 0.1 : g.x1 - 0.1;
      const out = side === 'N' || side === 'W' ? -0.4 : 0.4;
      const at = (t) => (along ? [t, line] : [line, t]);
      const outside = (t) => (along ? houseRoomAt(t, line + out) : houseRoomAt(line + out, t));
      const gaps = DOORS.filter((d) => (d.a === gi || d.b === gi) && d.axis === (along ? 'z' : 'x') && d.c === edge).map((d) => d.p);
      const gap = (t) => gaps.some((p) => Math.abs(t - p) < 0.9);
      for (let t = from + 0.5; t < to; t += 1) {
        if (outside(t) || gap(t)) continue;
        post(...at(t));
        const n = t + 1;
        if (n < to && !outside(n) && !gap(n)) {
          const [x, z] = at(t + 0.5);
          fence.push(along ? [x * 16, 6, z * 16, 16, 1.5, 1, '#FFFFFF'] : [x * 16, 6, z * 16, 1, 1.5, 16, '#FFFFFF']);
        }
      }
    }
  }
  // A few flowers and bushes outside the houses, just for looks (never on the street).
  const near = (x, z) => ROOMS.some((r) => x > r.x0 - 0.6 && x < r.x1 + 0.6 && z > r.z0 - 0.6 && z < r.z1 + 0.6);
  for (let n = 0; n < 40 * HOUSES.length; n++) {
    const x = HOUSE.x0 - 6 + R() * (HOUSE.x1 - HOUSE.x0 + 12), z = HOUSE.z0 - 6 + R() * (FRONT - HOUSE.z0 + 6);
    if (near(x, z)) continue;
    if (R() < 0.5) floor.push([x * 16, -4, z * 16, 10, 8, 10, pick(['#4CB050', '#3E9B45', '#5CC23A'])]);
    else floor.push([x * 16, -4, z * 16, 3, 7, 3, pick(['#FF8FB1', '#FFD43B', '#FFFFFF', '#C9A0FF'])]);
  }
  if (STREET >= 0) buildStreet(floor, fence, R, pick);
  const floorMesh = boxesGroup(floor, { seed: 3, jitter: 0.03 });
  floorMesh.traverse((m) => { if (m.isMesh) m.castShadow = false; });
  scene.add(floorMesh);
  scene.add(boxesGroup(fence, { seed: 11, jitter: 0.03 }));
  if (STREET >= 0) scene.add(streetSigns());

  // Roofs: every house has one, and it opens only when the friend you control goes inside.
  world.roofs = [];
  if (STREET >= 0) {
    HOUSES.forEach((h, hi) => {
      const boxes = [];
      const col = h.roof || (hi === 0 ? '#F27BA8' : '#4A90D9');
      const dark = '#' + new THREE.Color(col).multiplyScalar(0.85).getHexString();
      ROOMS.forEach((r) => {
        if (r.house !== hi || r.garden) return;
        const w = r.x1 - r.x0, d = r.z1 - r.z0, cx = (r.x0 + r.x1) / 2, cz = (r.z0 + r.z1) / 2;
        for (let k = 0; k < 5; k++) {
          const inset = k * Math.min(w, d) * 0.11;
          if (w - inset * 2 <= 0.4 || d - inset * 2 <= 0.4) break;
          boxes.push(UB(cx, k * 0.4, cz, w + 0.4 - inset * 2, 0.4, d + 0.4 - inset * 2, k % 2 ? col : dark));
        }
      });
      const g = boxesGroup(boxes, { seed: 40 + hi, jitter: 0.03 });
      g.position.y = WALL_H;
      scene.add(g);
      world.roofs.push({ house: hi, group: g, k: 1 });
    });
  }

  world.wallParent = new THREE.Group();
  scene.add(world.wallParent);
  world.setWallColors = (colors) => buildWalls(world, colors);
  return world;
}

function buildWalls(world, colors) {
  for (const g of world.wallGroups) {
    world.wallParent.remove(g);
    g.traverse((m) => m.geometry && m.geometry.dispose());
  }
  world.wallGroups = [];
  for (const w of world.walls) {
    const col = colors[w.room] || '#FFF1DC';
    const boxes = [];
    // Pieces along the wall: [a, b] ranges in wall coordinates, y from y0 to y1.
    const pieces = [];
    let at = w.from;
    for (const d of w.doors) {
      pieces.push([at, d - DOOR_W / 2, 0, WALL_H], [d - DOOR_W / 2, d + DOOR_W / 2, DOOR_H, WALL_H]);
      at = d + DOOR_W / 2;
    }
    pieces.push([at, w.to, 0, WALL_H]);
    const off = w.c + (w.inward * T) / 2; // centre of this wall layer
    const add = (a, b, y0, y1, color, thick = T, inset = 0, kind) => {
      const len = b - a;
      if (len <= 0) return;
      const mid = (a + b) / 2;
      const o = off + w.inward * inset;
      if (w.axis === 'z') boxes.push([mid * 16, y0 * 16, o * 16, len * 16, (y1 - y0) * 16, thick * 16, color, kind]);
      else boxes.push([o * 16, y0 * 16, mid * 16, thick * 16, (y1 - y0) * 16, len * 16, color, kind]);
    };
    for (const [a, b, y0, y1] of pieces) {
      add(a, b, y0, y1, col);
      add(a, b, y0, Math.min(y1, 0.18), '#FFFFFF', T + 0.04, 0.02);
      if (ROOMS[w.room].kind === 3) add(a, b, y0, Math.min(y1, 1.3), '#9FD8F5', T + 0.04, 0.02);
      if (y1 >= WALL_H) add(a, b, WALL_H - 0.12, WALL_H, '#FFFFFF', T + 0.02, 0);
    }
    for (const d of w.doors) {
      add(d - DOOR_W / 2 - 0.12, d - DOOR_W / 2, 0, DOOR_H, '#FFFFFF', T + 0.06, 0.02);
      add(d + DOOR_W / 2, d + DOOR_W / 2 + 0.12, 0, DOOR_H, '#FFFFFF', T + 0.06, 0.02);
      add(d - DOOR_W / 2 - 0.12, d + DOOR_W / 2 + 0.12, DOOR_H, DOOR_H + 0.12, '#FFFFFF', T + 0.06, 0.02);
    }
    const win = WINDOWS[`${w.room}${w.side}`];
    const wins = win == null ? [] : Array.isArray(win) ? win : [win];
    for (const p of wins) {
      add(p - 1.05, p + 1.05, 1.05, 2.55, '#FFFFFF', T + 0.06, 0);
      add(p - 0.9, p + 0.9, 1.2, 2.4, '#BDE7FF', T + 0.08, 0, 'glow');
      add(p - 0.04, p + 0.04, 1.2, 2.4, '#FFFFFF', T + 0.1, 0);
      add(p - 0.9, p + 0.9, 1.76, 1.84, '#FFFFFF', T + 0.1, 0);
    }
    const g = boxesGroup(boxes, { seed: w.room * 10 + w.c, jitter: 0.015 });
    g.scale.y = w.k;
    w.group = g;
    world.wallGroups.push(g);
    world.wallParent.add(g);
  }
}

/**
 * Lowers the walls that stand between the camera and the room we look at,
 * like a doll's house, so the room is always visible.
 */
export function updateWalls(world, camPos, focus, dt, keepUp = false, inside = 0) {
  // A house with its roof on keeps its walls up (you see it from outside).
  for (const r of world.roofs || []) {
    const want = r.house === inside ? 0 : 1;
    r.k += (want - r.k) * Math.min(1, dt * 5);
    r.group.visible = r.k > 0.03;
    r.group.position.y = WALL_H + (1 - r.k) * 4;
  }
  const roofOn = (room) => (world.roofs || []).some((r) => r.house === ROOMS[room].house && r.k > 0.5);
  for (const w of world.walls) {
    if (roofOn(w.room)) {
      w.lowered = false;
      w.k += (1 - w.k) * Math.min(1, dt * 8);
      if (w.group) w.group.scale.y = w.k;
      continue;
    }
    const cam = w.axis === 'z' ? camPos.z : camPos.x;
    const f = w.axis === 'z' ? focus.z : focus.x;
    // keepUp: the kid chose "walls always up" with the 🧱 button.
    let lower = !keepUp && (cam - w.c) * (f - w.c) < 0;
    // Walls of the focused room that face the camera are lowered too, even if the camera is very high.
    w.lowered = lower;
    const target = lower ? 0.12 : 1;
    w.k += (target - w.k) * Math.min(1, dt * 8);
    if (w.group) w.group.scale.y = w.k;
  }
}

export function wallOf(world, room, side) {
  return world.walls.find((w) => w.room === room && w.side === side);
}

// ---------- The street ----------
const UB = (x, y, z, w, h, d, c, kind) => [x * 16, y * 16, z * 16, w * 16, h * 16, d * 16, c, kind];

/** Pavements, the road, lamps, hedges between the houses, and the empty lots across the road. */
function buildStreet(floor, fence, R, pick) {
  const s = ROOMS[STREET];
  const cx = (s.x0 + s.x1) / 2, w = s.x1 - s.x0;
  const z0 = s.z0;
  floor.push(UB(cx, -0.15, z0 + 1, w, 0.15, 2, '#D9D4CB'));
  floor.push(UB(cx, -0.17, z0 + 4.5, w, 0.12, 5, '#5B5F6B'));
  floor.push(UB(cx, -0.15, z0 + 8, w, 0.15, 2, '#D9D4CB'));
  for (let x = Math.ceil(s.x0); x < s.x1; x += 3) floor.push(UB(x, -0.05, z0 + 4.5, 1.4, 0.02, 0.18, '#FFFFFF'));
  floor.push(UB(cx, -0.05, z0 + 2.02, w, 0.08, 0.12, '#BDB6AA'), UB(cx, -0.05, z0 + 6.98, w, 0.08, 0.12, '#BDB6AA'));
  // Hedges along the front where there is no house or garden, and at both ends of the street.
  for (let x = Math.floor(s.x0) + 0.5; x < s.x1; x += 1) {
    if (roomAt(x, z0 - 0.5) >= 0) continue;
    fence.push(UB(x, 0, z0 - 0.25, 1.02, 0.7, 0.5, pick(['#4CB050', '#47A84B', '#52B655'])));
  }
  for (const x of [s.x0 + 0.25, s.x1 - 0.25]) for (let z = z0 + 0.5; z < s.z1; z += 1) fence.push(UB(x, 0, z, 0.5, 0.7, 1.02, '#4CB050'));
  fence.push(UB(cx, 0, s.z1 - 0.15, w, 0.5, 0.3, '#BDB6AA'));
  // Lamps.
  for (let x = Math.ceil(s.x0) + 4; x < s.x1 - 2; x += 9) {
    for (const [z, dz] of [[z0 + 0.4, 0.3], [s.z1 - 0.6, -0.3]]) {
      fence.push(UB(x, 0, z, 0.16, 3.2, 0.16, '#59606E'), UB(x, 3.2, z + dz, 0.3, 0.12, 0.7, '#59606E'), UB(x, 3.08, z + dz * 1.6, 0.36, 0.14, 0.36, '#FFF3B0', 'glow'));
    }
  }
  // Across the road: empty lots, waiting for shops and work places.
  const lots = WORLD.lots || [];
  const lotW = 10;
  let x = cx - (lots.length * (lotW + 2)) / 2 + lotW / 2;
  for (const lot of lots) {
    const lz = s.z1 + 4;
    floor.push(UB(x, -0.3, lz, lotW, 0.25, 7, '#C9B79C'));
    for (let n = 0; n < 10; n++) floor.push(UB(x - 4 + R() * 8, -0.1, lz - 3 + R() * 6, 0.4 + R() * 0.6, 0.2, 0.4 + R() * 0.5, '#B39E80'));
    for (const dx of [-3.5, -1.2, 1.2, 3.5]) fence.push(UB(x + dx, 0, s.z1 + 1, 0.4, 0.08, 0.4, '#FF8A3D'), UB(x + dx, 0.08, s.z1 + 1, 0.26, 0.5, 0.26, '#FF8A3D'), UB(x + dx, 0.3, s.z1 + 1, 0.28, 0.1, 0.28, '#FFFFFF'));
    fence.push(UB(x - 1.6, 0, lz, 0.16, 2.6, 0.16, '#8B5A2B'), UB(x + 1.6, 0, lz, 0.16, 2.6, 0.16, '#8B5A2B'), UB(x, 1.5, lz, 3.8, 1.2, 0.12, lot.color || '#FFD43B'));
    lot.at = { x, z: lz };
    x += lotW + 2;
  }
  // Trees far behind, so the world does not end at nothing.
  for (let n = 0; n < 60; n++) {
    const tx = s.x0 - 10 + R() * (w + 20);
    const tz = R() < 0.5 ? HOUSE.z0 - 6 - R() * 10 : s.z1 + 12 + R() * 10;
    const h = 1.2 + R() * 1.2;
    floor.push(UB(tx, 0, tz, 0.3, h, 0.3, '#8B5A2B'), UB(tx, h, tz, 1.6, 1.4, 1.6, pick(['#4CB050', '#3E9B45', '#5CC23A'])));
  }
}

function label(text, sub) {
  const c = document.createElement('canvas');
  const ctx = c.getContext('2d');
  const font = 'bold 44px sans-serif', font2 = 'bold 30px sans-serif';
  ctx.font = font;
  let w = ctx.measureText(text).width;
  if (sub) { ctx.font = font2; w = Math.max(w, ctx.measureText(sub).width); }
  c.width = Math.ceil(w + 48);
  c.height = sub ? 116 : 72;
  ctx.fillStyle = 'rgba(255,255,255,0.94)';
  const r = 22;
  ctx.beginPath();
  ctx.moveTo(r, 0); ctx.arcTo(c.width, 0, c.width, c.height, r); ctx.arcTo(c.width, c.height, 0, c.height, r);
  ctx.arcTo(0, c.height, 0, 0, r); ctx.arcTo(0, 0, c.width, 0, r); ctx.closePath(); ctx.fill();
  ctx.direction = 'rtl';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#3A2A4D';
  ctx.font = font;
  ctx.fillText(text, c.width / 2, sub ? 40 : c.height / 2 + 2);
  if (sub) { ctx.font = font2; ctx.fillStyle = '#7A6A8D'; ctx.fillText(sub, c.width / 2, 88); }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthWrite: false }));
  const h = sub ? 1.5 : 1.0;
  sp.scale.set((h * c.width) / c.height, h, 1);
  return sp;
}

/** Name signs: whose house is whose, and what each empty lot will be. */
function streetSigns() {
  const g = new THREE.Group();
  for (const h of HOUSES) {
    if (!h.name) continue;
    const gate = gateOf(HOUSES.indexOf(h));
    const sp = label(h.name);
    sp.position.set(gate ? gate.x : (h.x0 + h.x1) / 2, 2.6, FRONT + 0.3);
    g.add(sp);
  }
  for (const lot of WORLD.lots || []) {
    if (!lot.at) continue;
    const sp = label(lot.title || '', lot.sub || 'בקרוב 🚧');
    sp.position.set(lot.at.x, 3.4, lot.at.z);
    g.add(sp);
  }
  return g;
}
