import * as THREE from 'three';
import { boxesGroup, hashStr, rng } from './voxel.js';
import { makeCharacter, pose } from './chars.js';
import { LAYOUTS } from './world.js';

/**
 * The street: the kids' houses side by side (seen from outside), and empty lots where shops and
 * "work" buildings will stand later. Tapping a house walks your friend to its door and tells the app,
 * which then opens that house.
 *
 * Lots come from the app (setState). Each lot has a kind:
 *   home: a kid's house, drawn from their real template and wall colors.
 *   soon: a building that is not built yet (a sign + traffic cones). Later kinds: shop, work.
 * Homes stand on the north side of the road, everything else on the south side, so adding a new
 * building is only one more lot in the list.
 */

// A box in floor tiles: [x, y, z, w, h, d] (x/z = centre, y = bottom), turned into the 16-pixel boxes voxel.js uses.
const B = (x, y, z, w, h, d, c, kind) => [x * 16, y * 16, z * 16, w * 16, h * 16, d * 16, c, kind];

const ROAD = { z0: 0, z1: 4 };
const NORTH_WALK = -1.0; // where friends walk, on the pavement in front of the houses
const SOUTH_WALK = 5.0;
const WALL_H = 2.6;

export function startStreet({ renderer, scene, camera, sun }) {
  const real = window.Android;
  const call = (k, ...a) => { if (!real) { (window.__calls = window.__calls || []).push([k, ...a]); return undefined; } try { if (real[k]) return real[k](...a); } catch (e) { console.error('bridge ' + k + ': ' + e.message); } return undefined; };

  scene.background = new THREE.Color('#BFE6FF');
  scene.fog = new THREE.Fog('#BFE6FF', 50, 110);

  const overlay = document.getElementById('overlay');
  const lotParent = new THREE.Group();
  scene.add(lotParent);

  // ---------- Camera ----------
  const cam = { yaw: 0, pitch: 0.7, dist: 28, target: new THREE.Vector3(0, 0.8, -2) };
  const goal = { yaw: 0, pitch: 0.7, dist: 28, target: cam.target.clone() };
  let span = { x0: -10, x1: 10 };
  function placeCamera() {
    const cp = Math.cos(cam.pitch);
    camera.position.set(
      cam.target.x + Math.sin(cam.yaw) * cp * cam.dist,
      cam.target.y + Math.sin(cam.pitch) * cam.dist,
      cam.target.z + Math.cos(cam.yaw) * cp * cam.dist,
    );
    camera.lookAt(cam.target);
  }

  // ---------- Lots ----------
  let lots = []; // {data, x, z, side, group, door:{x,z}, x0, x1, z0, z1}
  let walker = null;
  const residents = [];
  let lastKey = '';

  function buildGround(x0, x1) {
    const g = [];
    const w = x1 - x0 + 60, cx = (x0 + x1) / 2;
    g.push(B(cx, -0.4, 2, w, 0.3, 70, '#8ED16F'));
    g.push(B(cx, -0.12, (ROAD.z0 + ROAD.z1) / 2, w, 0.12, ROAD.z1 - ROAD.z0, '#5B5F6B'));
    for (let x = Math.floor(x0 - 30); x < x1 + 30; x += 3) g.push(B(x, 0, 2, 1.4, 0.02, 0.18, '#FFFFFF'));
    g.push(B(cx, -0.1, -0.8, w, 0.18, 1.6, '#D9D4CB'));
    g.push(B(cx, -0.1, 4.8, w, 0.18, 1.6, '#D9D4CB'));
    g.push(B(cx, 0, -0.02, w, 0.1, 0.12, '#BDB6AA'));
    g.push(B(cx, 0, 4.02, w, 0.1, 0.12, '#BDB6AA'));
    // Street lamps and trees along the road.
    const R = rng(21);
    for (let x = Math.floor(x0 - 24); x < x1 + 24; x += 9) {
      for (const z of [-1.4, 5.4]) {
        g.push(B(x, 0, z, 0.16, 3.2, 0.16, '#59606E'));
        g.push(B(x, 3.2, z + (z < 0 ? 0.25 : -0.25), 0.3, 0.12, 0.7, '#59606E'));
        g.push(B(x, 3.08, z + (z < 0 ? 0.45 : -0.45), 0.36, 0.14, 0.36, '#FFF3B0', 'glow'));
      }
    }
    // Far away: rows of trees, so the street does not end at nothing.
    for (let n = 0; n < 70; n++) {
      const x = x0 - 28 + R() * (x1 - x0 + 56);
      const z = R() < 0.5 ? -15 - R() * 12 : 13 + R() * 10;
      const h = 1.2 + R() * 1.2;
      g.push(B(x, 0, z, 0.3, h, 0.3, '#8B5A2B'));
      g.push(B(x, h, z, 1.6, 1.4, 1.6, ['#4CB050', '#3E9B45', '#5CC23A'][Math.floor(R() * 3)]));
    }
    const mesh = boxesGroup(g, { seed: 4, jitter: 0.03 });
    return mesh;
  }

  /** A kid's house seen from outside: their real template, their wall colors, a roof. */
  function homeBoxes(lot) {
    const L = LAYOUTS.find((l) => l.id === lot.layout) || LAYOUTS[0];
    const rooms = L.rooms;
    const bx0 = Math.min(...rooms.map((r) => r.x0)), bx1 = Math.max(...rooms.map((r) => r.x1));
    const bz0 = Math.min(...rooms.map((r) => r.z0)), bz1 = Math.max(...rooms.map((r) => r.z1));
    const s = Math.min(0.6, 13 / (bx1 - bx0), 9.5 / (bz1 - bz0));
    const X = (x) => (x - (bx0 + bx1) / 2) * s;
    const Z = (z) => (z - bz1) * s - 2.2; // front of the plot is 2.2 tiles behind the pavement
    const out = [];
    const walls = lot.walls || [];
    const roof = lot.roof || '#E0645A';
    const houseRooms = rooms.map((r, i) => ({ ...r, i })).filter((r) => !r.garden);
    // Front garden/plot under everything.
    out.push(B(0, -0.25, (Z(bz0) + Z(bz1)) / 2 + 0.6, (bx1 - bx0) * s + 1.2, 0.22, (bz1 - bz0) * s + 1.6, '#A3DE7E'));
    for (const r of rooms) {
      const x0 = X(r.x0), x1 = X(r.x1), z0 = Z(r.z0), z1 = Z(r.z1);
      const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, w = x1 - x0, d = z1 - z0;
      if (r.garden) {
        out.push(B(cx, -0.05, cz, w, 0.08, d, '#7ED957'));
        // A low hedge around the garden and a tree in it.
        out.push(B(cx, 0, z0 + 0.12, w, 0.45, 0.24, '#4CB050'), B(cx, 0, z1 - 0.12, w, 0.45, 0.24, '#4CB050'));
        out.push(B(x0 + 0.12, 0, cz, 0.24, 0.45, d, '#4CB050'), B(x1 - 0.12, 0, cz, 0.24, 0.45, d, '#4CB050'));
        out.push(B(cx, 0, cz, 0.3, 1.5, 0.3, '#8B5A2B'), B(cx, 1.4, cz, 1.6, 1.2, 1.6, '#5CC23A'), B(cx, 2.5, cz, 1.0, 0.6, 1.0, '#6FCF4A'));
        continue;
      }
      const col = walls[r.i] || '#FFF1DC';
      out.push(B(cx, 0, cz, w, WALL_H, d, col));
      out.push(B(cx, 0, cz, w + 0.06, 0.2, d + 0.06, '#FFFFFF'));
      // Stepped roof.
      for (let k = 0; k < 4; k++) {
        const inset = k * Math.min(w, d) * 0.14;
        if (w - inset * 2 <= 0.2 || d - inset * 2 <= 0.2) break;
        out.push(B(cx, WALL_H + k * 0.32, cz, w + 0.3 - inset * 2, 0.32, d + 0.3 - inset * 2, k % 2 ? roof : shade(roof, 0.9)));
      }
      // Windows on the sides that face out (no other room right behind that wall).
      const touches = (side) => houseRooms.some((o) => o.i !== r.i && (
        side === 'S' ? o.z0 === r.z1 && o.x0 < r.x1 && o.x1 > r.x0
          : side === 'N' ? o.z1 === r.z0 && o.x0 < r.x1 && o.x1 > r.x0
            : side === 'W' ? o.x1 === r.x0 && o.z0 < r.z1 && o.z1 > r.z0
              : o.x0 === r.x1 && o.z0 < r.z1 && o.z1 > r.z0));
      if (!touches('S')) {
        for (const f of w > 3 ? [0.28, 0.72] : [0.5]) {
          out.push(B(x0 + w * f, 1.05, z1 + 0.02, 0.9, 0.85, 0.08, '#FFFFFF'), B(x0 + w * f, 1.12, z1 + 0.05, 0.74, 0.7, 0.06, '#BDE7FF', 'glow'));
        }
      }
      if (!touches('W')) out.push(B(x0 - 0.02, 1.12, cz, 0.06, 0.7, Math.min(0.8, d * 0.4), '#BDE7FF', 'glow'));
      if (!touches('E')) out.push(B(x1 + 0.02, 1.12, cz, 0.06, 0.7, Math.min(0.8, d * 0.4), '#BDE7FF', 'glow'));
    }
    // The front door: on the front room (closest to the street, then closest to the middle).
    const front = houseRooms.slice().sort((a, b) => (b.z1 - a.z1) || (Math.abs((a.x0 + a.x1) / 2 - (bx0 + bx1) / 2) - Math.abs((b.x0 + b.x1) / 2 - (bx0 + bx1) / 2)))[0];
    const dx = X((front.x0 + front.x1) / 2), dz = Z(front.z1);
    // Move windows away from the door: just draw the door on top, a little in front.
    out.push(B(dx, 0, dz + 0.07, 1.0, 1.8, 0.14, '#FFFFFF'), B(dx, 0, dz + 0.1, 0.8, 1.7, 0.14, lot.door || '#8B5A2B'), B(dx + 0.25, 0.85, dz + 0.19, 0.08, 0.08, 0.06, '#FFD43B'));
    // A path from the door to the pavement.
    for (let z = dz + 0.4; z < -0.1; z += 0.5) out.push(B(dx, -0.06, z, 0.9, 0.08, 0.4, '#E6DFD2'));
    // A mailbox with the kid's color.
    out.push(B(dx + 1.2, 0, -0.5, 0.1, 0.8, 0.1, '#FFFFFF'), B(dx + 1.2, 0.8, -0.5, 0.36, 0.26, 0.24, roof));
    return { boxes: out, door: { x: dx, z: dz + 0.5 }, w: (bx1 - bx0) * s, d: (bz1 - bz0) * s, z0: Z(bz0), top: WALL_H + 1.4 };
  }

  /** A building that is not built yet: an empty lot, a sign and some traffic cones. */
  function soonBoxes(lot) {
    // Drawn like a house: the street is at z=0 and the lot goes back to negative z.
    const out = [];
    const R = rng(hashStr(lot.id));
    out.push(B(0, -0.22, -4.4, 9, 0.2, 7, '#C9B79C'));
    for (let n = 0; n < 14; n++) out.push(B(-4 + R() * 8, -0.05, -1.8 - R() * 5, 0.4 + R() * 0.6, 0.15 + R() * 0.2, 0.4 + R() * 0.5, '#B39E80'));
    for (const x of [-3.5, -1.2, 1.2, 3.5]) out.push(B(x, 0, -1.1, 0.4, 0.08, 0.4, '#FF8A3D'), B(x, 0.08, -1.1, 0.26, 0.5, 0.26, '#FF8A3D'), B(x, 0.3, -1.1, 0.28, 0.1, 0.28, '#FFFFFF'));
    // Two posts holding a sign board.
    out.push(B(-1.6, 0, -3.6, 0.16, 2.6, 0.16, '#8B5A2B'), B(1.6, 0, -3.6, 0.16, 2.6, 0.16, '#8B5A2B'));
    out.push(B(0, 1.5, -3.6, 3.8, 1.2, 0.12, lot.color || '#FFD43B'));
    // Blocks waiting to be built with.
    out.push(B(2.8, 0, -5.4, 1, 0.5, 1, '#E2C290'), B(2.8, 0.5, -5.4, 0.8, 0.5, 0.8, '#D8B47E'), B(-2.9, 0, -5.6, 1.4, 0.4, 0.7, '#C88A54'));
    return { boxes: out, door: { x: 0, z: -0.5 }, w: 9, d: 7, z0: -7, top: 3.2 };
  }

  function shade(hex, k) {
    const c = new THREE.Color(hex);
    c.multiplyScalar(k);
    return '#' + c.getHexString();
  }

  function label(text, sub, color = '#3A2A4D') {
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
    ctx.fillStyle = color;
    ctx.font = font;
    ctx.fillText(text, c.width / 2, sub ? 40 : c.height / 2 + 2);
    if (sub) { ctx.font = font2; ctx.fillStyle = '#7A6A8D'; ctx.fillText(sub, c.width / 2, 88); }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthWrite: false, depthTest: false }));
    const h = sub ? 1.5 : 0.95;
    sp.scale.set((h * c.width) / c.height, h, 1);
    sp.renderOrder = 10;
    return sp;
  }

  function placeChar(id, x, z, rotY) {
    const ch = makeCharacter(id);
    const holder = new THREE.Group();
    holder.add(ch.root);
    holder.position.set(x, 0, z);
    holder.rotation.y = rotY;
    holder.userData = { kind: 'char', id };
    ch.root.traverse((m) => { m.userData.charId = id; });
    lotParent.add(holder);
    return { id, ...ch, holder, path: [], idle: 2 + Math.random() * 3, phase: Math.random() * 10, talk: null, talkT: 0, cheerT: 0 };
  }

  function build(state) {
    // Clear.
    for (const o of [...lotParent.children]) {
      lotParent.remove(o);
      o.traverse((m) => { if (m.geometry) m.geometry.dispose(); });
    }
    for (const c of residents) if (c.bubble) c.bubble.remove();
    if (walker && walker.bubble) walker.bubble.remove();
    residents.length = 0;
    lots = [];
    const north = (state.lots || []).filter((l) => l.kind === 'home');
    const south = (state.lots || []).filter((l) => l.kind !== 'home');
    const layoutRow = (list, side) => {
      // Measure each lot first, then put them side by side, centred on x=0.
      const made = list.map((l) => ({ data: l, m: l.kind === 'home' && !l.empty ? homeBoxes(l) : soonBoxes(l) }));
      const widths = made.map((q) => Math.max(q.m.w, 8) + 4);
      let x = -widths.reduce((a, b) => a + b, 0) / 2;
      made.forEach((q, i) => {
        const cx = x + widths[i] / 2;
        x += widths[i];
        const g = new THREE.Group();
        const mesh = boxesGroup(q.m.boxes, { seed: hashStr(q.data.id), jitter: 0.025 });
        g.add(mesh);
        // The south side is the same picture turned around, so its front faces the road too.
        if (side === 'S') { g.rotation.y = Math.PI; g.position.set(cx, 0, ROAD.z1); } else g.position.set(cx, 0, ROAD.z0);
        g.userData = { kind: 'lot', id: q.data.id };
        lotParent.add(g);
        const sign = label(q.data.title || '', q.data.sub);
        // The sign floats over the building (or in front of it on an empty lot).
        const sx = 0, sz = q.data.kind === 'home' && !q.data.empty ? q.m.z0 * 0.5 - 1 : -3.4;
        sign.position.set(sx, q.data.kind === 'home' && !q.data.empty ? q.m.top + 0.9 : 3.5, sz);
        g.add(sign);
        const dl = new THREE.Vector3(q.m.door.x, 0, q.m.door.z).applyMatrix4(new THREE.Matrix4().makeRotationY(g.rotation.y)).add(g.position);
        const half = widths[i] / 2;
        lots.push({ data: q.data, x: cx, side, group: g, door: { x: dl.x, z: dl.z }, x0: cx - half, x1: cx + half,
          z0: side === 'N' ? ROAD.z0 - 14 : ROAD.z1, z1: side === 'N' ? ROAD.z0 : ROAD.z1 + 14 });
        // The kid who lives here waves from the front yard.
        if (q.data.kind === 'home' && q.data.resident && !q.data.mine) {
          residents.push(placeChar(q.data.resident, dl.x + 1.6, -1.75, 0.2));
        }
      });
    };
    layoutRow(north, 'N');
    layoutRow(south, 'S');
    const all = lots.map((l) => [l.x0, l.x1]).flat();
    span = { x0: Math.min(-6, ...all), x1: Math.max(6, ...all) };
    lotParent.add(buildGround(span.x0, span.x1));

    const mine = lots.find((l) => l.data.mine);
    if (state.walker) {
      const at = mine ? { x: mine.door.x + 0.8, z: NORTH_WALK } : { x: 0, z: NORTH_WALK };
      const keep = walker && walker.id === state.walker ? walker.holder.position.clone() : null;
      walker = placeChar(state.walker, keep ? keep.x : at.x, keep ? keep.z : at.z, 0);
    } else walker = null;
    if (!lastKey && mine) {
      goal.target.set(mine.x + (lots.length > 1 ? 5 : 0), 0.8, -2);
      cam.target.copy(goal.target);
    }
    const S = Math.max(30, (span.x1 - span.x0) / 2 + 8);
    sun.position.set(8, 30, 18);
    sun.target.position.set(0, 0, 0);
    sun.shadow.camera.left = -S; sun.shadow.camera.right = S;
    sun.shadow.camera.top = S; sun.shadow.camera.bottom = -S;
    sun.shadow.camera.near = 5; sun.shadow.camera.far = 90;
    sun.shadow.camera.updateProjectionMatrix();
  }

  // ---------- Walking to a building ----------
  let heading = null; // the lot the friend is walking to
  function walkTo(lot) {
    if (!walker) { arrive(lot); return; }
    const p = walker.holder.position;
    const walkZ = lot.side === 'N' ? NORTH_WALK : SOUTH_WALK;
    const pts = [];
    const onSide = (p.z < 2) === (lot.side === 'N');
    if (!onSide) pts.push(new THREE.Vector3(p.x, 0, walkZ));
    pts.push(new THREE.Vector3(lot.door.x, 0, walkZ));
    pts.push(new THREE.Vector3(lot.door.x, 0, lot.door.z));
    walker.path = pts;
    heading = lot;
    goal.target.set(lot.door.x, 0.8, (lot.door.z + walkZ) / 2 + 0.5);
  }
  function arrive(lot) {
    heading = null;
    const d = lot.data;
    if (d.kind === 'home' && !d.empty && !d.loading) {
      call('onLot', d.id);
    } else if (walker) {
      say(walker, d.soon || d.sub || 'בקרוב! 🚧');
    } else call('onLot', d.id);
  }

  function say(c, text) {
    c.talk = text;
    c.talkT = 3.2;
    c.cheerT = 1.4;
  }

  function bubbleFor(c, text) {
    if (!c.bubble) {
      c.bubble = document.createElement('div');
      c.bubble.className = 'bubble';
      overlay.appendChild(c.bubble);
    }
    if (c.bubble.textContent !== text) c.bubble.textContent = text;
    const p = c.holder.position.clone();
    p.y += 1.95;
    p.project(camera);
    const x = (p.x * 0.5 + 0.5) * window.innerWidth;
    const y = (-p.y * 0.5 + 0.5) * window.innerHeight;
    c.bubble.style.display = p.z < 1 ? 'block' : 'none';
    c.bubble.style.left = Math.round(Math.min(window.innerWidth - 90, Math.max(90, x))) + 'px';
    c.bubble.style.top = Math.round(Math.max(30, y)) + 'px';
  }

  // ---------- Touch: slide along the street, pinch to zoom, tap a building ----------
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const floorPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const pointers = new Map();
  let gesture = null;
  const el = renderer.domElement;
  function setNdc(x, y) {
    const rect = el.getBoundingClientRect();
    ndc.set(((x - rect.left) / rect.width) * 2 - 1, -((y - rect.top) / rect.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
  }
  function lotAt(x, y) {
    setNdc(x, y);
    const targets = lots.map((l) => l.group);
    const chars = [walker, ...residents].filter(Boolean).map((c) => c.holder);
    const hits = ray.intersectObjects([...chars, ...targets], true);
    for (const h of hits) {
      let o = h.object;
      while (o && !o.userData.kind) o = o.parent;
      if (!o) continue;
      if (o.userData.kind === 'char') return { char: o.userData.id };
      if (o.userData.kind === 'lot') return { lot: lots.find((l) => l.data.id === o.userData.id) };
    }
    const p = new THREE.Vector3();
    if (!ray.ray.intersectPlane(floorPlane, p)) return null;
    const lot = lots.find((l) => p.x >= l.x0 && p.x < l.x1 && p.z >= l.z0 && p.z < l.z1);
    return lot ? { lot } : { floor: p };
  }
  el.addEventListener('pointerdown', (e) => {
    el.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      gesture = { type: 'pinch', d: Math.hypot(a.x - b.x, a.y - b.y), dist: goal.dist };
      return;
    }
    gesture = { type: 'press', x0: e.clientX, y0: e.clientY, moved: false };
  });
  el.addEventListener('pointermove', (e) => {
    if (!pointers.has(e.pointerId)) return;
    const prev = pointers.get(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (!gesture) return;
    if (gesture.type === 'pinch' && pointers.size >= 2) {
      const [a, b] = [...pointers.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      goal.dist = Math.min(40, Math.max(7, (gesture.dist * gesture.d) / Math.max(d, 1)));
      return;
    }
    if (gesture.type !== 'press' && gesture.type !== 'slide') return;
    if (gesture.type === 'press') {
      if (Math.hypot(e.clientX - gesture.x0, e.clientY - gesture.y0) < 10) return;
      gesture.type = 'slide';
    }
    // Sideways: walk along the street. Up/down: look from higher or lower.
    const k = cam.dist * 0.0022;
    goal.target.x = Math.min(span.x1, Math.max(span.x0, goal.target.x - (e.clientX - prev.x) * k));
    goal.pitch = Math.min(1.35, Math.max(0.3, goal.pitch + (e.clientY - prev.y) * 0.005));
    cam.target.x = goal.target.x;
    cam.pitch = goal.pitch;
  });
  const up = (e) => {
    pointers.delete(e.pointerId);
    if (!gesture) return;
    if (gesture.type === 'pinch') { if (pointers.size === 0) gesture = null; return; }
    if (gesture.type === 'press') onTap(e.clientX, e.clientY);
    gesture = null;
  };
  el.addEventListener('pointerup', up);
  el.addEventListener('pointercancel', up);
  el.addEventListener('wheel', (e) => { e.preventDefault(); goal.dist = Math.min(40, Math.max(7, goal.dist * (e.deltaY > 0 ? 1.1 : 0.9))); }, { passive: false });

  const HELLO = ['היי! 👋', 'לאן הולכים? 🙂', 'איזה רחוב יפה!', 'בואו נבקר מישהו! 🏠'];
  function onTap(x, y) {
    const h = lotAt(x, y);
    if (!h) return;
    if (h.char) {
      const c = [walker, ...residents].find((q) => q && q.id === h.char);
      if (c) say(c, c === walker ? HELLO[Math.floor(Math.random() * HELLO.length)] : (c.hello || 'שלום! 👋'));
      return;
    }
    if (h.lot) {
      // Tapping the same building again while walking there: go in right away.
      if (heading === h.lot) { if (walker) walker.path = []; arrive(h.lot); return; }
      walkTo(h.lot);
      return;
    }
    if (h.floor && walker) {
      const z = h.floor.z < 2 ? NORTH_WALK : SOUTH_WALK;
      const p = walker.holder.position;
      walker.path = (p.z < 2) === (z === NORTH_WALK) ? [new THREE.Vector3(h.floor.x, 0, z)] : [new THREE.Vector3(p.x, 0, z), new THREE.Vector3(h.floor.x, 0, z)];
      heading = null;
    }
  }

  // ---------- Buttons ----------
  const btn = (text, title, fn) => {
    const b = document.createElement('button');
    b.textContent = text;
    b.title = title;
    b.addEventListener('click', (e) => { e.stopPropagation(); fn(); });
    document.getElementById('buttons').appendChild(b);
  };
  btn('➕', 'zoom in', () => { goal.dist = Math.max(7, goal.dist * 0.78); });
  btn('➖', 'zoom out', () => { goal.dist = Math.min(40, goal.dist * 1.28); });

  // ---------- Animation ----------
  const clock = new THREE.Clock();
  let t = 0;
  function step(c, dt, speed) {
    if (!c.path.length) return 0;
    const tgt = c.path[0];
    const d = new THREE.Vector3().subVectors(tgt, c.holder.position).setY(0);
    const len = d.length();
    const s = speed * dt;
    if (len <= s) {
      c.holder.position.copy(tgt);
      c.path.shift();
      if (!c.path.length && c === walker && heading) arrive(heading);
      return 1;
    }
    d.normalize();
    c.holder.position.addScaledVector(d, s);
    let diff = Math.atan2(d.x, d.z) - c.holder.rotation.y;
    diff = Math.atan2(Math.sin(diff), Math.cos(diff));
    c.holder.rotation.y += diff * Math.min(1, dt * 10);
    return 1;
  }
  function animate(c, dt, walking) {
    if (c.talkT > 0) c.talkT -= dt;
    if (c.cheerT > 0) c.cheerT -= dt;
    const cheer = c.cheerT > 0 ? 1 : 0;
    c.setMood(cheer ? 'cheer' : 'happy');
    pose(c, t + c.phase, { walking, cheer });
    if (c.talkT > 0) bubbleFor(c, c.talk);
    else if (c.bubble) c.bubble.style.display = 'none';
  }
  function frame() {
    const dt = Math.min(0.05, clock.getDelta());
    t += dt;
    const k = Math.min(1, dt * 5);
    cam.yaw += (goal.yaw - cam.yaw) * k;
    cam.pitch += (goal.pitch - cam.pitch) * k;
    cam.dist += (goal.dist - cam.dist) * k;
    cam.target.lerp(goal.target, k);
    placeCamera();
    if (walker) {
      const w = step(walker, dt, 7);
      if (!w && !heading) {
        // Waiting on the pavement: look at the camera now and then.
        walker.idle -= dt;
        if (walker.idle <= 0) { walker.idle = 3 + Math.random() * 4; walker.look = true; }
        if (walker.look) {
          const want = Math.atan2(camera.position.x - walker.holder.position.x, camera.position.z - walker.holder.position.z);
          let diff = want - walker.holder.rotation.y;
          diff = Math.atan2(Math.sin(diff), Math.cos(diff));
          walker.holder.rotation.y += diff * Math.min(1, dt * 4);
          if (Math.abs(diff) < 0.05) walker.look = false;
        }
      } else if (w && heading) {
        // The camera follows the walk.
        goal.target.x = walker.holder.position.x;
      }
      animate(walker, dt, w);
    }
    for (const c of residents) {
      // The neighbour's friend strolls around their front yard.
      let w = step(c, dt, 1.4);
      if (!w) {
        c.idle -= dt;
        if (c.idle <= 0) {
          c.idle = 2 + Math.random() * 4;
          const home = c.home || (c.home = c.holder.position.clone());
          c.path = [new THREE.Vector3(home.x - 1.2 + Math.random() * 2.4, 0, home.z - 0.3 + Math.random() * 0.6)];
        }
      }
      animate(c, dt, w);
    }
    renderer.render(scene, camera);
  }
  let errs = 0;
  function tick() {
    try { frame(); } catch (e) { if (++errs === 1 && window.houseError) window.houseError(e && e.message ? e.message : String(e)); }
    requestAnimationFrame(tick);
  }

  const street = {
    setState(json) {
      try {
        const s = typeof json === 'string' ? JSON.parse(json) : json;
        const key = JSON.stringify(s);
        if (key === lastKey) return;
        build(s);
        lastKey = key;
        const byId = {};
        (s.lots || []).forEach((l) => { byId[l.id] = l; });
        residents.forEach((c) => { const l = (s.lots || []).find((q) => q.resident === c.id); if (l && l.hello) c.hello = l.hello; });
      } catch (e) {
        if (window.houseError) window.houseError(e && e.message ? e.message : String(e));
      }
    },
    say(text) { if (walker) say(walker, text); },
    debug: () => ({ lots: lots.map((l) => ({ id: l.data.id, x: l.x, side: l.side, door: l.door })), walker: walker && { x: walker.holder.position.x, z: walker.holder.position.z, path: walker.path.length }, heading: heading && heading.data.id }),
  };
  window.street = street;

  if (!real) {
    // Plain browser: a demo street.
    const p = new URLSearchParams(location.search);
    street.setState({
      walker: p.get('walker') || 'boni',
      lots: [
        { id: 'shahar', kind: 'home', mine: true, title: 'הבית של שחר', layout: p.get('l1') || 'classic', roof: '#F27BA8', walls: ['#FFD1E3', '#FFF1DC', '#CFF5E1', '#CDEBFF', '#FFF1DC'] },
        p.get('other') === 'empty'
          ? { id: 'tomer', kind: 'home', empty: true, title: 'הבית של תומר', sub: 'עוד לא נטען' }
          : { id: 'tomer', kind: 'home', title: 'הבית של תומר', layout: p.get('l2') || 'long', roof: '#4A90D9', resident: 'astro', walls: ['#CDEBFF', '#FFF1DC', '#FFE9A8', '#CDEBFF', '#FFF1DC'] },
        { id: 'shop_furniture', kind: 'soon', title: '🛋️ חנות רהיטים', sub: 'בקרוב 🚧', color: '#FFB86B' },
        { id: 'shop_toys', kind: 'soon', title: '🧸 חנות צעצועים', sub: 'בקרוב 🚧', color: '#FF8FB1' },
        { id: 'work_english', kind: 'soon', title: '🔤 בית ספר לאנגלית', sub: 'בקרוב 🚧', color: '#8EC5FF' },
      ],
    });
  }
  placeCamera();
  tick();
  call('onReady');
}
