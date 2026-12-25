// Structure check: legal moves, every move has text, one White answer per position, text matches the board.
import { Chess } from '../vendor/chess.js';
import * as vienna from '../js/vienna.js';
import * as fried from '../js/fried.js';
import * as black from '../js/black.js';
const errs = [], ids = new Set();
const key = g => g.fen().split(' ').slice(0, 4).join(' ');
const PIECE = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };
for (const [name, { NOTES, MISTAKES, LINES, SIDE }] of Object.entries({ vienna, fried, black })) {
const seen = new Set(), answer = new Map(), mine = SIDE === 'b' ? 1 : 0, me = mine ? 'Black' : 'White';
for (const l of LINES) if (ids.has(l.id)) errs.push('duplicate id ' + l.id); else ids.add(l.id);
for (const l of LINES) {
  const g = new Chess(), ms = l.moves.split(' ');
  if (ms.length % 2 === mine) errs.push(`${l.id}: must end on a ${me} move`);
  ms.forEach((san, i) => {
    const path = ms.slice(0, i + 1).join(' '), k = key(g), n = NOTES[path]; seen.add(path);
    let m; try { m = g.move(san); } catch { errs.push(`${l.id}: illegal ${san} after ${ms.slice(0, i).join(' ')}`); return; }
    if (m.san !== san) errs.push(`${l.id}: write ${m.san}, not ${san}`);
    if (i < (l.pre || 0) - 1) return; // played out automatically, without text
    if (!n) return errs.push(`no text: ${path}`);
    if (i % 2 === mine) {
      if (!n.why) errs.push(`no why: ${path}`);
      if (answer.has(k) && answer.get(k) !== m.san) errs.push(`two answers in one position: ${answer.get(k)} / ${m.san} (${path})`);
      answer.set(k, m.san);
      const t = n.say.toLowerCase();
      if (!m.san.startsWith('O-O') && !new RegExp(PIECE[m.piece] + '|^take it\\.$|with your|protect e5').test(t)) errs.push(`text does not name the ${PIECE[m.piece]}: ${path}: ${n.say}`);
      if (m.san.includes('#') !== /checkmate/.test(t)) errs.push(`checkmate text mismatch: ${path}`);
      if (m.piece === 'n' && !m.captured) { const left = m.from === 'b1' || m.from === 'c3' && true; if (/right knight/.test(t) && m.from !== 'g1') errs.push(`not the right knight: ${path}`); if (/left knight/.test(t) && !left) errs.push(`not the left knight: ${path}`); }
      if (m.piece === 'p') { const two = Math.abs(m.to[1] - m.from[1]) === 2; if (/two squares/.test(t) && !two) errs.push(`says two squares: ${path}`); if (/one (more )?square/.test(t) && two) errs.push(`says one square: ${path}`); const f = t.match(/\b([a-h])-pawn/); if (f && f[1] !== m.from[0] && !/take|attack/.test(t)) errs.push(`wrong pawn letter: ${path}`); }
    } else if (!(n.w > 0)) errs.push(`no weight: ${path}`);
  });
}
for (const p of Object.keys(NOTES)) if (!seen.has(p)) errs.push(`unused text: ${p}`);
for (const k of Object.keys(MISTAKES)) {
  const [p, san] = k.split('|'); const g = new Chess();
  try { p.split(' ').forEach(m => g.move(m)); } catch { errs.push('bad mistake path ' + k); continue; }
  if (!answer.has(key(g))) errs.push('mistake note never reached: ' + k);
  if (answer.get(key(g)) === san) errs.push('mistake note is the right move: ' + k);
  try { if (g.move(san).san !== san) errs.push('mistake spelling ' + k); } catch { errs.push('mistake note is illegal: ' + k); }
}
console.log(`${name}: ${LINES.length} lines, ${seen.size} positions, ${answer.size} ${me} decisions, ${Object.keys(MISTAKES).length} mistake notes`);
}
console.log(errs.length ? errs.join('\n') : 'OK'); process.exit(errs.length ? 1 : 0);
