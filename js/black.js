// The Black course: stop the early attacks, then the Stafford Gambit. Same shape as vienna.js, but the player is Black.
// Weights come from ~30,000 public Lichess games under 1500 (Jul-Nov 2026). Black moves checked with Stockfish 19.
export const SIDE = 'b';
export const NOTES = {};
export const MISTAKES = {};
const B = (path, say, why) => { NOTES[path] = { say, why }; };
const W = (path, w, say) => { NOTES[path] = { say, w }; };
const X = (path, san, text) => { MISTAKES[path + '|' + san] = text; };

W('e4', 100, 'White pushes the king\'s pawn.');
B('e4 e5', 'Push your king\'s pawn two squares.', 'It stops White from taking the whole middle, and opens the way for your queen and bishop.');

/* ---------- Scholar's Mate ---------- */
const Q = 'e4 e5 Qh5', G = Q + ' Nc6 Bc4 g6', H = G + ' Qf3 Nf6';
W(Q, 5, 'The queen comes out early and attacks your e5 pawn. Scholar\'s Mate is coming!');
B(Q + ' Nc6', 'Bring your queen\'s knight out to c6.', 'It guards the e5 pawn. That\'s the first threat, so it comes first.');
X(Q, 'g6', 'Careful! The queen takes your e5 pawn with check, and then your rook in the corner. Guard the pawn first.');
X(Q, 'Nf6', 'It hits the queen, but she just takes your e5 pawn with check. Guard the pawn first.');
X(Q, 'Ke7', 'Never! The queen takes on e5 and it\'s checkmate already.');
W(Q + ' Nc6 Bc4', 74, 'Now the queen and bishop both aim at f7. White threatens checkmate!');
B(G, 'Push the g-pawn one square.', 'It blocks the queen\'s path to f7 and attacks her, so she has to move.');
X(Q + ' Nc6 Bc4', 'Nf6', 'That\'s the classic mistake: the queen takes on f7 and it\'s checkmate. Block her path first.');
X(Q + ' Nc6 Bc4', 'Nd4', 'That lets the queen take on f7 with checkmate. Block her path first.');
W(G + ' Qf3', 94, 'The queen aims at f7 again. Same threat!');
B(H, 'Bring your king\'s knight out to f6.', 'It blocks the queen\'s path. Scholar\'s Mate is over, and both your knights are out.');
X(G + ' Qf3', 'Nd4', 'That forgets about f7: the queen takes there with checkmate.');
X(G + ' Qf3', 'Bg7', 'That forgets about f7: the queen takes there with checkmate.');
W(H + ' c3', 43, 'White keeps your knight out of d4.');
B(H + ' c3 Bg7', 'Bring your bishop to g7.', 'It fills the gap your g-pawn left and gets you ready to castle.');
W(H + ' c3 Bg7 d3', 40, 'White lets the other bishop out.');
B(H + ' c3 Bg7 d3 O-O', 'Castle! Move your king two squares toward the rook.', 'Your king is safe, and White\'s queen is still in the way of her own pieces.');
W(H + ' d3', 21, 'White lets the other bishop out.');
B(H + ' d3 Nd4', 'Jump your queen\'s knight to d4.', 'It attacks the queen, and also the c2 pawn. From c2 it would fork king and rook.');
W(H + ' d3 Nd4 Qd1', 70, 'The queen runs all the way home.');
B(H + ' d3 Nd4 Qd1 d5', 'Push your d-pawn two squares.', 'It attacks the bishop and opens the way for yours. White spent three moves on the queen, so you\'re the one attacking now.');
W(H + ' g4', 4, 'White wants to push the pawn and chase your knight.');
B(H + ' g4 Nd4', 'Jump your queen\'s knight to d4.', 'It attacks the queen first, and also threatens a fork on c2.');
W(H + ' g4 Nd4 Qd3', 40, 'The queen guards c2.');
B(H + ' g4 Nd4 Qd3 d5', 'Push your d-pawn two squares.', 'It attacks the bishop and opens your own bishop\'s view of g4. White can\'t save everything.');
W(H + ' Qb3', 3, 'The queen lines up behind the bishop, both aiming at f7.');
B(H + ' Qb3 Nd4', 'Jump your queen\'s knight to d4.', 'Forget f7! You attack the queen, and she matters more.');
W(H + ' Qb3 Nd4 Bxf7+', 50, 'White grabs f7 with check.');
B(H + ' Qb3 Nd4 Bxf7+ Ke7', 'Step up with your king to e7.', 'Now the queen AND the bishop are both under attack.');
W(H + ' Qb3 Nd4 Bxf7+ Ke7 Qc4', 40, 'The queen protects the bishop.');
B(H + ' Qb3 Nd4 Bxf7+ Ke7 Qc4 b5', 'Push the b-pawn two squares.', 'It attacks the queen again. She can\'t keep protecting the bishop, so you win it.');

