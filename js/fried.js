// The attack course: the Fried Liver and friends. Same shape as vienna.js. White moves checked with Stockfish 19.
// Weights come from ~47,000 public Lichess games under 1500 (Aug-Nov 2026).
export const NOTES = {};
export const MISTAKES = {};
const W = (path, say, why) => { NOTES[path] = { say, why }; };
const B = (path, w, say) => { NOTES[path] = { say, w }; };
const X = (path, san, text) => { MISTAKES[path + '|' + san] = text; };

/* ---------- The setup ---------- */
const O = 'e4 e5 Nf3', I = O + ' Nc6 Bc4', J = I + ' Nf6 Ng5', D = J + ' d5 exd5', F = D + ' Nxd5 Nxf7', K = F + ' Kxf7 Qf3+';
W('e4', 'Push the pawn in front of your king two squares.', 'It opens the way for your bishop and your queen. Both will be needed for the attack.');
B('e4 e5', 55, 'Black copies you.');
W(O, 'Bring your right knight out. It attacks the e5 pawn.', 'This knight is the hero of the attack. In the Vienna the left knight goes first. Here it\'s the right one.');
X('e4 e5', 'Nc3', 'That\'s the Vienna. For this attack, the right knight goes first, because it\'s heading for g5.');
X('e4 e5', 'Bc4', 'Right idea, one move early. Attack the e5 pawn with your right knight first.');
B(O + ' Nc6', 61, 'Black guards the pawn with a knight.');
W(I, 'Bring your right bishop out to c4.', 'It aims at f7, the same weak square as in the Scholar\'s Mate. Only the king guards it.');
B(I + ' Nf6', 36, 'Black brings out the other knight. That\'s your signal: it blocks the black queen\'s view of g5!');
W(J, 'Jump your knight to g5.', 'Knight and bishop now both hit f7. Black has only the king to guard it.');
X(I + ' Nf6', 'd3', 'Solid, but quiet. You have an attack here: which piece can join your bishop against f7?');
X(I + ' Nf6', 'Nc3', 'Solid, but quiet. You have an attack here: which piece can join your bishop against f7?');
X(I + ' Nf6', 'O-O', 'Safe, but quiet. You have an attack here: which piece can join your bishop against f7?');

/* ---------- Black misses it ---------- */
B(J + ' h6', 2, 'Black pokes at your knight and forgets about f7.');
W(J + ' h6 Nxf7', 'Take on f7 with your knight.', 'A fork! It hits the queen and the rook at the same time. Your bishop protects it, so the king can\'t take.');
X(J + ' h6', 'Nf3', 'Don\'t go back! Your knight has something much better to do. Look at f7.');
B(J + ' h6 Nxf7 Qe7', 66, 'The queen runs away.');
W(J + ' h6 Nxf7 Qe7 Nxh8', 'Take the rook with your knight.', 'You\'re a rook and a pawn ahead after six moves.');
B(J + ' d6', 1, 'Black opens a path for the bishop and forgets about f7.');
W(J + ' d6 Nxf7', 'Take on f7 with your knight.', 'The same fork: queen and rook. Your bishop protects the knight.');
B(J + ' d6 Nxf7 Qe7', 50, 'The queen runs away.');
W(J + ' d6 Nxf7 Qe7 Nxh8', 'Take the rook with your knight.', 'You\'re a rook and a pawn ahead.');
B(J + ' Be7', 1, 'Black wants to castle, one move too late.');
W(J + ' Be7 Nxf7', 'Take on f7 with your knight.', 'It hits the queen and the rook, and this time the queen has nowhere to run. Her own pieces are in the way.');

