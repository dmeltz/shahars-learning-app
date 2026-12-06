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
/**
 * On the street a house stands with its long side along the road and its garden at the front.
 * A template that is deeper than it is wide (like "corner") is turned a quarter: (x, z) -> (D - z, x),
 * where D is its depth. turn.to / turn.back change a spot between the template and the turned house.
 */
function turned(L) {
  const b = boundsOf(L.rooms);
  const W = b.x1, D = b.z1;
  if (!(D - b.z0 > W - b.x0) || !WORLD.street) return L;
  const to = (x, z) => ({ x: D - z, z: x });
  const rooms = L.rooms.map((r) => {
    const p = to(r.x0, r.z0), q = to(r.x1, r.z1);
    return { ...r, x0: Math.min(p.x, q.x), x1: Math.max(p.x, q.x), z0: Math.min(p.z, q.z), z1: Math.max(p.z, q.z) };
  });
  const doors = L.doors.map((d) => (d.axis === 'x' ? { ...d, axis: 'z', c: d.c, p: D - d.p } : { ...d, axis: 'x', c: D - d.c, p: d.p }));
  const side = { N: 'E', S: 'W', W: 'N', E: 'S' };
  const windows = {};
  Object.entries(L.windows || {}).forEach(([key, v]) => {
    const k = key[0], sd = key.slice(1), ns = side[sd];
    const f = (p) => (sd === 'W' || sd === 'E' ? D - p : p);
    windows[k + ns] = Array.isArray(v) ? v.map(f) : f(v);
  });
  const turn = { to, back: (x, z) => ({ x: z, z: D - x }), rot: 3 };
  return { ...L, rooms, doors, windows, turn };
}
const front = boundsOf(byId(WORLD.houses[0].layout).rooms).z1;
export const FRONT = front;
export const ROOMS = [];
export const DOORS = [];
const WINDOWS = {};
export const HOUSES = [];
{
  let cursor = 0;
  WORLD.houses.forEach((h, i) => {
    const L = turned(byId(i === 0 ? WORLD.houses[0].layout : h.layout));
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
    HOUSES.push({ ...h, layout: L.id, first, ox, oz, turn: L.turn || null, ...hb, garden: first + L.rooms.findIndex((r) => r.garden) });
    cursor = Math.max(cursor, hb.x1);
  });
}
export const STREET = WORLD.street ? ROOMS.length : -1;
/**
 * The town (the map Daniel approved): a ring road around the town, one street across it from top
 * to bottom and one from side to side. The kids' houses stand along the top of the ring, their
 * garden gates open onto it. Inside the ring: a public park (you can walk in it), the shops, the
 * practice schools, and other buildings (seen from outside only, for now).
 * Roads are outdoor "rooms"; where two roads meet there is an opening as wide as the road.
 */
export const TOWN = { roads: [], lines: [], blocks: {}, buildings: [], park: -1, goods: [] };
/**
 * The foods of the grocery store (the app sends its list; this one is for the browser demo), and
 * the colours of their little boxes on the shelves.
 */