const S = 'e4 e5 Bc4', N = S + ' Nc6';
W(S, 15, 'White\'s bishop aims at f7 first. Scholar\'s Mate may be coming, or the Fried Liver.');
B(N, 'Bring your queen\'s knight out to c6.', 'It guards your e5 pawn before anyone attacks it.');
W(N + ' Qh5', 8, 'There it is: queen and bishop both aim at f7.');
B(N + ' Qh5 g6', 'Push the g-pawn one square.', 'The same answer as before: block the queen\'s path and attack her.');
X(N + ' Qh5', 'Nf6', 'That\'s the classic mistake: the queen takes on f7 and it\'s checkmate. Block her path first.');
W(N + ' Qh5 g6 Qf3', 94, 'The queen aims at f7 again.');
B(N + ' Qh5 g6 Qf3 Nf6', 'Bring your king\'s knight out to f6.', 'Blocked again. You\'re safe.');
X(N + ' Qh5 g6 Qf3', 'Bg7', 'That forgets about f7: the queen takes there with checkmate.');
W(N + ' Qf3', 16, 'The shorter version: the queen aims at f7 from f3.');
B(N + ' Qf3 Nf6', 'Bring your king\'s knight out to f6.', 'It blocks the queen\'s path. One move, and the attack is over.');
X(N + ' Qf3', 'Bc5', 'That forgets about f7: the queen takes there with checkmate.');
X(N + ' Qf3', 'd6', 'That forgets about f7: the queen takes there with checkmate.');

/* ---------- The Fried Liver, from the other side ---------- */
const F = N + ' Nf3 Bc5';
W(N + ' Nf3', 34, 'Bishop and knight are out. You know this setup: White is dreaming of the Fried Liver.');
B(F, 'Bring your bishop out to c5.', 'Leave your king\'s knight at home for now. Your queen can still see g5, so White\'s knight can\'t jump there.');
X(N + ' Nf3', 'Nf6', 'Playable, but that\'s the signal you wait for as White! It blocks your own queen, and White\'s knight can jump to g5.');
W(F + ' Ng5', 5, 'White jumps anyway!');
B(F + ' Ng5 Qxg5', 'Take the knight with your queen.', 'It\'s free. Your knight never left home, so nothing blocked your queen.');
X(F + ' Ng5', 'Nh6', 'That guards f7, but look again: can your queen just take that knight?');
W(F + ' d3', 31, 'White opens the way for the other bishop, which now guards g5.');
B(F + ' d3 Nf6', 'Bring your king\'s knight out to f6.', 'It\'s fine now. Your bishop is out, so you can castle right away if White jumps.');
W(F + ' d3 Nf6 Ng5', 37, 'White jumps to g5 and aims at f7. This is common!');
B(F + ' d3 Nf6 Ng5 O-O', 'Castle! Move your king two squares toward the rook.', 'Your rook now guards f7 together with your king. That\'s two guards against two attackers.');
W(F + ' d3 Nf6 Ng5 O-O Nxf7', 15, 'White takes anyway.');
B(F + ' d3 Nf6 Ng5 O-O Nxf7 Rxf7', 'Take the knight with your rook.', 'There\'s no fork, because your rook takes the knight first.');
W(F + ' d3 Nf6 Ng5 O-O Nxf7 Rxf7 Bxf7+', 90, 'The bishop takes your rook.');
B(F + ' d3 Nf6 Ng5 O-O Nxf7 Rxf7 Bxf7+ Kxf7', 'Take the bishop with your king.', 'You got a knight and a bishop for a rook and a pawn. White\'s attackers are all gone, and yours are ready.');
W(F + ' Bxf7+', 2, 'White gives up the bishop to pull your king out.');
B(F + ' Bxf7+ Kxf7', 'Take the bishop with your king.', 'It\'s a real piece for a pawn. Don\'t be scared, just take it.');
W(F + ' Bxf7+ Kxf7 Nxe5+', 60, 'The knight takes a pawn with check.');
B(F + ' Bxf7+ Kxf7 Nxe5+ Nxe5', 'Take the knight with your knight.', 'Now you\'re two pieces ahead for two pawns.');