/* ---------- The sacrifice ---------- */
B(J + ' d5', 70, 'The best defense: Black blocks your bishop\'s view of f7.');
W(D, 'Take the pawn with your e-pawn.', 'You\'re a pawn up, and your pawn attacks the knight on c6.');
B(D + ' Nxd5', 50, 'Black takes back. It\'s the most natural move, and it walks into the Fried Liver.');
W(F, 'Sacrifice! Take on f7 with your knight.', 'You give up a knight to pull the king out into the open. It forks queen and rook, so Black has to take it.');
X(D + ' Nxd5', 'Qf3', 'Close! That threatens f7, but Black\'s queen can take your knight on g5. Use the knight first.');
X(D + ' Nxd5', 'Bxd5', 'That lets Black\'s queen take back, or grab your knight. The big move is on f7.');
B(F + ' Kxf7', 91, 'The king has to come out.');
W(K, 'Bring your queen to f3. Check!', 'She attacks the king and the knight on d5 at the same time. Your bishop attacks that knight too.');
X(F + ' Kxf7', 'Bxd5+', 'The queen just takes your bishop. Bring your own queen first, with check.');
B(K + ' Kg8', 16, 'The king tucks itself away behind its pawns. It looks safe. It isn\'t.');
W(K + ' Kg8 Bxd5+', 'Take the knight with your bishop. Check!', 'The king is boxed in by its own pieces. There\'s a forced checkmate from here. In our sample White won all 26 of these games.');
B(K + ' Kg8 Bxd5+ Qxd5', 40, 'Black gives up the queen to stop the check.');
W(K + ' Kg8 Bxd5+ Qxd5 Qxd5+', 'Take the queen with your queen. Check again!', 'Black has only one thing left to put in the way.');
B(K + ' Kg8 Bxd5+ Qxd5 Qxd5+ Be6', 95, 'Black blocks with the bishop.');
W(K + ' Kg8 Bxd5+ Qxd5 Qxd5+ Be6 Qxe6#', 'Take the bishop with your queen. Checkmate!', 'The king has no square and nothing left to block with.');
B(K + ' Kg8 Bxd5+ Be6', 50, 'Black blocks with the bishop.');
W(K + ' Kg8 Bxd5+ Be6 Bxe6#', 'Take it with your bishop. Checkmate!', 'Your queen covers the f-file, and Black\'s own pieces box the king in.');
B(K + ' Ke8', 35, 'The king runs home. This is what beginners do most.');
W(K + ' Ke8 Bxd5', 'Take the knight with your bishop.', 'You have your piece back and you\'re threatening checkmate on f7.');
X(K + ' Ke8', 'Qxd5', 'That wins the knight back, but lets Black off the hook. Take with the bishop and you threaten checkmate.');
B(K + ' Ke8 Bxd5 Nd4', 28, 'Black attacks your queen and misses the threat. More than one in four do this!');
W(K + ' Ke8 Bxd5 Nd4 Qf7#', 'Bring your queen to f7. Checkmate!', 'Your bishop on d5 protects her. It\'s the Scholar\'s Mate picture again.');
B(K + ' Ke8 Bxd5 Qe7', 28, 'Black\'s queen guards f7.');
W(K + ' Ke8 Bxd5 Qe7 Bxc6+', 'Take the knight on c6 with your bishop. Check!', 'You win another piece, and there\'s more to come.');
B(K + ' Ke8 Bxd5 Qe7 Bxc6+ bxc6', 80, 'Black takes back.');
W(K + ' Ke8 Bxd5 Qe7 Bxc6+ bxc6 Qxc6+', 'Take on c6 with your queen. Check, and a fork!', 'King and rook at once. Black can block the check, but the rook in the corner falls.');
B(K + ' Ke8 Bxd5 Qe7 Bxc6+ bxc6 Qxc6+ Qd7', 50, 'Black blocks.');
W(K + ' Ke8 Bxd5 Qe7 Bxc6+ bxc6 Qxc6+ Qd7 Qxa8', 'Take the rook with your queen.', 'You\'re a rook and two pawns ahead, and Black\'s king is still stuck in the middle.');
B(K + ' Qf6', 19, 'Black offers to trade queens. Don\'t. You have better.');
W(K + ' Qf6 Bxd5+', 'Take the knight with your bishop. Check!', 'You get your piece back with check, and your queen stays protected by the g-pawn.');
B(K + ' Qf6 Bxd5+ Be6', 61, 'Black blocks with the bishop.');
W(K + ' Qf6 Bxd5+ Be6 Bxc6', 'Take the knight on c6 with your bishop.', 'Another piece. If Black takes your queen, your bishop takes back.');
B(K + ' Qf6 Bxd5+ Be6 Bxc6 bxc6', 70, 'Black takes back.');
W(K + ' Qf6 Bxd5+ Be6 Bxc6 bxc6 Qxc6', 'Take the pawn with your queen.', 'You\'re two pawns ahead and Black\'s king is stuck out in the open.');