const DEMO_FOODS = [
  ['pasta', '🍝', 'pasta', 16], ['rice', '🍚', 'rice', 15], ['bread', '🍞', 'bread', 14], ['cheese', '🧀', 'cheese', 22],
  ['eggs', '🥚', 'eggs', 20], ['milk', '🥛', 'milk', 12], ['apple', '🍎', 'apple', 5], ['banana', '🍌', 'banana', 4],
  ['orange', '🍊', 'orange', 5], ['pear', '🍐', 'pear', 6], ['peach', '🍑', 'peach', 7], ['mango', '🥭', 'mango', 9],
  ['kiwi', '🥝', 'kiwi', 4], ['lemon', '🍋', 'lemon', 3], ['avocado', '🥑', 'avocado', 8], ['carrot', '🥕', 'carrot', 3],
  ['tomato', '🍅', 'tomato', 4], ['cucumber', '🥒', 'cucumber', 3], ['potato', '🥔', 'potato', 4], ['pepper', '🫑', 'pepper', 6],
  ['onion', '🧅', 'onion', 3],
].map(([id, emoji, en, price]) => ({ id, emoji, en, price, tag: price + ' ₪' }));
export const FOOD_COLORS = {
  pasta: '#F2C14E', rice: '#FFFFFF', bread: '#C98A55', cheese: '#FFD43B', eggs: '#F3E2C3', milk: '#EAF4FF',
  apple: '#E53935', banana: '#FFE135', orange: '#FB8C00', pear: '#C0CA33', peach: '#FFAB91', mango: '#FFB300',
  kiwi: '#7CB342', lemon: '#FFF176', avocado: '#558B2F', carrot: '#FF7043', tomato: '#E53935', cucumber: '#43A047',
  potato: '#BCAAA4', pepper: '#66BB6A', onion: '#D7B899',
};
/** The "house" number of the office building's rooms (see buildOffice). */
export const OFFICE = -2;
/** The "house" number of the grocery store's room (see buildStore). */
export const SHOP = -3;
export const OBSTACLES = [];
if (WORLD.street) {
  const F = front, RW = 9;
  const hx1 = Math.max(...HOUSES.map((h) => h.x1));
  const x0 = -14, x1 = Math.max(88, Math.ceil(hx1 + 27));
  const vx = Math.round((x0 + x1) / 2 - RW / 2);
  const hz = F + 35, bot = F + 70, south = F + 101;
  const road = (name, rx0, rz0, rx1, rz1) => {
    ROOMS.push({ x0: rx0, x1: rx1, z0: rz0, z1: rz1, garden: true, street: true, kind: -1, house: -1, name });
    TOWN.roads.push(ROOMS.length - 1);
    return ROOMS.length - 1;
  };
  const top = road('top', x0, F, x1, F + RW); // = STREET
  // A gate in the front fence of every garden.
  for (const hh of HOUSES) {
    const g = ROOMS[hh.garden];
    DOORS.push({ a: hh.garden, b: top, axis: 'z', c: F, p: Math.round((g.x0 + g.x1) / 2), gate: true });
  }
  const l1 = road('left', x0, F + RW, x0 + RW, hz), l2 = road('left', x0, hz + RW, x0 + RW, bot);
  const r1 = road('right', x1 - RW, F + RW, x1, hz), r2 = road('right', x1 - RW, hz + RW, x1, bot);
  const v1 = road('mid', vx, F + RW, vx + RW, hz), v2 = road('mid', vx, hz + RW, vx + RW, bot);
  const h = road('cross', x0 - 12, hz, x1 + 12, hz + RW);
  const bt = road('bottom', x0, bot, x1, bot + RW);
  const v3 = road('mid', vx, bot + RW, vx + RW, south);
  const open = (a, b, axis, c, p, w = RW) => DOORS.push({ a, b, axis, c, p, w });
  for (const [a, b, xx] of [[top, l1, x0], [top, v1, vx], [top, r1, x1 - RW]]) open(a, b, 'z', F + RW, xx + RW / 2);
  for (const [a, b, xx] of [[l1, h, x0], [v1, h, vx], [r1, h, x1 - RW]]) open(a, b, 'z', hz, xx + RW / 2);
  for (const [a, b, xx] of [[h, l2, x0], [h, v2, vx], [h, r2, x1 - RW]]) open(a, b, 'z', hz + RW, xx + RW / 2);
  for (const [a, b, xx] of [[l2, bt, x0], [v2, bt, vx], [r2, bt, x1 - RW]]) open(a, b, 'z', bot, xx + RW / 2);
  open(bt, v3, 'z', bot + RW, vx + RW / 2);
  // The park fills the top-left block, with a gate on each side.
  const pk = { x0: x0 + RW, x1: vx, z0: F + RW, z1: hz };
  ROOMS.push({ ...pk, garden: true, park: true, kind: -2, house: -1, name: 'park' });
  const park = ROOMS.length - 1;
  TOWN.park = park;
  const pmx = Math.round((pk.x0 + pk.x1) / 2), pmz = Math.round((pk.z0 + pk.z1) / 2);
  open(park, top, 'z', pk.z0, pmx, 2.6);
  open(park, h, 'z', pk.z1, pmx, 2.6);
  open(park, l1, 'x', pk.x0, pmz, 2.6);
  open(park, v1, 'x', pk.x1, pmz, 2.6);
  // In the park: a pond, a playground and a few trees, which you walk around.
  // Both stand in the top corners, clear of the paths that cross the park from gate to gate
  // (they used to sit across the side-to-side path, so friends had to walk around them).
  const pathZ = (pk.z0 + pk.z1) / 2 - 0.9 - 1.2;
  const pond = { x0: pk.x0 + 4, x1: pk.x0 + 12, z0: pathZ - 8, z1: pathZ };
  const play = { x0: pk.x1 - 11, x1: pk.x1 - 4, z0: pathZ - 6, z1: pathZ };
  OBSTACLES.push(pond, play);
  TOWN.pond = pond; TOWN.play = play;
  TOWN.trees = [[pk.x0 + 2.5, pk.z0 + 2.5], [pk.x1 - 2.5, pk.z0 + 2.5], [pk.x0 + 2.5, pk.z1 - 2.5], [pk.x1 - 2.5, pk.z1 - 2.5], [pk.x0 + 16, pk.z0 + 4], [pk.x0 + 18, pk.z1 - 4]];
  for (const [tx, tz] of TOWN.trees) OBSTACLES.push({ x0: tx - 0.3, x1: tx + 0.3, z0: tz - 0.3, z1: tz + 0.3 });
  TOWN.benches = [[pmx - 3, pk.z0 + 5.5], [pmx + 3, pk.z1 - 5.5]];
  for (const [bx, bz] of TOWN.benches) OBSTACLES.push({ x0: bx - 1, x1: bx + 1, z0: bz - 0.35, z1: bz + 0.35 });
  // Asphalt (centre lines of the roads), for drawing and for the cars.
  TOWN.lines = [
    { axis: 'x', c: F + RW / 2, a: x0 + 2, b: x1 - 2, loop: true },
    { axis: 'x', c: bot + RW / 2, a: x0 + 2, b: x1 - 2, loop: true },
    { axis: 'z', c: x0 + RW / 2, a: F + 2, b: bot + RW - 2, loop: true },
    { axis: 'z', c: x1 - RW / 2, a: F + 2, b: bot + RW - 2, loop: true },
    { axis: 'z', c: vx + RW / 2, a: F + 2, b: south },
    { axis: 'x', c: hz + RW / 2, a: x0 - 12, b: x1 + 12 },
  ];
  TOWN.ring = { x0: x0 + RW / 2, x1: x1 - RW / 2, z0: F + RW / 2, z1: bot + RW / 2 };
  TOWN.box = { x0, x1, vx, hz, bot, south, F, RW };
  // The other blocks: buildings to look at. [x, z, w, d, floors, color, sign]
  const B = (x, z, w, d, floors, color, sign, kind, sub) => TOWN.buildings.push({ x, z, w, d, floors, color, sign, kind, sub });
  const ne = { x0: vx + RW, x1: x1 - RW, z0: F + RW, z1: hz };
  const sw = { x0: x0 + RW, x1: vx, z0: hz + RW, z1: bot };
  const se = { x0: vx + RW, x1: x1 - RW, z0: hz + RW, z1: bot };
  const cols = (blk, n) => { const w = (blk.x1 - blk.x0 - 2 - (n - 1) * 1.5) / n; return [...Array(n)].map((_, i) => ({ x: blk.x0 + 1 + w / 2 + i * (w + 1.5), w })); };
  // The shops for things for the house: two on the top street, two on the cross street (you walk in).
  {
    const defs = WORLD.shops && WORLD.shops.length ? WORLD.shops : DEMO_SHOPS();
    const sw2 = (ne.x1 - ne.x0 - 2 - 1.5) / 2, D = 12;
    defs.filter((d) => d.key !== 'homes').slice(0, 4).forEach((def, i) => {
      const X0 = ne.x0 + 1 + (i % 2) * (sw2 + 1.5);
      const front = i < 2;
      buildGoodsShop(front ? top : h, X0, front ? ne.z0 : ne.z1 - D, sw2, D, front ? 'N' : 'S', def, -4 - i);
    });
  }
  buildOffice(sw, h);
  cols(sw, 2).forEach((c, i) => B(c.x, sw.z1 - 5, c.w, 6, 2, ['#FFF3A0', '#C8B6FF'][i], ['📚 ספרייה', '🏦 בנק'][i], 'civic'));
  const sec = cols(se, 3);
  B(sec[0].x, se.z0 + 6, sec[0].w, 8, 4, '#D9D4CB', '🏢 בניין', 'tower');
  B(sec[1].x, se.z0 + 6, sec[1].w, 8, 2, '#E8F0F7', '🏥 מרפאה', 'clinic');
  B(sec[2].x, (se.z0 + se.z1) / 2, sec[2].w, se.z1 - se.z0 - 4, 7, '#E3B5A4', '🏢 מגדל', 'tower');
  B((sec[0].x + sec[1].x) / 2, se.z1 - 5.5, sec[1].x - sec[0].x + sec[1].w, 7, 1, '#FF7B6B', '🚒 תחנת כיבוי', 'fire');
  B(x0 + 4, bot + RW + 7, 12, 8, 1, '#F2F2F2', '⛽ תחנת דלק', 'gas');
  buildStore(bt, vx + RW + 1, bot + RW);
  // The house shop (where you buy a new house), next to the grocery, where the post office was.
  {
    const defs = WORLD.shops && WORLD.shops.length ? WORLD.shops : DEMO_SHOPS();
    const homes = defs.find((d) => d.key === 'homes');
    const hx0 = vx + RW + 21;
    if (homes) buildGoodsShop(bt, hx0, bot + RW, x1 - RW - 1 - hx0, 12, 'N', homes, -8);
  }
  B(x0 - 8, F + 18, 7, 8, 1, '#F7E3C8', '', 'home');
  B(x0 - 8, hz + RW + 12, 7, 8, 1, '#E3F0D8', '', 'home');
  B(x1 + 8, F + 18, 8, 8, 1, '#DDE7F7', '', 'home');
  B(x1 + 8, hz + RW + 12, 8, 9, 2, '#F7DDE7', '', 'home');
}
/**
 * The office building: where the kids' friends go to work, and work = practice. It stands in the
 * bottom-left block of the town with its door on the cross street, and it is made of rooms like a
 * house (you walk in): a lobby where the boss stands, a corridor, the kid's own office straight
 * ahead (desk, computer, chair), and four more offices where other people sit at their computers.
 * Its rooms belong to "house" OFFICE, so it has its own roof that opens when your friend goes in.
 */