const J = 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5', R = J + ' d5 exd5 Na5';
W(J, 50, 'White\'s knight jumps in. Knight and bishop both aim at f7. This is your own attack, coming at you!');
B(J + ' d5', 'Push your d-pawn two squares.', 'It blocks the bishop\'s view of f7. It\'s the best way to stop the attack.');
X(J, 'h6', 'Too slow! White\'s knight takes on f7 and forks your queen and rook. You\'ve done that to people.');
X(J, 'd6', 'That doesn\'t stop anything. White\'s knight takes on f7 and forks your queen and rook.');
W(J + ' d5 exd5', 90, 'White takes the pawn.');
B(R, 'Move your queen\'s knight to a5.', 'It attacks the bishop, and the bishop is what makes the whole attack work.');
X(J + ' d5 exd5', 'Nxd5', 'STOP! That\'s the Fried Liver. White\'s knight smashes f7. Attack the bishop instead.');
W(R + ' Bb5+', 62, 'The bishop escapes with check.');
B(R + ' Bb5+ c6', 'Push the c-pawn one square.', 'It blocks the check and attacks the bishop again.');
W(R + ' Bb5+ c6 dxc6', 95, 'White takes.');
B(R + ' Bb5+ c6 dxc6 bxc6', 'Take the pawn with your b-pawn.', 'The bishop has to move yet again.');
W(R + ' Bb5+ c6 dxc6 bxc6 Be2', 12, 'The bishop goes back.');
B(R + ' Bb5+ c6 dxc6 bxc6 Be2 h6', 'Push the h-pawn one square.', 'Kick the knight too! White keeps moving the same pieces while yours come out.');
W(R + ' Bb5+ c6 dxc6 bxc6 Be2 h6 Nf3', 80, 'The knight goes back as well.');
B(R + ' Bb5+ c6 dxc6 bxc6 Be2 h6 Nf3 e4', 'Push your e-pawn forward.', 'It chases the knight again.');
W(R + ' Bb3', 11, 'The bishop steps back but still aims at f7.');
B(R + ' Bb3 Nxb3', 'Take the bishop with your knight.', 'Without that bishop, there\'s no Fried Liver.');
W(R + ' Nxf7', 3, 'White tries it anyway.');
B(R + ' Nxf7 Kxf7', 'Take the knight with your king.', 'White\'s own pawn on d5 blocks the bishop, so there\'s no attack. You\'re a piece ahead.');

/* ---------- The Stafford ---------- */
const O = 'e4 e5 Nf3', A = O + ' Nf6', E = A + ' Nxe5 Nc6', T = E + ' Nxc6 dxc6', D = T + ' d3 Bc5', K = D + ' Bg5 Nxe4';
W(O, 50, 'White\'s knight attacks your e5 pawn.');
B(A, 'Bring your king\'s knight out to f6.', 'You don\'t guard your pawn. You attack White\'s instead, and leave yours as bait.');
X(O, 'Nc6', 'That\'s a good solid move, but not the Stafford. Here you leave the pawn as bait.');
W(A + ' Nxe5', 27, 'White takes the bait!');
B(E, 'Bring your queen\'s knight out to c6.', 'This is the Stafford Gambit. You offer to trade knights and open up your pieces.');
X(A + ' Nxe5', 'Nxe4', 'Careful! White\'s queen comes to e2, and if your knight moves away you can lose your queen. Offer the knight trade instead.');
W(E + ' Nxc6', 82, 'White trades knights.');
B(T, 'Take the knight with your d-pawn.', 'Your queen and your bishop are both free now. You\'re a pawn down, but your pieces come out fast.');
X(E + ' Nxc6', 'bxc6', 'Take with the other pawn! The d-pawn opens lines for your queen and bishop.');