/* ---------- The king hunt ---------- */
const H = K + ' Ke6 Nc3';
B(K + ' Ke6', 26, 'The bravest reply: the king walks into the middle to protect the knight.');
W(H, 'Bring your left knight out. Now three pieces attack d5.', 'You don\'t need check every move. Black\'s knight is pinned to the king and you keep piling on.');
X(K + ' Ke6', 'Bxd5+', 'The queen takes back and it fizzles out. Bring one more attacker first.');
B(H + ' Nd4', 32, 'Black attacks your queen.');
W(H + ' Nd4 Bxd5+', 'Take the knight with your bishop. Check!', 'Check comes first, so there\'s no time to take your queen.');
B(H + ' Nd4 Bxd5+ Ke7', 40, 'The king steps back.');
W(H + ' Nd4 Bxd5+ Ke7 Qf7+', 'Bring your queen to f7. Check!', 'Your bishop protects her. The king has only one square.');
B(H + ' Nd4 Bxd5+ Ke7 Qf7+ Kd6', 100, 'The king walks right into the middle of the board.');
W(H + ' Nd4 Bxd5+ Ke7 Qf7+ Kd6 Ne4#', 'Jump your knight to e4. Checkmate!', 'Queen, bishop and knight all working together, with the king in the middle of the board.');
B(H + ' Nb4', 39, 'The best defense. The other knight comes to b4 to help guard d5, and also eyes c2.');
W(H + ' Nb4 O-O', 'Castle! Move your king two squares to the right.', 'You\'re a knight down, but your rook joins the hunt. If Black grabs c2, you win the d5 knight with a crushing attack.');
B(H + ' Nb4 O-O c6', 50, 'Black props up the knight.');
W(H + ' Nb4 O-O c6 d4', 'Push your d-pawn two squares.', 'Open more lines! Black\'s king is in the middle and all your pieces are coming.');

