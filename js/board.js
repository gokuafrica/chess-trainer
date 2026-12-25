// A small touch-friendly chess board: tap-tap or drag, legal-move dots, highlights and arrows. The player's side is at the bottom.
const FILES = 'abcdefgh';
export const NAME = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };
const xy = s => [FILES.indexOf(s[0]), 8 - +s[1]];

export class Board {
  constructor(el, { onMove, onTap }) {
    this.el = el; this.onMove = onMove; this.onTap = onTap;
    this.pieces = new Map(); this.legal = () => []; this.enabled = false; this.sel = null; this.drag = null; this.me = 'w';
    el.innerHTML = '';
    this.sq = {};
    for (let r = 8; r >= 1; r--) for (const f of FILES) {
      const d = document.createElement('div'), s = f + r;
      d.className = 'sq ' + ((FILES.indexOf(f) + r) % 2 ? 'dark' : 'light'); d.dataset.sq = s;
      el.append(d); this.sq[s] = d;
    }
    this.ranks();
    this.layer = document.createElement('div'); this.layer.className = 'pieces'; el.append(this.layer);
    this.svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    this.svg.setAttribute('viewBox', '0 0 8 8'); this.svg.setAttribute('class', 'arrows'); el.append(this.svg);
    el.addEventListener('pointerdown', e => this.down(e));
    el.addEventListener('pointermove', e => this.moveDrag(e));
    el.addEventListener('pointerup', e => this.up(e));
    el.addEventListener('pointercancel', () => this.cancelDrag());
  }
  // Whose side is at the bottom ('w' or 'b'). Only that side's pieces can be picked up.
  side(c) {
    if (c === this.me) return; this.me = c;
    for (const d of Object.values(this.sq).sort((a, b) => { const [x, y] = this.xy(a.dataset.sq), [u, v] = this.xy(b.dataset.sq); return y - v || x - u; })) this.el.insertBefore(d, this.layer);
    for (const [s, n] of this.pieces) this.place(n, s); this.ranks();
  }
  ranks() {
    for (const s in this.sq) { this.sq[s].querySelector('.rank')?.remove(); if (this.xy(s)[0] === 0) this.sq[s].insertAdjacentHTML('beforeend', `<i class="rank">${s[1]}</i>`); }
    const f = this.el.parentElement?.querySelectorAll('.files i'); f?.forEach((n, i) => { n.textContent = FILES[this.me === 'b' ? 7 - i : i]; });
  }
  xy(s) { const [x, y] = xy(s); return this.me === 'b' ? [7 - x, 7 - y] : [x, y]; }
  at(e) {
    const b = this.el.getBoundingClientRect(), x = Math.floor((e.clientX - b.left) / b.width * 8), y = Math.floor((e.clientY - b.top) / b.height * 8);
    if (x < 0 || y < 0 || x > 7 || y > 7) return null;
    return this.me === 'b' ? FILES[7 - x] + (y + 1) : FILES[x] + (8 - y);
  }
  at2(node, x, y) { node.style.setProperty('--x', x); node.style.setProperty('--y', y); }
  place(node, s) { const [x, y] = this.xy(s); this.at2(node, x * 100 + '%', y * 100 + '%'); }
  // Show a position. Pieces that moved slide; everything else stays put.
  set(game) {
    this.el.querySelectorAll('.fall').forEach(n => n.classList.remove('fall')); this.el.querySelector('.burst')?.remove();
    const want = new Map(); for (const row of game.board()) for (const p of row) if (p) want.set(p.square, p.color + p.type.toUpperCase());
    const spare = [];
    for (const [s, n] of [...this.pieces]) if (want.get(s) !== n.dataset.p) { spare.push([s, n]); this.pieces.delete(s); }
    for (const [s, p] of want) {
      if (this.pieces.has(s)) continue;
      const i = spare.findIndex(([, n]) => n.dataset.p === p);
      let n; if (i >= 0) n = spare.splice(i, 1)[0][1];
      else { n = document.createElement('div'); n.className = 'piece'; n.dataset.p = p; n.style.backgroundImage = `url(pieces/${p}.svg)`; this.layer.append(n); }
      this.place(n, s); this.pieces.set(s, n);
    }
    spare.forEach(([, n]) => n.remove());
    this.select(null);
  }
  last(from, to) { this.mark('last', from ? [from, to] : []); }
  mark(cls, squares) { for (const s in this.sq) this.sq[s].classList.toggle(cls, squares.includes(s)); }
  select(s) {
    this.sel = s; this.mark('sel', s ? [s] : []);
    const ms = s ? this.legal(s) : [];
    this.mark('dot', ms.filter(m => !m.captured).map(m => m.to)); this.mark('ring', ms.filter(m => m.captured).map(m => m.to));
  }
  arrows(list) {
    this.svg.innerHTML = list.map(({ from, to, color = 'var(--arrow)' }) => {
      const [a, b] = this.xy(from), [c, d] = this.xy(to), dx = c - a, dy = d - b, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
      const x1 = a + .5 + ux * .3, y1 = b + .5 + uy * .3, x2 = c + .5 - ux * .42, y2 = d + .5 - uy * .42, tx = c + .5 - ux * .08, ty = d + .5 - uy * .08;
      return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width=".17" stroke-linecap="round"/><path d="M${tx} ${ty}L${x2 - uy * .25} ${y2 + ux * .25}L${x2 + uy * .25} ${y2 - ux * .25}Z" fill="${color}"/>`;
    }).join('');
  }
  // Checkmate: the king tips over. Confetti when you did it.
  mate(s, won) {
    this.pieces.get(s)?.classList.add('fall'); this.mark('bad', [s]); if (!won) return;
    const b = document.createElement('div'), c = ['#f5b83d', '#2f9a64', '#cf3f36', '#4a90d9', '#ffffff'], [x, y] = this.xy(s); b.className = 'burst'; b.style.left = (x + .5) * 12.5 + '%'; b.style.top = (y + .5) * 12.5 + '%';
    for (let i = 0; i < 26; i++) { const a = i / 26 * 6.28, d = 60 + Math.random() * 110; b.insertAdjacentHTML('beforeend', `<i style="--x:${Math.cos(a) * d}px;--y:${Math.sin(a) * d}px;background:${c[i % 5]}"></i>`); }
    this.el.append(b);
  }
  shake(s) { const n = this.pieces.get(s); if (n) { n.classList.remove('shake'); void n.offsetWidth; n.classList.add('shake'); } }
  tryMove(from, to) {
    const m = this.legal(from).find(m => m.to === to); if (!m) return false;
    this.select(null); this.onMove(m); return true;
  }
  down(e) {
    const s = this.at(e); if (!s) return;
    if (this.onTap && this.onTap(s)) return;
    if (!this.enabled) return;
    e.preventDefault();
    if (this.sel && this.sel !== s && this.tryMove(this.sel, s)) return;
    const n = this.pieces.get(s);
    if (!n || n.dataset.p[0] !== this.me) return this.select(null);
    const again = this.sel === s; this.select(s);
    this.drag = { s, n, x: e.clientX, y: e.clientY, on: false, again }; try { this.el.setPointerCapture(e.pointerId); } catch { /* synthetic events */ }
  }
  moveDrag(e) {
    const d = this.drag; if (!d) return;
    if (!d.on && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 6) return;
    if (!d.on) { d.on = true; d.n.classList.add('drag'); }
    const b = this.el.getBoundingClientRect(), w = b.width / 8;
    this.at2(d.n, e.clientX - b.left - w / 2 + 'px', e.clientY - b.top - w * .75 + 'px');
  }
  up(e) {
    const d = this.drag; this.drag = null; if (!d) return;
    if (!d.on) { if (d.again) this.select(null); return; }
    d.n.classList.remove('drag'); const to = this.at(e);
    if (!to || to === d.s || !this.tryMove(d.s, to)) this.place(d.n, d.s);
  }
  cancelDrag() { const d = this.drag; this.drag = null; if (d) { d.n.classList.remove('drag'); this.place(d.n, d.s); } }
}