W(T + ' d3', 23, 'White guards the e4 pawn.');
B(D, 'Bring your bishop out to c5.', 'It aims at f2, White\'s weakest square. It\'s just like f7 on your side.');
W(D + ' Bg5', 16, 'White thinks your knight is stuck, because your queen is behind it. This is the moment!');
B(K, 'Take the pawn with your knight anyway!', 'You let White have your queen. If the bishop takes her, it\'s checkmate in two.');
X(D + ' Bg5', 'h6', 'Safe, but you can do much better. What if your knight isn\'t really stuck?');
X(D + ' Bg5', 'Be7', 'Safe, but you can do much better. What if your knight isn\'t really stuck?');
X(D + ' Bg5', 'Bxf2+', 'Right idea, wrong order. Move the knight first, so it helps trap the king.');
W(K + ' Bxd8', 60, 'White takes your queen and thinks it\'s over.');
B(K + ' Bxd8 Bxf2+', 'Take the f2 pawn with your bishop. Check!', 'Your knight protects the bishop, so the king can\'t take it. There\'s only one square left.');
X(K + ' Bxd8', 'Kxd8', 'Don\'t take back! You have checkmate in two. Start with a check.');
W(K + ' Bxd8 Bxf2+ Ke2', 100, 'The king\'s only move.');
B(K + ' Bxd8 Bxf2+ Ke2 Bg4#', 'Bring your other bishop to g4. Checkmate!', 'Two bishops and a knight beat a whole army. White still has your queen, and it doesn\'t matter.');
W(K + ' dxe4', 25, 'White takes the knight instead.');
B(K + ' dxe4 Bxf2+', 'Take the f2 pawn with your bishop. Check!', 'It pulls the king away from his queen.');
X(K + ' dxe4', 'Qxg5', 'That wins the bishop, but there\'s something bigger: White\'s queen.');
X(K + ' dxe4', 'Qxd1+', 'The king just takes back. Pull him away from his queen first.');
W(K + ' dxe4 Bxf2+ Kxf2', 60, 'The king takes the bishop.');
B(K + ' dxe4 Bxf2+ Kxf2 Qxd1', 'Take the queen with your queen.', 'Nobody protects her any more. You won a queen for a bishop and a knight, and the game should be yours.');
W(K + ' Be3', 15, 'White sees the trap and runs.');
B(K + ' Be3 Bxe3', 'Take the bishop with your bishop.', 'You already have your pawn back. Now open the king\'s cover.');
W(K + ' Be3 Bxe3 fxe3', 90, 'White takes back, and the king is open.');
B(K + ' Be3 Bxe3 fxe3 Qh4+', 'Bring your queen to h4. Check!', 'The f-pawn is gone, so this check really hurts.');
X(K + ' Be3 Bxe3 fxe3', 'Nf6', 'Your knight is fine for one more move. The king is open: is there a check?');
W(K + ' Be3 Bxe3 fxe3 Qh4+ g3', 85, 'White blocks with the pawn.');
B(K + ' Be3 Bxe3 fxe3 Qh4+ g3 Nxg3', 'Take the pawn with your knight.', 'If White takes back, your queen takes the rook in the corner. If not, your knight takes it.');

W(D + ' Be2', 36, 'White gets ready to castle. This is the most common reply.');
B(D + ' Be2 h5', 'Push the h-pawn two squares.', 'It looks odd, but it sets the next trap: your knight wants to go to g4, with this pawn behind it.');
W(D + ' Be2 h5 O-O', 34, 'White castles right into it.');
B(D + ' Be2 h5 O-O Ng4', 'Jump your knight to g4.', 'It eyes f2 and h2, right next to the king.');
W(D + ' Be2 h5 O-O Ng4 h3', 45, 'White attacks your knight. Leave it there!');
B(D + ' Be2 h5 O-O Ng4 h3 Qd6', 'Bring your queen to d6.', 'You threaten checkmate on h2. Your knight is bait again.');
X(D + ' Be2 h5 O-O Ng4 h3', 'Nf6', 'Don\'t go back! If White takes the knight, your h-pawn takes back and opens your rook\'s path to the king.');
W(D + ' Be2 h5 O-O Ng4 h3 Qd6 hxg4', 50, 'White takes the knight.');
B(D + ' Be2 h5 O-O Ng4 h3 Qd6 hxg4 hxg4', 'Take back with your h-pawn.', 'Now your rook looks straight down at the king, and h2 is still under attack.');
X(D + ' Be2 h5 O-O Ng4 h3 Qd6 hxg4', 'Qh2+', 'Nothing protects your queen there yet, so the king takes her. Open the rook\'s path first.');
W(D + ' Be2 h5 O-O Ng4 h3 Qd6 hxg4 hxg4 Re1', 30, 'White makes room for the king.');
B(D + ' Be2 h5 O-O Ng4 h3 Qd6 hxg4 hxg4 Re1 Qh2+', 'Bring your queen to h2. Check!', 'Your rook protects her from far away.');
W(D + ' Be2 h5 O-O Ng4 h3 Qd6 hxg4 hxg4 Re1 Qh2+ Kf1', 100, 'The king\'s only move.');
B(D + ' Be2 h5 O-O Ng4 h3 Qd6 hxg4 hxg4 Re1 Qh2+ Kf1 Qh1#', 'Bring your queen to h1. Checkmate!', 'Your bishop has covered f2 the whole time, so there\'s nowhere to run.');
W(D + ' Be3', 14, 'White offers to trade bishops.');
B(D + ' Be3 Bxe3', 'Take the bishop with your bishop.', 'It pulls White\'s f-pawn away from the king.');
W(D + ' Be3 Bxe3 fxe3', 95, 'White takes back.');
B(D + ' Be3 Bxe3 fxe3 Qd6', 'Bring your queen to d6.', 'She looks at h2 and gets ready for you to castle. You\'re a pawn down, but White\'s king has less cover.');

