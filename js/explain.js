// Plain-words reasons for puzzles, worked out from the board (no guessing).
import { Chess } from '../vendor/chess.js';
import { NAME } from './board.js';
const F = 'abcdefgh', near = s => { const x = F.indexOf(s[0]), y = +s[1], o = []; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) if ((a || b) && F[x + a] && y + b > 0 && y + b < 9) o.push(F[x + a] + (y + b)); return o; };
export const kingOf = (g, c) => g.board().flat().find(p => p && p.type === 'k' && p.color === c).square;
const the = (g, s) => `${NAME[g.get(s).type]} on ${s}`;

// g: Black has just been checkmated.
export function whyMate(g) {
  const k = kingOf(g, 'b'), by = g.attackers(k, 'w'), c = by[0], own = near(k).filter(s => g.get(s)?.color === 'b').length;
  let t;
  if (by.length > 1) t = 'Double check! Two pieces attack the king at once, so blocking or taking one of them isn\'t enough.';
  else if (near(k).includes(c)) t = `Your ${the(g, c)} is right next to the king, but your ${the(g, g.attackers(c, 'w')[0])} protects it, so the king can't take it.`;
  else t = `Black can't take your ${the(g, c)}${g.get(c).type === 'n' ? '' : ', and nothing can block it'}.`;
  return t + (own >= 2 ? ` Black's own pieces fill ${own} of the squares around the king, and you cover the rest.` : ' You cover every square the king could run to.');
}

// Why a move in a mate-in-one puzzle isn't mate. Returns { text, reply }.
export function whyNotMate(fen, san) {
  const g = new Chess(fen), m = g.move(san);
  if (g.isStalemate()) return { text: 'That\'s stalemate, a draw! Black isn\'t in check but has no move.' };
  if (!g.isCheck()) return { text: 'That\'s not check. A checkmate always starts with a check, so look at every check you have.' };
  const by = g.attackers(kingOf(g, 'b'), 'w'), rs = g.moves({ verbose: true });
  const take = rs.find(r => by.includes(r.to) && r.captured), run = rs.find(r => r.piece === 'k'), block = rs.find(r => r.piece !== 'k' && !r.captured);
  const r = take || run || block || rs[0];
  return { reply: r, text: r === take ? `It's check, but Black's ${NAME[r.piece]} just takes your ${NAME[r.captured]}.` : r === run ? `It's check, but the king gets away to ${r.to}.` : `It's check, but Black can block with the ${NAME[r.piece]}.` };
}
