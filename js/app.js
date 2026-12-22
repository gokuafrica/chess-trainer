import { Chess } from '../vendor/chess.js';
import { Board, NAME } from './board.js';
import { engine, reply, judge, uci, words } from './engine.js';
import { NOTES, MISTAKES, UNITS, LESSONS, LINES } from './book.js';

const $ = id => document.getElementById(id), wait = ms => new Promise(r => setTimeout(r, ms)), DAY = 864e5;
const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; };
const cap = s => s[0].toUpperCase() + s.slice(1);

/* ---------- Saved progress ---------- */
const KEY = 'vienna-trainer-1', STEPS = [0, 1, 2, 4, 8, 16, 35];
let S = { done: {}, box: {}, level: 'easy', pool: 'learned', recent: [], games: 0 };
try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY)) }; } catch { /* private mode */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* private mode */ } };
const grade = (id, clean) => { const b = clean ? Math.min((S.box[id]?.b || 0) + 1, 6) : 1; S.box[id] = { b, due: Date.now() + STEPS[b] * DAY - DAY / 4 }; save(); };
const due = () => LINES.filter(l => S.box[l.id] && S.box[l.id].due <= Date.now());

/* ---------- The opening tree: which White move is taught, which Black replies exist ---------- */
const key = g => g.fen().split(' ').slice(0, 4).join(' ');
function tree(lines) {
  const T = new Map();
  for (const l of lines) {
    const g = new Chess(); let path = '';
    for (const san of l.moves.split(' ')) {
      const k = key(g), next = path ? path + ' ' + san : san; if (!T.has(k)) T.set(k, { path, next: new Map(), ends: [] });
      T.get(k).next.set(san, next); g.move(san); path = next;
    }
    const k = key(g); if (!T.has(k)) T.set(k, { path, next: new Map(), ends: [] }); T.get(k).ends.push(l);
  }
  return T;
}

/* ---------- Board screen ---------- */
let game = new Chess(), run = 0, onUser = null, onTap = null, leave = null;
const board = new Board($('board'), { onMove: m => onUser && onUser(m), onTap: s => onTap ? (onTap(s), true) : false });
board.legal = s => game.moves({ square: s, verbose: true });
const draw = () => {
  board.set(game); const h = game.history({ verbose: true }), l = h.at(-1); board.last(l?.from, l?.to);
  $('moves').innerHTML = h.map((m, i) => (i % 2 ? '' : `${i / 2 + 1}. `) + (i === h.length - 1 ? `<b>${m.san}</b>` : m.san)).join(' ') || 'Moves appear here as you play';
  $('moves').scrollLeft = 1e5;
};
const coach = html => { $('coach').innerHTML = html; $('coach').scrollTop = 0; };
const add = html => { $('coach').insertAdjacentHTML('beforeend', html); $('coach').lastElementChild.scrollIntoView({ block: 'nearest' }); };
const buttons = list => { $('actions').innerHTML = ''; for (const [text, fn, alt] of list) { const b = document.createElement('button'); b.className = 'btn' + (alt ? ' alt' : ''); b.textContent = text; b.onclick = fn; $('actions').append(b); } };
const press = list => new Promise(r => buttons(list.map(([t, v, alt]) => [t, () => r(v), alt])));
const progress = x => { $('g-prog').style.width = Math.round(x * 100) + '%'; };
const clear = () => { board.arrows([]); board.mark('glow', []); board.mark('good', []); board.mark('bad', []); };
function open(title, sub) { run++; onUser = onTap = null; board.enabled = false; $('home').hidden = true; $('game').hidden = false; $('g-title').textContent = title; $('g-sub').textContent = sub || ''; progress(0); game = new Chess(); draw(); clear(); buttons([]); scrollTo(0, 0); return run; }
const user = () => new Promise(r => { board.enabled = true; onUser = m => { board.enabled = false; onUser = null; r(m); }; });
const play = san => { const m = game.move(san); clear(); draw(); return m; };
const find = san => game.moves({ verbose: true }).find(m => m.san === san);
const chip = san => `<span class="chip">${san}</span>`;
class Left extends Error { }
const alive = id => { if (id !== run) throw new Left(); };