W(T + ' Nc3', 37, 'White guards the e4 pawn with a knight. This is the most common reply.');
B(T + ' Nc3 Bc5', 'Bring your bishop out to c5.', 'It aims at f2. The plan is always the same: bishop, then knight to g4.');
W(T + ' Nc3 Bc5 Bc4', 37, 'White copies your bishop. It looks natural, but it\'s already a mistake.');
B(T + ' Nc3 Bc5 Bc4 Ng4', 'Jump your knight to g4.', 'Bishop and knight both hit f2. It\'s your own attack, flipped around!');
W(T + ' Nc3 Bc5 Bc4 Ng4 O-O', 45, 'White castles, so the rook guards f2.');
B(T + ' Nc3 Bc5 Bc4 Ng4 O-O Qh4', 'Bring your queen to h4.', 'Now you threaten checkmate on h2, and f2 is under fire too.');
X(T + ' Nc3 Bc5 Bc4 Ng4 O-O', 'Nxf2', 'Not yet. Bring one more attacker first, the biggest one you have.');
W(T + ' Nc3 Bc5 Bc4 Ng4 O-O Qh4 h3', 70, 'White stops the checkmate.');
B(T + ' Nc3 Bc5 Bc4 Ng4 O-O Qh4 h3 Bxf2+', 'Take the f2 pawn with your bishop. Check!', 'Your queen and knight both back the bishop up.');
W(T + ' Nc3 Bc5 Bc4 Ng4 O-O Qh4 h3 Bxf2+ Rxf2', 50, 'The rook takes the bishop.');
B(T + ' Nc3 Bc5 Bc4 Ng4 O-O Qh4 h3 Bxf2+ Rxf2 Qxf2+', 'Take the rook with your queen. Check!', 'You won a rook for a bishop, and White\'s king is wide open.');
W(T + ' Nc3 Bc5 d3', 16, 'White opens the way for the other bishop.');
B(T + ' Nc3 Bc5 d3 Ng4', 'Jump your knight to g4.', 'Bishop and knight both hit f2. White can\'t castle in time.');
W(T + ' Nc3 Bc5 d3 Ng4 Be3', 40, 'White blocks your bishop.');
B(T + ' Nc3 Bc5 d3 Ng4 Be3 Nxe3', 'Take the bishop with your knight.', 'It breaks up the pawns in front of the king.');
W(T + ' Nc3 Bc5 d3 Ng4 Be3 Nxe3 fxe3', 95, 'White takes back.');
B(T + ' Nc3 Bc5 d3 Ng4 Be3 Nxe3 fxe3 Bxe3', 'Take the pawn with your bishop.', 'You have your pawn back, and White\'s king can\'t easily castle while your bishop is there.');
W(T + ' Nc3 Bc5 h3', 22, 'White knows a bit: your knight can\'t go to g4 now.');
B(T + ' Nc3 Bc5 h3 Qd4', 'Bring your queen to d4.', 'Queen and bishop both hit f2: you threaten checkmate there!');
W(T + ' Nc3 Bc5 h3 Qd4 Qf3', 40, 'White\'s queen guards f2.');
B(T + ' Nc3 Bc5 h3 Qd4 Qf3 Be6', 'Bring your other bishop out to e6.', 'Now you can castle on the queen\'s side and bring your rooks in.');

const P = T + ' e5 Ne4';
W(T + ' e5', 22, 'White pushes the pawn and attacks your knight.');
B(P, 'Jump your knight forward to e4.', 'It isn\'t the safest square, but it sets two traps at once.');
W(P + ' d3', 20, 'White attacks your knight again. That\'s the mistake you wanted!');
B(P + ' d3 Bc5', 'Bring your bishop out to c5. Leave the knight!', 'You threaten f2. If White takes the knight, you win the queen.');
X(P + ' d3', 'Nc5', 'Safe, but you can do much better. What happens if you leave the knight there?');
W(P + ' d3 Bc5 dxe4', 60, 'White takes the knight.');
B(P + ' d3 Bc5 dxe4 Bxf2+', 'Take the f2 pawn with your bishop. Check!', 'It pulls the king away from his queen.');
X(P + ' d3 Bc5 dxe4', 'Qxd1+', 'The king just takes back. Pull him away from his queen first.');
W(P + ' d3 Bc5 dxe4 Bxf2+ Kxf2', 60, 'The king takes the bishop.');
B(P + ' d3 Bc5 dxe4 Bxf2+ Kxf2 Qxd1', 'Take the queen with your queen.', 'The same trick as before. Nobody protects her any more.');
W(P + ' d3 Bc5 Be3', 20, 'White guards f2 with the bishop.');
B(P + ' d3 Bc5 Be3 Bxe3', 'Take the bishop with your bishop.', 'Open the king\'s cover.');
W(P + ' d3 Bc5 Be3 Bxe3 fxe3', 95, 'White takes back.');
B(P + ' d3 Bc5 Be3 Bxe3 fxe3 Qh4+', 'Bring your queen to h4. Check!', 'The f-pawn is gone, so the path to the king is open.');
W(P + ' d3 Bc5 Be3 Bxe3 fxe3 Qh4+ g3', 85, 'White blocks with the pawn.');
B(P + ' d3 Bc5 Be3 Bxe3 fxe3 Qh4+ g3 Nxg3', 'Take the pawn with your knight.', 'If White takes back, your queen takes the rook in the corner.');
W(P + ' d4', 26, 'White builds a big center. This is the better move.');
B(P + ' d4 Qh4', 'Bring your queen to h4.', 'You threaten checkmate on f2.');
W(P + ' d4 Qh4 g3', 30, 'White attacks your queen. It looks natural, but it\'s a big mistake.');
B(P + ' d4 Qh4 g3 Nxg3', 'Take the pawn with your knight!', 'It attacks the rook, and White can\'t safely take it.');
W(P + ' d4 Qh4 g3 Nxg3 fxg3', 60, 'White takes with the f-pawn.');
B(P + ' d4 Qh4 g3 Nxg3 fxg3 Qe4+', 'Bring your queen to e4. Check!', 'A fork! She hits the king and the rook in the corner.');
W(P + ' d4 Qh4 g3 Nxg3 fxg3 Qe4+ Be3', 50, 'White blocks the check.');
B(P + ' d4 Qh4 g3 Nxg3 fxg3 Qe4+ Be3 Qxh1', 'Take the rook with your queen.', 'You won a rook and a pawn for your knight, and White\'s king is stuck in the open.');