/* ---------- Black grabs or counterattacks ---------- */
B(J + ' Nxe4', 7, 'Black ignores the threat and grabs a pawn. Careful: if your knight takes on f7 now, Black\'s queen comes out to h4 with a nasty attack.');
W(J + ' Nxe4 Bxf7+', 'Take on f7 with your bishop. Check!', 'The rule: if Black hits back at once, take with the bishop. It\'s check, so Black gets no time to attack.');
X(J + ' Nxe4', 'Nxf7', 'Tempting, but beginners lose more than they win here. Black\'s queen comes to h4 and attacks YOU. Take with the bishop, with check.');
X(J + ' Nxe4', 'Nxe4', 'Black pushes the d-pawn and forks your two pieces. Take on f7 with check instead.');
B(J + ' Nxe4 Bxf7+ Ke7', 95, 'The king has to move, and can never castle now.');
W(J + ' Nxe4 Bxf7+ Ke7 d4', 'Push your d-pawn two squares.', 'It opens your other bishop, which now looks through to g5. That sets a trap.');
B(J + ' Nxe4 Bxf7+ Ke7 d4 Nxg5', 30, 'Black takes your knight, and falls for it.');
W(J + ' Nxe4 Bxf7+ Ke7 d4 Nxg5 Bxg5+', 'Take the knight with your other bishop. Check!', 'If the king takes your bishop on f7, you take the queen. The king was the only thing between them.');
B(J + ' Nxe4 Bxf7+ Ke7 d4 h6', 40, 'Black asks your knight what it\'s doing.');
W(J + ' Nxe4 Bxf7+ Ke7 d4 h6 Nxe4', 'Take the knight on e4 with your knight.', 'Your bishop will be taken, so it\'s an even trade, and Black\'s king is out in the open.');
B(J + ' Nxe4 Bxf7+ Ke7 d4 h6 Nxe4 Kxf7', 90, 'The king takes your bishop.');
W(J + ' Nxe4 Bxf7+ Ke7 d4 h6 Nxe4 Kxf7 d5', 'Kick the knight with your d-pawn.', 'Material is close to even, but Black\'s king has no shelter. Castle next and go after it.');
B(J + ' Bc5', 11, 'Black ignores f7 and aims at your f2. A dangerous counterattack, if you let it happen.');
W(J + ' Bc5 Bxf7+', 'Take on f7 with your bishop. Check!', 'Same rule: Black hits back, so take with the bishop. You win a pawn and Black can\'t castle any more.');
X(J + ' Bc5', 'Nxf7', 'It wins the rook, but Black takes on f2 with check and gets a wild attack. Take with the bishop and stay in control.');
B(J + ' Bc5 Bxf7+ Kf8', 86, 'The king steps aside.');
W(J + ' Bc5 Bxf7+ Kf8 Bb3', 'Step your bishop back to b3.', 'It got the pawn. Now it\'s safe and still looks at f7, where your knight would love to land.');
B(J + ' Bc5 Bxf7+ Kf8 Bb3 h6', 30, 'Black kicks your knight, and forgets where it wants to go.');
W(J + ' Bc5 Bxf7+ Kf8 Bb3 h6 Nf7', 'Jump your knight into f7.', 'The fork again: queen and rook. Your bishop on b3 protects the knight.');
B(J + ' Qe7', 4, 'Black\'s queen guards f7.');
W(J + ' Qe7 Bxf7+', 'Take on f7 with your bishop. Check!', 'The queen can\'t take it, because your knight protects it.');
B(J + ' Qe7 Bxf7+ Kd8', 80, 'The king has to step aside, and can never castle.');
W(J + ' Qe7 Bxf7+ Kd8 Bb3', 'Step your bishop back to b3.', 'A pawn up, and Black\'s king and queen are standing in each other\'s way.');

/* ---------- Black knows it ---------- */
B(D + ' Na5', 34, 'This player knows the trick. Black attacks your bishop instead of taking the pawn.');
W(D + ' Na5 Bb5+', 'Slide your bishop to b5. Check!', 'You save the bishop with check, and you\'re still a pawn up.');
X(D + ' Na5', 'Nxf7', 'It doesn\'t work here. The king takes, and your bishop is hanging. Save the bishop with check.');
B(D + ' Na5 Bb5+ c6', 70, 'Black blocks with a pawn.');
W(D + ' Na5 Bb5+ c6 dxc6', 'Take it with your d-pawn.', 'Another pawn.');
B(D + ' Na5 Bb5+ c6 dxc6 bxc6', 95, 'Black takes back and attacks your bishop.');
W(D + ' Na5 Bb5+ c6 dxc6 bxc6 Bd3', 'Step your bishop back to d3.', 'It looks odd in front of the pawn, but it guards e4, where your knight can land.');
B(D + ' Na5 Bb5+ Bd7', 28, 'Black blocks with the bishop.');
W(D + ' Na5 Bb5+ Bd7 Qe2', 'Bring your queen in front of your king.', 'She protects your bishop and attacks the e5 pawn.');
B(D + ' Nd4', 9, 'A tricky one. Black wants to chase your bishop.');
W(D + ' Nd4 d6', 'Push your d-pawn one more square!', 'It gets out of your bishop\'s way, so f7 is under attack again.');
B(D + ' Nd4 d6 Qxd6', 50, 'The queen takes the pawn.');
W(D + ' Nd4 d6 Qxd6 d3', 'Push your other d-pawn one square.', 'It opens your bishop to protect the knight on g5. The game is even, and you still have the fun side.');