// Ask for the taught move. Shows the instruction (guided) or waits for memory. Returns the number of slips.
async function ask(id, path, san, they, { guided, free } = {}) {
  const n = NOTES[path], m = find(san); let miss = 0, help = guided ? 2 : 0;
  const show = extra => {
    coach((they ? `<p class="they">${esc(they)}</p>` : '') +
      (help === 2 ? `<p class="say">${esc(n.say)} ${chip(san)}</p><p>${esc(n.why)}</p>` : `<p class="say">Your move.</p>`) +
      (help === 1 ? `<p class="yes">Use the ${NAME[m.piece]} that's lit up.</p>` : '') + (extra ? `<p class="note">${extra}</p>` : ''));
    clear(); if (help === 1) board.mark('glow', [m.from]); if (help === 2) board.arrows([{ from: m.from, to: m.to }]);
    buttons(help < 2 ? [[help ? 'Show me the move' : 'Hint', () => { miss++; help++; show(); }, true]] : []);
  };
  show();
  for (; ;) {
    const u = await user(); alive(id);
    if (u.san === san) { play(san); return { miss }; }
    const fen = game.fen(); miss++; if (miss >= 2 && help < 2 && !free) help = 2;
    const known = MISTAKES[(game.history().join(' ')) + '|' + u.san];
    draw(); board.shake(u.from);
    if (free) {
      show(`${esc(known || `That's not the Vienna move here.`)} You can take it back, or play on without the plan.`);
      board.enabled = false;
      const c = await press([['Take it back', 'back'], ['Play it anyway', 'go', true]]); alive(id);
      if (c === 'go') { play(u.san); return { miss, off: true }; }
      show(); continue;
    }
    show(esc(known || `Not the plan here. ${help === 2 ? 'Follow the arrow.' : 'Try again.'}`));
    if (!known) judge(fen, u).then(j => { if (j && id === run && game.fen() === fen) { const e = $('coach').querySelector('.note'); if (e) e.textContent += ' ' + j.text; } });
  }
}

// Play through one line. guided = arrows and reasons; skip = moves already known, fast-forwarded.
async function playLine(id, line, { guided, skip = 0 }) {
  const ms = line.moves.split(' '); let they = '', slips = 0;
  game = new Chess(); draw(); clear(); buttons([]);
  if (skip) coach('<p class="they">You know this part. Fast forward…</p>');
  for (let i = 0; i < ms.length; i++) {
    const path = ms.slice(0, i + 1).join(' ');
    if (i < skip) { await wait(i ? 380 : 500); alive(id); play(ms[i]); if (i % 2) they = NOTES[path].say; continue; }
    if (i % 2 === 0) slips += (await ask(id, path, ms[i], they, { guided })).miss;
    else { buttons([]); await wait(650); alive(id); play(ms[i]); they = NOTES[path].say; await wait(250); }
    alive(id);
  }
  return slips;
}

/* ---------- Lessons ---------- */
const common = (a, b) => { a = a.split(' '); b = b.split(' '); let i = 0; while (i < a.length && i < b.length && a[i] === b[i]) i++; return i; };
async function lesson(L) {
  if (L.type === 'map') return mapLesson(L);
  const id = open(L.title, L.sub); engine.start();
  const many = L.lines.length > 1, total = L.lines.length * (many ? 3 : 2); let step = 0;
  coach(`<h2>${esc(L.title)}</h2><p>${esc(L.intro)}</p>`);
  await press([['Start', 1]]); alive(id);
  const known = LINES.filter(l => S.box[l.id] && l.lesson !== L.id).map(l => l.moves);
  for (const line of L.lines) {
    // Fast-forward only through moves met in an earlier line; always stop on a Black move so the new part starts with White.
    let skip = Math.max(0, ...known.map(k => common(k, line.moves))); skip = Math.min(skip, line.moves.split(' ').length - 1); if (skip % 2) skip--;
    known.push(line.moves);
    $('g-sub').textContent = `${line.name} · learn it`;
    await playLine(id, line, { guided: true, skip }); alive(id); progress(++step / total);
    add(`<p class="yes">${esc(line.end)}</p>`); await press([['Now without help', 1]]); alive(id);
    await recall(id, line, `${line.name} · from memory`); alive(id); progress(++step / total);
  }
  if (many) {
    coach('<h2>Mixed round</h2><p>Now Black chooses, and you won\'t know which reply is coming. Watch what Black does, then answer.</p>'); game = new Chess(); draw(); clear();
    await press([['Ready', 1]]); alive(id);
    for (const line of shuffle(L.lines)) { await recall(id, line, 'Mixed round', true); alive(id); progress(++step / total); }
  }
  for (const l of L.lines) if (!S.box[l.id]) grade(l.id, true);
  S.done[L.id] = 1; save(); await finish(id, L);
}
async function recall(id, line, sub, quiet) {
  for (let t = 0; ; t++) {
    $('g-sub').textContent = sub; const slips = await playLine(id, line, {}); alive(id);
    if (!slips) { if (quiet) { add('<p class="yes">Correct!</p>'); await wait(900); } else { add('<p class="yes">You did it from memory.</p>'); await press([['Continue', 1]]); } return t; }
    add(`<p class="note">You needed help ${slips === 1 ? 'once' : `${slips} times`}. Try it again while it's fresh.</p>`);
    if (await press([['Try again', 0], ['Move on', 1, true]])) return t + 1; alive(id);
  }
}
async function finish(id, L) {
  const nx = LESSONS[LESSONS.indexOf(L) + 1]; progress(1); clear();
  coach(`<h2>Lesson done</h2><p>These lines come back for review tomorrow, then less and less often as they stick.</p>` +
    (L.video ? `<p><a href="https://youtu.be/JVxENCPcCjU?t=${L.video}" target="_blank" rel="noopener">Watch this part in the GothamChess video</a>. It will be much easier to follow now.</p>` : ''));
  const c = await press(nx ? [['Next lesson', 1], ['Home', 0, true]] : [['Home', 0]]); alive(id); c ? start(() => lesson(nx)) : home();
}

async function mapLesson(L) {
  const id = open(L.title, L.sub);
  coach('<h2>Every square has a name</h2><p>Letters go left to right, a to h. Numbers go up from your side, 1 to 8.\n\nSo <b>e4</b> means: find the letter e along the bottom, then go up to row 4.</p>'); board.mark('glow', ['e4']);
  await press([['Let me try', 1]]); alive(id); clear(); buttons([]);
  const Q = ['e4', 'f4', 'c3', 'e5', 'f3', 'c4', 'd5', 'f7']; const tips = { f7: 'This is the weakest square next to Black\'s king. You\'ll aim at it a lot.', f4: 'This is where your gambit pawn goes.', c3: 'Your left knight lives here in the Vienna.' };
  for (let i = 0; i < Q.length; i++) {
    let msg = '';
    for (let miss = 0; ;) {
      coach(`<p class="say">Tap ${Q[i]}</p>` + msg); if (miss > 1) board.mark('glow', [Q[i]]);
      const s = await new Promise(r => { onTap = r; }); onTap = null; alive(id);
      if (s === Q[i]) { clear(); board.mark('good', [s]); coach(`<p class="say">Yes, that's ${s}.</p>` + (tips[s] ? `<p>${tips[s]}</p>` : '')); await wait(tips[s] ? 2200 : 650); alive(id); clear(); break; }
      miss++; clear(); board.mark('bad', [s]); msg = `<p class="note">That's ${s}. Go to letter ${Q[i][0]}, then up to row ${Q[i][1]}.</p>`;
    }
    progress((i + 1) / Q.length);
  }
  coach(`<h2>Reading a move</h2><p>A move is written as a piece letter plus the square it lands on.\n\n${chip('Nf3')} knight to f3\n${chip('Bc4')} bishop to c4\n${chip('Q')} queen, ${chip('R')} rook, ${chip('K')} king\n${chip('e4')} no letter means a pawn\n${chip('x')} takes, ${chip('+')} check, ${chip('#')} checkmate\n${chip('O-O')} castling</p><p>You don't have to memorize this. Every move in the lessons is explained in words, with the short name next to it.</p>`);
  await press([['Got it', 1]]); alive(id); S.done.map = 1; save(); lesson(LESSONS[1]);
}

/* ---------- Review ---------- */
async function review() {
  const id = open('Review', 'From memory'); engine.start(); const todo = shuffle(due()).slice(0, 8), n = todo.length; let ok = 0, right = 0; const again = new Set();
  while (todo.length) {
    const l = todo.shift(); $('g-sub').textContent = `${n - new Set(todo.map(x => x.id)).size} of ${n}`;
    const slips = await playLine(id, l, {}); alive(id);
    if (slips) { grade(l.id, false); add(`<p class="note">This one comes back at the end. ${esc(l.end)}</p>`); if (!again.has(l.id)) { again.add(l.id); todo.push(l); } else ok++; await press([['Continue', 1]]); }
    else { if (!again.has(l.id)) { grade(l.id, true); right++; } ok++; add('<p class="yes">Correct!</p>'); await wait(900); }
    alive(id); progress(ok / n);
  }
  coach(`<h2>Review done</h2><p>You got ${right} of ${n} right first time.${due().length ? ' There are more waiting if you want to keep going.' : ''}</p>`);
  const c = await press([[due().length ? 'Keep going' : 'Play a game', 1], ['Home', 0, true]]); alive(id); c ? start(due().length ? review : setup) : home();
}

/* ---------- Free game: Black picks a reply, then the computer plays on ---------- */
async function setup() {
  const id = open('Play a game', 'Black picks the surprise');
  coach(`<h2>Play a full game</h2><label class="pick">Black's replies<select id="pool"><option value="learned">Only ones I've learned</option><option value="all">Anything in the course</option><option value="real">Like real beginners (often no e5)</option></select></label><label class="pick">How strong is Black after the opening?<select id="level"><option value="easy">Easy, makes mistakes</option><option value="medium">Medium</option><option value="hard">Hard</option></select></label>`);
  $('pool').value = S.pool; $('level').value = S.level;
  await press([['Start', 1]]); alive(id); S.pool = $('pool').value; S.level = $('level').value; save(); start(freeGame);
}
async function freeGame() {
  const id = open('Your game', 'Opening'); engine.start();
  const e5 = l => l.moves.startsWith('e4 e5'), mine = LINES.filter(l => S.box[l.id]);
  const lines = S.pool === 'learned' && mine.length ? mine : S.pool === 'real' ? LINES : LINES.filter(e5), T = tree(lines);
  let they = '', book = true, last = null, slips = 0;
  while (book) {
    const node = T.get(key(game));
    if (!node || !node.next.size) { last = node?.ends[0]; break; }
    if (game.turn() === 'w') {
      const [san, path] = [...node.next][0], r = await ask(id, path, san, they, { free: true }); alive(id); slips += r.miss; if (r.off) book = false;
    } else {
      // Real-life frequency, flattened a little so rare replies show up, and less likely if just seen.
      const o = [...node.next].map(([san, path]) => ({ san, path, w: NOTES[path].w ** .6 * (S.recent.includes(path) ? .35 : 1) })); let x = Math.random() * o.reduce((a, b) => a + b.w, 0);
      const c = o.find(v => (x -= v.w) < 0) || o[0]; buttons([]); await wait(700); alive(id); play(c.san); they = NOTES[c.path].say;
      if (o.length > 1) S.recent = [c.path, ...S.recent.filter(p => p !== c.path)].slice(0, 6);
    }
  }
  save(); if (last && !slips && S.box[last.id] && S.box[last.id].due <= Date.now()) grade(last.id, true);
  $('g-sub').textContent = 'On your own'; let intro = last ? `<p class="yes">Opening done${slips ? '' : ', no mistakes'}! ${esc(last.end)}</p><p class="they">From here the computer plays Black. I'll warn you about big mistakes.</p>` : '<p class="they">You\'re off the map now. Bring pieces out, castle, and check what Black attacks. I\'ll warn you about big mistakes.</p>';
  if (!game.isGameOver()) { coach(intro + '<p>Getting the computer ready…</p>'); if (!await engine.start()) intro += '<p class="note">The strong computer player couldn\'t load, so Black will play simple moves and I can\'t warn you about mistakes.</p>'; alive(id); }
  while (!game.isGameOver()) {
    if (game.turn() === 'b') {
      if (!intro) coach('<p class="they">Black is thinking…</p>'); buttons([]); const [m] = await Promise.all([reply(game.fen(), S.level), wait(500)]); alive(id); play(m.san);
      if (game.isGameOver()) break;
      coach(intro + `<p class="they">Black: ${words(m)}. ${chip(m.san)}</p><p class="say">${game.isCheck() ? 'You\'re in check!' : 'Your move.'}</p>`); intro = '';
    } else if (intro) { coach(intro + '<p class="say">Your move.</p>'); intro = ''; }
    const fen = game.fen();
    buttons([['Hint', async () => { const [a] = await engine.analyse(fen, { depth: 12, ms: 900 }); if (id !== run || game.fen() !== fen || !a) return; const m = uci(fen, a.pv[0]); clear(); board.arrows([{ from: m.from, to: m.to }]); $('coach').querySelector('.hint')?.remove(); add(`<p class="yes hint">Try ${words(m)}. ${chip(m.san)}</p>`); }, true], ['Give up', () => { start(home); }, true]]);
    const u = await user(); alive(id); play(u.san); buttons([]);
    const j = await judge(fen, u); alive(id);
    if (j) { board.arrows(j.arrows); coach(`<p class="note">${esc(j.text)}</p>`); const c = await press([['Take it back', 1], ['Play on', 0, true]]); alive(id); if (c) { game.undo(); clear(); draw(); coach('<p class="say">Try something else.</p>'); } }
  }
  S.games++; save(); progress(1);
  const won = game.isCheckmate() && game.turn() === 'b';
  coach(`<h2>${won ? 'Checkmate. You win!' : game.isCheckmate() ? 'Checkmate. Black wins this one.' : 'A draw.'}</h2><p>${won ? 'Well played. Black will try something else next time.' : game.isCheckmate() ? 'Look at the last few moves on the board. Which piece did you forget about?' : game.isStalemate() ? 'Stalemate: the side to move has no legal move but isn\'t in check. When you\'re winning, always leave the king a square, or give check.' : 'Neither side can win from here.'}</p>`);
  const c = await press([['Play again', 1], ['Home', 0, true]]); alive(id); start(c ? freeGame : home);
}

/* ---------- Home ---------- */
function home() {
  run++; $('game').hidden = true; $('home').hidden = false; scrollTo(0, 0);
  const d = due().length, nx = LESSONS.find(l => !S.done[l.id]), n = LESSONS.filter(l => S.done[l.id]).length;
  const row = l => { const done = S.done[l.id], next = l === nx; return `<button class="lesson ${done ? 'done' : next ? 'next' : 'locked'}" data-l="${l.id}"><span class="ic" ${l.icon === 'map' ? '' : `style="background-image:url(pieces/${l.icon}.svg)"`}>${l.icon === 'map' ? 'e4' : ''}</span><span><b>${esc(l.title)}</b>${esc(l.sub)}</span><span class="st">${done ? 'Done' : next ? 'Next' : ''}</span></button>`; };
  $('home').innerHTML = `<div class="hero"><h1>Vienna Gambit Trainer</h1><p>${n ? `${n} of ${LESSONS.length} lessons done.` : 'Learn it by playing it, one reply at a time.'}</p>${d ? `<button class="btn" id="go">Review ${d} line${d > 1 ? 's' : ''}</button>` : nx ? `<button class="btn" id="go">${n ? 'Next' : 'Start'}: ${esc(nx.title)}</button>` : '<button class="btn" id="go">Play a game</button>'}</div>
  <div class="duo"><button class="tile" id="t-rev" ${d ? 'data-hot' : ''}><b>Review</b><span>${d ? `${d} waiting for you` : 'Nothing due right now'}</span></button><button class="tile" id="t-play"><b>Play a game</b><span>Black surprises you, then you play to the end</span></button></div>
  <div class="rule"><b>The one rule to remember</b>Black's knight on f6? Push your f-pawn. Anything else? Bishop to c4 first.</div>
  ${UNITS.map(u => `<h2 class="unit">${esc(u.title)}<small>${u.lessons.filter(l => S.done[l.id]).length}/${u.lessons.length}</small></h2>${u.lessons.map(row).join('')}`).join('')}
  <div class="facts"><h2>Does it really work?</h2><p>In 292 Lichess games between players rated under 1200, White won 60% after playing the gambit, and 65% when Black took the pawn. Those are small samples, so read them as "good odds", not a promise.</p><p>It isn't a forced win. With perfect play White is only slightly better, and you still have to avoid giving pieces away.</p><p>Black has to play e5 first, which happens in a bit more than half of beginner games. The last lesson covers the rest.</p><p>Your progress is saved in this browser only.</p><p>Free software, GPL-3.0: <a href="https://github.com/gokuafrica/vienna-gambit-trainer">source code and credits</a>.</p><button id="reset">Erase my progress</button></div>`;
  const next = d ? review : nx ? () => lesson(nx) : setup;
  $('go').onclick = () => start(next); $('t-play').onclick = () => start(setup);
  $('t-rev').onclick = () => { if (d) start(review); else $('t-rev').querySelector('span').textContent = n ? 'All caught up. Come back tomorrow.' : 'Finish a lesson first. Its lines come back here.'; };
  $('reset').onclick = () => { if (confirm('Erase all progress on this device?')) { S = { done: {}, box: {}, level: 'easy', pool: 'learned', recent: [], games: 0 }; save(); home(); } };
  for (const b of document.querySelectorAll('.lesson')) b.onclick = () => { const l = LESSONS.find(x => x.id === b.dataset.l); if (b.classList.contains('locked') && !b.dataset.ask) { b.dataset.ask = 1; b.querySelector('.st').textContent = 'Tap to skip ahead'; return; } start(() => lesson(l)); };
}
// Leaving a screen cancels whatever was running on it.
function start(fn) { Promise.resolve().then(fn).catch(e => { if (!(e instanceof Left)) { console.error(e); coach('<p class="note">Something went wrong. Go back and try again.</p>'); buttons([['Home', home]]); } }); }
$('back').onclick = home;
home();