function buildOffice(blk, road) {
  const c = Math.round((blk.x0 + blk.x1) / 2), z0 = blk.z0;
  const room = (name, x0, zz0, x1, zz1, kind, wall) => {
    ROOMS.push({ x0, x1, z0: zz0, z1: zz1, garden: false, kind, house: OFFICE, office: name, wall });
    return ROOMS.length - 1;
  };
  const lobby = room('lobby', c - 4, z0, c + 4, z0 + 6, 11, '#FFF3D6');
  const A = room('a', c - 12, z0, c - 4, z0 + 6, 10, '#DCE9F7');
  const B = room('b', c + 4, z0, c + 12, z0 + 6, 10, '#E2F4DC');
  const hall = room('hall', c - 12, z0 + 6, c + 12, z0 + 9, 12, '#F4F1EA');
  const C = room('c', c - 12, z0 + 9, c - 4, z0 + 15, 10, '#FBE3EC');
  const mine = room('mine', c - 4, z0 + 9, c + 4, z0 + 15, 13, '#FFE7A8');
  const E = room('e', c + 4, z0 + 9, c + 12, z0 + 15, 10, '#E8E0FF');
  DOORS.push({ a: lobby, b: road, axis: 'z', c: z0, p: c });
  for (const [r, p] of [[lobby, c], [A, c - 8], [B, c + 8]]) DOORS.push({ a: r, b: hall, axis: 'z', c: z0 + 6, p });
  for (const [r, p] of [[C, c - 8], [mine, c], [E, c + 8]]) DOORS.push({ a: r, b: hall, axis: 'z', c: z0 + 9, p });
  WINDOWS[`${A}N`] = [c - 10.5, c - 6]; WINDOWS[`${B}N`] = [c + 6, c + 10.5];
  WINDOWS[`${lobby}N`] = [c - 2.6, c + 2.6];
  WINDOWS[`${C}S`] = [c - 10, c - 6]; WINDOWS[`${mine}S`] = [c - 2, c + 2]; WINDOWS[`${E}S`] = [c + 6, c + 10];
  WINDOWS[`${A}W`] = z0 + 3; WINDOWS[`${C}W`] = z0 + 12; WINDOWS[`${B}E`] = z0 + 3; WINDOWS[`${E}E`] = z0 + 12;
  // Furniture: not the kid's, nobody can move it (like the things in the other kid's house).
  const items = [];
  const put = (id, model, x, z, rot = 0) => items.push({ id: 'w:' + id, model, gx: x, gz: z, rot, inRoom: true, locked: true, town: true });
  // A desk with a computer on it and a chair in front of it (whoever sits faces the screen).
  const desk = (k, x, z) => {
    put('desk_' + k, 'desk', x, z);
    put('pc_' + k, 'pc', x, z - 0.05);
    put('chair_' + k, 'ochair', x, z + 1.05, 2);
  };
  desk('a', c - 8, z0 + 1.4); put('plant_a', 'plant', c - 11.2, z0 + 5.1); put('shelf_a', 'shelf', c - 4.5, z0 + 3, 3);
  desk('b', c + 8, z0 + 1.4); put('cooler_b', 'cooler', c + 11.3, z0 + 5.2); put('plant_b', 'plant', c + 4.8, z0 + 5.1);
  desk('c', c - 8, z0 + 11.4); put('shelf_c', 'shelf', c - 11.5, z0 + 12, 1); put('plant_c', 'plant', c - 4.8, z0 + 14.2);
  desk('e', c + 8, z0 + 11.4); put('plant_e', 'plant', c + 11.2, z0 + 14.2); put('books_e', 'books', c + 8.7, z0 + 11.3);
  desk('mine', c + 1.4, z0 + 11.5); put('plant_mine', 'plant', c - 3.2, z0 + 14.2); put('shelf_mine', 'shelf', c - 3.5, z0 + 11.6, 1);
  put('books_mine', 'books', c + 2.15, z0 + 11.35); put('pic_mine', 'picture', c + 2.6, z0 + 9.3);
  put('desk_boss', 'reception', c + 2.3, z0 + 3, 3); put('plant_l1', 'plant', c - 3.2, z0 + 0.9); put('plant_l2', 'plant', c + 3.2, z0 + 0.9);
  put('cooler_l', 'cooler', c - 3.3, z0 + 4.6); put('clock_l', 'clock', c - 2, z0 + 5.8);
  TOWN.office = {
    lobby, hall, mine, rooms: [lobby, A, B, hall, C, mine, E],
    x0: c - 12, x1: c + 12, z0, z1: z0 + 15, cx: c,
    items,
    chair: 'w:chair_mine',
    // The boss stands behind the reception desk, facing the way in; you stop in front of the desk.
    boss: { id: 'w:manager_g', model: 'manager_g', x: c + 3.3, z: z0 + 3, yaw: -Math.PI / 2 },
    meet: { x: c + 1.1, z: z0 + 3 },
    workers: [['teacher_g', 'a'], ['pilot_b', 'b'], ['builder_b', 'c'], ['dancer_g', 'e']].map(([m, k]) => ({ id: 'w:' + m, model: m, chair: 'w:chair_' + k })),
  };
}

/**
 * The grocery store: a shop you walk into. A cart corner at the door, the register with the
 * cashier, and two rows of shelves (food on both sides) with a price tag over every food. Your
 * friend takes a cart at the door, you tap a food on a shelf and it walks there and puts one in the
 * cart, and at the register the cashier asks how much it all costs.
 */
function buildStore(road, X0, Z0) {
  const W = 18, D = 12;
  ROOMS.push({ x0: X0, x1: X0 + W, z0: Z0, z1: Z0 + D, garden: false, kind: 14, house: SHOP, shop: true, wall: '#FFF8E6' });
  const room = ROOMS.length - 1;
  const doorX = X0 + 3;
  DOORS.push({ a: room, b: road, axis: 'z', c: Z0, p: doorX });
  WINDOWS[`${room}N`] = [X0 + 9, X0 + 12.5, X0 + 16];
  WINDOWS[`${room}E`] = Z0 + 6;
  const box = (x0, x1, z0, z1) => OBSTACLES.push({ x0: X0 + x0, x1: X0 + x1, z0: Z0 + z0, z1: Z0 + z1 });
  // The register: a counter along the front wall, the cashier behind it, you pay in front of it.
  const counter = { x0: 6.5, x1: 10, z0: 1.6, z1: 2.4 };
  box(counter.x0, counter.x1, counter.z0, counter.z1);
  box(0.3, 1.7, 0.5, 2.7); // the carts at the door
  // Two rows of shelves, open on both sides.
  const rows = [{ z0: 4.6, z1: 5.4 }, { z0: 8.0, z1: 8.8 }];
  const sx0 = 4.5, sx1 = 15.5;
  for (const r of rows) box(sx0, sx1, r.z0, r.z1);
  box(4.5, 15.5, 11.1, 12); // freezers along the back wall
  const foods = (WORLD.foods && WORLD.foods.length ? WORLD.foods : DEMO_FOODS);
  // Four shelf faces: front row (towards the door and away), back row (both sides).
  const faces = [
    { z: rows[0].z0, out: -1 }, { z: rows[0].z1, out: 1 },
    { z: rows[1].z0, out: -1 }, { z: rows[1].z1, out: 1 },
  ];
  const slots = [];
  let k = 0;
  faces.forEach((f, fi) => {
    const n = Math.floor(foods.length / 4) + (fi < foods.length % 4 ? 1 : 0);
    const w = (sx1 - sx0) / Math.max(1, n);
    for (let i = 0; i < n; i++, k++) {
      const x = X0 + sx0 + w * (i + 0.5);
      const z = Z0 + f.z;
      slots.push({
        food: foods[k], x, z, w, out: f.out,
        stand: { x, z: z + f.out * 0.95 },
        // Facing the shelf.
        yaw: f.out < 0 ? 0 : Math.PI,
      });
    }
  });
  TOWN.store = {
    room, x0: X0, x1: X0 + W, z0: Z0, z1: Z0 + D, cx: X0 + W / 2,
    door: { x: doorX, z: Z0 },
    // Just inside the door (where you take a cart), and on the pavement in front of it.
    entry: { x: doorX, z: Z0 + 1.7 },
    outside: { x: doorX, z: Z0 - 2 },
    counter: { x0: X0 + counter.x0, x1: X0 + counter.x1, z0: Z0 + counter.z0, z1: Z0 + counter.z1 },
    cashier: { id: 'g:cashier', model: 'sali_g', x: X0 + 8.6, z: Z0 + 0.9, yaw: 0 },
    pay: { x: X0 + 8.4, z: Z0 + 3.35 },
    shopper: { id: 'g:shopper', model: 'teacher_b', x: X0 + 12.5, z: Z0 + 10.0, yaw: Math.PI },
    rows: rows.map((r) => ({ x0: X0 + sx0, x1: X0 + sx1, z0: Z0 + r.z0, z1: Z0 + r.z1 })),
    slots,
  };
}

