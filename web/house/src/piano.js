/**
 * The piano: a friend sits at it and plays a tune. The sound is made right here (Web Audio),
 * no sound files. All tunes are old children's songs (public domain).
 */

// A tune: notes as "name+octave:beats" (R = a rest), and how fast (beats per minute).
export const TUNES = [
  {
    id: 'twinkle', name: 'כוכב קטן', emoji: '⭐', bpm: 110,
    notes: 'C4 C4 G4 G4 A4 A4 G4:2 F4 F4 E4 E4 D4 D4 C4:2 G4 G4 F4 F4 E4 E4 D4:2 G4 G4 F4 F4 E4 E4 D4:2 ' +
      'C4 C4 G4 G4 A4 A4 G4:2 F4 F4 E4 E4 D4 D4 C4:2',
  },
  {
    id: 'yonatan', name: 'יונתן הקטן', emoji: '🌳', bpm: 132,
    notes: 'G4 E4 E4:2 F4 D4 D4:2 C4 D4 E4 F4 G4 G4 G4:2 G4 E4 E4:2 F4 D4 D4:2 C4 E4 G4 G4 C4:4 ' +
      'D4 D4 D4 D4 D4 E4 F4:2 E4 E4 E4 E4 E4 F4 G4:2 G4 E4 E4:2 F4 D4 D4:2 C4 E4 G4 G4 C4:4',
  },
  {
    id: 'birthday', name: 'יום הולדת שמח', emoji: '🎂', bpm: 100,
    notes: 'G4:0.75 G4:0.25 A4 G4 C5 B4:2 G4:0.75 G4:0.25 A4 G4 D5 C5:2 ' +
      'G4:0.75 G4:0.25 G5 E5 C5 B4 A4:2 F5:0.75 F5:0.25 E5 C5 D5 C5:3',
  },
  {
    id: 'joy', name: 'שיר השמחה', emoji: '😊', bpm: 120,
    notes: 'E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 E4:1.5 D4:0.5 D4:2 ' +
      'E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 D4:1.5 C4:0.5 C4:2 ' +
      'D4 D4 E4 C4 D4 E4:0.5 F4:0.5 E4 C4 D4 E4:0.5 F4:0.5 E4 D4 C4 D4 G3:2 ' +
      'E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 D4:1.5 C4:0.5 C4:2',
  },
  {
    id: 'jacques', name: 'האם אתה ישן', emoji: '🔔', bpm: 120,
    notes: 'C4 D4 E4 C4 C4 D4 E4 C4 E4 F4 G4:2 E4 F4 G4:2 ' +
      'G4:0.5 A4:0.5 G4:0.5 F4:0.5 E4 C4 G4:0.5 A4:0.5 G4:0.5 F4:0.5 E4 C4 C4 G3 C4:2 C4 G3 C4:2',
  },
  {
    id: 'farm', name: 'לדוד משה הייתה חווה', emoji: '🐮', bpm: 130,
    notes: 'G4 G4 G4 D4 E4 E4 D4:2 B4 B4 A4 A4 G4:3 R D4 ' +
      'G4 G4 G4 D4 E4 E4 D4:2 B4 B4 A4 A4 G4:3 R',
  },
];

const NOTE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
/** "E4:1.5" -> { f: frequency (0 for a rest), b: beats }. */
function parse(tok) {
  const [n, b] = tok.split(':');
  const beats = b ? parseFloat(b) : 1;
  if (n === 'R') return { f: 0, b: beats };
  const semi = NOTE[n[0]] + (n[1] === '#' ? 1 : 0);
  const oct = parseInt(n[n.length - 1], 10);
  const midi = 12 * (oct + 1) + semi;
  return { f: 440 * Math.pow(2, (midi - 69) / 12), b: beats };
}
for (const t of TUNES) t.seq = t.notes.trim().split(/\s+/).map(parse);

let ctx = null;
let out = null;
/** Start the sound (must happen on a tap: phones only allow sound after the user touched the screen). */
export function wakeAudio() {
  try {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ctx = new AC();
      const comp = ctx.createDynamicsCompressor();
      out = ctx.createGain();
      out.gain.value = 0.5;
      out.connect(comp);
      comp.connect(ctx.destination);
      // The app went to the background: be quiet.
      document.addEventListener('visibilitychange', () => {
        if (!ctx) return;
        if (document.hidden) ctx.suspend(); else ctx.resume();
      });
    }
    if (ctx.state === 'suspended' && !document.hidden) ctx.resume();
  } catch (e) { ctx = null; }
}

/** One piano-ish note: a bright hit that fades, plus a soft note an octave lower. */
function playNote(f, at, dur) {
  const len = Math.min(1.6, dur + 0.5);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, at);
  g.gain.exponentialRampToValueAtTime(0.5, at + 0.012);
  g.gain.exponentialRampToValueAtTime(0.18, at + 0.25);
  g.gain.exponentialRampToValueAtTime(0.0001, at + len);
  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.setValueAtTime(Math.min(8000, f * 8), at);
  lp.frequency.exponentialRampToValueAtTime(Math.max(400, f * 2), at + len);
  g.connect(lp);
  lp.connect(out);
  for (const [mult, type, vol] of [[1, 'triangle', 0.9], [2, 'sine', 0.25], [0.5, 'sine', 0.3]]) {
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.value = f * mult;
    const v = ctx.createGain();
    v.gain.value = vol;
    o.connect(v);
    v.connect(g);
    o.start(at);
    o.stop(at + len + 0.05);
  }
}

/**
 * A player: plays one tune again and again (with a short pause between), until stop().
 * step() is called every frame: it schedules the next notes a little ahead, and returns
 * how many notes started since the last call (for the hands and the flying notes).
 */
export function makePlayer(tuneIndex) {
  const p = { tune: tuneIndex, i: 0, next: 0, hits: 0, pending: [] };
  p.setTune = (k) => {
    p.tune = ((k % TUNES.length) + TUNES.length) % TUNES.length;
    p.i = 0;
    p.next = ctx ? ctx.currentTime + 0.15 : 0;
    p.pending = [];
  };
  p.step = () => {
    if (!ctx || ctx.state !== 'running') return 0;
    const now = ctx.currentTime;
    if (p.next < now) p.next = now + 0.05;
    const T = TUNES[p.tune];
    const beat = 60 / T.bpm;
    while (p.next < now + 0.25) {
      if (p.i >= T.seq.length) {
        p.i = 0;
        p.next += beat * 2; // a short break, then again
        continue;
      }
      const n = T.seq[p.i++];
      if (n.f) { playNote(n.f, p.next, n.b * beat); p.pending.push(p.next); }
      p.next += n.b * beat;
    }
    let hits = 0;
    while (p.pending.length && p.pending[0] <= now) { p.pending.shift(); hits++; }
    return hits;
  };
  return p;
}
