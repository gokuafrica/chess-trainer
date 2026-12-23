// Every puzzle: legal, the answer works, and the explanation text can be produced.
import { Chess } from '../vendor/chess.js';
import { PUZZLES } from '../js/puzzles.js';
import { whyMate, whyNotMate } from '../js/explain.js';
let n = 0, wrong = 0; const errs = [], show = [];
for (const [k, ps] of Object.entries(PUZZLES)) for (const [id, fen, mv] of ps) {
  const g = new Chess(fen), ms = mv.split(' '), go = u => g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }); n++;
  if (g.turn() !== 'b' || ms.length % 2) errs.push(id + ' shape');
  try {
    ms.forEach((u, i) => {
      if (i === ms.length - 1 && !['free', 'fork'].includes(k)) for (const m of g.moves({ verbose: true })) { const h = new Chess(g.fen()); h.move(m.san); if (!h.isCheckmate()) { const w = whyNotMate(g.fen(), m.san); wrong++; if (!w.text || /undefined/.test(w.text) || (h.isCheck() && !w.reply)) errs.push(id + ' bad reason ' + m.san); if (w.reply?.captured && !/takes your/.test(w.text) && h.attackers(h.board().flat().find(p => p?.type === 'k' && p.color === 'b').square, 'w').includes(w.reply.to)) errs.push(id + ' reason ' + w.text); } }
      go(u);
    });
    if (!['free', 'fork'].includes(k)) { if (!g.isCheckmate()) errs.push(id + ' not mate'); const w = whyMate(g); if (/undefined/.test(w)) errs.push(id + w); if (n % 60 === 1) show.push(id + ': ' + w); }
  } catch (e) { errs.push(id + ' ' + e.message); }
}
console.log(n, 'puzzles,', wrong, 'wrong answers explained'); if (process.argv[2]) console.log(show.join('\n')); console.log(errs.length ? errs.slice(0, 20).join('\n') : 'OK'); process.exit(errs.length ? 1 : 0);