/** Shops for the browser demo (the app sends the real ones, with all the shop's items). */
function DEMO_SHOPS() {
  const it = (id, emoji, en, price) => ({ id, emoji, en, he: en, price });
  return [
    { key: 'furniture', title: '🛋️ רהיטים', sub: 'Furniture', color: '#FFB86B', items: [it('bed', '🛏️', 'bed', 300), it('sofa', '🛋️', 'sofa', 350), it('table', '🍽️', 'table', 300), it('chair', '🪑', 'chair', 120), it('armchair', '💺', 'armchair', 200), it('bathtub', '🛁', 'bathtub', 400), it('toilet', '🚽', 'toilet', 250), it('nightstand', '🗄️', 'nightstand', 150)] },
    { key: 'decor', title: '🖼️ עיצוב לבית', sub: 'Home decor', color: '#C8B6FF', items: [it('picture', '🖼️', 'picture', 140), it('clock', '🕰️', 'clock', 130), it('lamp', '💡', 'lamp', 120), it('rug_heart', '❤️', 'heart rug', 160), it('plant', '🪴', 'plant', 90), it('mirror', '🪞', 'mirror', 200)] },
    { key: 'toys', title: '🧸 צעצועים', sub: 'Toys', color: '#FF8FB1', items: [it('teddy', '🧸', 'teddy bear', 150), it('guitar', '🎸', 'guitar', 350), it('ball', '⚽', 'ball', 110), it('piano', '🎹', 'piano', 700), it('tv', '📺', 'TV', 500), it('unicorn', '🦄', 'unicorn', 900)] },
    { key: 'homes', title: '🏡 חנות בתים', sub: 'Houses for sale', color: '#8EC5FF', items: LAYOUTS.map((l) => ({ id: 'layout:' + l.id, layout: l.id, emoji: '🏠', en: l.id, price: l.price || 0, tag: l.price ? l.price + ' ₪' : '✓ free' })) },
    { key: 'garden', title: '🌻 גינה וחיות', sub: 'Garden & pets', color: '#9BE38F', items: [it('tree', '🌳', 'tree', 400), it('flower', '🌻', 'flower', 90), it('cat', '🐱', 'cat', 600), it('dog', '🐶', 'dog', 600), it('fountain', '⛲', 'fountain', 700), it('butterfly', '🦋', 'butterfly', 120)] },
  ];
}
/** The "house" numbers of the shops for things: -4, -5, -6, -7 (the grocery is SHOP = -3). */
export const isShop = (house) => house <= SHOP;
/**
 * A shop for things for the house. Like the grocery: you walk in, a cart waits at the door, the
 * cashier stands behind the register. The things stand on low white stands in rows, each with its
 * price tag; tap one and your friend walks there and puts it in the cart. face: the side of the door
 * (N = on the street above it, S = on the street below it); everything inside is laid out from the door.
 */
