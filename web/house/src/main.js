import * as THREE from 'three';
import { boxesGroup, boxesBounds, hashStr, rng } from './voxel.js';
import { ITEM_MODELS, ITEM_META, SEATS } from './items.js';
import { makeCharacter, pose, CHAR_IDS } from './chars.js';
import { ROOMS, HOUSE, HOME, HOUSES, STREET, TOWN, OFFICE, SHOP, isShop, houseOf, HOUSE_CENTER, LAYOUT, LAYOUTS, DOORS, buildWorld, updateWalls, roomAt, roomCenter, surfaceAt, snapToWall, wallOf, giftSpot, SURFACES, doorSpot } from './world.js';
import { makeBlocker, findPath, BODY } from './nav.js';
import { createTraffic } from './town.js';
import { TUNES, wakeAudio, makePlayer } from './piano.js';

const params = new URLSearchParams(location.search);
const thumb = params.get('thumb');

// The app (Kotlin) listens on window.Android. In a plain browser we fake it, for testing.
const realBridge = window.Android;
const fake = {
  onReady() {},
  onMoved(id, gx, gz, rot, room) { console.log('moved', id, gx, gz, rot, room); },
  onStore(id) { console.log('store', id); demoState.items = demoState.items.map((it) => (it.id === id ? { ...it, inRoom: false } : it)); house.setState(JSON.stringify(demoState)); },
  onTapBuddy(id) { house.say(id, 'שלום! אני ' + id); },
  onFocus(room) { console.log('focus', room); },
  onAtShop(id, self) { console.log('at shop', id, self); },
  onShop(id, what) { console.log('shop', id, what); },
  onGoods(id, shop, what) { console.log('goods', id, shop, what); },
  onAte(id) { console.log('ate', id); },
  onBuddyRoom(id, room) { console.log('buddy room', id, room); },
  onHungryNo(id) { house.sayEn(id, id, "No! I'm hungry! Take me to the grocery store! 😤"); },
  onWork(id, what) {
    console.log('work', id, what);
    if (what === 'boss') setTimeout(() => house.bossSays('בוקר טוב! היום מתכוננים למבחן במדעים 🔬 לך למשרד שלך', 'desk', id), 300);
    if (what === 'boss-out') setTimeout(() => house.bossSays('להתראות! 👋', '', id), 300);
  },
};
// Every call to the app is wrapped, so a problem there can never stop the house from drawing.
const bridge = {};
for (const k of Object.keys(fake)) {
  bridge[k] = (...a) => {
    try { return realBridge ? realBridge[k](...a) : fake[k](...a); } catch (e) { console.error('bridge ' + k + ': ' + e.message); }
  };
}

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: !!thumb, preserveDrawingBuffer: !!thumb });
} catch (e) {
  // Very old phones: try once more without the extras.
  renderer = new THREE.WebGLRenderer({ antialias: false });
}
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(42, 1, 0.3, 600);

scene.add(new THREE.HemisphereLight(0xffffff, 0xc9a37a, 1.5));
const sun = new THREE.DirectionalLight(0xffffff, 1.9);
sun.castShadow = true;
sun.shadow.mapSize.set(thumb ? 1024 : 2048, thumb ? 1024 : 2048);
sun.shadow.bias = -0.0008;
sun.shadow.normalBias = 0.02;
scene.add(sun, sun.target);

function resize() {
  const w = window.innerWidth || document.documentElement.clientWidth || 1;
  const h = window.innerHeight || document.documentElement.clientHeight || 1;
  renderer.setSize(w, h, false);
  renderer.domElement.style.width = w + 'px';
  renderer.domElement.style.height = h + 'px';
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);
resize();

// ---------- Item models ----------

const itemCache = {};
function itemBoxes(id) {
  if (!itemCache[id]) {
    const fn = ITEM_MODELS[id];
    const boxes = fn ? fn() : [[0, 0, 0, 8, 8, 8, '#FF5C9A']];
    itemCache[id] = { boxes, bounds: boxesBounds(boxes) };
  }
  return itemCache[id];
}
const BALL_R = 4 / 16;
/** Which model an item uses. A second table bought in the shop is "table~2", drawn like "table". */
const mid = (d) => d.model || d.id;
function makeItem(model, id = model) {
  const { boxes, bounds } = itemBoxes(model);
  const g = boxesGroup(boxes, { seed: hashStr(model) });
  const holder = new THREE.Group();
  if (model === 'ball') {
    // The ball turns around its middle when it rolls.
    const spin = new THREE.Group();
    spin.position.y = BALL_R;
    g.position.y = -BALL_R;
    spin.add(g);
    holder.add(spin);
    holder.userData.spin = spin;
  } else holder.add(g);
  Object.assign(holder.userData, { kind: 'item', id, bounds });
  return holder;
}

// ---------- Thumbnail mode: one model on a clear background, for the shop pictures ----------

if (thumb) {
  const [kind, id] = thumb.split(':');
  let obj, size;
  if (kind === 'item') {
    obj = makeItem(id);
    const b = itemCache[id].bounds;
    const meta = ITEM_META[id] || {};
    size = { w: b.w / 16, h: b.h / 16, d: b.d / 16, cy: meta.wall || meta.fly ? 0 : b.h / 32 };
    if (meta.wall || meta.fly) {
      let y0 = Infinity, y1 = -Infinity;
      itemCache[id].boxes.forEach((bx) => { y0 = Math.min(y0, bx[1]); y1 = Math.max(y1, bx[1] + bx[4]); });
      size.cy = (y0 + y1) / 32;
      size.h = (y1 - y0) / 16;
    }
  } else {
    const c = makeCharacter(id);
    const mood = params.get('mood') || 'happy';
    c.setMood(mood);
    pose(c, 0.13, { cheer: mood === 'cheer' ? 1 : 0, sleepy: mood === 'sleepy' ? 1 : 0 });
    c.root.position.y = 0;
    obj = new THREE.Group();
    obj.add(c.root);
    if (mood === 'sleepy') {
      const zm = new THREE.SpriteMaterial({ map: zTexture(), transparent: true, depthWrite: false });
      [[0.45, 1.65, 0.22], [0.62, 1.88, 0.3]].forEach(([x, y, sc]) => {
        const z = new THREE.Sprite(zm);
        z.position.set(x, y, 0.2);
        z.scale.setScalar(sc);
        obj.add(z);
      });
    }
    size = { w: 1.0, h: 1.55, d: 0.7, cy: 0.82 };
    if (id === 'wizard_b' || id === 'wizard_g') size = { w: 1.0, h: 1.85, d: 0.7, cy: 0.95 };
    if (id === 'kangi' || id === 'roni' || id === 'boni' || id === 'bobi') size.h = 1.75, size.cy = 0.9;
  }
  scene.add(obj);
  const yaw = kind === 'item' ? ((ITEM_META[id] || {}).wall ? 0.35 : 0.55) : 0.38;
  const pitch = kind === 'item' ? 0.42 : 0.18;
  const r = Math.max(size.w, size.h, size.d) * 1.25 + 0.2;
  const dist = r / Math.tan((camera.fov * Math.PI) / 360) * 0.62;
  const target = new THREE.Vector3(0, size.cy, 0);
  camera.position.set(Math.sin(yaw) * Math.cos(pitch) * dist, size.cy + Math.sin(pitch) * dist, Math.cos(yaw) * Math.cos(pitch) * dist);
  camera.lookAt(target);
  sun.position.set(3, 8, 6);
  sun.shadow.camera.left = sun.shadow.camera.bottom = -3;
  sun.shadow.camera.right = sun.shadow.camera.top = 3;
  sun.shadow.camera.updateProjectionMatrix();
  renderer.setClearColor(0x000000, 0);
  renderer.render(scene, camera);
  window.__thumbDone = true;
} else {
  try {
    startHouse();
    const m = document.getElementById('msg');
    if (m) m.style.display = 'none';
  } catch (e) {
    if (window.houseError) window.houseError(e && e.message ? e.message : String(e));
    throw e;
  }
}
// The page can start before the app has given it its size: check again for a moment.
let sizeChecks = 0;
const sizeTimer = setInterval(() => { resize(); if (++sizeChecks > 20) clearInterval(sizeTimer); }, 250);

// ---------- The house ----------

let house;
let demoState;