/* ---------- Not that attack ---------- */
B(I + ' Bc5', 26, 'Black copies your bishop. Careful! With no knight on f6, the black queen can see g5.');
W(I + ' Bc5 c3', 'Push your c-pawn one square.', 'You\'re getting ready to push the d-pawn and hit that bishop.');
X(I + ' Bc5', 'Ng5', 'That gives your knight away! There\'s no black knight on f6, so the queen simply takes it. Only jump when a knight stands on f6.');
B(I + ' Bc5 c3 Nf6', 54, 'Now the knight comes out.');
W(I + ' Bc5 c3 Nf6 d4', 'Push your d-pawn two squares. It attacks the bishop.', 'You take over the middle and Black has to react.');
B(I + ' Bc5 c3 Nf6 d4 exd4', 91, 'Black takes.');
W(I + ' Bc5 c3 Nf6 d4 exd4 e5', 'Push your e-pawn. It attacks the knight.', 'You know this from the Vienna: kick the knight before you take anything back.');
B(I + ' Bc5 c3 Nf6 d4 exd4 e5 Ng4', 28, 'The knight jumps forward.');
W(I + ' Bc5 c3 Nf6 d4 exd4 e5 Ng4 cxd4', 'Take back with your c-pawn. It attacks the bishop.', 'Two big pawns in the middle, and Black\'s bishop has to move.');
B(I + ' Bc5 c3 Nf6 d4 exd4 e5 Ne4', 17, 'The knight jumps into the middle.');
W(I + ' Bc5 c3 Nf6 d4 exd4 e5 Ne4 Bd5', 'Attack the knight with your bishop.', 'It has no good way back. Black is already in trouble.');
B(I + ' Nd4', 3, 'A trap! Black offers the e5 pawn. If your knight takes it, Black\'s queen comes to g5 and attacks everything.');
W(I + ' Nd4 Nxd4', 'Don\'t bite. Take the knight with your knight.', 'Trap over. Black has moved the same knight twice just to trade it.');
X(I + ' Nd4', 'Nxe5', 'That\'s the trap! Black\'s queen comes to g5 and hits both your knight and g2. Just trade the knights.');
B(I + ' Nd4 Nxd4 exd4', 95, 'Black takes back.');
W(I + ' Nd4 Nxd4 exd4 O-O', 'Castle. Move your king two squares to the right.', 'Your king is safe and you\'re well ahead in development.');
B(I + ' h6', 16, 'Black is scared of your knight jumping to g5, and spends a whole move on it.');
W(I + ' h6 d4', 'Push your d-pawn two squares.', 'No attack on f7 today, so take the middle while Black is slow.');
B(I + ' h6 d4 exd4', 70, 'Black takes.');
W(I + ' h6 d4 exd4 Nxd4', 'Take back with your knight.', 'Your pieces are active and Black has only one out.');

/* ---------- The queen sacrifice (Legal's Mate) ---------- */
const L6 = O + ' d6 Bc4 Bg4 Nc3', L7 = L6 + ' a6 Nxe5';
B(O + ' d6', 14, 'Black guards the pawn with another pawn.');
W(O + ' d6 Bc4', 'Bring your right bishop out to c4.', 'Aim at f7, as always.');
B(O + ' d6 Bc4 Bg4', 22, 'Black pins your knight to your queen. If the knight moves, you lose your queen. Or do you?');
W(L6, 'Bring your left knight out.', 'You\'re setting the most famous trap in chess. You need this knight for it.');
B(L6 + ' a6', 8, 'Black makes a lazy pawn move. No knight guards d5 or e5. The trap is ready!');
W(L7, 'Take on e5 with your knight. Yes, leave your queen!', 'If Black takes your queen, it\'s checkmate in two. If Black takes your knight instead, you win a pawn.');
X(L6 + ' a6', 'h3', 'Fine, but there\'s something spectacular here. What if the pinned knight moves anyway?');
B(L7 + ' Bxd1', 50, 'Black can\'t resist and takes your queen!');
W(L7 + ' Bxd1 Bxf7+', 'Take on f7 with your bishop. Check!', 'Your knight protects it. The king has only one square.');
X(L7 + ' Bxd1', 'Nxd1', 'Forget the queen! You have checkmate in two. Start with a check on f7.');
B(L7 + ' Bxd1 Bxf7+ Ke7', 100, 'The only move.');
W(L7 + ' Bxd1 Bxf7+ Ke7 Nd5#', 'Jump your left knight to d5. Checkmate!', 'You gave up your queen and won with three small pieces.');
B(L7 + ' dxe5', 50, 'Black sees it and takes the knight instead.');
W(L7 + ' dxe5 Qxg4', 'Take the bishop with your queen.', 'You traded a knight for a bishop and won a pawn on the way. The trap costs you nothing.');
B(L6 + ' Nf6', 26, 'Stop! This knight guards d5, so the trap doesn\'t work. Always check d5 and e5 first.');
W(L6 + ' Nf6 h3', 'Nudge the bishop with your h-pawn, one square.', 'No trap this time. Make the bishop decide, and keep a good position.');
X(L6 + ' Nf6', 'Nxe5', 'Not this time! The black knight on f6 guards d5, so there\'s no checkmate and you just lose your queen.');