function buildGoodsShop(road, X0, Z0, W, D, face, def, house) {
  ROOMS.push({ x0: X0, x1: X0 + W, z0: Z0, z1: Z0 + D, garden: false, kind: 15, house, shop: true, wall: def.wall || '#FFF6FB' });
  const room = ROOMS.length - 1;
  const f = face === 'N' ? 1 : -1;
  const wz = face === 'N' ? Z0 : Z0 + D; // the front wall
  const X = (lx) => X0 + lx, Z = (lz) => wz + f * lz;
  const P = (lx, lz) => ({ x: X(lx), z: Z(lz) });
  const yaw = (y) => (f > 0 ? y : Math.PI - y);
  const box = (x0, x1, z0, z1) => OBSTACLES.push({ x0: X(x0), x1: X(x1), z0: Math.min(Z(z0), Z(z1)), z1: Math.max(Z(z0), Z(z1)) });
  const doorX = X0 + 3;
  DOORS.push({ a: room, b: road, axis: 'z', c: wz, p: doorX });
  WINDOWS[`${room}${face}`] = [X0 + 9, X0 + 12.5];
  WINDOWS[`${room}E`] = Z0 + D / 2;
  const counter = { x0: 6.5, x1: 10, z0: 1.6, z1: 2.4 };
  box(counter.x0, counter.x1, counter.z0, counter.z1);
  box(0.3, 1.7, 0.5, 2.7);
  const items = def.items || [];
  const rowsZ = [4.6, 7.6, 10.4];
  const cols = Math.max(1, Math.ceil(items.length / rowsZ.length));
  const ax0 = 3.6, ax1 = W - 1.6;
  const w = (ax1 - ax0) / cols;
  const size = Math.min(1.5, w - 0.45);
  const spots = items.map((item, k) => {
    const r = Math.floor(k / cols), c = k % cols;
    const lx = ax0 + w * (c + 0.5), lz = rowsZ[r];
    box(lx - size / 2, lx + size / 2, lz - size / 2, lz + size / 2);
    return {
      item, ...P(lx, lz), w, size,
      stand: P(lx, lz - size / 2 - 0.75),
      // The friend faces the stand; the thing on it faces the friend.
      yaw: yaw(0), rot: f > 0 ? 2 : 0,
    };
  });
  const shop = {
    key: def.key, title: def.title, sub: def.sub, color: def.color || '#FFB86B', house, room, face, f,
    x0: X0, x1: X0 + W, z0: Z0, z1: Z0 + D, cx: X0 + W / 2,
    door: { x: doorX, z: wz },
    entry: P(3, 1.7),
    outside: P(3, -2),
    counter: { x0: X(counter.x0), x1: X(counter.x1), z0: Math.min(Z(counter.z0), Z(counter.z1)), z1: Math.max(Z(counter.z0), Z(counter.z1)) },
    cashier: { id: 's:' + def.key, model: def.cashier || 'manager_b', ...P(8.6, 0.9), yaw: yaw(0) },
    pay: P(8.4, 3.35),
    carts: [0, 1, 2].map((k) => P(1.0, 1.0 + k * 0.45)),
    spots,
  };
  TOWN.goods.push(shop);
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
        else if (r.kind === 10) col = pick(['#B9C6D8', '#B3C0D2', '#BECADB']);
        else if (r.kind === 11) col = (x + z) % 2 ? '#E9E2D6' : '#F8F4EC';
        else if (r.kind === 12) col = pick(['#D9D3C6', '#D3CCBF']);
        else if (r.kind === 13) col = pick(['#F2C48D', '#EDBD84', '#F5CB97']);
        else if (r.kind === 14) col = (x + z) % 2 ? '#E6EEF2' : '#FFFFFF';
        else if (r.kind === 15) col = pick(['#E9D5B5', '#E3CDAB', '#EEDCBE']);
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
  if (STREET >= 0) buildTown(floor, fence, R, pick);
  const floorMesh = boxesGroup(floor, { seed: 3, jitter: 0.03 });
  floorMesh.traverse((m) => { if (m.isMesh) m.castShadow = false; });
  scene.add(floorMesh);
  scene.add(boxesGroup(fence, { seed: 11, jitter: 0.03 }));
  if (STREET >= 0) scene.add(townSigns());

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
    const O = TOWN.office;
    if (O) {
      // A flat roof with a low wall around it, and the sign on top.
      const w = O.x1 - O.x0, d = O.z1 - O.z0, cx = (O.x0 + O.x1) / 2, cz = (O.z0 + O.z1) / 2;
      const boxes = [UB(cx, 0, cz, w + 0.4, 0.3, d + 0.4, '#8796B0'), UB(cx, 0.3, cz, w - 0.6, 0.06, d - 0.6, '#A9B6CB')];
      for (const [x, z, bw, bd] of [[cx, O.z0 - 0.1, w + 0.4, 0.2], [cx, O.z1 + 0.1, w + 0.4, 0.2], [O.x0 - 0.1, cz, 0.2, d + 0.4], [O.x1 + 0.1, cz, 0.2, d + 0.4]]) boxes.push(UB(x, 0.3, z, bw, 0.4, bd, '#6F7E99'));
      boxes.push(UB(cx + 6, 0.3, cz + 2, 2, 0.8, 2, '#C0C7D1'), UB(cx - 7, 0.3, cz - 3, 1.4, 0.5, 1.4, '#C0C7D1'));
      const g = boxesGroup(boxes, { seed: 77, jitter: 0.02 });
      g.position.y = WALL_H;
      scene.add(g);
      world.roofs.push({ house: OFFICE, group: g, k: 1 });
    }
    const S = TOWN.store;
    if (S) {
      const w = S.x1 - S.x0, d = S.z1 - S.z0, cx = (S.x0 + S.x1) / 2, cz = (S.z0 + S.z1) / 2;
      const boxes = [UB(cx, 0, cz, w + 0.4, 0.3, d + 0.4, '#5CA86A'), UB(cx, 0.3, cz, w - 0.6, 0.06, d - 0.6, '#8ACB93')];
      for (const [x, z, bw, bd] of [[cx, S.z0 - 0.1, w + 0.4, 0.2], [cx, S.z1 + 0.1, w + 0.4, 0.2], [S.x0 - 0.1, cz, 0.2, d + 0.4], [S.x1 + 0.1, cz, 0.2, d + 0.4]]) boxes.push(UB(x, 0.3, z, bw, 0.4, bd, '#3F8A4E'));
      const g = boxesGroup(boxes, { seed: 78, jitter: 0.02 });
      g.position.y = WALL_H;
      scene.add(g);
      world.roofs.push({ house: SHOP, group: g, k: 1 });
      // Price tags over the foods, and (invisible) boxes to tap on the shelves.
      const tags = new THREE.Group();
      world.foodPicks = [];
      const pickMat = new THREE.MeshBasicMaterial({ visible: false });
      for (const sl of S.slots) {
        if (!sl.food) continue;
        const tag = priceTag(sl.food);
        const k = Math.min(1, (sl.w * 0.8) / tag.scale.x);
        tag.scale.multiplyScalar(k);
        tag.position.set(sl.x, 1.62 + tag.scale.y / 2, sl.z + sl.out * 0.3);
        tag.userData = { kind: 'food', id: sl.food.id };
        tags.add(tag);
        const m = new THREE.Mesh(new THREE.BoxGeometry(sl.w * 0.96, 1.6, 0.55), pickMat);
        m.position.set(sl.x, 0.8, sl.z + sl.out * 0.22);
        m.userData = { kind: 'food', id: sl.food.id };
        tags.add(m);
        world.foodPicks.push(tag, m);
      }
      scene.add(tags);
    }
    for (const G of TOWN.goods) {
      const w = G.x1 - G.x0, d = G.z1 - G.z0, cx = (G.x0 + G.x1) / 2, cz = (G.z0 + G.z1) / 2;
      const dark = '#' + new THREE.Color(G.color).multiplyScalar(0.75).getHexString();
      const boxes = [UB(cx, 0, cz, w + 0.4, 0.3, d + 0.4, dark), UB(cx, 0.3, cz, w - 0.6, 0.06, d - 0.6, G.color)];
      for (const [x, z, bw, bd] of [[cx, G.z0 - 0.1, w + 0.4, 0.2], [cx, G.z1 + 0.1, w + 0.4, 0.2], [G.x0 - 0.1, cz, 0.2, d + 0.4], [G.x1 + 0.1, cz, 0.2, d + 0.4]]) boxes.push(UB(x, 0.3, z, bw, 0.4, bd, dark));
      const g = boxesGroup(boxes, { seed: 80 + G.house, jitter: 0.02 });
      g.position.y = WALL_H;
      scene.add(g);
      world.roofs.push({ house: G.house, group: g, k: 1 });
    }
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
    const col = colors[w.room] || ROOMS[w.room].wall || '#FFF1DC';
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

/** The town: pavements, roads, lamps, hedges, the park and the buildings. */
function buildTown(floor, fence, R, pick) {
  const { x0, x1, F } = TOWN.box;
  // Pavement under every road, then asphalt along the road lines (crossings become asphalt).
  for (const i of TOWN.roads) {
    const r = ROOMS[i];
    floor.push(UB((r.x0 + r.x1) / 2, -0.24, (r.z0 + r.z1) / 2, r.x1 - r.x0, 0.16, r.z1 - r.z0, '#D9D4CB'));
  }
  const inAsphalt = (x, z, skip) => TOWN.lines.some((l) => l !== skip && (l.axis === 'x'
    ? Math.abs(z - l.c) < 2.6 && x > l.a - 0.1 && x < l.b + 0.1
    : Math.abs(x - l.c) < 2.6 && z > l.a - 0.1 && z < l.b + 0.1));
  for (const l of TOWN.lines) {
    const len = l.b - l.a, mid = (l.a + l.b) / 2;
    if (l.axis === 'x') floor.push(UB(mid, -0.1, l.c, len, 0.1, 5, '#5B5F6B'));
    else floor.push(UB(l.c, -0.1, mid, 5, 0.1, len, '#5B5F6B'));
  }
  for (const l of TOWN.lines) {
    for (let t = l.a + 1.5; t < l.b - 1; t += 3) {
      const [x, z] = l.axis === 'x' ? [t, l.c] : [l.c, t];
      if (inAsphalt(x, z, l)) continue;
      floor.push(l.axis === 'x' ? UB(x, 0, z, 1.4, 0.02, 0.18, '#FFFFFF') : UB(x, 0, z, 0.18, 0.02, 1.4, '#FFFFFF'));
    }
  }
  // Zebra crossings at every crossing, on each side where a road goes on (corners have two, T-crossings three).
  for (const vl of TOWN.lines.filter((l) => l.axis === 'z')) {
    for (const hl of TOWN.lines.filter((l) => l.axis === 'x')) {
      const X = vl.c, Z = hl.c;
      if (X < hl.a - 2.6 || X > hl.b + 2.6 || Z < vl.a - 2.6 || Z > vl.b + 2.6) continue; // they don't meet
      for (let k = -2; k <= 2; k++) {
        for (const dz of [-4.2, 4.2]) if (Z + dz > vl.a && Z + dz < vl.b) floor.push(UB(X + k * 0.9, 0, Z + dz, 0.5, 0.02, 1.6, '#FFFFFF'));
        for (const dx of [-4.2, 4.2]) if (X + dx > hl.a && X + dx < hl.b) floor.push(UB(X + dx, 0, Z + k * 0.9, 1.6, 0.02, 0.5, '#FFFFFF'));
      }
    }
  }
  // Hedges along the top of the ring where there is no house.
  for (let x = Math.floor(x0) + 0.5; x < x1; x += 1) {
    if (roomAt(x, F - 0.5) >= 0) continue;
    fence.push(UB(x, 0, F - 0.25, 1.02, 0.7, 0.5, pick(['#4CB050', '#47A84B', '#52B655'])));
  }
  // Street lamps along the roads.
  for (const l of TOWN.lines) {
    for (let t = l.a + 4; t < l.b - 2; t += 11) {
      for (const side of [-1, 1]) {
        const [x, z] = l.axis === 'x' ? [t, l.c + side * 3.6] : [l.c + side * 3.6, t];
        if (inAsphalt(x, z, null) || roomAt(x, z) < 0 || !ROOMS[roomAt(x, z)].street) continue;
        const [dx, dz] = l.axis === 'x' ? [0, -side * 0.35] : [-side * 0.35, 0];
        fence.push(UB(x, 0, z, 0.16, 3.2, 0.16, '#59606E'), UB(x + dx, 3.2, z + dz, l.axis === 'x' ? 0.3 : 0.7, 0.12, l.axis === 'x' ? 0.7 : 0.3, '#59606E'),
          UB(x + dx * 1.6, 3.08, z + dz * 1.6, 0.36, 0.14, 0.36, '#FFF3B0', 'glow'));
      }
    }
  }
  buildPark(floor, fence, R, pick);
  for (const b of TOWN.buildings) buildingBoxes(b, fence, R);
  if (TOWN.store) storeBoxes(floor, fence);
  for (const S of TOWN.goods) goodsBoxes(fence, S);
  // Trees all around the town, so the world does not end at nothing.
  const W = HOUSE;
  for (let n = 0; n < 160; n++) {
    const tx = W.x0 - 14 + R() * (W.x1 - W.x0 + 28), tz = W.z0 - 14 + R() * (W.z1 - W.z0 + 28);
    if (roomAt(tx, tz) >= 0 || near(tx, tz, 1.5) || TOWN.buildings.some((b) => Math.abs(tx - b.x) < b.w / 2 + 1.5 && Math.abs(tz - b.z) < b.d / 2 + 1.5)) continue;
    if (tz > W.z0 - 2 && tz < F && tx > W.x0 && tx < W.x1) continue; // not between the kids' houses
    const h = 1.2 + R() * 1.2;
    floor.push(UB(tx, 0, tz, 0.3, h, 0.3, '#8B5A2B'), UB(tx, h, tz, 1.6, 1.4, 1.6, pick(['#4CB050', '#3E9B45', '#5CC23A'])));
  }
}
const near = (x, z, m) => ROOMS.some((r) => x > r.x0 - m && x < r.x1 + m && z > r.z0 - m && z < r.z1 + m);

function buildPark(floor, fence, R, pick) {
  const p = ROOMS[TOWN.park];
  const cx = (p.x0 + p.x1) / 2, cz = (p.z0 + p.z1) / 2;
  floor.push(UB(cx, -0.2, cz, p.x1 - p.x0, 0.18, p.z1 - p.z0, '#6FCF4A'));
  for (let n = 0; n < 120; n++) floor.push(UB(p.x0 + 0.5 + R() * (p.x1 - p.x0 - 1), 0, p.z0 + 0.5 + R() * (p.z1 - p.z0 - 1), 0.08, 0.15 + R() * 0.15, 0.08, '#5CB83A'));
  // Paths from gate to gate.
  const gates = DOORS.filter((d) => d.a === TOWN.park);
  floor.push(UB(cx, -0.04, cz, p.x1 - p.x0, 0.06, 1.8, '#E6DFD2'), UB(Math.round(cx), -0.04, cz, 1.8, 0.06, p.z1 - p.z0, '#E6DFD2'));
  // Fence with gaps at the gates.
  for (const side of ['N', 'S', 'W', 'E']) {
    const along = side === 'N' || side === 'S';
    const from = along ? p.x0 : p.z0, to = along ? p.x1 : p.z1;
    const edge = side === 'N' ? p.z0 : side === 'S' ? p.z1 : side === 'W' ? p.x0 : p.x1;
    const line = edge + (side === 'N' || side === 'W' ? 0.15 : -0.15);
    const gaps = gates.filter((d) => d.axis === (along ? 'z' : 'x') && d.c === edge).map((d) => d.p);
    for (let t = from + 0.5; t < to; t += 1) {
      if (gaps.some((g) => Math.abs(t - g) < 1.4)) continue;
      const [x, z] = along ? [t, line] : [line, t];
      fence.push(UB(x, 0, z, along ? 1.02 : 0.3, 0.55, along ? 0.3 : 1.02, '#3E9B45'));
    }
  }
  const pd = TOWN.pond;
  floor.push(UB((pd.x0 + pd.x1) / 2, -0.1, (pd.z0 + pd.z1) / 2, pd.x1 - pd.x0, 0.14, pd.z1 - pd.z0, '#C9B79C'));
  floor.push(UB((pd.x0 + pd.x1) / 2, -0.06, (pd.z0 + pd.z1) / 2, pd.x1 - pd.x0 - 0.6, 0.14, pd.z1 - pd.z0 - 0.6, '#6EC6FF', 'glow'));
  floor.push(UB(pd.x0 + 2.5, 0.05, pd.z0 + 3, 0.6, 0.3, 0.4, '#FFD43B'), UB(pd.x0 + 2.75, 0.3, pd.z0 + 3, 0.3, 0.25, 0.3, '#FFD43B'));
  floor.push(UB(pd.x1 - 2, 0.05, pd.z1 - 2.5, 1.4, 0.06, 1.4, '#4CB050'));
  // Playground: a slide and swings.
  const pl = TOWN.play;
  floor.push(UB((pl.x0 + pl.x1) / 2, -0.05, (pl.z0 + pl.z1) / 2, pl.x1 - pl.x0, 0.08, pl.z1 - pl.z0, '#F2D7A0'));
  const sx = pl.x0 + 1.8, sz = pl.z0 + 2;
  fence.push(UB(sx, 0, sz, 1.2, 1.6, 1.2, '#FF5C9A'), UB(sx, 1.6, sz, 1.4, 0.15, 1.4, '#FFD43B'), UB(sx, 1.75, sz, 0.1, 0.8, 0.1, '#FFFFFF'));
  for (let k = 0; k < 6; k++) fence.push(UB(sx + 0.9 + k * 0.42, 1.45 - k * 0.27, sz, 0.45, 0.12, 0.8, '#3FA9F5'));
  const wx = pl.x1 - 2.2, wz = pl.z1 - 2;
  fence.push(UB(wx - 1.6, 0, wz, 0.15, 2.2, 0.15, '#8E6CFF'), UB(wx + 1.6, 0, wz, 0.15, 2.2, 0.15, '#8E6CFF'), UB(wx, 2.2, wz, 3.4, 0.15, 0.15, '#8E6CFF'));
  for (const dx of [-0.7, 0.7]) fence.push(UB(wx + dx, 0.6, wz, 0.6, 0.08, 0.35, '#FF8A3D'), UB(wx + dx - 0.25, 0.68, wz, 0.03, 1.5, 0.03, '#59606E'), UB(wx + dx + 0.25, 0.68, wz, 0.03, 1.5, 0.03, '#59606E'));
  for (const [tx, tz] of TOWN.trees) fence.push(UB(tx, 0, tz, 0.4, 1.8, 0.4, '#8B5A2B'), UB(tx, 1.6, tz, 2.2, 1.6, 2.2, pick(['#4CB050', '#3E9B45'])), UB(tx, 3.2, tz, 1.4, 0.8, 1.4, '#5CC23A'));
  for (const [bx, bz] of TOWN.benches) fence.push(UB(bx, 0.35, bz, 2, 0.12, 0.6, '#C88A54'), UB(bx, 0.47, bz - 0.28, 2, 0.5, 0.1, '#C88A54'), UB(bx - 0.85, 0, bz, 0.12, 0.35, 0.5, '#59606E'), UB(bx + 0.85, 0, bz, 0.12, 0.35, 0.5, '#59606E'));
}

/** Which side of a building has its door: the side nearest to a road. */
function doorFace(b) {
  const hw = b.w / 2, hd = b.d / 2;
  const sides = [['S', 0, 1, hd], ['N', 0, -1, hd], ['E', 1, 0, hw], ['W', -1, 0, hw]];
  let face = 'S', best = Infinity;
  for (const [sd, dx, dz, half] of sides) {
    for (let t = 0.3; t < 16 && t < best; t += 0.5) {
      const i = roomAt(b.x + dx * (half + t), b.z + dz * (half + t));
      if (i >= 0 && ROOMS[i].street) { best = t; face = sd; break; }
    }
  }
  return face;
}

/**
 * The spot on the road in front of a building's door: where a friend stands to go in.
 * (Buildings stand on the grass, and nobody walks on the grass, so it is the nearest road spot.)
 */
export function doorSpot(b) {
  if (!b) return null;
  const face = doorFace(b);
  const [dx, dz, half] = { S: [0, 1, b.d / 2], N: [0, -1, b.d / 2], E: [1, 0, b.w / 2], W: [-1, 0, b.w / 2] }[face];
  for (let t = 0.3; t < 16; t += 0.25) {
    const x = b.x + dx * (half + t), z = b.z + dz * (half + t);
    const i = roomAt(x, z);
    if (i >= 0 && ROOMS[i].street) return { x: x + dx * 1.0, z: z + dz * 1.0, door: { x: b.x + dx * half, z: b.z + dz * half }, face };
  }
  return null;
}

/** A building to look at (not to go into, yet): walls, windows on every floor, a door facing the road. */
function buildingBoxes(b, out, R) {
  const fh = 2.2, H = b.floors * fh + 0.6;
  const hw = b.w / 2, hd = b.d / 2;
  out.push(UB(b.x, 0, b.z, b.w, H, b.d, b.color));
  out.push(UB(b.x, H, b.z, b.w + 0.3, 0.3, b.d + 0.3, '#' + new THREE.Color(b.color).multiplyScalar(0.8).getHexString()));
  const face = doorFace(b);
  b.face = face;
  const win = (side, along, y) => {
    if (side === 'S' || side === 'N') {
      const z = b.z + (side === 'S' ? hd + 0.03 : -hd - 0.03);
      out.push(UB(b.x + along, y, z, 0.9, 0.9, 0.08, '#BDE7FF', 'glow'));
    } else {
      const x = b.x + (side === 'E' ? hw + 0.03 : -hw - 0.03);
      out.push(UB(x, y, b.z + along, 0.08, 0.9, 0.9, '#BDE7FF', 'glow'));
    }
  };
  for (let f = 0; f < b.floors; f++) {
    const y = f * fh + 1.0;
    for (const side of ['S', 'N', 'E', 'W']) {
      const len = side === 'S' || side === 'N' ? b.w : b.d;
      const n = Math.max(1, Math.floor((len - 1) / 2.2));
      for (let k = 0; k < n; k++) {
        const along = -len / 2 + (len / n) * (k + 0.5);
        if (f === 0 && side === face && Math.abs(along) < 1.6) continue; // the door is here
        win(side, along, y);
      }
    }
  }
  const door = (w, h, col) => {
    if (face === 'S' || face === 'N') out.push(UB(b.x, 0, b.z + (face === 'S' ? hd + 0.06 : -hd - 0.06), w, h, 0.12, col));
    else out.push(UB(b.x + (face === 'E' ? hw + 0.06 : -hw - 0.06), 0, b.z, 0.12, h, w, col));
  };
  if (b.kind === 'fire') door(Math.min(b.w - 2, 6), 2.0, '#C0392B');
  else if (b.kind === 'gas') {
    door(1.4, 1.8, '#59606E');
  } else door(1.4, 1.9, b.kind === 'home' ? '#8B5A2B' : '#6B4E3D');
  // Shops get a striped awning over the door.
  if (b.kind === 'shop' && (face === 'S' || face === 'N')) {
    const z = b.z + (face === 'S' ? hd + 0.5 : -hd - 0.5);
    for (let k = 0; k < 6; k++) out.push(UB(b.x - 1.5 + k * 0.6, 2.15, z, 0.6, 0.12, 1.0, k % 2 ? '#FFFFFF' : b.color));
  }
  if (b.kind === 'home') {
    for (let k = 0; k < 4; k++) out.push(UB(b.x, H + 0.3 + k * 0.35, b.z, b.w + 0.4 - k * 1.2, 0.35, b.d + 0.4 - k * 1.2, k % 2 ? '#E0645A' : '#C8544B'));
  }
  if (b.kind === 'school') {
    out.push(UB(b.x + hw - 1, H + 0.3, b.z, 0.1, 2.2, 0.1, '#DDDDDD'), UB(b.x + hw - 0.6, H + 1.8, b.z, 0.8, 0.5, 0.05, b.color));
  }
  if (b.kind === 'clinic') out.push(UB(b.x, H - 1.2, b.z + hd + 0.06, 0.9, 0.3, 0.06, '#E53935'), UB(b.x, H - 1.5, b.z + hd + 0.06, 0.3, 0.9, 0.06, '#E53935'));
  if (b.kind === 'gas') {
    // A roof over the pumps, in front.
    const fz = b.z + (face === 'S' ? hd + 3 : -hd - 3);
    out.push(UB(b.x, 2.6, fz, b.w, 0.3, 4, '#E53935'));
    for (const dx of [-3, 3]) out.push(UB(b.x + dx, 0, fz, 0.3, 2.6, 0.3, '#DDDDDD'), UB(b.x + dx + 0.8, 0, fz, 0.6, 1.2, 0.4, '#3FA9F5'));
  }
  b.top = H + (b.kind === 'home' ? 1.6 : b.kind === 'school' ? 2.5 : 0.3);
}

/** Inside the grocery store: the register, the carts, the shelves full of food, the freezers. */
function storeBoxes(floor, out) {
  const S = TOWN.store;
  const C = S.counter;
  const ccx = (C.x0 + C.x1) / 2, ccz = (C.z0 + C.z1) / 2, cw = C.x1 - C.x0, cd = C.z1 - C.z0;
  out.push(UB(ccx, 0, ccz, cw, 0.92, cd, '#8E6CFF'), UB(ccx, 0.92, ccz, cw + 0.1, 0.06, cd + 0.1, '#FFFFFF'));
  out.push(UB(ccx + 0.6, 0.98, ccz, cw - 1.6, 0.03, cd - 0.2, '#3A3A44'));
  // The register (with a screen facing you) at the cashier's end.
  const rx = C.x0 + 0.6;
  out.push(UB(rx, 0.98, ccz, 0.55, 0.22, 0.45, '#59606E'), UB(rx, 1.2, ccz + 0.05, 0.42, 0.3, 0.06, '#59606E'), UB(rx, 1.24, ccz + 0.09, 0.34, 0.22, 0.02, '#BDE7FF', 'glow'));
  // A sign over the register.
  out.push(UB(ccx, 2.35, ccz - 0.2, 1.6, 0.4, 0.06, '#FFD43B'), UB(ccx - 0.5, 2.75, ccz - 0.2, 0.04, 0.45, 0.04, '#59606E'), UB(ccx + 0.5, 2.75, ccz - 0.2, 0.04, 0.45, 0.04, '#59606E'));
  // Carts by the door, one in the other.
  for (let k = 0; k < 3; k++) cartBoxes(out, S.x0 + 1.0, S.z0 + 1.0 + k * 0.45);
  // The shelves: a back panel down the middle, boards on both sides, and food on every board.
  for (const r of S.rows) {
    const cx = (r.x0 + r.x1) / 2, cz = (r.z0 + r.z1) / 2, len = r.x1 - r.x0, dd = r.z1 - r.z0;
    out.push(UB(cx, 0, cz, len, 0.12, dd, '#59606E'), UB(cx, 0, cz, len, 1.6, 0.1, '#E8E0D0'));
    for (const y of [0.5, 0.95]) out.push(UB(cx, y, cz, len, 0.05, dd, '#FFFFFF'));
    out.push(UB(r.x0 + 0.05, 0, cz, 0.1, 1.6, dd, '#59606E'), UB(r.x1 - 0.05, 0, cz, 0.1, 1.6, dd, '#59606E'));
  }
  for (const sl of S.slots) {
    if (!sl.food) continue;
    const col = FOOD_COLORS[sl.food.id] || '#C0C7D1';
    const dark = '#' + new THREE.Color(col).multiplyScalar(0.82).getHexString();
    const n = Math.max(2, Math.floor((sl.w - 0.3) / 0.3));
    for (const y of [0.12, 0.55, 1.0]) {
      for (let i = 0; i < n; i++) {
        const x = sl.x - ((n - 1) * 0.3) / 2 + i * 0.3;
        out.push(UB(x, y, sl.z + sl.out * 0.22, 0.24, 0.24, 0.24, (i + Math.round(y * 10)) % 2 ? col : dark));
      }
    }
    // A coloured strip on the shelf edge, under the food.
    out.push(UB(sl.x, 0.47, sl.z + sl.out * 0.39, sl.w - 0.1, 0.08, 0.03, col));
  }
  // Freezers along the back wall.
  const fx = (S.rows[0].x0 + S.rows[0].x1) / 2, fl = S.rows[0].x1 - S.rows[0].x0;
  out.push(UB(fx, 0, S.z1 - 0.45, fl, 0.95, 0.85, '#DDF3FF'), UB(fx, 0.95, S.z1 - 0.45, fl - 0.1, 0.04, 0.75, '#BDE7FF', 'glow'));
  for (let x = S.rows[0].x0 + 1; x < S.rows[0].x1; x += 1.4) out.push(UB(x, 0.99, S.z1 - 0.45, 0.6, 0.12, 0.4, ['#FF8FB1', '#8EC5FF', '#FFE28A'][Math.round(x) % 3]));
  // A striped awning over the door, outside.
  for (let k = 0; k < 6; k++) out.push(UB(S.door.x - 1.5 + k * 0.6, 2.4, S.z0 - 0.5, 0.6, 0.12, 1.0, k % 2 ? '#FFFFFF' : '#5CC26F'));
}

/** Inside a shop for things: the register, carts at the door, the white stands, an awning outside. */
function goodsBoxes(out, S) {
  const C = S.counter, f = S.f;
  const ccx = (C.x0 + C.x1) / 2, ccz = (C.z0 + C.z1) / 2, cw = C.x1 - C.x0, cd = C.z1 - C.z0;
  out.push(UB(ccx, 0, ccz, cw, 0.92, cd, S.color), UB(ccx, 0.92, ccz, cw + 0.1, 0.06, cd + 0.1, '#FFFFFF'));
  const rx = C.x0 + 0.6;
  out.push(UB(rx, 0.98, ccz, 0.55, 0.22, 0.45, '#59606E'), UB(rx, 1.2, ccz + 0.05 * f, 0.42, 0.3, 0.06, '#59606E'), UB(rx, 1.24, ccz + 0.09 * f, 0.34, 0.22, 0.02, '#BDE7FF', 'glow'));
  out.push(UB(ccx, 2.35, ccz - 0.2 * f, 1.6, 0.4, 0.06, '#FFD43B'));
  for (const p of S.carts) cartBoxes(out, p.x, p.z);
  for (const sp of S.spots) {
    out.push(UB(sp.x, 0, sp.z, sp.size, 0.15, sp.size, '#FFFFFF'), UB(sp.x, 0, sp.z, sp.size + 0.06, 0.05, sp.size + 0.06, S.color));
  }
  for (let k = 0; k < 6; k++) out.push(UB(S.door.x - 1.5 + k * 0.6, 2.4, S.door.z - 0.5 * f, 0.6, 0.12, 1.0, k % 2 ? '#FFFFFF' : S.color));
}

/** A shopping cart drawn with boxes (for the carts standing at the door). */
function cartBoxes(out, x, z) {
  out.push(UB(x, 0.42, z, 0.55, 0.38, 0.75, '#C8D0DA'), UB(x, 0.46, z, 0.47, 0.32, 0.67, '#E9EDF2'));
  out.push(UB(x, 0.8, z - 0.42, 0.55, 0.05, 0.05, '#E53935'));
  for (const [dx, dz] of [[-0.22, -0.3], [0.22, -0.3], [-0.22, 0.3], [0.22, 0.3]]) out.push(UB(x + dx, 0, z + dz, 0.08, 0.12, 0.08, '#3A3A44'));
}

/** The price tag over a food on the shelf: its picture, its English name and its price. */
function priceTag(f) {
  const c = document.createElement('canvas');
  const ctx = c.getContext('2d');
  c.width = 220; c.height = 150;
  ctx.fillStyle = 'rgba(255,255,255,0.96)';
  const r = 20;
  ctx.beginPath();
  ctx.moveTo(r, 0); ctx.arcTo(c.width, 0, c.width, c.height, r); ctx.arcTo(c.width, c.height, 0, c.height, r);
  ctx.arcTo(0, c.height, 0, 0, r); ctx.arcTo(0, 0, c.width, 0, r); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#FFB300'; ctx.lineWidth = 6; ctx.stroke();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '50px sans-serif';
  ctx.fillText(f.emoji || '', c.width / 2, 36);
  ctx.fillStyle = '#3A2A4D';
  ctx.font = 'bold 36px sans-serif';
  ctx.fillText(f.en || f.id, c.width / 2, 86, c.width - 16);
  ctx.fillStyle = '#E8590C';
  ctx.font = 'bold 28px sans-serif';
  ctx.fillText(f.tag || (f.price + ' ₪'), c.width / 2, 124, c.width - 16);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthWrite: false }));
  sp.scale.set(0.7 * (c.width / c.height), 0.7, 1);
  return sp;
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