/* ---------- White doesn't trade ---------- */
W(E + ' Nf3', 6, 'White\'s knight goes back.');
B(E + ' Nf3 Nxe4', 'Take the e4 pawn with your knight.', 'You have your pawn back. It\'s an even game.');
W(E + ' d4', 5, 'White protects the knight instead.');
B(E + ' d4 Qe7', 'Move your queen in front of your king, to e7.', 'She attacks the knight on e5, and the pawn behind it.');
W(E + ' d4 Qe7 Nxc6', 40, 'White trades knights after all.');
B(E + ' d4 Qe7 Nxc6 Qxe4+', 'Take the e4 pawn with your queen. Check!', 'Check first, so White has no time to save the knight.');
W(E + ' d4 Qe7 Nxc6 Qxe4+ Be2', 50, 'White blocks the check.');
B(E + ' d4 Qe7 Nxc6 Qxe4+ Be2 Qxc6', 'Take the knight with your queen.', 'You have everything back. Now bring your pieces out and castle.');
W(E + ' Nxf7', 3, 'White gives up a knight to pull your king out.');
B(E + ' Nxf7 Kxf7', 'Take the knight with your king.', 'White has no bishop on c4, so there\'s no attack. You\'re just a piece ahead.');

/* ---------- White doesn't take the pawn ---------- */
W(A + ' Nc3', 36, 'White guards the e4 pawn instead of taking yours. This is the most common reply.');
B(A + ' Nc3 Nc6', 'Bring your queen\'s knight out to c6.', 'No bait this time, so guard your pawn. All four knights are out.');
W(A + ' Nc3 Nc6 Bc4', 49, 'White aims at f7. The Fried Liver could be next!');
B(A + ' Nc3 Nc6 Bc4 Nxe4', 'Take the e4 pawn with your knight!', 'You give up a knight for one move, and get a piece straight back.');
W(A + ' Nc3 Nc6 Bc4 Nxe4 Nxe4', 80, 'White takes your knight.');
B(A + ' Nc3 Nc6 Bc4 Nxe4 Nxe4 d5', 'Push your d-pawn two squares. It\'s a fork!', 'One pawn attacks the bishop and the knight. White can\'t save both, and the Fried Liver is gone for good.');
W(A + ' Nc3 Nc6 d4', 18, 'White opens the middle.');
B(A + ' Nc3 Nc6 d4 exd4', 'Take the pawn with your e-pawn.', 'Don\'t let White push past you.');
W(A + ' Nc3 Nc6 d4 exd4 Nxd4', 95, 'White takes back.');
B(A + ' Nc3 Nc6 d4 exd4 Nxd4 Bb4', 'Bring your bishop out to b4.', 'It pins the knight that guards e4, so that pawn is in danger. Castle next.');
W(A + ' Bc4', 19, 'White ignores both pawns and aims at f7.');
B(A + ' Bc4 Nxe4', 'Take the e4 pawn with your knight.', 'It\'s free. And with your knight on e4, White\'s knight can\'t jump safely to g5.');
X(A + ' Bc4', 'Nc6', 'That\'s playable, but it lets White start the Fried Liver with the jump to g5. There\'s a free pawn instead.');
W(A + ' Bc4 Nxe4 Nxe5', 44, 'White takes your pawn too, and aims at f7 again.');
B(A + ' Bc4 Nxe4 Nxe5 d5', 'Push your d-pawn two squares.', 'It blocks the bishop, attacks it, and protects your knight. Three jobs in one move.');
W(A + ' d3', 7, 'White plays it safe.');
B(A + ' d3 Nc6', 'Bring your queen\'s knight out to c6.', 'Guard your pawn. It\'s a normal, even game. Bishop to c5 and castle next.');