/* ---------- The bad defense (Damiano) ---------- */
const M = O + ' f6 Nxe5', M2 = M + ' fxe5 Qh5+';
B(O + ' f6', 2, 'Black guards the pawn with the f-pawn. It\'s one of the worst moves in chess: it opens the road to the king.');
W(M, 'Take the pawn anyway, with your knight!', 'If Black takes your knight, the f-pawn is gone and your queen comes in with check.');
X(O + ' f6', 'Bc4', 'Good, but there\'s a much stronger punch. The f-pawn left a hole. Take on e5!');
B(M + ' fxe5', 73, 'Black takes the bait.');
W(M2, 'Bring your queen to h5. Check!', 'With the f-pawn gone, nothing covers that diagonal.');
B(M2 + ' g6', 62, 'Black blocks with a pawn.');
W(M2 + ' g6 Qxe5+', 'Take on e5 with your queen. Check, and a fork!', 'King and rook at the same time.');
B(M2 + ' g6 Qxe5+ Qe7', 80, 'Black blocks.');
W(M2 + ' g6 Qxe5+ Qe7 Qxh8', 'Take the rook with your queen.', 'You\'re a rook and two pawns up for a knight, and winning.');
B(M2 + ' Ke7', 38, 'The king steps out.');
W(M2 + ' Ke7 Qxe5+', 'Take on e5 with your queen. Check!', 'The hunt begins.');
B(M2 + ' Ke7 Qxe5+ Kf7', 100, 'The only move.');
W(M2 + ' Ke7 Qxe5+ Kf7 Bc4+', 'Bring your bishop to c4. Check!', 'Every check brings another piece closer.');
B(M2 + ' Ke7 Qxe5+ Kf7 Bc4+ Kg6', 70, 'The king runs up the board.');
W(M2 + ' Ke7 Qxe5+ Kf7 Bc4+ Kg6 Qf5+', 'Bring your queen to f5. Check!', 'Push it further from home.');
B(M2 + ' Ke7 Qxe5+ Kf7 Bc4+ Kg6 Qf5+ Kh6', 100, 'The only move.');
W(M2 + ' Ke7 Qxe5+ Kf7 Bc4+ Kg6 Qf5+ Kh6 d4+', 'Push your d-pawn two squares. Check from your bishop!', 'The pawn moves and the bishop behind it gives check. The computer sees a forced checkmate from here.');
B(M + ' Qe7', 10, 'Black sees it and attacks your knight with the queen.');
W(M + ' Qe7 Nf3', 'Bring your knight back to f3.', 'You won a pawn, and Black\'s kingside is full of holes. Let Black win a pawn back with the queen: she\'ll get chased.');