/** Name signs: whose house is whose, and what each building is. */
function townSigns() {
  const g = new THREE.Group();
  for (const h of HOUSES) {
    if (!h.name) continue;
    const gate = gateOf(HOUSES.indexOf(h));
    const sp = label(h.name);
    sp.position.set(gate ? gate.x : (h.x0 + h.x1) / 2, 2.6, FRONT + 0.3);
    g.add(sp);
  }
  for (const b of TOWN.buildings) {
    if (!b.sign) continue;
    const soon = b.kind === 'shop' || b.kind === 'school';
    const sp = label(b.sign, b.sub || (soon && !/מכולת|דואר|קפה|גלידריה/.test(b.sign) ? 'בקרוב 🚧' : null));
    sp.position.set(b.x, b.top + 1.3, b.z);
    g.add(sp);
  }
  const O = TOWN.office;
  if (O) {
    const s1 = label('💼 בניין המשרדים', 'עובדים = מתאמנים ⭐');
    s1.position.set(O.cx, WALL_H + 1.6, (O.z0 + O.z1) / 2);
    g.add(s1);
    O.sign = s1;
    // Over the kid's own office (seen when the roof is open).
    const r = ROOMS[O.mine];
    const s2 = label(WORLD.office || '💼 המשרד שלי');
    s2.scale.multiplyScalar(0.7);
    s2.position.set((r.x0 + r.x1) / 2, 2.55, r.z0 + 0.4);
    g.add(s2);
    O.mineSign = s2;
  }
  const S = TOWN.store;
  if (S) {
    const s1 = label('🛒 מכולת', 'Grocery store');
    s1.position.set(S.cx, WALL_H + 1.6, (S.z0 + S.z1) / 2);
    g.add(s1);
    S.sign = s1;
  }
  for (const G of TOWN.goods) {
    const s1 = label(G.title, G.sub);
    s1.position.set(G.cx, WALL_H + 1.6, (G.z0 + G.z1) / 2);
    g.add(s1);
    G.sign = s1;
  }
  const p = ROOMS[TOWN.park];
  const sp = label('🌳 גינה ציבורית');
  sp.position.set((p.x0 + p.x1) / 2, 3, p.z0 + 0.5);
  g.add(sp);
  return g;
}