/* ---------- Lessons ---------- */
const L = (id, moves, name, end, more) => ({ id: 'bk-' + id, moves, name, end, ...more });
const OOPS = { pre: 7, preText: 'This time your knight came out too early, and White jumps. Let\'s get you out of it.' };
export const UNITS = [
  { title: 'Stay safe first', lessons: [
    { id: 'bk-scholar', title: 'Stop Scholar\'s Mate', sub: 'Two threats, two easy answers', icon: 'wQ',
      intro: 'You\'re Black now, so the board is turned around and your pieces are at the bottom. White moves first.\n\nWhen the queen comes out early: guard your e5 pawn, then block her path to f7.',
      lines: [
        L('sm-c3', H + ' c3 Bg7 d3 O-O', 'Queen first', 'Safe and castled. White\'s queen has moved twice for nothing.'),
        L('sm-bc4', N + ' Qh5 g6 Qf3 Nf6', 'Bishop first', 'The same answers work in either order.'),
        L('sm-qf3', N + ' Qf3 Nf6', 'The queen stops at f3', 'One knight move and Scholar\'s Mate is finished.')] },
    { id: 'bk-chase', title: 'Chase the queen', sub: 'Make White pay for it', icon: 'bN',
      intro: 'Blocking is good. Punishing is better.\n\nOnce f7 is safe, your knight on c6 has a great jump: d4. It attacks the queen and c2 together.',
      lines: [
        L('ch-d3', H + ' d3 Nd4 Qd1 d5', 'White plays quietly', 'You\'re ahead and attacking.'),
        L('ch-g4', H + ' g4 Nd4 Qd3 d5', 'White gets greedy', 'White is falling apart. You\'re winning.'),
        L('ch-qb3', H + ' Qb3 Nd4 Bxf7+ Ke7 Qc4 b5', 'White grabs f7', 'You win the bishop. Your king looks odd on e7, but nothing can hurt it.')] },
    { id: 'bk-liver', title: 'Don\'t get Fried', sub: 'Bishop first, not the knight', icon: 'bB',
      intro: 'You know the Fried Liver from White\'s side: it starts when Black\'s king\'s knight comes out too early.\n\nSo bring your bishop out first. Your queen keeps watching g5.',
      lines: [
        L('fl-g5', F + ' Ng5 Qxg5', 'White jumps too soon', 'A free knight, just like that.'),
        L('fl-d3', F + ' d3 Nf6 Ng5 O-O Nxf7 Rxf7 Bxf7+ Kxf7', 'White prepares it first', 'Two pieces for a rook and a pawn, and the attack is over.'),
        L('fl-bf7', F + ' Bxf7+ Kxf7 Nxe5+ Nxe5', 'White sacrifices early', 'Two pieces ahead. Move your king to safety and win.')] },
    { id: 'bk-rescue', title: 'Escape the Fried Liver', sub: 'When White has already jumped', icon: 'bK',
      intro: 'Sometimes your knight is already on f6 and White\'s knight lands on g5. Don\'t panic.\n\nBlock with the d-pawn, then attack the bishop. Never take back on d5 with your knight.',
      lines: [
        L('rs-bb5', R + ' Bb5+ c6 dxc6 bxc6 Be2 h6 Nf3 e4', 'The bishop gives check', 'You\'re a pawn down, but White\'s pieces have been chased all over. It\'s a good, active game.', OOPS),
        L('rs-bb3', R + ' Bb3 Nxb3', 'The bishop steps back', 'The dangerous bishop is gone. Next, h-pawn one square to kick the knight.', OOPS),
        L('rs-nf7', R + ' Nxf7 Kxf7', 'White smashes anyway', 'A piece ahead. It only works for White if you take on d5 with the knight.', OOPS)] },
  ] },
  { title: 'The Stafford Gambit', lessons: [
    { id: 'bk-trap', title: 'The queen trap', sub: 'Lose your queen, win the game', icon: 'bQ',
      intro: 'Let White take a pawn, trade knights, and get all your pieces out fast.\n\nThen comes the best trap in the opening. White attacks the knight in front of your queen, and you move it anyway.',
      lines: [
        L('tr-mate', K + ' Bxd8 Bxf2+ Ke2 Bg4#', 'White takes your queen', 'Checkmate, and you gave up your queen to get it!'),
        L('tr-dxe4', K + ' dxe4 Bxf2+ Kxf2 Qxd1', 'White takes the knight', 'You won the queen instead. Either way, White is lost.'),
        L('tr-be3', K + ' Be3 Bxe3 fxe3 Qh4+ g3 Nxg3', 'White runs away', 'You\'re winning a rook. Even the escape loses.')] },
    { id: 'bk-f2', title: 'The flipped Fried Liver', sub: 'Bishop and knight against f2', icon: 'bB',
      intro: 'The knight on c3 is what you\'ll see most.\n\nYour plan is the attack you already love, turned around: bishop to c5, knight to g4, both aiming at f2.',
      lines: [
        L('f2-bc4', T + ' Nc3 Bc5 Bc4 Ng4 O-O Qh4 h3 Bxf2+ Rxf2 Qxf2+', 'White copies you', 'You\'re ahead, and White\'s king has no cover.'),
        L('f2-d3', T + ' Nc3 Bc5 d3 Ng4 Be3 Nxe3 fxe3 Bxe3', 'White plays quietly', 'Your pawn is back, and White\'s king is stuck in the middle.'),
        L('f2-h3', T + ' Nc3 Bc5 h3 Qd4 Qf3 Be6', 'White stops the jump', 'White defended well, so you\'re just a pawn down. Castle queen\'s side and keep attacking.')] },
    { id: 'bk-h5', title: 'The h-pawn trap', sub: 'Checkmate a castled king', icon: 'bP',
      intro: 'If White plays safe with the bishop to e2 and castles, you aim at h2 instead of f2.\n\nPush the h-pawn, put a knight on g4, and leave it there even when it\'s attacked.',
      lines: [
        L('h5-mate', D + ' Be2 h5 O-O Ng4 h3 Qd6 hxg4 hxg4 Re1 Qh2+ Kf1 Qh1#', 'White takes the knight', 'Checkmate down the h-file!'),
        L('h5-be3', D + ' Be3 Bxe3 fxe3 Qd6', 'White trades bishops', 'A pawn down with easy moves. Castle and play for the open king.')] },
    { id: 'bk-push', title: 'When White pushes', sub: 'Leave the knight as bait', icon: 'bN',
      intro: 'White\'s pawn attacks your knight. Jump forward to e4, not back.\n\nIf White attacks it again, ignore that too. You have a bigger threat.',
      lines: [
        L('pu-dxe4', P + ' d3 Bc5 dxe4 Bxf2+ Kxf2 Qxd1', 'White takes the knight', 'You win the queen. It\'s the same trick as in the queen trap.'),
        L('pu-be3', P + ' d3 Bc5 Be3 Bxe3 fxe3 Qh4+ g3 Nxg3', 'White blocks', 'You\'re winning a rook.'),
        L('pu-d4', P + ' d4 Qh4 g3 Nxg3 fxg3 Qe4+ Be3 Qxh1', 'White builds a center', 'A rook in the bag. Get your queen out of the corner next.')] },
  ] },
  { title: 'When White says no', lessons: [
    { id: 'bk-quiet', title: 'White leaves your pawn', sub: 'It happens in most games', icon: 'wN',
      intro: 'White takes the bait in only about one game in four. The rest of the time, just play good moves.\n\nThere\'s still a trick or two waiting.',
      lines: [
        L('qu-nc3', A + ' Nc3 Nc6 Bc4 Nxe4 Nxe4 d5', 'The pawn fork', 'You get your piece back with a strong center.'),
        L('qu-d4', A + ' Nc3 Nc6 d4 exd4 Nxd4 Bb4', 'White opens the middle', 'An even game with easy moves. Castle next.'),
        L('qu-bc4', A + ' Bc4 Nxe4 Nxe5 d5', 'White aims at f7', 'An even game, and White\'s bishop has to move.'),
        L('qu-d3', A + ' d3 Nc6', 'White plays it safe', 'An even game. Bishop to c5, then castle.')] },
    { id: 'bk-other', title: 'White won\'t trade knights', sub: 'Get your pawn back', icon: 'wP',
      intro: 'Sometimes White takes the pawn but doesn\'t trade knights.\n\nThat\'s good news. You usually get your pawn straight back, or more.',
      lines: [
        L('ot-nf3', E + ' Nf3 Nxe4', 'The knight goes back', 'Even game, and you got there easily.'),
        L('ot-d4', E + ' d4 Qe7 Nxc6 Qxe4+ Be2 Qxc6', 'White protects the knight', 'You have your pawn back. Bring your pieces out next.'),
        L('ot-nf7', E + ' Nxf7 Kxf7', 'White sacrifices', 'A piece ahead. Bring your pieces out and tuck your king away.')] },
  ] },
];
export const LESSONS = UNITS.flatMap(u => u.lessons);
export const LINES = LESSONS.flatMap(l => l.lines.map(x => ({ ...x, lesson: l.id })));