/* ---------- Lessons ---------- */
const L = (id, moves, name, end) => ({ id: 'fl-' + id, moves, name, end });
export const UNITS = [
  { title: 'The Fried Liver Attack', lessons: [
    { id: 'fl-jump', title: 'The jump', sub: 'Knight and bishop against f7', icon: 'wN',
      intro: 'You know f7 from the Scholar\'s Mate. This time you attack it with a bishop and a knight.\n\nWait for Black\'s knight to land on f6, then jump to g5. If Black doesn\'t react, you win a queen or a rook.',
      lines: [
        L('h6', J + ' h6 Nxf7 Qe7 Nxh8', 'Black kicks the knight', 'A whole rook up. Bring your other pieces out, and trade when you can.'),
        L('d6', J + ' d6 Nxf7 Qe7 Nxh8', 'Black misses the threat', 'A whole rook up. Bring your other pieces out, and trade when you can.'),
        L('be7', J + ' Be7 Nxf7', 'Black wants to castle', 'You win the queen next move.')] },
    { id: 'fl-sac', title: 'The sacrifice', sub: 'Three checkmates', icon: 'bK',
      intro: 'Black\'s best defense is to block your bishop with the d-pawn. Half of beginners then take back with the knight.\n\nThat\'s your moment. You give up your knight on f7 to drag the king out. This is the Fried Liver.',
      lines: [
        L('ke8', K + ' Ke8 Bxd5 Nd4 Qf7#', 'The king runs home', 'Checkmate! This is the most likely way you\'ll win with it.'),
        L('kg8', K + ' Kg8 Bxd5+ Qxd5 Qxd5+ Be6 Qxe6#', 'The king hides', 'Checkmate! Three checks in a row and Black could do nothing about it.'),
        L('kg8b', K + ' Kg8 Bxd5+ Be6 Bxe6#', 'The king hides, version two', 'Checkmate! Whatever Black puts in the way, you take it.')] },
    { id: 'fl-hunt', title: 'The king hunt', sub: 'Mate in the middle of the board', icon: 'wQ',
      intro: 'Sometimes the king comes forward to protect the knight. It ends up in the middle of the board, and you chase it.\n\nDon\'t just throw checks. Bring one more attacker, then strike.',
      lines: [
        L('nd4', H + ' Nd4 Bxd5+ Ke7 Qf7+ Kd6 Ne4#', 'Black attacks your queen', 'Checkmate, with the king standing on d6!'),
        L('nb4', H + ' Nb4 O-O c6 d4', 'Black defends well', 'You\'re a knight down with a big attack. Rook to e1 comes next. Keep bringing pieces towards the king.')] },
    { id: 'fl-cash', title: 'Cash in', sub: 'When there\'s no quick mate', icon: 'wB',
      intro: 'If Black finds a way to stop the checkmate, you just take everything instead.\n\nTake with check whenever you can, so Black never gets a free move.',
      lines: [
        L('qe7b', K + ' Ke8 Bxd5 Qe7 Bxc6+ bxc6 Qxc6+ Qd7 Qxa8', 'The queen guards f7', 'A rook and two pawns up. Castle, then finish the job.'),
        L('qf6', K + ' Qf6 Bxd5+ Be6 Bxc6 bxc6 Qxc6', 'Black offers a queen trade', 'Two pawns up. Castle, bring the rest out, and go after the king.')] },
    { id: 'fl-back', title: 'When Black hits back', sub: 'Knight or bishop on f7?', icon: 'bN',
      intro: 'Which piece takes on f7? There\'s a simple rule.\n\nIf Black made a slow move, take with the knight for the fork. If Black attacks something or guards f7, take with the bishop, because it\'s check.',
      lines: [
        L('nxe4', J + ' Nxe4 Bxf7+ Ke7 d4 Nxg5 Bxg5+', 'Black grabs, then falls in', 'You win the queen. That\'s game over.'),
        L('nxe4b', J + ' Nxe4 Bxf7+ Ke7 d4 h6 Nxe4 Kxf7 d5', 'Black grabs, then defends', 'Black\'s king is naked. Castle and attack it.'),
        L('bc5', J + ' Bc5 Bxf7+ Kf8 Bb3 h6 Nf7', 'Black aims at f2', 'The fork wins the rook. Then castle, and Black\'s attack is gone.'),
        L('qe7', J + ' Qe7 Bxf7+ Kd8 Bb3', 'The queen guards f7', 'A pawn up and Black can\'t castle. Bring your pieces out and go for the king.')] },
    { id: 'fl-legal', title: 'Give up your queen', sub: 'The famous queen sacrifice', icon: 'bB',
      intro: 'Black pins your knight to your queen and feels safe. You move the knight anyway, let Black take your queen, and checkmate in two.\n\nIt only works if Black can\'t take on d5, and has just the one pawn guarding e5. Always check that first.',
      lines: [
        L('legal', L7 + ' Bxd1 Bxf7+ Ke7 Nd5#', 'Black takes the queen', 'Checkmate! It\'s called Legal\'s Mate, and people have been falling for it for over 250 years.'),
        L('legal2', L7 + ' dxe5 Qxg4', 'Black sees it', 'You\'re a pawn up with better pieces. No risk at all.'),
        L('legal3', L6 + ' Nf6 h3', 'When NOT to do it', 'A good, normal position. Knowing when not to try is what makes the trap work.')] },
    { id: 'fl-dam', title: 'Punish the f-pawn', sub: 'Chase the king up the board', icon: 'bP',
      intro: 'Some beginners guard e5 with the f-pawn. It\'s rare, but it\'s a gift.\n\nTake the pawn with your knight anyway and bring the queen to h5.',
      lines: [
        L('dam-g6', M2 + ' g6 Qxe5+ Qe7 Qxh8', 'Black blocks', 'You\'re winning. Get your queen out of the corner, then bring everyone else out.'),
        L('dam-ke7', M2 + ' Ke7 Qxe5+ Kf7 Bc4+ Kg6 Qf5+ Kh6 d4+', 'The king runs', 'Next, push your h-pawn two squares. The king is almost out of room.'),
        L('dam-qe7', M + ' Qe7 Nf3', 'Black sees it', 'A free pawn. Bishop to e2 and castle, then attack.')] },
    { id: 'fl-wait', title: 'When NOT to jump', sub: 'And what to do instead', icon: 'bQ',
      intro: 'The jump to g5 only works when a black knight stands on f6. Otherwise the black queen just takes your knight.\n\nHere\'s what to do instead.',
      lines: [
        L('wait-bc5', I + ' Bc5 c3 Nf6 d4 exd4 e5 Ng4 cxd4', 'Black copies your bishop', 'A big center and an active game. Castle next.'),
        L('wait-bc5b', I + ' Bc5 c3 Nf6 d4 exd4 e5 Ne4 Bd5', 'The knight jumps in', 'Take on d4 next and enjoy your center.'),
        L('wait-nd4', I + ' Nd4 Nxd4 exd4 O-O', 'Black sets a trap for you', 'You\'re ahead. Push the c-pawn and take over the middle.'),
        L('wait-h6', I + ' h6 d4 exd4 Nxd4', 'Black is scared of it', 'Knight to c3 and castle. You have more pieces out.')] },
    { id: 'fl-know', title: 'When Black knows it', sub: 'You\'re still a pawn up', icon: 'bK',
      intro: 'About a third of players avoid the Fried Liver by attacking your bishop instead.\n\nYou won\'t get the big attack, but you keep an extra pawn for a while. Save the bishop with check.',
      lines: [
        L('na5', D + ' Na5 Bb5+ c6 dxc6 bxc6 Bd3', 'The main defense', 'You\'re a pawn up, Black has active pieces. Knight to e4 or f3 next, then castle.'),
        L('na5b', D + ' Na5 Bb5+ Bd7 Qe2', 'Black blocks with the bishop', 'You\'re a pawn up. Castle soon.'),
        L('nd4b', D + ' Nd4 d6 Qxd6 d3', 'Black jumps to d4', 'An even game with open lines. Castle next.')] },
  ] },
];
export const LESSONS = UNITS.flatMap(u => u.lessons);
export const LINES = LESSONS.flatMap(l => l.lines.map(x => ({ ...x, lesson: l.id })));
