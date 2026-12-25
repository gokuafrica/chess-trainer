// Stockfish in a background worker, plus two helpers: a human-like opponent and a plain-words judge of a move.
import { Chess } from '../vendor/chess.js';
import { NAME } from './board.js';
const VAL = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };

class Engine {
  constructor() { this.tail = Promise.resolve(); this.ok = null; }
  start() {
    if (this.ready) return this.ready;
    return this.ready = new Promise(res => {
      const fail = () => { this.ok = false; res(false); };
      try { this.w = new Worker('vendor/stockfish-19-lite-single.js'); } catch { return fail(); }
      const t = setTimeout(fail, 30000);
      this.w.onerror = () => { clearTimeout(t); fail(); if (this.done) this.done([]); };
      this.w.onmessage = e => {
        const l = String(e.data);
        if (l === 'uciok') this.w.postMessage('isready');
        else if (l.startsWith('readyok') && this.ok === null) { clearTimeout(t); this.ok = true; res(true); }
        else if (this.done) this.line(l);
      };
      this.w.postMessage('uci');
    });
  }
  line(l) {
    const m = l.match(/ multipv (\d+) .*?score (cp|mate) (-?\d+).* pv (.+)/);
    if (m) this.pv[m[1] - 1] = { cp: m[2] === 'mate' ? (+m[3] > 0 ? 1000 : -1000) : Math.max(-1000, Math.min(1000, +m[3])), mate: m[2] === 'mate' ? +m[3] : 0, pv: m[4].trim().split(' ') };
    if (l.startsWith('bestmove')) { const d = this.done; this.done = null; d(this.pv.filter(Boolean)); }
  }
  // Requests run one after another. Scores are from the side to move.
  analyse(fen, { depth = 10, ms = 700, multi = 1 } = {}) {
    return this.tail = this.tail.then(() => this.start()).then(ok => !ok ? [] : new Promise(res => {
      this.pv = []; this.done = res;
      for (const c of [`setoption name MultiPV value ${multi}`, `position fen ${fen}`, `go depth ${depth} movetime ${ms}`]) this.w.postMessage(c);
    }));
  }
}
export const engine = new Engine();
export const uci = (fen, u) => { try { return new Chess(fen).move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }); } catch { return null; } };

// Left and right depend on whose side of the board you're looking from.
export const view = { me: 'w' };
export function words(m) {
  if (m.san.startsWith('O-O')) return `castle on the ${m.san.startsWith('O-O-O') === (view.me === 'w') ? 'left' : 'right'}`;
  return `${NAME[m.piece]} ${m.captured ? `takes ${NAME[m.captured]} on` : 'to'} ${m.to}`;
}

const LEVEL = { easy: { d: 4, t: 130, wild: .3 }, medium: { d: 7, t: 60, wild: .1 }, hard: { d: 11, t: 15, wild: 0 } };
export async function reply(fen, level) {
  const L = LEVEL[level] || LEVEL.easy, legal = new Chess(fen).moves({ verbose: true });
  const wild = () => { const w = legal.map(m => 1 + (m.captured ? 2 : 0) + (m.san.includes('+') ? .5 : 0) + ('nb'.includes(m.piece) && m.from[1] === (m.color === 'w' ? '1' : '8') ? 1 : 0)); let x = Math.random() * w.reduce((a, b) => a + b); return legal[w.findIndex(v => (x -= v) < 0)] || legal[0]; };
  const pv = await engine.analyse(fen, { depth: L.d, ms: 600, multi: 6 });
  if (!pv.length) return wild();
  if (pv[0].mate === 1 && (level !== 'easy' || Math.random() < .6)) return uci(fen, pv[0].pv[0]);
  if (Math.random() < L.wild) return wild();
  const w = pv.map(p => Math.exp((p.cp - pv[0].cp) / L.t)); let x = Math.random() * w.reduce((a, b) => a + b);
  return uci(fen, (pv[w.findIndex(v => (x -= v) < 0)] || pv[0]).pv[0]) || wild();
}

// Was the player's move a real mistake? Returns null, or { text, arrows }.
export async function judge(before, move) {
  const opp = move.color === 'w' ? 'Black' : 'White';
  const [b] = await engine.analyse(before, { depth: 11, ms: 700 });
  const g = new Chess(before); g.move(move.san); if (g.isGameOver()) return g.isStalemate() && b && b.cp > 200 ? { text: `That's stalemate: ${opp} has no legal move, so the game is a draw. You were winning!`, arrows: [] } : null;
  const [a] = await engine.analyse(g.fen(), { depth: 11, ms: 700 });
  if (!a || !b) return null;
  const now = -a.cp, r = uci(g.fen(), a.pv[0]), best = uci(before, b.pv[0]), at = r ? [{ from: r.from, to: r.to, color: 'var(--danger)' }] : [];
  if (b.mate === 1) return { text: 'You had checkmate in one move here! Take it back and look for it.', arrows: [] };
  if (a.mate > 0) return { text: a.mate === 1 ? `Stop! ${opp} has checkmate next move.` : `Careful, this lets ${opp} force checkmate in ${a.mate}.`, arrows: at };
  if (b.cp - now < 180 || now > 350) return null;
  if (r && r.captured && VAL[r.captured] >= 3) return { text: `Now ${opp} can play ${words(r)}. You'd lose more than you get back.`, arrows: at };
  if (best && best.captured && VAL[best.captured] >= 3) return { text: `You missed a chance to win a ${NAME[best.captured]}.`, arrows: [] };
  if (r && r.san.includes('+')) return { text: `${opp} answers with a strong check: ${words(r)}.`, arrows: at };
  return { text: `This gives ${opp} a strong reply: ${r ? words(r) : 'look again'}.`, arrows: at };
}