function startHouse() {
  scene.background = new THREE.Color('#BFE6FF');
  scene.fog = new THREE.Fog('#BFE6FF', 45, 90);
  const world = buildWorld(scene);
  const HC = HOUSE_CENTER;
  const span = Math.max(HOME.x1 - HOME.x0, HOME.z1 - HOME.z0);
  const sh = Math.max(18, span * 0.75 + 2);
  // The sun (and its shadows) follow what you look at, so a long street keeps sharp shadows.
  const sunAt = (x, z) => { sun.position.set(x + 8, 30, z + 14); sun.target.position.set(x, 0, z); };
  sunAt(HC.x, HC.z);
  sun.shadow.camera.left = -sh; sun.shadow.camera.right = sh;
  sun.shadow.camera.top = sh; sun.shadow.camera.bottom = -sh;
  sun.shadow.camera.near = 5; sun.shadow.camera.far = 80;
  sun.shadow.camera.updateProjectionMatrix();

  const overlay = document.getElementById('overlay');

  // Camera: turns around a point we look at.
  const cam = { yaw: 0.55, pitch: 0.9, dist: 13, target: roomCenter(0).setY(0.6) };
  const goal = { yaw: cam.yaw, pitch: cam.pitch, dist: cam.dist, target: cam.target.clone() };
  let focusRoom = 0;
  let follow = null; // a friend the camera follows while it walks somewhere
  const traffic = createTraffic(scene);
  // The grocery store in the town (you walk in): a friend shopping alone goes straight to the register.
  const STORE = STREET >= 0 && TOWN.store ? TOWN.store : null;
  const GROCERY = STORE ? { x: STORE.pay.x, z: STORE.pay.z, door: { x: STORE.cashier.x, z: STORE.cashier.z } } : null;
  const inStore = (c) => STORE && houseOf(roomAt(c.holder.position.x, c.holder.position.z)) === SHOP;
  // The shops for things for the house (furniture, decor, toys, garden): which one a friend is in.
  const GOODS = STREET >= 0 ? TOWN.goods : [];
  const goodsAt = (c) => GOODS.find((g) => g.house === houseOf(roomAt(c.holder.position.x, c.holder.position.z))) || null;
  const goodsOf = (key) => GOODS.find((g) => g.key === key) || null;
  // The office building (work = practice): its rooms, the boss, the kid's own desk.
  const OFF = STREET >= 0 && TOWN.office ? TOWN.office : null;
  // Zoomed all the way out you see the whole town.
  const MAX_DIST = Math.max(34, Math.max(HOUSE.x1 - HOUSE.x0, HOUSE.z1 - HOUSE.z0) * 1.05);
  let overview = false;

  function placeCamera() {
    const cp = Math.cos(cam.pitch);
    camera.position.set(
      cam.target.x + Math.sin(cam.yaw) * cp * cam.dist,
      cam.target.y + Math.sin(cam.pitch) * cam.dist,
      cam.target.z + Math.cos(cam.yaw) * cp * cam.dist,
    );
    camera.lookAt(cam.target);
  }

  function focusOn(room, instant) {
    focusRoom = room;
    overview = false;
    goal.target.copy(roomCenter(room)).setY(0.6);
    goal.dist = ROOMS[room].street ? 20 : ROOMS[room].garden ? 17 : 12.5;
    if (instant) { cam.target.copy(goal.target); cam.dist = goal.dist; }
  }

  // ---------- Items ----------
  const items = new Map(); // id -> {obj, data}
  const itemParent = new THREE.Group();
  scene.add(itemParent);

  function defaultSpot(it) {
    // Where an item stood in the old flat picture of the room, turned into a spot in the 3D room.
    const r = ROOMS[it.room] || ROOMS[0];
    const meta = ITEM_META[mid(it)] || {};
    const first = HOUSES[houseOf(it.room)] ? HOUSES[houseOf(it.room)].first : 0;
    const gift = it.id.replace(/^o:/, '') === mid(it) && giftSpot(mid(it), first);
    if (gift && roomAt(gift.x, gift.z) === it.room) return gift;
    const fx = Math.min(1, Math.max(0, (it.x || 0) / 0.85));
    const fy = Math.min(1, Math.max(0, (it.y || 0) / 0.85));
    const R = rng(hashStr(it.id));
    const small = meta.small && SURFACES_IN(it.room);
    if (small) {
      const s = SURFACES_IN(it.room);
      return { x: s.x0 + 0.3 + R() * (s.x1 - s.x0 - 0.6), z: s.z0 + 0.3 + R() * (s.z1 - s.z0 - 0.6) };
    }
    if (meta.wall && !r.garden) return { x: r.x0 + 1 + fx * 6, z: r.z0 + 0.2 };
    const x = r.x0 + 1 + fx * (r.x1 - r.x0 - 2);
    const z = r.z0 + 1.3 + Math.max(0, (fy - 0.4) / 0.6) * (r.z1 - r.z0 - 2.3);
    return { x, z };
  }
  const SURFACES_IN = (room) => SURFACES.find((s) => s.room === room);

  function itemHalf(id, rot) {
    const b = itemCache[id] ? itemCache[id].bounds : itemBoxes(id).bounds;
    const hw = b.w / 32, hd = b.d / 32;
    return rot % 2 ? { hx: hd, hz: hw } : { hx: hw, hz: hd };
  }

  function layoutItem(rec) {
    const { obj, data } = rec;
    const meta = ITEM_META[mid(data)] || {};
    let x = data.gx, z = data.gz;
    if (x == null || z == null || isNaN(x) || isNaN(z)) {
      const s = defaultSpot(data);
      x = s.x; z = s.z;
    }
    let room = roomAt(x, z);
    if (room < 0) room = data.room || 0;
    rec.room = room;
    const r = ROOMS[room];
    if (meta.wall && !r.garden) {
      const s = snapToWall(room, x, z);
      obj.position.set(s.x, 1.85, s.z);
      obj.rotation.y = s.rotY;
      rec.wall = wallOf(world, room, s.side);
      rec.x = s.x; rec.z = s.z;
    } else {
      const { hx, hz } = itemHalf(mid(data), data.rot || 0);
      x = Math.min(r.x1 - hx - 0.17, Math.max(r.x0 + hx + 0.17, x));
      z = Math.min(r.z1 - hz - 0.17, Math.max(r.z0 + hz + 0.17, z));
      if (r.x1 - r.x0 < hx * 2 + 0.34) x = (r.x0 + r.x1) / 2;
      // Nothing may stand in front of the garden gate, or nobody could get out to the street.
      const gate = r.garden && !meta.fly ? DOORS.find((d) => d.gate && d.a === room) : null;
      if (gate && Math.abs(x - gate.p) < hx + 1.0 && z + hz > gate.c - 1.4) z = gate.c - 1.4 - hz;
      const y = meta.fly || meta.wall ? 1.7 : meta.small ? surfaceAt(x, z) : 0;
      obj.position.set(x, y, z);
      obj.rotation.y = ((data.rot || 0) * Math.PI) / 2;
      rec.wall = null;
      rec.x = x; rec.z = z; rec.baseY = y;
    }
  }

  /** Tables and counters first: the small items on them need to know where their tops are. */
  const isSurface = (d) => !!(ITEM_META[mid(d)] || {}).surface;
  function refreshSurfaces() {
    SURFACES.length = 0;
    for (const rec of items.values()) {
      const meta = ITEM_META[mid(rec.data)] || {};
      if (!meta.surface || rec.wall) continue;
      const { hx, hz } = itemHalf(mid(rec.data), rec.data.rot || 0);
      SURFACES.push({ id: rec.data.id, room: rec.room, x0: rec.x - hx, x1: rec.x + hx, z0: rec.z - hz, z1: rec.z + hz, y: meta.surface });
    }
  }
  /** The small items standing on a table right now, so they move and turn with it. */
  function itemsOn(rec) {
    const s = SURFACES.find((q) => q.id === rec.data.id);
    if (!s) return [];
    const out = [];
    for (const o of items.values()) {
      const meta = ITEM_META[mid(o.data)] || {};
      if (o === rec || !meta.small || !(o.baseY > 0)) continue;
      if (o.x > s.x0 && o.x < s.x1 && o.z > s.z0 && o.z < s.z1) out.push({ rec: o, dx: o.x - rec.x, dz: o.z - rec.z });
    }
    return out;
  }
  function relayoutSmall() {
    for (const rec of items.values()) {
      const meta = ITEM_META[mid(rec.data)] || {};
      if (meta.small && !(dragging && dragging.rec === rec)) layoutItem(rec);
    }
  }

  function syncItems(list) {
    const keep = new Set();
    const ordered = list.filter((it) => isSurface(it)).concat(list.filter((it) => !isSurface(it)));
    let surfacesDone = false;
    for (const it of ordered) {
      if (!it.inRoom) continue;
      if (!surfacesDone && !isSurface(it)) { refreshSurfaces(); surfacesDone = true; }
      keep.add(it.id);
      let rec = items.get(it.id);
      if (!rec) {
        const obj = makeItem(mid(it), it.id);
        itemParent.add(obj);
        rec = { obj, data: it };
        items.set(it.id, rec);
      }
      if ((dragging && dragging.rec === rec) || rolling.has(rec)) continue;
      // Someone else's things only move here (a kicked ball), never from the app: keep where they are.
      if (it.locked && rec.data.locked && rec.x != null) continue;
      rec.data = it;
      layoutItem(rec);
    }
    for (const [id, rec] of items) {
      if (!keep.has(id)) {
        itemParent.remove(rec.obj);
        items.delete(id);
      }
    }
    refreshSurfaces();
  }

  // ---------- Characters ----------
  const chars = new Map(); // id -> character state
  const charParent = new THREE.Group();
  scene.add(charParent);
  let asleepAll = false;
  let sleepLine = '';

  function randomSpotIn(room, R = Math.random) {
    const r = ROOMS[room];
    return new THREE.Vector3(r.x0 + 1.2 + R() * (r.x1 - r.x0 - 2.4), 0, r.z0 + 1.6 + R() * (r.z1 - r.z0 - 2.8));
  }

  /** The way from one point to another, through the doors. */
  function pathTo(from, toRoom, to) {
    const fromRoom = roomAt(from.x, from.z);
    const pts = [];
    if (fromRoom >= 0 && fromRoom !== toRoom) {
      // Breadth-first search over the rooms.
      const prev = { [fromRoom]: null };
      const q = [fromRoom];
      while (q.length) {
        const cur = q.shift();
        if (cur === toRoom) break;
        for (const d of DOORS) {
          const nxt = d.a === cur ? d.b : d.b === cur ? d.a : -1;
          if (nxt >= 0 && !(nxt in prev)) { prev[nxt] = { room: cur, door: d }; q.push(nxt); }
        }
      }
      const doors = [];
      let cur = toRoom;
      while (prev[cur]) { doors.unshift({ door: prev[cur].door, from: prev[cur].room, to: cur }); cur = prev[cur].room; }
      for (const { door, from: a, to: b } of doors) {
        const ca = roomCenter(a), cb = roomCenter(b);
        const p = door.axis === 'z' ? new THREE.Vector3(door.p, 0, door.c) : new THREE.Vector3(door.c, 0, door.p);
        const dirA = door.axis === 'z' ? Math.sign(ca.z - door.c) : Math.sign(ca.x - door.c);
        const dirB = -dirA;
        const off = (v, s) => (door.axis === 'z' ? new THREE.Vector3(p.x, 0, p.z + s * v) : new THREE.Vector3(p.x + s * v, 0, p.z));
        pts.push(off(0.8, dirA), p.clone(), off(0.8, dirB));
      }
    }
    pts.push(to);
    return pts;
  }

  function syncChars(list) {
    const keep = new Set();
    list.forEach((b, i) => {
      keep.add(b.id);
      let c = chars.get(b.id);
      // A town person who has to change looks (the kid now owns a friend that looks like them): made again.
      if (c && b.town && c.model !== (b.model || b.id)) {
        if (selected === c.id) select(null);
        charParent.remove(c.holder);
        if (c.bubble) c.bubble.remove();
        chars.delete(b.id);
        c = null;
      }
      if (!c) {
        const ch = makeCharacter(b.model || b.id);
        const holder = new THREE.Group();
        holder.add(ch.root);
        holder.userData = { kind: 'char', id: b.id };
        ch.root.traverse((m) => { m.userData.charId = b.id; });
        charParent.add(holder);
        const start = b.spot ? new THREE.Vector3(b.spot.x, 0, b.spot.z) : b.main ? roomCenter(b.room).add(new THREE.Vector3(0.6, 0, 1.2)) : randomSpotIn(b.room, rng(hashStr(b.id)));
        holder.position.copy(start);
        holder.rotation.y = b.yaw != null ? b.yaw : 0.3;
        c = { id: b.id, model: b.model || b.id, ...ch, holder, room: b.room, path: [], idle: 1 + Math.random() * 3, talk: null, talkT: 0, awake: false, cheerT: 0, phase: Math.random() * 10 };
        chars.set(b.id, c);
        // A friend that starts on top of something steps aside.
        const free = b.spot ? null : freeSpotNear(c, start.x, start.z);
        if (free) holder.position.set(free.x, 0, free.z);
        // People of the office: the boss stays at the reception desk, the others sit at their computers.
        if (b.still) c.stayT = Infinity;
        if (b.chair) { c.worker = true; c.stayT = Infinity; seatNow(c, b.chair); }
        // Back from practice at the office computer: still sitting at the desk.
        if (b.desk && OFF && seatNow(c, OFF.chair)) { c.atDesk = true; c.fromDesk = true; focusOn(OFF.mine, true); }
      }
      c.main = b.main;
      c.index = i;
      // Hunger (from the app): 0 fine, 1 hungry, 2 very hungry (won't do what you ask), 3 goes shopping alone.
      c.hunger = b.hunger || 0;
      // Another kid's friends: you can talk to them, but not walk them around.
      c.guest = !!b.locked;
      if (b.town) { c.town = true; c.awake = true; }
      if (c.room !== b.room) {
        // The app moved this friend to another room (the first friend follows the room you look at).
        c.room = b.room;
        const here = roomAt(c.holder.position.x, c.holder.position.z);
        // A friend the kid just walked somewhere (or is walking now) stays put.
        const busy = (!b.main && (selected === c.id || c.stayT > 0)) || !!c.carrying;
        if (here !== b.room && !busy) {
          c.task = null;
          standUp(c);
          const to = b.main ? roomCenter(b.room).add(new THREE.Vector3(0.6, 0, 1.2)) : randomSpotIn(b.room);
          const way = planWay(c, to.x, to.z);
          c.path = way || pathTo(c.holder.position, b.room, to);
          c.goal = null;
        }
      }
    });
    for (const [id, c] of chars) {
      if (!keep.has(id) && !c.town) {
        charParent.remove(c.holder);
        if (c.bubble) c.bubble.remove();
        chars.delete(id);
      }
    }
  }

  /** A town person with a changed look is named to the app by its look: that name -> its real id. */
  const shownAs = new Map();
  function say(id, text, cheer = true) {
    const c = chars.get(id) || chars.get(shownAs.get(id));
    if (!c) return;
    c.awake = true;
    c.talk = text;
    c.talkName = null;
    c.talkT = 3.2;
    c.cheerT = cheer ? 1.6 : 0;
  }
  /** An English line (read out loud by the app): left to right, with the friend's name above it, and it stays longer. */
  function sayEn(id, name, text, cheer = false) {
    const c = chars.get(id) || chars.get(shownAs.get(id));
    if (!c) return;
    c.awake = true;
    c.talk = text;
    c.talkName = name || null;
    c.talkT = Math.max(4.5, Math.min(9, text.length * 0.12));
    c.cheerT = cheer ? 1.6 : 0;
  }

  // ---------- Walking: only through doors, never through furniture or other friends ----------
  function blockerFor(c) {
    const boxes = [];
    for (const rec of items.values()) {
      const meta = ITEM_META[mid(rec.data)] || {};
      if (rec.wall || meta.wall || meta.fly || meta.flat) continue; // rugs: friends walk over them
      if (meta.small && rec.baseY > 0) continue; // stands on a table, which is in the way anyway
      const { hx, hz } = itemHalf(mid(rec.data), rec.data.rot || 0);
      boxes.push({ x0: rec.x - hx, x1: rec.x + hx, z0: rec.z - hz, z1: rec.z + hz });
    }
    const others = [];
    for (const o of chars.values()) if (o !== c) others.push({ x: o.holder.position.x, z: o.holder.position.z });
    return makeBlocker(boxes, others);
  }
  function toPoints(way) { return way.map((p) => new THREE.Vector3(p.x, 0, p.z)); }
  function planWay(c, x, z) {
    const way = findPath(blockerFor(c), c.holder.position.x, c.holder.position.z, x, z);
    return way ? toPoints(way) : null;
  }
  function freeSpotNear(c, x, z) {
    const b = blockerFor(c);
    if (!b.blocked(x, z)) return null;
    for (let r = 0.25; r < 3; r += 0.25) {
      for (let a = 0; a < 16; a++) {
        const px = x + Math.cos((a / 16) * Math.PI * 2) * r, pz = z + Math.sin((a / 16) * Math.PI * 2) * r;
        if (roomAt(px, pz) === roomAt(x, z) && !b.blocked(px, pz)) return { x: px, z: pz };
      }
    }
    return null;
  }
  const OH_OH = ['או-או! 😮', 'או-או... אין לי דרך לשם', 'או-או! משהו חוסם לי את הדרך'];
  function ohOh(c) {
    c.path = [];
    c.goal = null;
    c.task = null;
    say(c.id, OH_OH[Math.floor(Math.random() * OH_OH.length)], false);
    c.shakeT = 0.6;
  }
  /** A very hungry friend says no (the app picks the words and reads them out loud). */
  function refuse(c) {
    c.shakeT = 0.6;
    bridge.onHungryNo(c.id);
  }
  /**
   * Walk a friend to the grocery store. With the kid (self = false): the camera follows, and the shop
   * opens when it gets there. Alone (self = true): it buys its food by itself and comes back home.
   */
  function goShop(c, self) {
    if (!GROCERY || !c) return false;
    c.awake = true;
    c.task = null;
    c.kick = null;
    standUp(c);
    const to = self ? GROCERY : STORE.entry;
    const way = planWay(c, to.x, to.z);
    if (!way) { if (!self) ohOh(c); return false; }
    c.path = way;
    c.goal = way.length ? way[way.length - 1].clone() : null;
    c.waitT = 0;
    c.stayT = 60;
    if (self) {
      c.selfShop = true;
      c.task = { type: 'shop' };
      if (selected === c.id) select(null);
      if (!way.length) arrive(c);
    } else {
      showMarker(STORE.entry);
    }
    return true;
  }

  // ---------- Inside the grocery store: a cart, food from the shelves, the register ----------
  /** A shopping cart the friend pushes in front of it (made once, shown while it shops). */
  function cartGroup() {
    const g = new THREE.Group();
    const m = (w, h, d, col, x, y, z) => {
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshLambertMaterial({ color: col }));
      b.position.set(x, y, z);
      b.castShadow = true;
      g.add(b);
    };
    m(0.55, 0.05, 0.72, '#B7C0CC', 0, 0.42, 0); // bottom
    m(0.04, 0.34, 0.72, '#C8D0DA', -0.27, 0.6, 0); m(0.04, 0.34, 0.72, '#C8D0DA', 0.27, 0.6, 0);
    m(0.55, 0.34, 0.04, '#C8D0DA', 0, 0.6, 0.36); m(0.55, 0.34, 0.04, '#C8D0DA', 0, 0.6, -0.36);
    m(0.6, 0.05, 0.05, '#E53935', 0, 0.86, -0.48); // handle
    m(0.04, 0.12, 0.12, '#C8D0DA', -0.25, 0.8, -0.42); m(0.04, 0.12, 0.12, '#C8D0DA', 0.25, 0.8, -0.42);
    for (const [x, z] of [[-0.22, -0.28], [0.22, -0.28], [-0.22, 0.28], [0.22, 0.28]]) { m(0.04, 0.36, 0.04, '#8C95A3', x, 0.22, z); m(0.06, 0.08, 0.1, '#3A3A44', x, 0.04, z); }
    g.userData.stuff = new THREE.Group();
    g.add(g.userData.stuff);
    return g;
  }
  function setCart(c, on) {
    if (on && !c.cart) {
      c.cart = cartGroup();
      c.cart.position.set(0, 0, 0.72);
      c.holder.add(c.cart);
    }
    if (c.cart) c.cart.visible = on;
    if (!on && c.cart) fillCart(c, []);
  }
  /** What is in the cart: [{e: emoji, n: how many}], drawn as little food pictures. */
  function fillCart(c, list) {
    if (!c.cart) return;
    const stuff = c.cart.userData.stuff;
    while (stuff.children.length) {
      const o = stuff.children.pop();
      if (o.material && o.material.map) o.material.map.dispose();
      if (o.material) o.material.dispose();
    }
    const all = [];
    for (const it of list || []) for (let k = 0; k < Math.min(it.n || 1, 8); k++) all.push(it.e);
    // Food in the cart that is not paid for yet: no way out of the store with it.
    c.cartN = all.length;
    all.slice(0, 16).forEach((e, k) => {
      const sp = emojiSprite(e);
      sp.scale.setScalar(0.24);
      const col = k % 2, row = Math.floor(k / 2) % 4, layer = Math.floor(k / 8);
      sp.position.set(-0.12 + col * 0.24, 0.6 + layer * 0.14, -0.26 + row * 0.17);
      stuff.add(sp);
    });
  }
  /** The friend you control (the chosen one, else your first friend). */
  const controlled = () => chars.get(selected) || [...chars.values()].find((q) => q.main);
  /** Walk to a food on the shelf, and take one (the app says if it is on the list). */
  function goShelf(c, food) {
    const sl = STORE && STORE.slots.find((q) => q.food && q.food.id === food);
    if (!sl || !c) return false;
    if (c.carrying || c.selfShop) return false;
    c.awake = true;
    // A little to the side if someone already stands there.
    if (!walkTo(c, sl.stand.x, sl.stand.z, { type: 'take', food, yaw: sl.yaw })) { ohOh(c); return false; }
    c.stayT = 90;
    showMarker(sl.stand);
    if (selected !== c.id) follow = c.id;
    return true;
  }
  /** To the register: the friend stands in front of the cashier (the app then asks the sum). */
  function goPay(c) {
    if (!STORE || !c) return false;
    c.awake = true;
    if (!walkTo(c, STORE.pay.x, STORE.pay.z, { type: 'pay' })) { ohOh(c); return false; }
    c.stayT = 90;
    showMarker(STORE.pay);
    if (selected !== c.id) follow = c.id;
    return true;
  }
  /** In a shop for things: walk to a thing on its stand (the app then puts it in the cart). */
  function goGoods(c, key, id) {
    const G = goodsOf(key);
    const sp = G && G.spots.find((q) => q.item.id === id);
    if (!sp || !c || c.carrying || c.selfShop) return false;
    c.awake = true;
    if (!walkTo(c, sp.stand.x, sp.stand.z, { type: 'buy', shop: key, id, yaw: sp.yaw })) { ohOh(c); return false; }
    c.stayT = 90;
    showMarker(sp.stand);
    if (selected !== c.id) follow = c.id;
    return true;
  }
  function goGoodsPay(c, key) {
    const G = goodsOf(key);
    if (!G || !c) return false;
    c.awake = true;
    if (!walkTo(c, G.pay.x, G.pay.z, { type: 'gpay', shop: key })) { ohOh(c); return false; }
    c.stayT = 90;
    showMarker(G.pay);
    if (selected !== c.id) follow = c.id;
    return true;
  }
  function faceGoodsCashier(c, G) {
    if (!G) return;
    const k = chars.get(G.cashier.id);
    const at = k ? k.holder.position : G.cashier;
    c.holder.rotation.y = Math.atan2(at.x - c.holder.position.x, at.z - c.holder.position.z);
    if (k) k.holder.rotation.y = Math.atan2(c.holder.position.x - k.holder.position.x, c.holder.position.z - k.holder.position.z);
  }
  /** The things on their stands in the shops, their price tags, and (invisible) boxes to tap. */
  function buildDisplays() {
    const pickMat = new THREE.MeshBasicMaterial({ visible: false });
    for (const G of GOODS) {
      G.picks = [];
      const grp = new THREE.Group();
      for (const sp of G.spots) {
        const id = sp.item.id;
        if (sp.item.layout) {
          // A house for sale: a little model of it (its rooms and walls), and its price.
          const L = LAYOUTS.find((l) => l.id === sp.item.layout);
          const mini = L ? miniHouse(L, sp.size * 1.25) : new THREE.Group();
          mini.position.set(sp.x, 0.15, sp.z);
          mini.rotation.y = (sp.rot * Math.PI) / 2;
          grp.add(mini);
          const tag = priceTag(sp.item);
          tag.position.set(sp.x, 1.3, sp.z);
          tag.userData = { kind: 'goods', id, shop: G.key };
          grp.add(tag);
          const m = new THREE.Mesh(new THREE.BoxGeometry(sp.size + 0.3, 1.2, sp.size + 0.3), pickMat);
          m.position.set(sp.x, 0.6, sp.z);
          m.userData = { kind: 'goods', id, shop: G.key };
          grp.add(m);
          G.picks.push(tag, m);
          continue;
        }
        // Wall paint: a can of that colour (with a splash on the lid).
        const obj = sp.item.paint
          ? boxesGroup([[0, 0, 0, 7, 8, 7, '#C0C7D1'], [0, 1, 0, 7.2, 5, 7.2, sp.item.paint], [0, 8, 0, 6, 0.6, 6, '#8C95A3'], [1, 8.6, 1, 3, 0.4, 2, sp.item.paint], [0, 9, 0, 0.6, 3, 6.5, '#59606E']], { seed: 9 })
          : makeItem(id, 'disp:' + id);
        if (sp.item.paint) { itemCache[id] = { boxes: [], bounds: { w: 7.2, d: 7.2, h: 12 } }; obj.scale.setScalar(2.2); }
        obj.userData.kind = 'display';
        const b = itemCache[id].bounds;
        const meta = ITEM_META[id] || {};
        const big = Math.max(b.w, b.d) / 16;
        const k = sp.item.paint ? 2.2 : Math.min(1, (sp.size * 1.15) / Math.max(0.01, big));
        obj.scale.setScalar(k);
        const y = meta.fly ? 0.9 : meta.wall ? 0.35 : 0.15;
        obj.position.set(sp.x, y, sp.z);
        obj.rotation.y = (sp.rot * Math.PI) / 2;
        grp.add(obj);
        const top = y + (b.h / 16) * k;
        const tag = priceTag(sp.item);
        tag.position.set(sp.x, Math.max(1.35, top + 0.45), sp.z);
        tag.userData = { kind: 'goods', id, shop: G.key };
        grp.add(tag);
        const m = new THREE.Mesh(new THREE.BoxGeometry(sp.size + 0.2, Math.max(1.2, top), sp.size + 0.2), pickMat);
        m.position.set(sp.x, Math.max(1.2, top) / 2, sp.z);
        m.userData = { kind: 'goods', id, shop: G.key };
        grp.add(m);
        G.picks.push(tag, m);
      }
      scene.add(grp);
    }
  }
  /** A little model of a house template: coloured floors, low walls, a door gap is not needed at this size. */
  function miniHouse(L, size) {
    const rs = L.rooms;
    const x0 = Math.min(...rs.map((r) => r.x0)), x1 = Math.max(...rs.map((r) => r.x1));
    const z0 = Math.min(...rs.map((r) => r.z0)), z1 = Math.max(...rs.map((r) => r.z1));
    const k = size / Math.max(x1 - x0, z1 - z0);
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    const cols = ['#E8B98A', '#B8C7E0', '#D29E6C', '#CDEBFF', '#7ED957'];
    const boxes = [];
    rs.forEach((r, i) => {
      const w = (r.x1 - r.x0) * k, d = (r.z1 - r.z0) * k, mx = ((r.x0 + r.x1) / 2 - cx) * k, mz = ((r.z0 + r.z1) / 2 - cz) * k;
      boxes.push([mx * 16, 0, mz * 16, w * 16, 0.6, d * 16, cols[i] || '#FFFFFF']);
      if (i === 4) return; // the garden has no walls
      const t = 0.5, h = 3.5;
      boxes.push([mx * 16, 0, (mz - d / 2) * 16 + t / 2, w * 16, h, t, '#FFF1DC'], [mx * 16, 0, (mz + d / 2) * 16 - t / 2, w * 16, h, t, '#FFF1DC']);
      boxes.push([(mx - w / 2) * 16 + t / 2, 0, mz * 16, t, h, d * 16, '#FFF1DC'], [(mx + w / 2) * 16 - t / 2, 0, mz * 16, t, h, d * 16, '#FFF1DC']);
    });
    return boxesGroup(boxes, { seed: 5, jitter: 0.01 });
  }
  /** A price tag over a thing: its picture, English name and price. */
  function priceTag(it) {
    const c = document.createElement('canvas');
    const ctx = c.getContext('2d');
    c.width = 240; c.height = 150;
    ctx.fillStyle = 'rgba(255,255,255,0.96)';
    const r = 20;
    ctx.beginPath();
    ctx.moveTo(r, 0); ctx.arcTo(c.width, 0, c.width, c.height, r); ctx.arcTo(c.width, c.height, 0, c.height, r);
    ctx.arcTo(0, c.height, 0, 0, r); ctx.arcTo(0, 0, c.width, 0, r); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#8E6CFF'; ctx.lineWidth = 6; ctx.stroke();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '48px sans-serif';
    ctx.fillText(it.emoji || '', c.width / 2, 36);
    ctx.fillStyle = '#3A2A4D';
    ctx.font = 'bold 34px sans-serif';
    ctx.fillText(it.en || it.id, c.width / 2, 86, c.width - 16);
    ctx.fillStyle = '#E8590C';
    ctx.font = 'bold 30px sans-serif';
    ctx.fillText(it.tag || it.price + ' ₪', c.width / 2, 124, c.width - 16);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthWrite: false }));
    sp.scale.set(0.62 * (c.width / c.height), 0.62, 1);
    return sp;
  }
  function faceCashier(c) {
    const k = chars.get(STORE.cashier.id);
    const at = k ? k.holder.position : STORE.cashier;
    c.holder.rotation.y = Math.atan2(at.x - c.holder.position.x, at.z - c.holder.position.z);
    if (k) k.holder.rotation.y = Math.atan2(c.holder.position.x - k.holder.position.x, c.holder.position.z - k.holder.position.z);
  }
  /** Send a friend to a spot the kid tapped. */
  function sendTo(c, x, z) {
    c.awake = true;
    c.task = null;
    standUp(c);
    const way = planWay(c, x, z);
    if (!way) { ohOh(c); return false; }
    c.path = way;
    c.goal = way[way.length - 1].clone();
    c.waitT = 0;
    c.stayT = 25; // stays there for a while before wandering again
    showMarker(c.goal);
    return true;
  }

  // ---------- Work: the office building ----------
  /** Sit a friend straight down on a chair (no walking): office people, and you back at your desk. */
  function seatNow(c, chairId) {
    const rec = items.get(chairId);
    if (!rec || !seatOf(rec)) return false;
    c.seat = { id: chairId, i: 0, kind: 'sit' };
    c.seatT = Infinity;
    c.path = [];
    c.goal = null;
    placeSeated(c, rec);
    return true;
  }
  const inOffice = (c) => OFF && houseOf(roomAt(c.holder.position.x, c.holder.position.z)) === OFFICE;
  /** Walk to work: into the office building, to the boss at the reception desk. */
  function goWork(c) {
    if (!OFF) return false;
    if (c.hunger >= 2 || c.selfShop) { refuse(c); return false; }
    c.awake = true;
    // Already at the desk: the computer opens again.
    if (c.atDesk && c.seat && c.seat.id === OFF.chair) { bridge.onWork(c.id, 'desk'); return true; }
    // Already inside, past the boss: straight to the desk.
    if (inOffice(c) && roomAt(c.holder.position.x, c.holder.position.z) !== OFF.lobby && c.assigned) return goDesk(c);
    if (!walkTo(c, OFF.meet.x, OFF.meet.z, { type: 'boss' })) { ohOh(c); return false; }
    c.stayT = 90;
    showMarker(OFF.meet);
    return true;
  }
  /** At the boss: the app decides what she says (a job for today, or the pay on the way out). */
  function atBoss(c, out) {
    if (c.bossT > 0) return;
    c.bossT = 5;
    const boss = chars.get(OFF.boss.id);
    if (!out) {
      c.path = [];
      c.goal = null;
      c.task = null;
      if (boss) c.holder.rotation.y = Math.atan2(boss.holder.position.x - c.holder.position.x, boss.holder.position.z - c.holder.position.z);
    }
    if (boss) boss.holder.rotation.y = Math.atan2(c.holder.position.x - boss.holder.position.x, c.holder.position.z - boss.holder.position.z);
    bridge.onWork(c.id, out ? 'boss-out' : 'boss');
  }
  /** To your own office: sit down at your computer (the app then opens the practice window). */
  function goDesk(c) {
    const rec = OFF && items.get(OFF.chair);
    if (!rec) return false;
    c.awake = true;
    c.stayT = 90;
    if (selected !== c.id) follow = c.id;
    return goSit(c, rec, null, false);
  }
  /** Watches your friends in the office: meeting the boss in the lobby, sitting down in your own office. */
  let officeClock = 0;
  function officeCheck(dt) {
    if (!OFF) return;
    for (const c of chars.values()) {
      if (c.bossT > 0) c.bossT -= dt;
      if (c.deskT > 0) { c.deskT -= dt; if (c.deskT <= 0) goDesk(c); }
    }
    officeClock -= dt;
    if (officeClock > 0) return;
    officeClock = 0.25;
    const held = stick.id != null && Math.hypot(stick.x, stick.y) >= 0.15;
    for (const c of chars.values()) {
      if (c.guest || c.town) continue;
      const r = roomAt(c.holder.position.x, c.holder.position.z);
      // Into the lobby: the boss is there. On the way in she gives a job, on the way out she pays.
      if (r === OFF.lobby) {
        if (!c.inLobby && !(c.task && c.task.type === 'boss')) atBoss(c, !!c.fromDesk);
        if (!c.inLobby) c.fromDesk = false;
        c.inLobby = true;
      } else c.inLobby = false;
      // Into your own office: to the chair and sit down (not while the kid steers with the joystick).
      if (r === OFF.mine) {
        if (!c.inMine && !c.seat && !c.task && !(selected === c.id && held)) { c.inMine = true; goDesk(c); }
      } else c.inMine = false;
      // Got up from the desk.
      if (c.atDesk && !(c.seat && c.seat.id === OFF.chair)) { c.atDesk = false; bridge.onWork(c.id, 'left'); }
    }
  }

  // ---------- Using things: sit on a sofa, chair or toilet, lie in bed, kick a ball ----------
  const SIT_LINES = {
    sit: ['איזה נוח! 😌', 'אחלה מקום לשבת 🛋️', 'מנוחה קטנה 😊'],
    toilet: ['🚽 רגע, תפוס!', '🚽 אני כבר יוצא/ת...', '🚽 שקט, אני בשירותים!'],
    bath: ['🛁 בלוב בלוב!', '🛁 איזה כיף באמבטיה!', '🫧 בועות!'],
    bed: ['לילה טוב 😴', 'רק תנומה קטנה... 😴'],
    piano: ['🎹'],
  };
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const seatOf = (rec) => SEATS[mid(rec.data)];
  /** A seat spot of a piece of furniture, in the room: where the hips go and which way the friend faces. */
  function seatSpot(rec, i) {
    const S = seatOf(rec);
    const [lx, lz, turn = 0] = S.spots[i];
    const th = ((rec.data.rot || 0) * Math.PI) / 2;
    const x = lx / 16, z = lz / 16;
    return {
      x: rec.x + x * Math.cos(th) + z * Math.sin(th),
      z: rec.z - x * Math.sin(th) + z * Math.cos(th),
      yaw: th + turn,
      y: S.y / 16,
      kind: S.kind || 'sit',
    };
  }
  function seatTaken(rec, i, me) {
    for (const o of chars.values()) {
      if (o === me) continue;
      if (o.seat && o.seat.id === rec.data.id && o.seat.i === i) return true;
      if (o.task && o.task.type === 'sit' && o.task.id === rec.data.id && o.task.i === i) return true;
    }
    return false;
  }
  /** A free spot on the floor next to a seat, to walk to before sitting down (in front if possible). */
  function approachFor(c, rec, sp) {
    const b = blockerFor(c);
    for (const turn of [0, Math.PI / 2, -Math.PI / 2, Math.PI]) {
      const dx = Math.sin(sp.yaw + turn), dz = Math.cos(sp.yaw + turn);
      for (let d = 0.35; d < 2.4; d += 0.1) {
        const x = sp.x + dx * d, z = sp.z + dz * d;
        if (roomAt(x, z) === rec.room && !b.blocked(x, z)) return { x, z };
      }
    }
    return null;
  }
  /** Walk a friend to a seat (the one nearest to where the kid tapped). Returns false if it can't. */
  function goSit(c, rec, near, quiet) {
    const S = seatOf(rec);
    if (!S || rec.wall) return false;
    if (c.seat && c.seat.id === rec.data.id) return true; // already sitting there
    const order = S.spots.map((_, i) => i)
      .filter((i) => !seatTaken(rec, i, c))
      .map((i) => ({ i, sp: seatSpot(rec, i) }))
      .sort((a, b) => (near ? Math.hypot(a.sp.x - near.x, a.sp.z - near.z) - Math.hypot(b.sp.x - near.x, b.sp.z - near.z) : 0));
    if (!order.length) { if (!quiet) say(c.id, 'אין מקום פנוי 🙈', false); return false; }
    standUp(c);
    for (const { i, sp } of order) {
      const a = approachFor(c, rec, sp);
      if (!a) continue;
      const way = planWay(c, a.x, a.z);
      if (!way) continue;
      c.task = { type: 'sit', id: rec.data.id, i, forever: !quiet };
      c.path = way;
      c.goal = way.length ? way[way.length - 1].clone() : null;
      c.waitT = 0;
      if (!quiet) showMarker(new THREE.Vector3(sp.x, 0, sp.z));
      if (!way.length) arrive(c);
      return true;
    }
    if (!quiet) ohOh(c);
    return false;
  }
  function sitDown(c, rec, i, forever) {
    const sp = seatSpot(rec, i);
    c.seat = { id: rec.data.id, i, kind: sp.kind };
    c.seatT = forever ? Infinity : 12 + Math.random() * 14;
    c.path = [];
    c.goal = null;
    placeSeated(c, rec);
    if (c.eatAfter) { c.eatAfter = false; c.seatT = Math.max(c.seatT, EAT_T + 3); beginEat(c); return; }
    if (OFF && rec.data.id === OFF.chair) {
      // At your own computer: to work!
      c.atDesk = true;
      c.fromDesk = true;
      c.seatT = Infinity;
      say(c.id, '💻 לעבודה!', false);
      bridge.onWork(c.id, 'desk');
      return;
    }
    if (sp.kind === 'piano') { startPiano(c); return; }
    say(c.id, pick(SIT_LINES[sp.kind]), false);
  }
  function placeSeated(c, rec) {
    const sp = seatSpot(rec, c.seat.i);
    c.holder.position.set(sp.x, 0, sp.z);
    c.holder.rotation.y = sp.yaw;
    c.seatY = sp.y;
  }
  /** Get up from a seat and step out in front of it. */
  function standUp(c) {
    if (!c.seat) return;
    const rec = items.get(c.seat.id);
    const { kind, i } = c.seat;
    c.seat = null;
    if (c.player) stopPiano(c);
    c.root.rotation.x = 0;
    if (rec && seatOf(rec)) {
      const a = approachFor(c, rec, seatSpot(rec, i));
      if (a) c.holder.position.set(a.x, 0, a.z);
    }
    const free = freeSpotNear(c, c.holder.position.x, c.holder.position.z);
    if (free) c.holder.position.set(free.x, 0, free.z);
    if (kind === 'toilet') say(c.id, '🧼 לא לשכוח לשטוף ידיים!', false);
  }

  /** Walk to the ball and kick it (away from where the friend comes from). */
  function goKick(c, rec, quiet) {
    standUp(c);
    const p = c.holder.position;
    const base = Math.atan2(rec.x - p.x, rec.z - p.z);
    const b = blockerFor(c);
    for (let k = 0; k < 12; k++) {
      const ang = base + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * (Math.PI / 6);
      const x = rec.x - Math.sin(ang) * 0.62, z = rec.z - Math.cos(ang) * 0.62;
      if (roomAt(x, z) < 0 || b.blocked(x, z)) continue;
      const way = Math.hypot(x - p.x, z - p.z) < 0.15 ? [] : planWay(c, x, z);
      if (!way) continue;
      c.task = { type: 'kick', id: rec.data.id, tries: 0 };
      if (!quiet) c.stayT = 25;
      c.path = way;
      c.goal = way.length ? way[way.length - 1].clone() : null;
      c.waitT = 0;
      if (!way.length) arrive(c);
      return true;
    }
    if (!quiet) ohOh(c);
    return false;
  }

  /** The friend got where it was going: now do the thing. */
  function arrive(c) {
    const task = c.task;
    c.task = null;
    if (!task) return;
    if (task.type === 'shop') {
      // Went to the grocery store alone: the app buys the food (and takes the points), then home again.
      c.selfShop = false;
      c.atShop = true;
      if (STORE) faceCashier(c);
      c.homeT = 6; // home again (if the app does not send it home with the food first)
      bridge.onAtShop(c.id, true);
      return;
    }
    if (task.type === 'deliver') { deliver(c, task.eaters); return; }
    if (task.type === 'take') { c.holder.rotation.y = task.yaw; c.stayT = 90; bridge.onShop(c.id, 'take:' + task.food); return; }
    if (task.type === 'pay') { faceCashier(c); c.stayT = 90; bridge.onShop(c.id, 'pay'); return; }
    if (task.type === 'buy') { c.holder.rotation.y = task.yaw; c.stayT = 90; bridge.onGoods(c.id, task.shop, 'take:' + task.id); return; }
    if (task.type === 'gpay') { faceGoodsCashier(c, goodsOf(task.shop)); c.stayT = 90; bridge.onGoods(c.id, task.shop, 'pay'); return; }
    if (task.type === 'boss') { atBoss(c, false); return; }
    if (task.type === 'eat') { beginEat(c); return; }
    const rec = items.get(task.id);
    if (!rec) { if (c.eatAfter) { c.eatAfter = false; beginEat(c); } return; }
    if (task.type === 'sit') {
      if (seatOf(rec) && !seatTaken(rec, task.i, c)) sitDown(c, rec, task.i, task.forever);
      else if (c.eatAfter) { c.eatAfter = false; beginEat(c); }
    } else if (task.type === 'kick') {
      const p = c.holder.position;
      const d = Math.hypot(rec.x - p.x, rec.z - p.z);
      if (d > 1.1) {
        // The ball rolled away meanwhile: go after it.
        if ((task.tries || 0) < 3 && goKick(c, rec, true)) c.task.tries = (task.tries || 0) + 1;
        return;
      }
      c.kick = { rec, t: 0, done: false, forever: task.forever };
      c.holder.rotation.y = Math.atan2(rec.x - p.x, rec.z - p.z);
    }
  }

  /** The kick: the leg swings back and forward, and the ball flies off. */
  const KICK_T = 0.5;
  function kickStep(c, dt) {
    const k = c.kick;
    k.t += dt;
    const p = k.t / KICK_T;
    c.legR.rotation.x = p < 0.4 ? 0.7 * (p / 0.4) : 0.7 - 1.9 * Math.min(1, (p - 0.4) / 0.35);
    c.legL.rotation.x = 0;
    c.armL.rotation.x = -c.legR.rotation.x * 0.6;
    c.armR.rotation.x = c.legR.rotation.x * 0.6;
    if (!k.done && p >= 0.6) {
      k.done = true;
      if (items.has(k.rec.data.id)) {
        const pos = c.holder.position;
        const dx = k.rec.x - pos.x, dz = k.rec.z - pos.z;
        const m = Math.hypot(dx, dz) || 1;
        const speed = 5.5 + Math.random() * 1.5;
        rollBall(k.rec, (dx / m) * speed, (dz / m) * speed, c);
        if (Math.random() < 0.5) say(c.id, pick(['בום! ⚽', 'שוט! ⚽', 'יאללה! ⚽']), false);
      }
    }
    if (p >= 1) c.kick = null;
  }

  // ---------- Rolling balls ----------
  const rolling = new Set();
  function rollBall(rec, vx, vz, by) {
    rec.vel = { x: vx, z: vz };
    rec.kicker = by || null;
    rolling.add(rec);
  }
  function stopBall(rec) {
    rec.vel = null;
    rolling.delete(rec);
    report(rec);
  }
  const GOAL_W = 1.2, GOAL_D = 7 / 16;
  function goalLocal(g, x, z) {
    const th = ((g.data.rot || 0) * Math.PI) / 2;
    const dx = x - g.x, dz = z - g.z;
    return { lx: dx * Math.cos(th) - dz * Math.sin(th), lz: dx * Math.sin(th) + dz * Math.cos(th) };
  }
  function ballStep(rec, dt) {
    if (!items.has(rec.data.id) || (dragging && dragging.rec === rec)) { rolling.delete(rec); rec.vel = null; return; }
    const v = rec.vel;
    // Everything a ball bumps into: walls, furniture and friends (not the goals, they have a hole).
    const boxes = [];
    const goals = [];
    for (const o of items.values()) {
      if (o === rec) continue;
      const meta = ITEM_META[mid(o.data)] || {};
      if (o.wall || meta.wall || meta.fly || meta.flat) continue;
      if (meta.small && o.baseY > 0) continue;
      if (mid(o.data) === 'goal') { goals.push(o); continue; }
      const { hx, hz } = itemHalf(mid(o.data), o.data.rot || 0);
      boxes.push({ x0: o.x - hx, x1: o.x + hx, z0: o.z - hz, z1: o.z + hz });
    }
    const friends = [];
    for (const c of chars.values()) if (!c.seat) friends.push({ x: c.holder.position.x, z: c.holder.position.z });
    const b = makeBlocker(boxes, friends);
    // A ball that starts inside something (put there by hand) just rolls out of it.
    const free = !b.blocked(rec.x, rec.z);
    const steps = Math.ceil((Math.hypot(v.x, v.z) * dt) / 0.08) || 1;
    for (let s = 0; s < steps; s++) {
      const h = dt / steps;
      let nx = rec.x + v.x * h, nz = rec.z + v.z * h;
      if (free) {
        // A ball stays in its own house and garden (the gate bounces it back, it never rolls to the street).
        const home = houseOf(rec.room);
        const stop = (x, z) => b.blocked(x, z) || houseOf(roomAt(x, z)) !== home;
        if (stop(nx, rec.z)) { v.x = -v.x * 0.65; nx = rec.x; }
        if (stop(nx, nz)) { v.z = -v.z * 0.65; nz = rec.z; }
        if (stop(nx, nz)) { nx = rec.x; nz = rec.z; }
      }
      // A goal: in through the front is a goal, from the sides or back it bounces off.
      for (const g of goals) {
        const a = goalLocal(g, rec.x, rec.z), n = goalLocal(g, nx, nz);
        const inside = Math.abs(n.lx) < GOAL_W + BALL_R && Math.abs(n.lz) < GOAL_D + BALL_R;
        if (!inside) continue;
        if (a.lz >= GOAL_D && Math.abs(n.lx) < GOAL_W - 0.1) {
          const th = ((g.data.rot || 0) * Math.PI) / 2;
          const lx = Math.max(-GOAL_W + 0.3, Math.min(GOAL_W - 0.3, n.lx)), lz = -0.05;
          rec.x = g.x + lx * Math.cos(th) + lz * Math.sin(th);
          rec.z = g.z - lx * Math.sin(th) + lz * Math.cos(th);
          rec.data = { ...rec.data, gx: rec.x, gz: rec.z };
          layoutItem(rec);
          scored(rec, g);
          stopBall(rec);
          return;
        }
        v.x = -v.x * 0.6; v.z = -v.z * 0.6;
        nx = rec.x; nz = rec.z;
      }
      const dist = Math.hypot(nx - rec.x, nz - rec.z);
      if (dist > 0) {
        // Roll: turn around the axis that lies flat and across the way it goes.
        const axis = new THREE.Vector3((nz - rec.z) / dist, 0, -(nx - rec.x) / dist);
        axis.applyAxisAngle(new THREE.Vector3(0, 1, 0), -rec.obj.rotation.y);
        const spin = rec.obj.userData.spin;
        if (spin) spin.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(axis, dist / BALL_R));
      }
      rec.data = { ...rec.data, gx: nx, gz: nz };
      layoutItem(rec);
    }
    const f = Math.exp(-1.1 * dt);
    v.x *= f; v.z *= f;
    if (Math.hypot(v.x, v.z) < 0.25) stopBall(rec);
  }
  function scored(ball, g) {
    const room = roomAt(g.x, g.z);
    const k = ball.kicker;
    if (k && chars.has(k.id)) say(k.id, 'גוווול! ⚽🎉');
    for (const c of chars.values()) {
      if (c === k || c.asleep) continue;
      if (roomAt(c.holder.position.x, c.holder.position.z) === room) say(c.id, pick(['יש! 🎉', 'איזה גול! 👏', 'וואו! ⚽']));
    }
  }

  /** Friends sometimes sit down or play with the ball on their own. */
  function maybeDoSomething(c) {
    if (Math.random() > 0.3 || c.hunger >= 2) return false;
    const room = roomAt(c.holder.position.x, c.holder.position.z);
    const here = [...items.values()].filter((r) => r.room === room && !r.wall);
    const balls = here.filter((r) => mid(r.data) === 'ball' && !r.vel);
    const seats = here.filter((r) => { const S = seatOf(r); return S && !S.kind; });
    if (balls.length && Math.random() < 0.45) return goKick(c, pick(balls), true);
    if (seats.length) return goSit(c, pick(seats), null, true);
    return false;
  }

  // ---------- Speech bubbles ----------
  function bubbleFor(c, text, name) {
    if (!c.bubble) {
      c.bubble = document.createElement('div');
      c.bubble.className = 'bubble';
      overlay.appendChild(c.bubble);
    }
    const key = (name || '') + '|' + text;
    if (c.bubble.dataset.key !== key) {
      c.bubble.dataset.key = key;
      c.bubble.textContent = '';
      c.bubble.classList.toggle('en', !!name);
      if (name) {
        const n = document.createElement('div');
        n.className = 'who';
        n.textContent = name;
        c.bubble.appendChild(n);
      }
      c.bubble.appendChild(document.createTextNode(text));
    }
    const p = c.holder.position.clone();
    p.y += 1.95;
    p.project(camera);
    const x = (p.x * 0.5 + 0.5) * window.innerWidth;
    const y = (-p.y * 0.5 + 0.5) * window.innerHeight;
    c.bubble.style.display = p.z < 1 ? 'block' : 'none';
    const half = name ? Math.min(120, window.innerWidth / 2 - 4) : 90;
    c.bubble.style.left = Math.round(Math.min(window.innerWidth - half, Math.max(half, x))) + 'px';
    c.bubble.style.top = Math.round(Math.max(30, y)) + 'px';
  }

  // ---------- Touch: turn, zoom, drag items and the first friend ----------
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const floorPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const pointers = new Map();
  let gesture = null; // {type:'turn'|'pinch'|'press', ...}
  let dragging = null;
  let lastTap = { id: null, t: 0 };
  let tapTimer = null;

  function setNdc(x, y) {
    const rect = renderer.domElement.getBoundingClientRect();
    ndc.set(((x - rect.left) / rect.width) * 2 - 1, -((y - rect.top) / rect.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
  }
  function hitTest(x, y) {
    setNdc(x, y);
    const targets = [];
    for (const rec of items.values()) if (rec.obj.visible) targets.push(rec.obj);
    for (const c of chars.values()) targets.push(c.holder);
    // The foods on the grocery shelves (only when you can see inside: the roof is open).
    if (world.foodPicks && STORE && insideNow === SHOP) targets.push(...world.foodPicks);
    for (const G of GOODS) if (G.picks && insideNow === G.house) targets.push(...G.picks);
    const hits = ray.intersectObjects(targets, true);
    for (const h of hits) {
      let o = h.object;
      while (o && !o.userData.kind) o = o.parent;
      if (!o) continue;
      if (o.userData.kind === 'item') return { kind: 'item', id: o.userData.id, point: h.point };
      if (o.userData.kind === 'char') return { kind: 'char', id: o.userData.id, point: h.point };
      if (o.userData.kind === 'food') return { kind: 'food', id: o.userData.id, point: h.point };
      if (o.userData.kind === 'goods') return { kind: 'goods', id: o.userData.id, shop: o.userData.shop, point: h.point };
    }
    return null;
  }
  function floorPoint(x, y) {
    setNdc(x, y);
    const p = new THREE.Vector3();
    return ray.ray.intersectPlane(floorPlane, p) ? p : null;
  }

  const el = renderer.domElement;
  el.addEventListener('pointerdown', (e) => {
    el.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 2) {
      endDrag();
      const [a, b] = [...pointers.values()];
      gesture = { type: 'pinch', d: Math.hypot(a.x - b.x, a.y - b.y), mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2, dist: goal.dist };
      return;
    }
    if (pointers.size > 2) return;
    const hit = hitTest(e.clientX, e.clientY);
    gesture = { type: 'press', x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, t0: performance.now(), hit, moved: false };
  });
  el.addEventListener('pointermove', (e) => {
    if (!pointers.has(e.pointerId)) return;
    const prev = pointers.get(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (!gesture) return;
    if (gesture.type === 'pinch' && pointers.size >= 2) {
      const [a, b] = [...pointers.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      goal.dist = Math.min(MAX_DIST, Math.max(4, (gesture.dist * gesture.d) / Math.max(d, 1)));
      cam.dist = goal.dist;
      // Two fingers moving together slide the view.
      const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      pan(mx - gesture.mx, my - gesture.my);
      gesture.mx = mx; gesture.my = my;
      return;
    }
    if (gesture.type !== 'press' && gesture.type !== 'turn' && gesture.type !== 'drag') return;
    const dx = e.clientX - prev.x, dy = e.clientY - prev.y;
    if (gesture.type === 'press') {
      if (Math.hypot(e.clientX - gesture.x0, e.clientY - gesture.y0) < 10) return;
      gesture.moved = true;
      const h = gesture.hit;
      const draggable = h && h.kind === 'item' && !selected && !(items.get(h.id) && items.get(h.id).data.locked);
      if (draggable) startDrag(h);
      else gesture.type = 'turn';
    }
    if (gesture.type === 'turn') {
      goal.yaw -= dx * 0.008;
      goal.pitch = Math.min(1.45, Math.max(0.25, goal.pitch + dy * 0.006));
      cam.yaw = goal.yaw; cam.pitch = goal.pitch;
    } else if (gesture.type === 'drag') {
      moveDrag(e.clientX, e.clientY);
    }
  });
  const up = (e) => {
    pointers.delete(e.pointerId);
    if (!gesture) return;
    if (gesture.type === 'pinch') { if (pointers.size === 0) gesture = null; return; }
    if (gesture.type === 'press' && !gesture.moved) onTap(gesture.hit, e.clientX, e.clientY);
    if (gesture.type === 'drag') endDrag();
    gesture = null;
  };
  el.addEventListener('pointerup', up);
  el.addEventListener('pointercancel', up);
  el.addEventListener('wheel', (e) => {
    e.preventDefault();
    goal.dist = Math.min(MAX_DIST, Math.max(4, goal.dist * (e.deltaY > 0 ? 1.1 : 0.9)));
  }, { passive: false });

  function pan(dx, dy) {
    follow = null;
    const k = cam.dist * 0.0018;
    const right = new THREE.Vector3(Math.cos(cam.yaw), 0, -Math.sin(cam.yaw));
    const fwd = new THREE.Vector3(-Math.sin(cam.yaw), 0, -Math.cos(cam.yaw));
    goal.target.addScaledVector(right, -dx * k).addScaledVector(fwd, dy * k);
    goal.target.x = Math.min(HOUSE.x1 + 2, Math.max(HOUSE.x0 - 2, goal.target.x));
    goal.target.z = Math.min(HOUSE.z1 + 2, Math.max(HOUSE.z0 - 2, goal.target.z));
    cam.target.copy(goal.target);
  }

  function onTap(hit, x, y) {
    if (hit && hit.kind === 'goods') {
      // A thing in a shop: your friend walks to it and puts it in the cart.
      const c = controlled();
      if (c && !c.guest) goGoods(c, hit.shop, hit.id);
      return;
    }
    if (hit && hit.kind === 'food') {
      // A food on the grocery shelf: your friend walks there and puts one in the cart.
      const c = controlled();
      if (c && !c.guest) goShelf(c, hit.id);
      return;
    }
    if (hit && hit.kind === 'char' && chars.get(hit.id) && chars.get(hit.id).guest) {
      // A cashier: your friend (in that shop, with something in the cart) goes to the register.
      const me = controlled();
      if (me && STORE && hit.id === STORE.cashier.id && inStore(me) && me.cartN > 0) goPay(me);
      const G = GOODS.find((g) => g.cashier.id === hit.id);
      if (me && G && goodsAt(me) === G && me.cartN > 0) goGoodsPay(me, G.key);
      // Someone else's friend: says hello (and turns to the friend you are walking, if any).
      // A town person with a changed look says the name of the look it has now.
      const g = chars.get(hit.id);
      const shown = /^[tw]:/.test(hit.id) && !(OFF && hit.id === OFF.boss.id) && g.model && hit.id.slice(2) !== g.model ? hit.id.slice(0, 2) + g.model : hit.id;
      if (shown !== hit.id) shownAs.set(shown, hit.id);
      bridge.onTapBuddy(shown);
      return;
    }
    if (hit && hit.kind === 'char') {
      if (selected === hit.id) { select(null); return; }
      select(hit.id);
      bridge.onTapBuddy(hit.id);
      return;
    }
    if (selected) {
      // A friend is chosen: the tap says where to go.
      const c = chars.get(selected);
      const p = hit ? hit.point.clone().setY(0) : floorPoint(x, y);
      if (!c || !p) return;
      const rec = hit && hit.kind === 'item' ? items.get(hit.id) : null;
      // Too hungry to play: it only goes where the food is.
      if (c.hunger >= 2 && !(STORE && !rec && (isShop(houseOf(roomAt(p.x, p.z))) || Math.hypot(p.x - STORE.door.x, p.z - STORE.door.z) < 9))) { refuse(c); return; }
      if (rec && seatOf(rec) && seatOf(rec).kind === 'piano') {
        wakeAudio();
        // Already playing this piano: the next tune.
        if (c.player && c.seat && c.seat.id === rec.data.id) { pianoTune(c, c.player.tune + 1); return; }
      }
      if (rec && seatOf(rec)) { c.awake = true; c.stayT = 25; goSit(c, rec, p, false); return; }
      if (rec && mid(rec.data) === 'ball') { c.awake = true; goKick(c, rec, false); return; }
      if (roomAt(p.x, p.z) < 0) { select(null); return; }
      sendTo(c, p.x, p.z);
      return;
    }
    if (!hit) {
      // Tap on a room's floor to look at that room.
      const p = floorPoint(x, y);
      const now = performance.now();
      if (p) {
        const r = roomAt(p.x, p.z);
        if (r >= 0 && lastTap.id === 'floor' + r && now - lastTap.t < 350) {
          if (houseOf(r) === 0) bridge.onFocus(r);
          focusOn(r);
          lastTap = { id: null, t: 0 };
          return;
        }
        lastTap = { id: 'floor' + r, t: now };
      }
      return;
    }
    const locked = items.get(hit.id) && items.get(hit.id).data.locked;
    const now = performance.now();
    if (!locked && lastTap.id === hit.id && now - lastTap.t < 350) {
      clearTimeout(tapTimer);
      lastTap = { id: null, t: 0 };
      bridge.onStore(hit.id);
      return;
    }
    lastTap = { id: hit.id, t: now };
    clearTimeout(tapTimer);
    // A single tap turns the item. Wait a moment in case it is a double tap.
    tapTimer = setTimeout(() => {
      const rec = items.get(hit.id);
      if (!rec) return;
      const meta = ITEM_META[mid(rec.data)] || {};
      if (mid(rec.data) === 'ball') {
        // A ball doesn't turn: it rolls away from you.
        const dx = rec.x - camera.position.x, dz = rec.z - camera.position.z;
        const m = Math.hypot(dx, dz) || 1;
        rollBall(rec, (dx / m) * 4, (dz / m) * 4, null);
        return;
      }
      if (meta.wall && !ROOMS[rec.room].garden) return;
      if (rec.data.locked) return; // someone else's: only to look at (and sit on, and kick)
      const on = itemsOn(rec);
      rec.data = { ...rec.data, rot: ((rec.data.rot || 0) + 1) % 4, gx: rec.x, gz: rec.z };
      layoutItem(rec);
      report(rec);
      if (meta.surface) {
        // Whatever stands on the table turns with it (a quarter turn around the table's middle).
        refreshSurfaces();
        for (const o of on) {
          o.rec.data = { ...o.rec.data, gx: rec.x + o.dz, gz: rec.z - o.dx, rot: ((o.rec.data.rot || 0) + 1) % 4 };
          layoutItem(o.rec);
          report(o.rec);
        }
        relayoutSmall();
      }
    }, 360);
  }

  function startDrag(h) {
    gesture.type = 'drag';
    const rec = items.get(h.id);
    if (!rec) { gesture.type = 'turn'; return; }
    const p = floorPoint(gesture.x0, gesture.y0) || new THREE.Vector3(rec.x, 0, rec.z);
    dragging = { kind: 'item', rec, dx: rec.x - p.x, dz: rec.z - p.z, on: itemsOn(rec) };
  }

  function moveDrag(x, y) {
    if (!dragging) return;
    const p = floorPoint(x, y);
    if (!p) return;
    const nx = Math.min(HOME.x1 - 0.3, Math.max(HOME.x0 + 0.3, p.x + dragging.dx));
    const nz = Math.min(HOME.z1 - 0.3, Math.max(HOME.z0 + 0.3, p.z + dragging.dz));
    // Your things stay in your own house.
    if (houseOf(roomAt(nx, nz)) !== 0) return;
    const rec = dragging.rec;
    rec.data = { ...rec.data, gx: nx, gz: nz };
    layoutItem(rec);
    carry();
    rec.obj.position.y += 0.25;
    for (const o of dragging.on) o.rec.obj.position.y += 0.25;
  }

  /** The things on a dragged table go along with it. */
  function carry() {
    if (!dragging.on.length && !isSurface(dragging.rec.data)) return;
    const rec = dragging.rec;
    refreshSurfaces();
    for (const o of dragging.on) {
      o.rec.data = { ...o.rec.data, gx: rec.x + o.dx, gz: rec.z + o.dz };
      layoutItem(o.rec);
    }
  }

  function endDrag() {
    if (!dragging) return;
    const rec = dragging.rec;
    layoutItem(rec);
    carry();
    report(rec);
    for (const o of dragging.on) report(o.rec);
    const wasSurface = isSurface(rec.data);
    dragging = null;
    if (wasSurface) relayoutSmall(); // something may have been left without a table under it
  }

  function report(rec) {
    if (rec.data.locked) { rec.data = { ...rec.data, gx: rec.x, gz: rec.z }; return; }
    rec.data = { ...rec.data, gx: rec.x, gz: rec.z, room: rec.room };
    // The app keeps spots as in the house template: undo the street turn (if this house has one).
    const H = HOUSES[0];
    let x = rec.x - H.ox, z = rec.z - H.oz, rot = rec.data.rot || 0;
    if (H.turn) { const q = H.turn.back(x, z); x = q.x; z = q.z; rot = (rot + 4 - H.turn.rot) % 4; }
    bridge.onMoved(rec.data.id, x, z, rot, rec.room);
  }

  // ---------- Choosing a friend: a ring under its feet, and a joystick to walk it ----------
  let selected = null;
  const ringMat = new THREE.MeshBasicMaterial({ color: '#FFD43B', transparent: true, opacity: 0.95, depthWrite: false });
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.56, 32), ringMat);
  ring.rotation.x = -Math.PI / 2;
  ring.visible = false;
  scene.add(ring);
  const markMat = new THREE.MeshBasicMaterial({ color: '#FF5C9A', transparent: true, opacity: 0, depthWrite: false });
  const marker = new THREE.Mesh(new THREE.RingGeometry(0.16, 0.3, 24), markMat);
  marker.rotation.x = -Math.PI / 2;
  scene.add(marker);
  let markT = 0;
  function showMarker(p) { marker.position.set(p.x, 0.04, p.z); markT = 1.4; }

  const joy = document.createElement('div');
  joy.id = 'joy';
  joy.innerHTML = '<div class="knob"></div><button class="close" title="close">✖</button>';
  document.body.appendChild(joy);
  const knob = joy.querySelector('.knob');
  const stick = { id: null, x: 0, y: 0, cx: 0, cy: 0 };
  const JOY_R = 52;
  function setKnob() { knob.style.transform = `translate(${stick.x * JOY_R}px, ${stick.y * JOY_R}px)`; }
  joy.addEventListener('pointerdown', (e) => {
    if (e.target.classList.contains('close')) return;
    e.preventDefault();
    e.stopPropagation();
    joy.setPointerCapture(e.pointerId);
    const r = joy.getBoundingClientRect();
    stick.id = e.pointerId;
    stick.cx = r.left + r.width / 2;
    stick.cy = r.top + r.height / 2;
    moveStick(e);
  });
  function moveStick(e) {
    let dx = (e.clientX - stick.cx) / JOY_R, dy = (e.clientY - stick.cy) / JOY_R;
    const m = Math.hypot(dx, dy);
    if (m > 1) { dx /= m; dy /= m; }
    stick.x = dx; stick.y = dy;
    setKnob();
  }
  joy.addEventListener('pointermove', (e) => { if (e.pointerId === stick.id) moveStick(e); });
  const stickUp = (e) => { if (e.pointerId !== stick.id) return; stick.id = null; stick.x = stick.y = 0; setKnob(); };
  joy.addEventListener('pointerup', stickUp);
  joy.addEventListener('pointercancel', stickUp);
  joy.querySelector('.close').addEventListener('click', (e) => { e.stopPropagation(); select(null); });

  function select(id) {
    const sc = id && chars.get(id);
    if (sc && sc.selfShop) { bridge.onHungryNo(id); id = null; }
    selected = id && chars.has(id) ? id : null;
    ring.visible = !!selected;
    joy.style.display = selected ? 'block' : 'none';
    stick.id = null; stick.x = stick.y = 0; setKnob();
  }
  select(null);

  /** One step of the joystick: slides along walls and furniture instead of going through them. */
  function joyStep(c, dt) {
    const m = Math.hypot(stick.x, stick.y);
    if (m < 0.15) { c.joyWalk = 0; return; }
    c.task = null;
    c.kick = null;
    standUp(c);
    const right = new THREE.Vector3(Math.cos(cam.yaw), 0, -Math.sin(cam.yaw));
    const fwd = new THREE.Vector3(-Math.sin(cam.yaw), 0, -Math.cos(cam.yaw));
    const dir = right.multiplyScalar(stick.x).addScaledVector(fwd, -stick.y);
    const speed = 3.4 * Math.min(1, m);
    const p = c.holder.position;
    const b = blockerFor(c);
    const stuck = b.blocked(p.x, p.z);
    const ok = (x, z) => !b.blocked(x, z) || (stuck && !b.blockedStatic(x, z) && nearestFriend(b, x, z) > nearestFriend(b, p.x, p.z));
    const sx = dir.x * speed * dt / Math.max(m, 1e-6) * Math.min(1, m), sz = dir.z * speed * dt / Math.max(m, 1e-6) * Math.min(1, m);
    if (ok(p.x + sx, p.z + sz)) { p.x += sx; p.z += sz; }
    else if (ok(p.x + sx, p.z)) p.x += sx;
    else if (ok(p.x, p.z + sz)) p.z += sz;
    c.path = [];
    c.goal = null;
    c.stayT = 25;
    c.awake = true;
    turnTo(c, Math.atan2(dir.x, dir.z), dt);
    c.joyWalk = 1;
    // The camera follows the friend you walk.
    goal.target.set(p.x, 0.6, p.z);
    overview = false;
    const r = roomAt(p.x, p.z);
    if (r >= 0) focusRoom = r;
  }
  function nearestFriend(b, x, z) {
    let d = Infinity;
    for (const o of b.others) d = Math.min(d, Math.hypot(o.x - x, o.z - z));
    return d;
  }
  function turnTo(c, want, dt) {
    let diff = want - c.holder.rotation.y;
    diff = Math.atan2(Math.sin(diff), Math.cos(diff));
    c.holder.rotation.y += diff * Math.min(1, dt * 10);
  }

  // ---------- Buttons on the view ----------
  const btn = (label, title, fn) => {
    const b = document.createElement('button');
    b.textContent = label;
    b.title = title;
    b.addEventListener('click', (e) => { e.stopPropagation(); fn(); });
    document.getElementById('buttons').appendChild(b);
  };
  // 🧱: walls always up, or lowered automatically when they hide the room (the default). Remembered on the device.
  let wallsUp = false;
  try { wallsUp = localStorage.getItem('wallsUp') === '1'; } catch (e) { /* no storage */ }
  btn('➕', 'zoom in', () => { goal.dist = Math.max(4, goal.dist * 0.75); });
  btn('➖', 'zoom out', () => {
    goal.dist = Math.min(Math.max(MAX_DIST, span * 1.6), goal.dist * 1.33);
    // All the way out: look at the middle of the town from high up.
    if (goal.dist >= MAX_DIST - 0.5 && STREET >= 0) { goal.target.set((HOUSE.x0 + HOUSE.x1) / 2, 0.6, (HOUSE.z0 + HOUSE.z1) / 2); goal.pitch = Math.max(goal.pitch, 1.0); }
  });
  btn('🔄', 'turn', () => { goal.yaw += Math.PI / 2; });
  btn('🏠', 'whole house', () => {
    if (overview) { focusOn(focusRoom); return; }
    overview = true;
    goal.target.set(HC.x, 0.6, HC.z);
    goal.dist = Math.max(27, span * 1.15);
    goal.pitch = Math.max(goal.pitch, 0.9);
  });
  btn('🧱', 'walls', () => {
    wallsUp = !wallsUp;
    try { localStorage.setItem('wallsUp', wallsUp ? '1' : '0'); } catch (e) { /* no storage */ }
    wallBtn.classList.toggle('on', wallsUp);
  });
  const wallBtn = document.getElementById('buttons').lastElementChild;
  wallBtn.classList.toggle('on', wallsUp);

  // ---------- Animation loop ----------
  const clock = new THREE.Clock();
  let t = 0;
  const zz = [];
  let tickErrors = 0;
  function tick() {
    try {
      frame();
    } catch (e) {
      if (++tickErrors === 1 && window.houseError) window.houseError(e && e.message ? e.message : String(e));
    }
    requestAnimationFrame(tick);
  }
  function frame() {
    const dt = Math.min(0.05, clock.getDelta());
    t += dt;
    // Smooth camera.
    const k = Math.min(1, dt * 6);
    cam.yaw += (goal.yaw - cam.yaw) * k;
    cam.pitch += (goal.pitch - cam.pitch) * k;
    cam.dist += (goal.dist - cam.dist) * k;
    cam.target.lerp(goal.target, k);
    placeCamera();
    if (STREET >= 0) sunAt(Math.round(cam.target.x / 4) * 4, Math.round(cam.target.z / 4) * 4);
    // The friend you control: the chosen one, or else your first friend. Its house has no roof.
    const ctl = chars.get(selected) || [...chars.values()].find((c) => c.main);
    const inside = ctl ? houseOf(roomAt(ctl.holder.position.x, ctl.holder.position.z)) : 0;
    insideNow = inside;
    updateWalls(world, camera.position, cam.target, dt, wallsUp, inside);
    // The office's big sign stands on its roof: away while the roof is open.
    if (OFF && OFF.sign) OFF.sign.visible = inside !== OFFICE;
    if (STORE && STORE.sign) STORE.sign.visible = inside !== SHOP;
    for (const G of GOODS) if (G.sign) G.sign.visible = inside !== G.house;
    const people = [];
    for (const c of chars.values()) people.push({ x: c.holder.position.x, z: c.holder.position.z });
    traffic.update(dt, people);
    // Following a friend that walks somewhere from the panels.
    if (follow) {
      const fc = chars.get(follow);
      if (!fc || (!fc.path.length && !fc.task)) follow = null;
      else goal.target.set(fc.holder.position.x, 0.6, fc.holder.position.z);
    }
    // Far away (the whole town): no fog in the way.
    scene.fog.near = 45 + cam.dist * 1.5;
    scene.fog.far = 90 + cam.dist * 3;

    // Wall items hide when their wall is lowered.
    for (const rec of items.values()) {
      rec.obj.visible = !(rec.wall && rec.wall.k < 0.6);
      const meta = ITEM_META[mid(rec.data)] || {};
      if (meta.fly && !(dragging && dragging.rec === rec)) {
        rec.obj.position.y = rec.baseY + Math.sin(t * 2 + rec.x) * 0.15;
        rec.obj.rotation.y = ((rec.data.rot || 0) * Math.PI) / 2 + Math.sin(t * 0.7 + rec.z) * 0.6;
      }
    }

    let sleepShown = false;
    if (selected && !chars.has(selected)) select(null);
    for (const c of chars.values()) {
      const asleep = asleepAll && !c.awake;
      let walking = 0;
      if (c.stayT > 0) c.stayT -= dt;
      if (c.seat && !(selected === c.id && stick.id != null && Math.hypot(stick.x, stick.y) >= 0.15)) {
        // Sitting: stays on the seat (and rides along if the kid moves the sofa).
        const rec = items.get(c.seat.id);
        if (!rec || rec.wall || !seatOf(rec)) standUp(c);
        else {
          placeSeated(c, rec);
          c.seatT -= dt;
          if (c.seatT <= 0 && !asleep) { standUp(c); c.idle = 1 + Math.random() * 3; }
        }
      } else if (c.kick) {
        // Kicking happens below, after the normal pose.
      } else if (selected === c.id && stick.id != null) {
        joyStep(c, dt);
        walking = c.joyWalk;
      } else if (c.path.length) {
        const tgt = c.path[0];
        const d = new THREE.Vector3().subVectors(tgt, c.holder.position).setY(0);
        // On the town's roads (long ways) a friend you walk somewhere hurries a bit.
        const road = !c.town && c.goal && (ROOMS[roomAt(c.holder.position.x, c.holder.position.z)] || {}).street;
        const speed = (c.main || c.goal ? 3.2 : 1.6) * (road ? 1.8 : 1);
        const step = speed * dt;
        // Another friend stepped into the way?
        const nx = c.holder.position.x + (d.length() > 0 ? (d.x / d.length()) * Math.min(step, d.length()) : 0);
        const nz = c.holder.position.z + (d.length() > 0 ? (d.z / d.length()) * Math.min(step, d.length()) : 0);
        let bump = false;
        for (const o of chars.values()) {
          if (o === c) continue;
          const now = Math.hypot(o.holder.position.x - c.holder.position.x, o.holder.position.z - c.holder.position.z);
          const next = Math.hypot(o.holder.position.x - nx, o.holder.position.z - nz);
          if (next < BODY * 2 && next < now) { bump = true; break; }
        }
        if (bump) {
          if (c.goal) {
            // Wait a moment, then look for another way around.
            c.waitT = (c.waitT || 0) + dt;
            if (c.waitT > 0.8) {
              c.waitT = 0;
              const way = planWay(c, c.goal.x, c.goal.z);
              if (way) c.path = way;
              else ohOh(c);
            }
          } else {
            c.path = [];
            c.idle = 1 + Math.random() * 2;
          }
        } else if (d.length() <= step) {
          c.holder.position.copy(tgt);
          c.path.shift();
          walking = 1;
          if (!c.path.length) { c.goal = null; if (c.task) arrive(c); }
        } else {
          d.normalize();
          c.holder.position.addScaledVector(d, step);
          turnTo(c, Math.atan2(d.x, d.z), dt);
          walking = 1;
        }
      } else if (!asleep) {
        c.idle -= dt;
        if (c.idle <= 0) {
          c.idle = 3 + Math.random() * 5;
          if (!c.main && !(c.stayT > 0) && selected !== c.id && maybeDoSomething(c)) {
            // Off to sit down or kick the ball.
          } else if (!c.main && !(c.stayT > 0) && selected !== c.id) {
            const here = roomAt(c.holder.position.x, c.holder.position.z);
            const to = randomSpotIn(c.town && here >= 0 ? nextTownRoom(here) : here >= 0 ? here : c.room);
            c.path = planWay(c, to.x, to.z) || [];
          } else {
            // The first friend turns to look at you.
            c.lookAtCam = true;
          }
        }
        if (c.lookAtCam || c.talkT > 0) {
          const want = Math.atan2(camera.position.x - c.holder.position.x, camera.position.z - c.holder.position.z);
          let diff = want - c.holder.rotation.y;
          diff = Math.atan2(Math.sin(diff), Math.cos(diff));
          c.holder.rotation.y += diff * Math.min(1, dt * 5);
          if (Math.abs(diff) < 0.05) c.lookAtCam = false;
        }
      }
      if (c.talkT > 0) c.talkT -= dt;
      if (c.cheerT > 0) c.cheerT -= dt;
      const cheer = c.cheerT > 0 ? 1 : 0;
      c.setMood(cheer ? 'cheer' : asleep ? 'sleepy' : 'happy');
      const lying = c.seat && c.seat.kind === 'bed';
      pose(c, t + c.phase, { walking, cheer: c.seat ? 0 : cheer, sleepy: asleep || lying ? 1 : 0 });
      if (lying) c.setMood('sleepy');
      if (c.seat) {
        // Sitting: hips on the seat, legs forward. In bed: lying on the back.
        if (lying) {
          c.root.rotation.x = -Math.PI / 2;
          c.root.position.y = c.seatY;
          c.legL.rotation.x = c.legR.rotation.x = 0;
          c.armL.rotation.x = c.armR.rotation.x = 0;
        } else {
          c.root.rotation.x = 0;
          c.root.position.y = c.seatY - 7 / 16;
          c.legL.rotation.x = c.legR.rotation.x = -1.45;
          c.armL.rotation.x = c.armR.rotation.x = -0.35;
          if (cheer) { c.armL.rotation.z = 2.5; c.armR.rotation.z = -2.5; }
          else if (c.player) {
            // Playing: hands on the keys, one of them presses down with every note.
            const pr = c.pressT > 0 ? c.pressT / 0.16 : 0;
            c.armL.rotation.x = -1.2 + (c.hand === 0 ? pr * 0.25 : Math.sin(t * 3 + c.phase) * 0.04);
            c.armR.rotation.x = -1.2 + (c.hand === 1 ? pr * 0.25 : Math.sin(t * 3 + c.phase + 2) * 0.04);
            c.armL.rotation.z = 0.12;
            c.armR.rotation.z = -0.12;
            c.head.rotation.z = Math.sin(t * 2.2 + c.phase) * 0.1;
          } else if (c.worker || c.atDesk) {
            // Typing on the keyboard.
            c.armL.rotation.x = -1.15 + Math.sin(t * 13 + c.phase) * 0.12;
            c.armR.rotation.x = -1.15 + Math.sin(t * 11 + c.phase + 1) * 0.12;
          }
        }
      }
      if (c.kick) kickStep(c, dt);
      if (c.player) pianoStep(c, dt);
      if (c.eatT > 0) eatStep(c, dt);
      if (!c.guest && !c.town) { carryCheck(c, dt); roomReport(c, dt); }
      // "Oh-oh": a little head shake.
      if (c.shakeT > 0) {
        c.shakeT -= dt;
        c.root.rotation.y = Math.sin(c.shakeT * 30) * 0.25 * (c.shakeT / 0.6);
      } else c.root.rotation.y = 0;
      if (selected === c.id) {
        ring.position.set(c.holder.position.x, c.seat ? c.seatY + 0.03 : 0.04, c.holder.position.z);
        ring.scale.setScalar(1 + Math.sin(t * 5) * 0.08);
      }

      // Speech bubble.
      let line = c.talkT > 0 ? c.talk : null;
      if (!line && asleep && !sleepShown && sleepLine && roomAt(c.holder.position.x, c.holder.position.z) === focusRoom) {
        line = sleepLine;
        sleepShown = true;
      }
      if (line) bubbleFor(c, line, c.talkT > 0 ? c.talkName : null);
      else if (c.bubble) c.bubble.style.display = 'none';
      c.asleep = asleep || (c.seat && c.seat.kind === 'bed');
    }
    for (const rec of [...rolling]) ballStep(rec, dt);
    shopCheck(dt);
    officeCheck(dt);
    if (markT > 0) {
      markT -= dt;
      markMat.opacity = Math.min(1, markT * 1.5);
      marker.scale.setScalar(1 + (1.4 - markT) * 0.5);
    } else markMat.opacity = 0;
    // Floating Z's above sleeping friends, and music notes above the piano.
    updateZz(dt);
    updateNotes(dt);
    renderer.render(scene, camera);
  }

  // ---------- The piano: a friend sits down and plays; the kid picks the tune ----------
  let lastTune = -1;
  let pianoOwner = null; // the friend the tune buttons belong to
  const pianoBox = document.createElement('div');
  pianoBox.id = 'piano';
  document.body.appendChild(pianoBox);
  function startPiano(c) {
    wakeAudio();
    c.player = makePlayer(0);
    c.hand = 0;
    c.pressT = 0;
    pianoTune(c, (lastTune + 1) % TUNES.length);
  }
  function stopPiano(c) {
    c.player = null;
    c.pressT = 0;
    if (pianoOwner === c) {
      pianoOwner = [...chars.values()].find((o) => o.player) || null;
      drawPianoBox();
    }
  }
  function pianoTune(c, k) {
    c.player.setTune(k);
    lastTune = c.player.tune;
    const T = TUNES[c.player.tune];
    say(c.id, `🎹 ${T.emoji} ${T.name}`, false);
    pianoOwner = c;
    drawPianoBox();
  }
  /** The tune buttons at the bottom while a friend plays (and ⏹ to stop). */
  function drawPianoBox() {
    const c = pianoOwner;
    pianoBox.textContent = '';
    pianoBox.style.display = c && c.player ? 'flex' : 'none';
    if (!c || !c.player) return;
    const stop = document.createElement('button');
    stop.textContent = '⏹ די';
    stop.className = 'stop';
    stop.addEventListener('click', (e) => { e.stopPropagation(); standUp(c); c.stayT = 0; c.idle = 1; });
    pianoBox.appendChild(stop);
    TUNES.forEach((T, k) => {
      const b = document.createElement('button');
      b.textContent = `${T.emoji} ${T.name}`;
      if (k === c.player.tune) b.className = 'on';
      b.addEventListener('click', (e) => { e.stopPropagation(); wakeAudio(); if (c.player) pianoTune(c, k); });
      pianoBox.appendChild(b);
    });
  }
  function pianoStep(c, dt) {
    if (!(c.seat && c.seat.kind === 'piano')) { stopPiano(c); return; }
    if (c.pressT > 0) c.pressT -= dt;
    const hits = c.player.step();
    if (hits) {
      c.hand = 1 - c.hand;
      c.pressT = 0.16;
      const rec = items.get(c.seat.id);
      if (rec && Math.random() < 0.6) flyNote(rec);
    }
  }
  const noteMats = ['🎵', '🎶', '♪'].map((e) => {
    const cv = document.createElement('canvas');
    cv.width = cv.height = 64;
    const x = cv.getContext('2d');
    x.font = '48px sans-serif';
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.fillStyle = '#8E6CFF';
    x.fillText(e, 32, 36);
    const tex = new THREE.CanvasTexture(cv);
    tex.colorSpace = THREE.SRGBColorSpace;
    return new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false });
  });
  const notes = [];
  function flyNote(rec) {
    const s = new THREE.Sprite(noteMats[Math.floor(Math.random() * noteMats.length)].clone());
    s.scale.setScalar(0.3);
    s.position.set(rec.x + (Math.random() - 0.5) * 1.2, 1.4, rec.z + (Math.random() - 0.5) * 0.4);
    s.userData.life = 1.8;
    s.userData.dx = (Math.random() - 0.5) * 0.4;
    scene.add(s);
    notes.push(s);
  }
  function updateNotes(dt) {
    for (let i = notes.length - 1; i >= 0; i--) {
      const s = notes[i];
      s.userData.life -= dt;
      s.position.y += dt * 0.6;
      s.position.x += s.userData.dx * dt;
      s.material.opacity = Math.max(0, Math.min(1, s.userData.life / 0.8));
      if (s.userData.life <= 0) { scene.remove(s); s.material.dispose(); notes.splice(i, 1); }
    }
  }

  // ---------- Food home: the shopper carries the bag to the dining table, and the hungry ones eat there ----------
  const EAT_T = 7;
  const foodOnTable = []; // { sprite, eater }
  function emojiSprite(e) {
    const cv = document.createElement('canvas');
    cv.width = cv.height = 96;
    const x = cv.getContext('2d');
    x.font = '76px sans-serif';
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.fillText(e, 48, 54);
    const tex = new THREE.CanvasTexture(cv);
    tex.colorSpace = THREE.SRGBColorSpace;
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthWrite: false }));
    sp.scale.set(0.42, 0.42, 0.42);
    return sp;
  }
  /** The kid's own dining table (or the living-room table, or else the middle of the dining room). */
  function tableSpot() {
    const own = [...items.values()].filter((r) => !r.data.locked && !r.wall && houseOf(r.room) === 0);
    const t = own.find((r) => mid(r.data) === 'table') || own.find((r) => mid(r.data) === 'coffee');
    if (t) {
      const { hx, hz } = itemHalf(mid(t.data), t.data.rot || 0);
      return { x: t.x, z: t.z, y: (ITEM_META[mid(t.data)] || {}).surface || 0.8, hx, hz, room: t.room, rec: t };
    }
    const r = HOUSES[0].first + 1;
    const c = roomCenter(r);
    return { x: c.x, z: c.z, y: 0.05, hx: 0.3, hz: 0.3, room: r, rec: null };
  }
  /** A free floor spot right next to the table, the nearest one to the friend. */
  function besideTable(c, T) {
    const b = blockerFor(c);
    let best = null, bd = Infinity;
    for (let k = 0; k < 24; k++) {
      const a = (k / 24) * Math.PI * 2;
      const x = T.x + Math.cos(a) * (T.hx + 0.5), z = T.z + Math.sin(a) * (T.hz + 0.5);
      if (roomAt(x, z) !== T.room || b.blocked(x, z)) continue;
      const d = Math.hypot(x - c.holder.position.x, z - c.holder.position.z);
      if (d < bd) { bd = d; best = { x, z }; }
    }
    return best;
  }
  function walkTo(c, x, z, task) {
    standUp(c);
    c.kick = null;
    const way = planWay(c, x, z);
    if (!way) return false;
    c.path = way;
    c.goal = way.length ? way[way.length - 1].clone() : null;
    c.waitT = 0;
    c.stayT = 60;
    c.task = task;
    if (!way.length) arrive(c);
    return true;
  }
  function setBag(c, on) {
    if (!c.bag) {
      c.bag = new THREE.Group();
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.34, 0.2), new THREE.MeshLambertMaterial({ color: '#C8A26B' }));
      const top = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.12, 0.12), new THREE.MeshLambertMaterial({ color: '#5CC23A' }));
      top.position.y = 0.22;
      c.bag.add(m, top);
      c.bag.position.set(0.42, 0.62, 0.12);
      c.holder.add(c.bag);
    }
    c.bag.visible = on;
  }
  /** The app: [shopper] brings home the food; each of [eaters] ({id, food: [emojis]}) eats at the table. */
  function bringHome(shopperId, eaters) {
    const c = chars.get(shopperId);
    if (!eaters || !eaters.length) return false;
    if (!c) { deliver(null, eaters); return true; }
    c.homeT = 0;
    c.selfShop = false;
    if (selected === c.id) select(null);
    c.carrying = eaters;
    carryHome(c);
    if (selected !== c.id) follow = c.id;
    return true;
  }
  /** The friend with the food bag walks to the dining table (and puts the food on it there). */
  function carryHome(c) {
    const eaters = c.carrying;
    if (!eaters) return;
    c.carryT = 0;
    const T = tableSpot();
    const spot = besideTable(c, T) || { x: T.x, z: T.z + T.hz + 0.5 };
    setBag(c, true);
    if (!walkTo(c, spot.x, spot.z, { type: 'deliver', eaters })) deliver(c, eaters);
  }
  /**
   * Holding the food bag, a friend only wants to get home and eat. The kid may still walk it around
   * (tap it, then a spot, or the joystick), but: in the dining room it goes straight to the table, and
   * anywhere else, once it stands still for a few seconds, it heads home by itself again.
   */
  function carryCheck(c, dt) {
    if (!c.carrying || c.eatT > 0) return;
    if (c.task && (c.task.type === 'deliver' || c.task.type === 'sit')) return;
    if (c.path.length || (selected === c.id && stick.id != null)) { c.carryT = 0; return; }
    const T = tableSpot();
    const here = roomAt(c.holder.position.x, c.holder.position.z);
    if (here === T.room) {
      // Already sitting at the table: put the food down and eat right here.
      if (c.seat) { deliver(c, c.carrying); return; }
      carryHome(c);
      return;
    }
    c.carryT = (c.carryT || 0) + dt;
    if (c.carryT > (selected === c.id ? 6 : 2)) {
      if (selected === c.id) select(null);
      say(c.id, "I'm hungry! Let's go home and eat! 🏠", false);
      carryHome(c);
    }
  }
  /** The kid pressed the dining room button: the friend with the food goes there to eat. */
  function carryTo(room) {
    const T = tableSpot();
    if (room !== T.room) return;
    for (const c of chars.values()) if (c.carrying && !(c.task && c.task.type === 'deliver') && !(c.eatT > 0)) carryHome(c);
  }
  function deliver(c, eaters) {
    if (c) { setBag(c, false); c.carrying = null; }
    const T = tableSpot();
    const all = [];
    for (const e of eaters) for (const f of e.food || []) all.push({ f, eater: e.id });
    all.forEach((q, k) => {
      const sp = emojiSprite(q.f);
      const a = (k / Math.max(1, all.length)) * Math.PI * 2;
      sp.position.set(T.x + Math.cos(a) * Math.min(0.5, T.hx * 0.6), T.y + 0.2, T.z + Math.sin(a) * Math.min(0.4, T.hz * 0.6));
      scene.add(sp);
      foodOnTable.push({ sprite: sp, eater: q.eater });
    });
    // The shopper calls everyone who lives in the house to come and eat.
    if (c) say(c.id, 'Come and eat, everyone! 🍽️', false);
    for (const e of eaters) {
      const ec = chars.get(e.id);
      if (ec) goEat(ec, T); else bridge.onAte(e.id);
    }
  }
  /** To the table: sit on a free chair next to it if there is one, or else stand by it. Then eat. */
  function goEat(c, T) {
    c.awake = true;
    if (selected === c.id) select(null);
    const chairs = [...items.values()].filter((r) => r.room === T.room && !r.wall && seatOf(r) && !seatOf(r).kind && Math.hypot(r.x - T.x, r.z - T.z) < T.hx + T.hz + 1.6);
    // Already sitting at the table: just eat.
    if (c.seat && chairs.some((ch) => ch.data.id === c.seat.id)) { c.seatT = Math.max(c.seatT, EAT_T + 3); beginEat(c); return; }
    for (const ch of chairs) {
      c.eatAfter = true;
      if (goSit(c, ch, { x: T.x, z: T.z }, true)) { c.stayT = 40; return; }
      c.eatAfter = false;
    }
    const spot = besideTable(c, T);
    if (!spot || !walkTo(c, spot.x, spot.z, { type: 'eat' })) beginEat(c);
  }
  function beginEat(c) {
    c.eatT = EAT_T;
    c.stayT = Math.max(c.stayT || 0, EAT_T + 2);
    const T = tableSpot();
    if (!c.seat) c.holder.rotation.y = Math.atan2(T.x - c.holder.position.x, T.z - c.holder.position.z);
    say(c.id, 'Yum yum! 😋', false);
  }
  function eatStep(c, dt) {
    c.eatT -= dt;
    // Bites: one hand up to the mouth and down again.
    c.armR.rotation.x = -1.6 + Math.sin(t * 7) * 0.5;
    if (c.eatT > 0) return;
    c.eatT = 0;
    for (let i = foodOnTable.length - 1; i >= 0; i--) {
      if (foodOnTable[i].eater === c.id) { scene.remove(foodOnTable[i].sprite); foodOnTable.splice(i, 1); }
    }
    c.cheerT = 1.6;
    bridge.onAte(c.id);
  }

  /**
   * Which room each of the kid's friends really stands in, for the line under the house
   * ("Bella in the living room"). The app picks rooms for them, but the kid can walk them anywhere.
   * Told only when a friend stands still in a room other than the one the app thinks; -1 = out of the house.
   */
  function roomReport(c, dt) {
    if (c.main) return;
    c.reportT = (c.reportT || 0) - dt;
    if (c.reportT > 0) return;
    c.reportT = 1;
    // Also while walking: the app then shows the room the friend is passing through. (The app moves
    // friends to other rooms every few seconds, and one the kid walked somewhere stays where it is,
    // so the app is told again right away; it used to wait, and showed the wrong room meanwhile.)
    const here = roomAt(c.holder.position.x, c.holder.position.z);
    const local = here >= 0 && houseOf(here) === 0 ? here - HOUSES[0].first : -1;
    if (local === c.told && (here === c.room || local < 0)) return;
    c.told = local;
    bridge.onBuddyRoom(c.id, local);
  }

  /** A friend the kid walked to the grocery store opens the shop; one that shopped alone goes home after a bit. */
  let shopClock = 0;
  let insideNow = 0;
  function shopCheck(dt) {
    for (const c of chars.values()) {
      if (c.homeT > 0) {
        c.homeT -= dt;
        if (c.homeT <= 0 && !c.selfShop && !c.task) {
          const to = randomSpotIn(c.room);
          const way = planWay(c, to.x, to.z);
          if (way) { c.path = way; c.goal = way.length ? way[way.length - 1].clone() : null; c.stayT = 0; }
        }
      }
    }
    if (!STORE) return;
    for (const c of chars.values()) {
      if (c.guest || c.town) continue;
      if (c.payT > 0) c.payT -= dt;
      // Into the store: take a cart (not when shopping alone, nor with the food bag). Out again: leave it.
      const here = inStore(c);
      if (here && !c.inShop) {
        c.inShop = true;
        if (!c.selfShop && !c.carrying) { setCart(c, true); bridge.onShop(c.id, 'in'); }
      } else if (!here && c.inShop && c.cartN > 0 && c.cart && c.cart.visible && !c.carrying) {
        // Out of the door with food that is not paid for: back in, and the cashier calls you to pay.
        c.holder.position.set(STORE.door.x, 0, STORE.door.z + 0.7);
        c.holder.rotation.y = 0;
        c.path = [];
        c.goal = null;
        c.task = null;
        if (!(c.payT > 0)) { c.payT = 4; c.shakeT = 0.6; bridge.onShop(c.id, 'unpaid'); }
      } else if (!here && c.inShop) {
        c.inShop = false;
        if (c.cart && c.cart.visible) { setCart(c, false); bridge.onShop(c.id, 'out'); }
      }
      if (c.carrying && c.cart && c.cart.visible) setCart(c, false);
      // The shops for things: the same (a cart at the door, no way out without paying).
      if (!GOODS.length || c.carrying || c.selfShop) continue;
      const G = goodsAt(c);
      if (G && c.inGoods !== G.key) {
        c.inGoods = G.key;
        setCart(c, true);
        bridge.onGoods(c.id, G.key, 'in');
      } else if (!G && c.inGoods) {
        const was = goodsOf(c.inGoods);
        if (was && c.cartN > 0 && c.cart && c.cart.visible) {
          c.holder.position.set(was.entry.x, 0, was.door.z + 0.7 * was.f);
          c.holder.rotation.y = was.f > 0 ? 0 : Math.PI;
          c.path = [];
          c.goal = null;
          c.task = null;
          if (!(c.payT > 0)) { c.payT = 4; c.shakeT = 0.6; bridge.onGoods(c.id, was.key, 'unpaid'); }
        } else {
          c.inGoods = null;
          setCart(c, false);
          bridge.onGoods(c.id, was ? was.key : '', 'out');
        }
      }
    }
  }

  const zMat = new THREE.SpriteMaterial({ map: zTexture(), transparent: true, depthWrite: false });
  let zClock = 0;
  function updateZz(dt) {
    zClock -= dt;
    if (zClock <= 0) {
      zClock = 0.9;
      for (const c of chars.values()) {
        if (!c.asleep) continue;
        const s = new THREE.Sprite(zMat);
        s.scale.set(0.35, 0.35, 0.35);
        s.position.copy(c.holder.position).add(new THREE.Vector3(0.3, 1.8, 0));
        s.userData.life = 2.2;
        scene.add(s);
        zz.push(s);
      }
    }
    for (let i = zz.length - 1; i >= 0; i--) {
      const s = zz[i];
      s.userData.life -= dt;
      s.position.y += dt * 0.35;
      s.position.x += Math.sin(s.userData.life * 3) * dt * 0.2;
      s.material.opacity = 1;
      const k = Math.max(0, s.userData.life / 2.2);
      s.scale.setScalar(0.2 + (1 - k) * 0.25);
      if (s.userData.life <= 0) { scene.remove(s); zz.splice(i, 1); }
    }
  }

  // ---------- What the app tells us ----------
  let lastRoom = -1;
  house = {
    setState(json) {
      try { applyState(typeof json === 'string' ? JSON.parse(json) : json); } catch (e) {
        if (window.houseError) window.houseError(e && e.message ? e.message : String(e));
      }
    },
    say,
    sayEn,
    /** The shopping comes home: see bringHome above. eaters is a JSON list. */
    bringHome(id, eaters) { return bringHome(id, typeof eaters === 'string' ? JSON.parse(eaters) : eaters); },
    /** Walk to the grocery store: the chosen friend (or your first one) with you, or friend id alone. */
    goShop(id, self) {
      const c = id ? chars.get(id) : chars.get(selected) || [...chars.values()].find((q) => q.main);
      if (!c || c.guest || c.town) return false;
      if (c.selfShop && !self) return false;
      if (!goShop(c, !!self)) return false;
      if (!self) {
        follow = c.id;
        overview = false;
        goal.dist = Math.min(Math.max(goal.dist, 14), 18);
      }
      return true;
    },
    focus(room) { focusOn(room); },
    /** What is in the shopper's cart: a JSON list of {e: emoji, n: count}. */
    cart(id, list) { const c = chars.get(id); if (c) fillCart(c, typeof list === 'string' ? JSON.parse(list) : list); },
    /** The shopper walks to a food on the shelf (from the shopping list), or to the register. */
    goShelf(id, food) { return goShelf(chars.get(id), food); },
    goPay(id) { return goPay(chars.get(id)); },
    /** The friend you control walks into a shop for things (key: furniture, decor, toys, garden). */
    goStore(key) {
      const G = goodsOf(key);
      const c = controlled();
      if (!G || !c || c.guest) return false;
      if (c.hunger >= 2 || c.selfShop) { refuse(c); return false; }
      if (!walkTo(c, G.entry.x, G.entry.z, null)) { ohOh(c); return false; }
      c.stayT = 60;
      showMarker(G.entry);
      follow = c.id;
      overview = false;
      goal.dist = Math.min(Math.max(goal.dist, 14), 18);
      return true;
    },
    goodsPay(id, key) { return goGoodsPay(chars.get(id), key); },
    /** A shop's cashier talks (English). */
    goodsCashier(key, text, cheer) {
      const G = goodsOf(key);
      if (!G) return;
      sayEn(G.cashier.id, 'Cashier', text, !!cheer);
    },
    /** Out of the store, onto the pavement in front of it. */
    goOut(id) {
      const c = chars.get(id);
      if (!c || !STORE) return false;
      if (!walkTo(c, STORE.outside.x, STORE.outside.z, null)) return false;
      c.stayT = 20;
      return true;
    },
    /** The cashier talks (English, read out loud by the app). */
    cashier(text, cheer) {
      if (!STORE) return;
      sayEn(STORE.cashier.id, 'Cashier', text, !!cheer);
      const k = chars.get(STORE.cashier.id);
      if (k) k.talkT = Math.max(k.talkT, 5);
    },
    /** Go to work: the chosen friend (or your first one) walks to the office, the camera follows. */
    goWork(id) {
      const c = id ? chars.get(id) : chars.get(selected) || [...chars.values()].find((q) => q.main);
      if (!c || c.guest || c.town) return false;
      if (!goWork(c)) return false;
      follow = c.id;
      overview = false;
      goal.dist = Math.min(Math.max(goal.dist, 14), 18);
      return true;
    },
    /**
     * The boss talks to friend id. then: "desk" = it goes to its office and sits down at the computer;
     * "wait" = it stops and waits there (pay day); anything else = it goes on its way.
     */
    bossSays(text, then, id) {
      if (!OFF) return;
      say(OFF.boss.id, text, false);
      const b = chars.get(OFF.boss.id);
      if (b) b.talkT = Math.max(5, Math.min(9, text.length * 0.09));
      const c = chars.get(id);
      if (!c) return;
      if (then === 'desk') { c.assigned = true; c.deskT = 2.6; c.path = []; c.goal = null; }
      if (then === 'wait') {
        c.resume = c.goal ? c.goal.clone() : null;
        c.path = [];
        c.goal = null;
        c.task = null;
        if (b) c.holder.rotation.y = Math.atan2(b.holder.position.x - c.holder.position.x, b.holder.position.z - c.holder.position.z);
      }
    },
    /** After pay day: the friend goes on to where it was walking. */
    resume(id) {
      const c = chars.get(id);
      if (!c || !c.resume) return;
      const to = c.resume;
      c.resume = null;
      const way = planWay(c, to.x, to.z);
      if (way) { c.path = way; c.goal = way.length ? way[way.length - 1].clone() : null; c.stayT = 25; }
    },
    /** The boss cheers (paid!). */
    bossCheer(text) { if (OFF) say(OFF.boss.id, text, true); },
    /** The kid picked one of their friends in the panel: choose it and fly the camera to it. */
    pick(id) {
      const c = chars.get(id);
      if (!c) return;
      select(id);
      overview = false;
      goal.target.set(c.holder.position.x, 0.6, c.holder.position.z);
      goal.dist = Math.min(goal.dist, 13);
      say(id, '👋', true);
    },
    /** The houses panel: the chosen friend (or your first friend) walks to that house and goes in. */
    goTo(h) {
      const H = HOUSES[h];
      const c = chars.get(selected) || [...chars.values()].find((q) => q.main);
      if (!H || !c) return false;
      if (c.hunger >= 2 || c.selfShop) { refuse(c); return false; }
      // The living room, or else any room of that house that is not the garden.
      const rooms = ROOMS.map((r, i) => i).filter((i) => ROOMS[i].house === h && !ROOMS[i].garden);
      const target = rooms.find((i) => ROOMS[i].kind === 2) ?? rooms[0];
      const to = roomCenter(target);
      if (!sendTo(c, to.x, to.z)) return false;
      follow = c.id;
      overview = false;
      goal.dist = Math.min(Math.max(goal.dist, 14), 18);
      return true;
    },
    /** Look at the street ("street") or at a whole house ("h0", "h1"...). */
    look(where) {
      overview = false;
      if (/^r\d+$/.test(where)) {
        focusOn(Number(where.slice(1)));
        // The dining room button sends the friend with the food bag to the table.
        carryTo(Number(where.slice(1)) + HOUSES[0].first);
        return;
      }
      if (where === 'street' && STREET >= 0) {
        const r = ROOMS[STREET];
        goal.target.set(Math.min(r.x1 - 8, Math.max(r.x0 + 8, cam.target.x)), 0.6, r.z0 + 3);
        goal.dist = 22;
        goal.pitch = Math.max(goal.pitch, 0.8);
        return;
      }
      const H = HOUSES[Number(String(where).slice(1))];
      if (!H) return;
      goal.target.set((H.x0 + H.x1) / 2, 0.6, (H.z0 + H.z1) / 2);
      goal.dist = Math.max(26, Math.max(H.x1 - H.x0, H.z1 - H.z0) * 1.15);
      goal.pitch = Math.max(goal.pitch, 0.9);
    },
  };
  /**
   * Things of another house (h = 1, 2...) come with that house's own room numbers and spots:
   * move them to where that house stands on the street. They can't be moved by hand (locked).
   */
  // People of the town: they stroll along the streets and in the park, and say hello when tapped.
  const TOWN_FOLK = STREET >= 0 ? ['police_g', 'teacher_b', 'builder_g', 'manager_b', 'dancer_g', 'fire_b', 'pilot_g', 'noam'].map((m, k) => ({
    id: 't:' + m, model: m, main: false, locked: true, town: true,
    room: k % 3 === 0 && TOWN.park >= 0 ? TOWN.park : TOWN.roads[(k * 3) % TOWN.roads.length],
  })) : [];
  // People of the office: the boss at the reception desk, and four people at their computers.
  const OFFICE_FOLK = OFF ? [
    { id: OFF.boss.id, model: OFF.boss.model, main: false, locked: true, town: true, room: OFF.lobby, spot: OFF.boss, yaw: OFF.boss.yaw, still: true },
    ...OFF.workers.map((w) => ({ id: w.id, model: w.model, main: false, locked: true, town: true, room: OFF.lobby, chair: w.chair, spot: OFF.boss })),
  ] : [];
  // People of the grocery store: the cashier at the register, and someone shopping with a cart.
  const STORE_FOLK = (STORE ? [STORE.cashier, STORE.shopper].map((p) => ({ id: p.id, model: p.model, main: false, locked: true, town: true, room: STORE.room, spot: p, yaw: p.yaw, still: true })) : [])
    .concat(GOODS.map((G) => ({ id: G.cashier.id, model: G.cashier.model, main: false, locked: true, town: true, room: G.room, spot: G.cashier, yaw: G.cashier.yaw, still: true })));
  buildDisplays();
  /**
   * Nobody in town looks like one of the kids' own friends: a town, office or shop person who would
   * (say a worker that looks like your Bella) gets another look, one no friend of yours has.
   */
  function lookAlikesAway(buddies, folk) {
    const used = new Set(buddies.map((b) => b.model || String(b.id).replace(/^o:/, '')));
    const taken = new Set(folk.map((p) => p.model));
    const spare = CHAR_IDS.filter((m) => !used.has(m) && !taken.has(m));
    return folk.map((p) => {
      if (!used.has(p.model)) return p;
      // Rather a person of the same kind (girl / boy), then any person, then anyone.
      const end = p.model.slice(-2);
      const i = [spare.findIndex((m) => m.endsWith(end)), spare.findIndex((m) => /_[gb]$/.test(m)), 0].find((k) => k >= 0);
      const m = spare.splice(i, 1)[0];
      return m ? { ...p, model: m } : p;
    });
  }
  /** Where a town person may walk next: this street, a street or park next to it. */
  function nextTownRoom(here) {
    const opts = [here];
    for (const d of DOORS) {
      const o = d.a === here ? d.b : d.b === here ? d.a : -1;
      if (o >= 0 && (ROOMS[o].street || ROOMS[o].park)) opts.push(o);
    }
    return opts[Math.floor(Math.random() * opts.length)];
  }
  function inWorld(list) {
    const out = [];
    for (const it of list) {
      if (it.town) { out.push(it); continue; }
      const H = HOUSES[it.h || 0];
      if (!H) continue;
      const o = { ...it };
      if (it.h) { o.room = (it.room || 0) + H.first; o.locked = true; }
      const isItem = 'inRoom' in it;
      // A house turned to stand along the street: its spots and its things turn with it.
      if (isItem && H.turn) o.rot = ((o.rot || 0) + H.turn.rot) % 4;
      if (isItem && o.gx != null && o.gz != null && !isNaN(o.gx) && !isNaN(o.gz)) {
        const q = H.turn ? H.turn.to(o.gx, o.gz) : { x: o.gx, z: o.gz };
        o.gx = q.x + H.ox;
        o.gz = q.z + H.oz;
      }
      out.push(o);
    }
    return out;
  }
  function applyState(s) {
    {
      if (s.walls) world.setWallColors(s.walls);
      asleepAll = !!s.asleep;
      sleepLine = s.sleepLine || '';
      if (s.room != null && s.room !== lastRoom) {
        focusOn(s.room, lastRoom < 0);
        lastRoom = s.room;
      }
      syncItems(inWorld(s.items || []).concat(OFF ? OFF.items : []));
      syncChars(inWorld(s.buddies || []).concat(lookAlikesAway(s.buddies || [], TOWN_FOLK.concat(OFFICE_FOLK, STORE_FOLK))));
      // The other shopper pushes a cart too.
      const sh = STORE && chars.get(STORE.shopper.id);
      if (sh && !sh.cart) { setCart(sh, true); fillCart(sh, [{ e: '🍎', n: 3 }, { e: '🥛', n: 1 }, { e: '🍞', n: 1 }]); }
    }
  }
  window.house = house;

  if (!window.Android) {
    // Plain browser: a demo house, so the scene can be checked without the phone.
    const all = Object.keys(ITEM_MODELS).filter((id) => !['desk', 'pc', 'ochair', 'reception', 'shelf', 'cooler'].includes(id)); // office furniture is not the kid's
    const roomOf = { bed: 0, teddy: 0, lamp: 0, picture: 0, clock: 0, books: 0, guitar: 0, game: 0, unicorn: 0, chair: 1, plates: 1, pizza: 1, cake: 1, teapot: 1, watermelon: 1, candy: 1, cupcake: 1, candle: 1, sofa: 2, tv: 2, piano: 2, plant: 2, rainbow: 2, puzzle: 2, cat: 2, dog: 2, bathtub: 3, toilet: 3, bedrug: 0, nightstand: 0, table: 1, livrug: 2, coffee: 2, sink: 3, mirror: 3, soap: 3, duck: 3, toothbrush: 3, lotion: 3, sponge: 3 };
    const R = rng(5);
    demoState = {
      room: Number(params.get('room') || 0),
      walls: ['#FFD1E3', '#FFF1DC', '#CFF5E1', '#CDEBFF', '#FFF1DC'],
      asleep: params.get('asleep') === '1',
      sleepLine: 'זזז... כולם ישנים. לחצי על מישהו כדי להעיר',
      items: all.filter((id) => params.get('items') !== 'none').map((id) => ({ id, room: roomOf[id] ?? 4, x: R() * 0.85, y: ITEM_META[id]?.wall ? 0.2 : 0.6 + R() * 0.25, inRoom: true })),
      buddies: (params.get('buddies') || 'boni,mika,pitzi,blocky,astro,wizard_g').split(',').map((id, i) => ({ id, room: i === 0 ? Number(params.get('room') || 0) : i % 5, main: i === 0 })),
    };
    if (HOUSES.length > 1) {
      // The neighbour's house: a few things and friends, in that house's own room numbers.
      ['sofa', 'tv', 'bed', 'table', 'ball', 'goal', 'chair', 'bathtub'].forEach((m, k) => demoState.items.push({ id: 'o:' + m, model: m, h: 1, room: { sofa: 2, tv: 2, bed: 0, table: 1, ball: 4, goal: 4, chair: 1, bathtub: 3 }[m], x: R() * 0.85, y: 0.6, inRoom: true }));
      ['astro', 'goli', 'kubi'].forEach((m, k) => demoState.buddies.push({ id: 'o:' + m, model: m, h: 1, room: [2, 4, 0][k], main: false }));
    }
    house.setState(demoState);
    window.__debug = {
      office: () => OFF && { lobby: OFF.lobby, meet: OFF.meet, rooms: OFF.rooms.map((i) => ROOMS[i]), doors: DOORS.filter((d) => OFF.rooms.includes(d.a) || OFF.rooms.includes(d.b)), tries: [[OFF.meet.x, OFF.meet.z], [OFF.cx, OFF.z0 + 1], [OFF.cx, OFF.z0 - 1], [OFF.cx, OFF.z0 + 7.5], [OFF.cx, OFF.z0 + 12]].map(([x, z]) => ({ x, z, room: roomAt(x, z), blocked: blockerFor(null).blocked(x, z), bs: blockerFor(null).blockedStatic(x, z) })) },
      goods: () => GOODS.map((G) => ({ key: G.key, entry: G.entry, pay: G.pay, house: G.house, spots: G.spots.map((q) => ({ id: q.item.id, ...q.stand })) })),
      store: () => STORE && { entry: STORE.entry, pay: STORE.pay, room: STORE.room, slots: STORE.slots.map((q) => ({ id: q.food && q.food.id, ...q.stand })) },
      cartOf: (id) => { const c = chars.get(id); return c && c.cart ? { on: c.cart.visible, n: c.cart.userData.stuff.children.length } : null; },
      gates: () => DOORS.filter((d) => d.gate),
      roofs: () => world.roofs.map((r) => [r.house, r.k, r.group.visible]),
      probe: (x, z) => { const b = blockerFor(null); return [roomAt(x, z), b.blockedStatic(x, z), b.blocked(x, z)]; },
      walk: (x, z) => { const c = chars.get("boni"); return !!planWay(c, x, z); },
      project(id) {
        const rec = items.get(id);
        const c = chars.get(id);
        const o = rec ? rec.obj : c ? c.holder : null;
        if (!o) return null;
        const v = o.position.clone();
        v.y += 0.3;
        v.project(camera);
        return { x: (v.x * 0.5 + 0.5) * window.innerWidth, y: (-v.y * 0.5 + 0.5) * window.innerHeight };
      },
      item(id) { const r = items.get(id); return r && { x: r.x, z: r.z, rot: r.data.rot || 0, room: r.room }; },
      screen(x, z) { const v = new THREE.Vector3(x, 0, z).project(camera); return { x: (v.x * 0.5 + 0.5) * window.innerWidth, y: (-v.y * 0.5 + 0.5) * window.innerHeight }; },
      char(id) { const c = chars.get(id); return c && { model: c.model, x: c.holder.position.x, z: c.holder.position.z, path: c.path.length, talk: c.talkT > 0 ? c.talk : null, selected: selected === id }; },
      chars() { return [...chars.keys()]; },
      use(id, itemId) { const c = chars.get(id), rec = items.get(itemId); if (!c || !rec) return false; return seatOf(rec) ? goSit(c, rec, null, false) : goKick(c, rec, false); },
      state(id) { const c = chars.get(id); return c && { seat: c.seat, task: c.task && c.task.type, kick: !!c.kick, x: c.holder.position.x, z: c.holder.position.z }; },
      rolling() { return rolling.size; },
      roll(id, vx, vz, by) { const r = items.get(id); if (r) rollBall(r, vx, vz, chars.get(by)); },
      place(id, x, z, rot = 0) { const r = items.get(id); if (!r) return; r.data = { ...r.data, gx: x, gz: z, rot }; layoutItem(r); refreshSurfaces(); },
      placeChar(id, x, z) { const c = chars.get(id); if (c) { c.holder.position.set(x, 0, z); c.path = []; c.stayT = 99; } },
      hit(x, y) { const h = hitTest(x, y); return h && { kind: h.kind, id: h.id }; },
      select(id) { select(id); },
      tapFloor(x, z) { const c = chars.get(selected); return c ? sendTo(c, x, z) : false; },
      world: () => ({ houses: HOUSES.map((h) => ({ x0: h.x0, x1: h.x1, z0: h.z0, z1: h.z1, first: h.first, garden: h.garden })), street: STREET >= 0 ? ROOMS[STREET] : null }),
    };
  }
  if (params.get('yaw')) { goal.yaw = cam.yaw = Number(params.get('yaw')); }
  if (params.get('pitch')) { goal.pitch = cam.pitch = Number(params.get('pitch')); }
  if (params.get('dist')) { goal.dist = cam.dist = Number(params.get('dist')); }
  placeCamera();
  tick();
  try { bridge.onReady(); } catch (e) { if (window.houseError) window.houseError('bridge: ' + e.message); }
}


function zTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 16;
  const x = c.getContext('2d');
  x.fillStyle = '#8E6CFF';
  [[3, 3, 10, 2], [9, 5, 2, 2], [7, 7, 2, 2], [5, 9, 2, 2], [3, 11, 10, 2]].forEach(([a, b, w, h]) => x.fillRect(a, b, w, h));
  const t = new THREE.CanvasTexture(c);
  t.magFilter = THREE.NearestFilter;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export { CHAR_IDS };
