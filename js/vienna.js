// The Vienna course. Every White move was checked with full-strength Stockfish 19 (details in the README).
// NOTES is keyed by the moves played so far, so text is written once and shared by every line passing through it.
// Weights (w) are how often beginners really choose each reply, from ~29,000 public Lichess games (Jun-Nov 2026).

export const NOTES = {};
export const MISTAKES = {};
const W = (path, say, why) => { NOTES[path] = { say, why }; };            // a White move: what to do + why
const B = (path, w, say) => { NOTES[path] = { say, w }; };                // a Black move: what it means
const X = (path, san, text) => { MISTAKES[path + '|' + san] = text; };    // a tempting wrong move

/* ---------- The shared start ---------- */
W('e4', 'Push the pawn in front of your king two squares.', 'It grabs space in the middle and opens a path for your bishop and your queen.');
B('e4 e5', 55, 'Black copies you. The two pawns now block each other. That black pawn is what the whole Vienna attacks.');
W('e4 e5 Nc3', 'Bring your left knight out, towards the middle.', 'It protects your e4 pawn. Most people bring the other knight first. You don\'t, because that knight would stand in front of your f-pawn, and the f-pawn is your secret weapon.');
X('e4 e5', 'Nf3', 'A good move in general, but it blocks your f-pawn. In the Vienna the left knight goes first so the f-pawn can run.');
X('e4 e5', 'Qh5', 'That\'s the Scholar\'s Mate idea. It works once, then people learn to stop it. The Vienna works even when they know it.');
X('e4 e5', 'Bc4', 'Nice square, one move early. Knight first, then you\'ll see what Black does.');

const N = 'e4 e5 Nc3 Nf6', G = N + ' f4', A = G + ' exf4', E = A + ' e5', R = E + ' Ng8 Nf3';
B(N, 30, 'Black\'s knight comes to f6. This is your signal: a knight on f6 can be chased. Time for the gambit!');
W(G, 'Push the f-pawn two squares. This is the Vienna Gambit!', 'You offer a pawn. If Black takes it, Black\'s pawn leaves the middle, and your e-pawn is free to charge at the knight.');
X(N, 'Nf3', 'Safe, but it blocks the f-pawn. Black\'s knight is on f6, so this is exactly the moment for the gambit.');
X(N, 'Bc4', 'That\'s your move when the knight is NOT on f6. Here the knight can be chased, so push the f-pawn.');
X(N, 'd3', 'Too quiet. Black\'s knight is on f6, so strike with the f-pawn.');

/* ---------- Gambit taken ---------- */
B(A, 40, 'Black takes the pawn. This is the most common reply, and it is just what you want.');
W(E, 'Push your e-pawn forward one square. It attacks the knight.', 'Look at where that knight could go: your knight and your queen cover every good square. Its only safe move is back home, or the queen has to step in.');
X(A, 'Nf3', 'You\'ll play this next. First kick the knight, while it has nowhere to go.');
X(A, 'd4', 'Careful! This lets Black\'s queen come to h4 with check, because your f-pawn no longer guards your king. Kick the knight first.');
X(A, 'd3', 'You want that pawn back, but not yet. Kick the knight first while it has nowhere to go.');
B(E + ' Ng8', 57, 'The knight goes all the way home. Black has used four moves and has nothing out.');
W(R, 'Bring your right knight out in front of the f-pawn\'s old square.', 'This is the safety move. Your f-pawn is gone, so the diagonal line to your king is open and Black\'s queen wants to check you from h4. This knight guards h4.');
X(E + ' Ng8', 'd4', 'Danger! Black plays queen to h4, check, and your king has to walk. Always bring the right knight out first.');
X(E + ' Ng8', 'Bc4', 'Danger! Black\'s queen comes to h4 with check. The right knight must come out first to guard that square.');

B(R + ' d6', 33, 'Black attacks your strong e5 pawn. This is the best plan Black has.');
W(R + ' d6 d4', 'Push your d-pawn two squares.', 'It backs up the e5 pawn and opens your other bishop, which now looks at the pawn on f4.');
B(R + ' d6 d4 dxe5', 64, 'Black takes your pawn.');
W(R + ' d6 d4 dxe5 Qe2', 'Slide your queen in front of your king.', 'Now Black\'s e5 pawn is stuck. If it moves or takes, your queen looks straight at Black\'s king. When a piece can\'t move because of what\'s behind it, that\'s called a pin.');
X(R + ' d6 d4 dxe5', 'dxe5', 'Taking back lets Black trade queens, and your attack is gone. Pin the pawn with your queen instead. It can\'t run away.');
B(R + ' d6 d4 dxe5 Qe2 Be7', 15, 'Black\'s bishop steps in front of the king to block your queen.');
W(R + ' d6 d4 dxe5 Qe2 Be7 Qxe5', 'Take the pawn with your queen.', 'You win a pawn back, and your queen stands in the middle where little can bother her.');
B(R + ' d6 d4 dxe5 Qe2 Be7 Qxe5 Nf6', 50, 'The knight comes out again. That\'s its third move already.');
W(R + ' d6 d4 dxe5 Qe2 Be7 Qxe5 Nf6 Bxf4', 'Take the last pawn with your bishop.', 'You have both pawns back, and more pieces out than Black.');
B(R + ' d6 d4 dxe5 Qe2 f6', 38, 'Black props the pawn up with another pawn. Beginners play this most often, and it\'s a mistake: it opens up Black\'s own king.');
W(R + ' d6 d4 dxe5 Qe2 f6 dxe5', 'Take the pawn with your d-pawn.', 'If Black takes back, your queen comes crashing in on e5 with check. Black\'s king has no cover.');
B(R + ' d6 d4 Bg4', 23, 'Black\'s bishop comes out and points at your knight.');
W(R + ' d6 d4 Bg4 Bxf4', 'Take the pawn on f4 with your bishop.', 'You have your pawn back and a big, proud center. Black has one bishop out. You\'re clearly better.');

B(R + ' Nc6', 22, 'Black brings out the other knight and looks at your e5 pawn.');
W(R + ' Nc6 d4', 'Push your d-pawn two squares.', 'Same move as always here. It guards e5 and lets your bishop see the f4 pawn.');
B(R + ' Nc6 d4 d6', 39, 'Black pokes at your center.');
W(R + ' Nc6 d4 d6 Bxf4', 'Take the pawn on f4 with your bishop.', 'The gambit pawn is back. You gave up nothing, and you have the whole middle of the board.');
B(R + ' g5', 8, 'Black guards the extra pawn with another pawn, and wants to push again to kick your knight.');
W(R + ' g5 d4', 'Push your d-pawn two squares anyway.', 'Don\'t panic about your knight. Your pieces are pouring out while Black only moves pawns.');
B(R + ' g5 d4 g4', 40, 'Black attacks your knight.');
W(R + ' g5 d4 g4 Bxf4', 'Ignore it! Take the f4 pawn with your bishop.', 'A real sacrifice. You let the knight go because your whole army is about to land on Black\'s bare king.');
B(R + ' g5 d4 g4 Bxf4 gxf3', 80, 'Black grabs the knight.');
W(R + ' g5 d4 g4 Bxf4 gxf3 Qxf3', 'Take back with your queen.', 'Count the pieces: Black has nothing developed and an open king. Your queen and bishop already point at it. The computer likes White a lot here.');
B(R + ' Bb4', 12, 'Black\'s bishop attacks your left knight and wants to trade.');
W(R + ' Bb4 d4', 'Push your d-pawn two squares.', 'Same plan. If Black trades, your center only gets stronger.');
B(R + ' Bb4 d4 Bxc3+', 71, 'Black trades the bishop for your knight, with check.');
W(R + ' Bb4 d4 Bxc3+ bxc3', 'Take back with your b-pawn.', 'It gets you out of check and makes your center even thicker.');
B(R + ' Bb4 d4 Bxc3+ bxc3 d6', 50, 'Black pokes at your center.');
W(R + ' Bb4 d4 Bxc3+ bxc3 d6 Bxf4', 'Take the f4 pawn with your bishop.', 'Pawn back, two strong bishops, big center. Lovely.');

/* ---------- Free knight ---------- */
B(E + ' Ng4', 8, 'Black jumps forward to g4. It looks scary. Look again: who is watching that square?');
W(E + ' Ng4 Qxg4', 'Take the knight with your queen. It\'s free!', 'When your f-pawn left, it opened the road from your queen to g4 and h5.');
X(E + ' Ng4', 'Nf3', 'You missed a present. The knight on g4 has no protection. Follow your queen\'s diagonal.');
B(E + ' Ng4 Qxg4 d6', 35, 'Black\'s d-pawn moves, and now the bishop behind it attacks your queen. Don\'t lose her!');
W(E + ' Ng4 Qxg4 d6 Qxf4', 'Move your queen to safety, and take the f4 pawn on the way.', 'You\'re a whole knight ahead.');
B(E + ' Nh5', 4, 'Black\'s knight goes to the edge of the board.');
W(E + ' Nh5 Qxh5', 'Take the knight with your queen. It\'s free!', 'Same open road: your queen sees all the way to h5.');
B(E + ' Ne4', 3, 'Black\'s knight jumps into the middle.');
W(E + ' Ne4 Nxe4', 'Take it with your knight. It\'s free!', 'Your left knight has been guarding e4 and d5 since move two.');
B(E + ' Nd5', 2, 'Black\'s knight jumps to d5.');
W(E + ' Nd5 Nxd5', 'Take it with your knight. It\'s free!', 'Your left knight has been guarding e4 and d5 since move two.');

/* ---------- Queen pins the pawn ---------- */
const Q = E + ' Qe7 Qe2';
B(E + ' Qe7', 22, 'A tricky one. Your e5 pawn isn\'t allowed to take the knight now, because that would open the line from Black\'s queen to your king.');
W(Q, 'Put your queen in front of your king, facing Black\'s queen.', 'Now your king is covered, so your pawn really does threaten the knight again.');
X(E + ' Qe7', 'Nf3', 'Good habit, but Black then has time to save everything. Put your queen in front of your king and the knight is in trouble again.');
B(Q + ' Ng8', 75, 'The knight goes home. Now Black\'s queen is stuck in front of her own bishop.');
W(Q + ' Ng8 Nf3', 'Bring your right knight out.', 'The safety move again. It guards h4 so Black\'s queen can\'t check you.');
B(Q + ' Ng8 Nf3 d6', 28, 'Black attacks your e5 pawn. But who is guarding c7 now?');
W(Q + ' Ng8 Nf3 d6 Nd5', 'Jump your left knight to d5.', 'It attacks the queen and also eyes the c7 pawn, where it could fork the king and rook.');
B(Q + ' Ng8 Nf3 d6 Nd5 Qd8', 70, 'The queen runs home to guard c7.');
W(Q + ' Ng8 Nf3 d6 Nd5 Qd8 Nxc7+', 'Take on c7 with your knight anyway! Check.', 'It\'s a fork: king and rook at once. The queen would love to take your knight, but then your pawn takes on d6 and Black\'s queen and king are both in trouble.');
B(Q + ' Ng8 Nf3 Nc6', 55, 'Black develops and looks at your e5 pawn.');
W(Q + ' Ng8 Nf3 Nc6 d4', 'Push your d-pawn two squares.', 'Back up the e5 pawn, open the bishop. You know this one.');
B(Q + ' Ng8 Nf3 Nc6 d4 d6', 60, 'Black pokes your center. But who is guarding c7 now?');
W(Q + ' Ng8 Nf3 Nc6 d4 d6 Nd5', 'Jump your left knight to d5.', 'It attacks the queen, and next it wants to fork the king and rook from c7.');
B(Q + ' Ng8 Nf3 Nc6 d4 d6 Nd5 Qd8', 70, 'The queen runs home to guard c7.');
W(Q + ' Ng8 Nf3 Nc6 d4 d6 Nd5 Qd8 Nxc7+', 'Take on c7 with your knight anyway! Check, and a fork.', 'King and rook at once. If the queen takes your knight, your pawn takes on d6 and hits her while your queen checks the king.');

/* ---------- Declined with Nc6 ---------- */
const C = G + ' Nc6 fxe5 Nxe5 d4';
B(G + ' Nc6', 18, 'Black ignores your pawn and guards e5 with the other knight. That guard isn\'t good enough.');
W(G + ' Nc6 fxe5', 'Take the e5 pawn with your f-pawn.', 'You win a pawn, and it also attacks the f6 knight.');
B(G + ' Nc6 fxe5 Nxe5', 94, 'Black takes back with the knight. Now both black knights are in the middle, with no pawns to support them.');
W(C, 'Push your d-pawn two squares. It attacks the knight.', 'Your pawns are going to chase both knights around the board.');
B(C + ' Nc6', 45, 'The first knight retreats.');
W(C + ' Nc6 e5', 'Push your e-pawn. It attacks the other knight.', 'One pawn push, one more knight on the run.');
B(C + ' Nc6 e5 Ng8', 69, 'Back to the stable. Black has moved knights five times and has one of them out.');
W(C + ' Nc6 e5 Ng8 Nf3', 'Bring your right knight out.', 'It guards h4, protects your center, and gets you ready to castle.');
B(C + ' Ng6', 34, 'The first knight retreats.');
W(C + ' Ng6 e5', 'Push your e-pawn. It attacks the other knight.', 'One pawn push, one more knight on the run.');
B(C + ' Ng6 e5 Ng8', 70, 'Back to the stable. All Black has to show for it is one knight on g6.');
W(C + ' Ng6 e5 Ng8 Nf3', 'Bring your right knight out.', 'It guards h4, protects your center, and gets you ready to castle.');
X(C + ' Ng6', 'Nf3', 'Good move, but strike while it\'s hot: your e-pawn can kick the knight on f6 right now.');
X(C + ' Nc6', 'Nf3', 'Good move, but strike while it\'s hot: your e-pawn can kick the knight on f6 right now.');

/* ---------- Declined with d6 ---------- */
const D = G + ' d6 Nf3';
B(G + ' d6', 20, 'Black calmly guards e5 with a pawn. A sensible answer. No quick win here, so just build a good position.');
W(D, 'Bring your right knight out.', 'It joins the attack on e5 and guards h4. Now you can castle soon.');
B(D + ' Nc6', 38, 'Black guards e5 again.');
W(D + ' Nc6 Bb5', 'Bring your bishop all the way out to b5.', 'It pins the knight that guards e5: if that knight moves, your bishop hits the king.');
B(D + ' Nc6 Bb5 Bd7', 32, 'Black breaks the pin.');
W(D + ' Nc6 Bb5 Bd7 d3', 'Push your d-pawn one square.', 'It protects e4 and opens the way for your other bishop.');
B(D + ' Nc6 Bb5 Bd7 d3 Be7', 40, 'Black gets ready to castle.');
W(D + ' Nc6 Bb5 Bd7 d3 Be7 O-O', 'Castle! Move your king two squares to the right.', 'Your king is safe, and your rook now stands behind the f-pawn. When that pawn trades off, the rook gets an open road.');
B(D + ' Bg4', 34, 'Black\'s bishop pins your knight to your queen.');
W(D + ' Bg4 h3', 'Nudge the bishop with your h-pawn, one square.', 'Ask it a question: take my knight or go away.');
B(D + ' Bg4 h3 Bxf3', 70, 'Black trades the bishop for your knight.');
W(D + ' Bg4 h3 Bxf3 Qxf3', 'Take back with your queen.', 'Your queen joins the attack on the f-file and you keep both bishops.');
B(D + ' exf4', 17, 'Black takes the pawn late.');
W(D + ' exf4 d4', 'Push your d-pawn two squares.', 'Your knight already guards h4, so this is safe. You have the whole center, and your bishop attacks f4.');

/* ---------- Declined with a bishop move ---------- */
B(G + ' Bc5', 3, 'Black brings a bishop out and forgets about the e5 pawn.');
W(G + ' Bc5 fxe5', 'Take the pawn with your f-pawn.', 'Free pawn, and it kicks the knight too. If Black doesn\'t take your f-pawn and doesn\'t guard e5, always take.');
B(G + ' Bc5 fxe5 Ng8', 37, 'The knight goes home.');
W(G + ' Bc5 fxe5 Ng8 d4', 'Push your d-pawn two squares. It attacks the bishop.', 'You develop with an attack, so Black has to move the same piece again.');
B(G + ' Bc5 fxe5 Ng8 d4 Bb6', 50, 'The bishop steps back.');
W(G + ' Bc5 fxe5 Ng8 d4 Bb6 Nf3', 'Bring your right knight out.', 'It guards h4 and your center. You\'re a pawn up and way ahead.');
B(G + ' Bb4', 4, 'Black attacks your left knight, but forgets about the e5 pawn.');
W(G + ' Bb4 fxe5', 'Take the pawn with your f-pawn.', 'Same rule: e5 isn\'t guarded, so take it and hit the knight.');
B(G + ' Bb4 fxe5 Bxc3', 93, 'Black takes your knight.');
W(G + ' Bb4 fxe5 Bxc3 dxc3', 'Take back with your d-pawn.', 'It opens your bishop\'s road and your queen\'s file.');
B(G + ' Bb4 fxe5 Bxc3 dxc3 Nxe4', 60, 'Black\'s knight grabs a pawn and thinks it\'s safe.');
W(G + ' Bb4 fxe5 Bxc3 dxc3 Nxe4 Qg4', 'Swing your queen to g4.', 'She attacks two things at once: the knight on e4 and the g7 pawn next to the rook. Black can\'t save both.');

/* ---------- Main line d5 ---------- */
const P = G + ' d5 fxe5 Nxe4 Qf3';
B(G + ' d5', 12, 'The best answer. Black hits back in the middle. Either this player knows the Vienna, or got lucky.');
W(G + ' d5 fxe5', 'Take the e5 pawn with your f-pawn.', 'It attacks the knight. Many beginners don\'t know what to do now.');
B(G + ' d5 fxe5 Ng4', 8, 'The knight jumps to g4 and attacks your e5 pawn.');
W(G + ' d5 fxe5 Ng4 d4', 'Protect e5 by pushing your d-pawn two squares.', 'The knight is stranded out there, and your h-pawn can chase it next.');
B(G + ' d5 fxe5 Nxe4', 84, 'The knight takes your e-pawn and stands strong in the middle.');
W(P, 'Bring your queen out to f3. She attacks the knight.', 'She also looks at f7, the weakest square next to Black\'s king. This is the move from the GothamChess video.');
X(G + ' d5 fxe5 Nxe4', 'Nf3', 'Also a fine move, in fact the most popular one. But Black gets many choices. This course uses the queen move, which is easier to remember.');
X(G + ' d5 fxe5 Nxe4', 'Nxe4', 'This trades pieces and is playable, but the pressure is gone. Attack the knight with your queen instead.');
B(P + ' Nxc3', 64, 'Black trades knights. The most common choice.');
W(P + ' Nxc3 bxc3', 'Take back with your b-pawn, towards the middle.', 'Now you can push the d-pawn and have a big center.');
B(P + ' Nxc3 bxc3 Be7', 35, 'Black prepares to castle.');
W(P + ' Nxc3 bxc3 Be7 d4', 'Push your d-pawn two squares.', 'Your e5 pawn is rock solid now, and it takes good squares away from Black.');
B(P + ' Nxc3 bxc3 Be7 d4 O-O', 60, 'Black castles.');
W(P + ' Nxc3 bxc3 Be7 d4 O-O Bd3', 'Bring your bishop out to d3.', 'It points straight at Black\'s king. Your queen, bishop and soon your rook all aim at the same side.');
B(P + ' Nc6', 12, 'A strong reply! Black threatens to jump to d4 and hit your queen.');
W(P + ' Nc6 Bb5', 'Pin that knight with your bishop.', 'If it moves, your bishop hits the king. So it can\'t jump to d4.');
X(P + ' Nc6', 'Nxe4', 'This is the trap! Black\'s knight jumps to d4, hits your queen, and threatens a fork on c2. Pin that knight first.');
B(P + ' Nc6 Bb5 Nxc3', 60, 'Black trades knights.');
W(P + ' Nc6 Bb5 Nxc3 dxc3', 'This time take with your d-pawn.', 'You\'re in a hurry here, and this opens your bishop straight away. Memory trick: knight on c6, use the d-pawn.');
B(P + ' Nc6 Bb5 Nxc3 dxc3 Be7', 40, 'Black prepares to castle.');
W(P + ' Nc6 Bb5 Nxc3 dxc3 Be7 Bf4', 'Bring your other bishop out to f4.', 'It guards e5 and clears the way to castle on the left.');
B(P + ' Nc6 Bb5 Nxc3 dxc3 Be7 Bf4 O-O', 70, 'Black castles.');
W(P + ' Nc6 Bb5 Nxc3 dxc3 Be7 Bf4 O-O O-O-O', 'Castle on the left. Move your king two squares to the left.', 'Your rook lands on the open d-file, facing the d5 pawn. Now you can send your right-side pawns at Black\'s king.');
B(P + ' f5', 18, 'Black protects the knight with a pawn.');
W(P + ' f5 d3', 'Attack the knight with your d-pawn, one square.', 'The knight has to decide.');
B(P + ' f5 d3 Nxc3', 60, 'Black trades knights.');
W(P + ' f5 d3 Nxc3 bxc3', 'Take back with your b-pawn, towards the middle.', 'You keep a strong center.');
B(P + ' f5 d3 Nxc3 bxc3 d4', 40, 'Black pushes on and shuts your center down. A strong move.');
W(P + ' f5 d3 Nxc3 bxc3 d4 Qg3', 'Slide your queen to g3.', 'You let the c3 pawn go. In return your bishop is coming to h5, with a check that really hurts.');
B(P + ' f5 d3 Nxc3 bxc3 d4 Qg3 dxc3', 60, 'Black takes the pawn.');
W(P + ' f5 d3 Nxc3 bxc3 d4 Qg3 dxc3 Be2', 'Bring your bishop out one step.', 'The threat is bishop to h5, check. It\'s not simply winning if Black defends well, but most people don\'t see it coming.');
B(P + ' Qh4+', 6, 'Check! Looks frightening. Stay calm.');
W(P + ' Qh4+ g3', 'Block with your g-pawn, one square. It attacks the queen.', 'You stop the check and hit the queen in one move.');
B(P + ' Qh4+ g3 Nxg3', 60, 'Black takes the pawn with the knight.');
W(P + ' Qh4+ g3 Nxg3 hxg3', 'Take the knight with your h-pawn.', 'It looks like you lose the rook in the corner. Look closer.');
B(P + ' Qh4+ g3 Nxg3 hxg3 Qxh1', 80, 'Black\'s queen grabs the rook, and walks right onto your queen\'s diagonal.');
W(P + ' Qh4+ g3 Nxg3 hxg3 Qxh1 Qxh1', 'Take the queen with your queen!', 'She was looking down that long diagonal the whole time.');

/* ---------- The Bc4 system: Black's knight goes to c6 ---------- */
const S = 'e4 e5 Nc3 Nc6 Bc4', T = S + ' Nf6 d3';
B('e4 e5 Nc3 Nc6', 32, 'Black brings out the other knight. There is nothing on f6 to chase, so the gambit would be too early. Use the other plan.');
W(S, 'Bring your right bishop out to c4.', 'It aims at f7, the weak spot next to Black\'s king. That\'s the square you know from the Scholar\'s Mate. The rule: knight on f6, push the f-pawn. Anything else, bishop first.');
X('e4 e5 Nc3 Nc6', 'f4', 'The big idea, but too early. There\'s no knight on f6 to chase, and Black can take and hold the pawn with g5. Bishop first, f-pawn later.');
X('e4 e5 Nc3 Nc6', 'Nf3', 'Solid, but it blocks your f-pawn. Bishop first, f-pawn next, then this knight.');
B(S + ' Nf6', 51, 'Now Black\'s knight comes out. You\'ve put your bishop on a great square already.');
W(T, 'Push your d-pawn one square.', 'It protects e4 and your bishop, and it lets your other bishop see f4. Now your f-pawn is ready to go.');
X(S + ' Nf6', 'f4', 'Nearly! First protect your e4 pawn with the d-pawn, or Black\'s knight can take it.');
B(T + ' Bc5', 42, 'Black copies your bishop.');
W(T + ' Bc5 f4', 'Now push the f-pawn two squares.', 'A Vienna Gambit with your bishop already out. Your bishop on c1 will take back if Black takes.');
B(T + ' Bc5 f4 d6', 41, 'Black guards the pawn.');
W(T + ' Bc5 f4 d6 Nf3', 'Bring your right knight out.', 'The order to remember: bishop, d-pawn, f-pawn, knight. Then castle.');
B(T + ' Bc5 f4 d6 Nf3 Bg4', 62, 'Black pins your knight to your queen. The next threat is a knight jumping to d4.');
W(T + ' Bc5 f4 d6 Nf3 Bg4 Na4', 'Swing your left knight to the edge. It attacks the bishop on c5.', 'That bishop is Black\'s best piece. It also stops you from castling, because it looks at g1. So you trade it off.');
B(T + ' Bc5 f4 d6 Nf3 Bg4 Na4 O-O', 40, 'Black castles.');
W(T + ' Bc5 f4 d6 Nf3 Bg4 Na4 O-O Nxc5', 'Take the bishop with your knight.', 'The road to castling is open again.');
B(T + ' Bc5 f4 d6 Nf3 Bg4 Na4 O-O Nxc5 dxc5', 90, 'Black takes back.');
W(T + ' Bc5 f4 d6 Nf3 Bg4 Na4 O-O Nxc5 dxc5 O-O', 'Castle! Move your king two squares to the right.', 'King safe, rook on the f-file. You have two bishops and an easy plan: open the f-file.');
B(T + ' Bc5 f4 exf4', 31, 'Black takes the pawn.');
W(T + ' Bc5 f4 exf4 Bxf4', 'Take back with your bishop.', 'That\'s why the d-pawn moved first. No pawn lost, and your bishop is out.');
B(T + ' Bc5 f4 exf4 Bxf4 d6', 50, 'Black opens a path for the other bishop.');
W(T + ' Bc5 f4 exf4 Bxf4 d6 Nf3', 'Bring your right knight out.', 'It guards h4 and d4. All your small pieces are out.');
B(T + ' Bb4', 21, 'Black pins your left knight to your king.');
W(T + ' Bb4 Ne2', 'Bring your right knight to e2, next to the king.', 'It protects the pinned knight and keeps your f-pawn free. The one time this knight goes here instead.');
B(T + ' Bb4 Ne2 O-O', 50, 'Black castles.');
W(T + ' Bb4 Ne2 O-O O-O', 'Castle too. Move your king two squares to the right.', 'The pin is gone, and your f-pawn will push next with a rook behind it.');

/* ---------- The Ng4 attack ---------- */
const K = T + ' Bc5 f4 d6 Nf3 Ng4 Ng5';
B(T + ' Bc5 f4 d6 Nf3 Ng4', 15, 'Black\'s knight heads for f2, to fork your queen and rook. Looks scary!');
W(K, 'Don\'t defend. Attack! Jump your knight to g5.', 'Your knight and bishop both hit f7. You\'re faster than Black.');
B(K + ' O-O', 50, 'Black castles to protect f7.');
W(K + ' O-O f5', 'Push your f-pawn one more square.', 'It cuts off Black\'s bishop from the g4 knight, and opens your own bishop to protect g5.');
B(K + ' O-O f5 Nf2', 50, 'Black forks your queen and rook, just as planned.');
W(K + ' O-O f5 Nf2 Qh5', 'Bring your queen to h5.', 'You step out of the fork and threaten checkmate on h7. Black is lost.');
B(K + ' Nf2', 40, 'Black forks your queen and rook right away.');
W(K + ' Nf2 Qh5', 'Bring your queen to h5.', 'You leave the fork and three pieces now aim at f7. Black can keep the rook. You\'re going for the king.');
B(K + ' Nf2 Qh5 O-O', 50, 'Black castles to get the king away.');
W(K + ' Nf2 Qh5 O-O Qxh7#', 'Take on h7 with your queen. Checkmate!', 'Your knight on g5 protects the queen, so the king can\'t take her.');
B(K + ' Nf2 Qh5 g6', 30, 'Black attacks your queen.');
W(K + ' Nf2 Qh5 g6 Bxf7+', 'Take on f7 with your bishop. Check!', 'Black has to deal with the check, so your queen gets away, and the king is stuck in the open.');

/* ---------- Copycat bishop: Qg4 ---------- */
const O = S + ' Bc5 Qg4';
B(S + ' Bc5', 23, 'Black copies you again. This time copying is a mistake.');
W(O, 'Swing your queen out to g4.', 'Black\'s g7 pawn has no protector, because the bishop that guarded it just left. This works only because your f3 square is still empty and Black\'s d-pawn still blocks the other bishop.');
X(S + ' Bc5', 'Nf3', 'Fine move, but there\'s something better. The bishop that protected g7 has left home. Which piece can attack g7?');
X(S + ' Bc5', 'Qh5', 'Close! That attacks f7, but Black can guard it easily. Attack g7 instead, since nobody guards that one.');
X(S + ' Bc5', 'Qf3', 'Scholar\'s Mate thinking! Black sees it. Attack g7 instead, since nobody guards that one.');
B(O + ' g6', 17, 'Black blocks your attack on g7.');
W(O + ' g6 Qf3', 'Slide your queen to f3.', 'Now you threaten checkmate on f7. It\'s the Scholar\'s Mate, and it arrived naturally.');
B(O + ' g6 Qf3 Nd4', 20, 'Black attacks your queen and forgets the threat!');
W(O + ' g6 Qf3 Nd4 Qxf7#', 'Take on f7 with your queen. Checkmate!', 'Your bishop on c4 protects her, so the king can\'t take.');
B(O + ' g6 Qf3 Nf6', 60, 'Black blocks the threat with the knight.');
W(O + ' g6 Qf3 Nf6 Nge2', 'Bring your right knight to e2.', 'It guards d4, so Black\'s knight can\'t jump there and hit your queen.');
B(O + ' g6 Qf3 Nf6 Nge2 d6', 50, 'Black opens up the other bishop.');
W(O + ' g6 Qf3 Nf6 Nge2 d6 d3', 'Push your d-pawn one square.', 'Next your bishop goes to g5 to pin that knight. Pushing the pawn to g6 left holes around it.');
B(O + ' Nf6', 16, 'Black attacks your queen, but leaves g7 hanging.');
W(O + ' Nf6 Qxg7', 'Take the pawn on g7 with your queen.', 'A free pawn, and now you attack the rook in the corner too.');
B(O + ' Nf6 Qxg7 Rg8', 29, 'The rook attacks your queen. But what did that rook stop doing? Look at f7.');
W(O + ' Nf6 Qxg7 Rg8 Qxf7#', 'Take on f7 with your queen. Checkmate!', 'Your bishop on c4 protects her. The knight on f6 can\'t help and the king has nowhere to go.');
X(O + ' Nf6 Qxg7 Rg8', 'Qh6', 'Running away throws the win away, and Black strikes at f2. You have checkmate right now!');
B(O + ' Nf6 Qxg7 Rf8', 47, 'The rook steps over and guards f7.');
W(O + ' Nf6 Qxg7 Rf8 Nf3', 'Bring your right knight out.', 'You\'re a pawn up, and Black can\'t castle on that side any more. Just develop.');

/* ---------- The queen trap ---------- */
const Z = O + ' Qf6 Nd5 Qxf2+ Kd1';
B(O + ' Qf6', 47, 'Black guards g7 and threatens checkmate on f2! This is what beginners play most.');
W(O + ' Qf6 Nd5', 'Jump your left knight to d5. It attacks the queen.', 'It also eyes c7, where it can fork king and rook. You\'re inviting Black to take on f2. It\'s bait.');
X(O + ' Qf6', 'Nf3', 'This stops the threat but loses the fun. Jump at the queen with your left knight.');
B(O + ' Qf6 Nd5 Qxf2+', 80, 'Black takes the bait, with check.');
W(Z, 'Step your king one square to the left.', 'It\'s your only move, and it\'s safe. Now Black has a problem: g7 and c7 are both hanging, and the queen is deep in your half of the board.');
B(Z + ' g6', 17, 'Black covers g7.');
W(Z + ' g6 Nh3', 'Bring your right knight out to the edge. It attacks the queen.', 'She\'s running out of squares.');
B(Z + ' g6 Nh3 Qd4', 40, 'The queen runs to the only open space.');
W(Z + ' g6 Nh3 Qd4 d3', 'Push your d-pawn one square.', 'The door is shut. Next your c-pawn moves up one square and attacks the queen, and she has nowhere to go.');
B(Z + ' d6', 22, 'Black\'s bishop behind the pawn now attacks your queen, and g7 is still hanging.');
W(Z + ' d6 Qxg7', 'Take on g7 with your queen.', 'She escapes with a pawn, and attacks the rook in the corner.');
X(Z + ' d6', 'Nxc7+', 'Your queen is under attack from the bishop on c8! Save her first, and take g7 while you do it.');
B(Z + ' Bb6', 22, 'Black guards c7, but not g7.');
W(Z + ' Bb6 Qxg7', 'Take on g7 with your queen.', 'You attack the rook in the corner. Black\'s position is falling apart.');

/* ---------- Other second moves ---------- */
B('e4 e5 Nc3 Bc5', 10, 'Black brings the bishop out first. No knight on f6, so you know the rule.');
W('e4 e5 Nc3 Bc5 Bc4', 'Bring your right bishop out to c4.', 'No knight on f6 means bishop first. It aims at f7.');
B('e4 e5 Nc3 Bc5 Bc4 d6', 32, 'Black guards e5. Careful: the bishop on c8 now sees g4, so don\'t play your queen there this time!');
W('e4 e5 Nc3 Bc5 Bc4 d6 d3', 'Push your d-pawn one square.', 'The usual order: bishop, d-pawn, f-pawn, knight, castle.');
X('e4 e5 Nc3 Bc5 Bc4 d6', 'Qg4', 'That loses your queen! Black\'s d-pawn moved, so the bishop on c8 can take her. Queen to g4 only works while the d-pawn is still at home.');
B('e4 e5 Nc3 Bc5 Bc4 d6 d3 Nf6', 30, 'Black\'s knight comes out.');
W('e4 e5 Nc3 Bc5 Bc4 d6 d3 Nf6 f4', 'Push the f-pawn two squares.', 'Everything is protected, so now is the time.');
B('e4 e5 Nc3 Bc5 Bc4 d6 d3 Nf6 f4 O-O', 40, 'Black castles.');
W('e4 e5 Nc3 Bc5 Bc4 d6 d3 Nf6 f4 O-O Nf3', 'Bring your right knight out.', 'You\'ve got your whole setup. The next pushes are aimed at the castled king.');
B('e4 e5 Nc3 Bc5 Bc4 Qh4', 7, 'Watch out! Black is trying the Scholar\'s Mate on YOU. The queen and bishop both look at f2.');
W('e4 e5 Nc3 Bc5 Bc4 Qh4 Qe2', 'Guard f2 with your queen.', 'Mate stopped. Next your right knight comes out and attacks her, so Black\'s early queen just wastes time.');
X('e4 e5 Nc3 Bc5 Bc4 Qh4', 'Nf3', 'Tempting, but Black takes f2 and it\'s checkmate! Guard f2 first.');
B('e4 e5 Nc3 d6', 9, 'Black plays it safe with a small pawn move.');
W('e4 e5 Nc3 d6 Bc4', 'Bring your right bishop out to c4.', 'No knight on f6 means bishop first.');
B('e4 e5 Nc3 d6 Bc4 Nf6', 32, 'Black\'s knight comes out.');
W('e4 e5 Nc3 d6 Bc4 Nf6 d3', 'Push your d-pawn one square.', 'Bishop, d-pawn, f-pawn, knight, castle.');
B('e4 e5 Nc3 d6 Bc4 Nf6 d3 Be7', 37, 'Black prepares to castle.');
W('e4 e5 Nc3 d6 Bc4 Nf6 d3 Be7 f4', 'Push the f-pawn two squares.', 'There it is. Your f-pawn still gets its big moment.');
B('e4 e5 Nc3 d6 Bc4 Nf6 d3 Be7 f4 O-O', 40, 'Black castles.');
W('e4 e5 Nc3 d6 Bc4 Nf6 d3 Be7 f4 O-O Nf3', 'Bring your right knight out.', 'All set. Castle next and use the f-file.');

/* ---------- Black doesn't play e5 ---------- */
B('e4 d5', 12, 'Black attacks your pawn straight away.');
W('e4 d5 exd5', 'Take it.', 'A pawn in the middle for free, at least for a moment.');
B('e4 d5 exd5 Qxd5', 85, 'Black takes back with the queen. She\'s out very early.');
W('e4 d5 exd5 Qxd5 Nc3', 'Bring your left knight out. It attacks the queen.', 'Same knight move you know, and here it wins time: the queen has to move again.');
B('e4 d5 exd5 Qxd5 Nc3 Qd8', 40, 'The queen goes home.');
W('e4 d5 exd5 Qxd5 Nc3 Qd8 Nf3', 'Bring your right knight out.', 'There\'s no gambit here, so use the normal knight square. You have two pieces out. Black has none.');
B('e4 c5', 7, 'Black fights from the side. This is called the Sicilian.');
W('e4 c5 Nc3', 'Bring your left knight out, as always.', 'You can play this against almost anything.');
B('e4 c5 Nc3 Nc6', 45, 'Black does the same.');
W('e4 c5 Nc3 Nc6 Nf3', 'Bring your right knight out.', 'No e5 pawn to attack, so no gambit. Get your pieces out, then castle.');
B('e4 e6', 7, 'Black opens a path for the bishop. This is called the French.');
W('e4 e6 Nc3', 'Bring your left knight out, as always.', 'It protects e4 before Black attacks it.');
B('e4 e6 Nc3 d5', 50, 'Black attacks your pawn.');
W('e4 e6 Nc3 d5 d4', 'Push your d-pawn two squares.', 'Two pawns side by side in the middle. That\'s the best center you can have.');
B('e4 c6', 7, 'Black prepares to attack the middle next move. This is called the Caro-Kann.');
W('e4 c6 Nc3', 'Bring your left knight out, as always.', 'It protects e4 before Black attacks it.');
B('e4 c6 Nc3 d5', 60, 'Black attacks your pawn.');
W('e4 c6 Nc3 d5 Nf3', 'Bring your right knight out.', 'Your e4 pawn is protected, so just keep developing.');

/* ---------- Lessons ---------- */
const L = (id, moves, name, end) => ({ id, moves, name, end });
export const UNITS = [
  { title: 'The gambit', lessons: [
    { id: 'map', type: 'map', title: 'Find your way around', sub: 'What e4 and f3 mean, in two minutes', icon: 'map' },
    { id: 'core', title: 'The gambit, taken', sub: 'The five moves everything starts from', icon: 'wP', video: 86,
      intro: 'You offer a pawn. Black takes it. Then you chase Black\'s knight all the way home.\n\nLearn these five moves really well. Most other lessons start from them.',
      lines: [L('core', R, 'Black takes the pawn', 'Black\'s knight is back home and your pieces are coming out. What next? Push the d-pawn, take the f4 pawn back with your bishop, and castle.')] },
    { id: 'free', title: 'The free knight', sub: 'When Black\'s knight runs the wrong way', icon: 'bN',
      intro: 'After you push to e5, Black\'s knight has only one safe square: home. Beginners often jump somewhere else.\n\nEvery time they do, you take it for free. Just check which of your pieces can see it.',
      lines: [
        L('free-g4', E + ' Ng4 Qxg4 d6 Qxf4', 'It jumps to g4', 'You\'re a whole knight ahead. Now play it safe: bring pieces out, castle, and trade when you can.'),
        L('free-h5', E + ' Nh5 Qxh5', 'It jumps to h5', 'A free knight. Bring your other pieces out and castle.'),
        L('free-e4', E + ' Ne4 Nxe4', 'It jumps to e4', 'A free knight. Watch for the queen check on h4, then bring your pieces out.'),
        L('free-d5', E + ' Nd5 Nxd5', 'It jumps to d5', 'A free knight. Watch for the queen check on h4, then bring your pieces out.')] },
    { id: 'hits', title: 'Black hits back', sub: 'The pawn attacks your center', icon: 'bP', video: 108,
      intro: 'The knight went home, and now Black attacks your e5 pawn with the d-pawn. It\'s Black\'s best try.\n\nYour answer is always the same: d-pawn two squares.',
      lines: [
        L('hits-be7', R + ' d6 d4 dxe5 Qe2 Be7 Qxe5 Nf6 Bxf4', 'Black defends well', 'You got both pawns back and you\'re ahead in development. Castle on the left and attack.'),
        L('hits-f6', R + ' d6 d4 dxe5 Qe2 f6 dxe5', 'Black props up the pawn', 'Black\'s king has no cover. Take the f4 pawn with your bishop, castle left, and go for the king.'),
        L('hits-bg4', R + ' d6 d4 Bg4 Bxf4', 'Black pins your knight', 'Your center is huge. Bring your bishop to e2, castle, and squeeze.')] },
    { id: 'greedy', title: 'Three more tries', sub: 'One answer beats them all', icon: 'wB',
      intro: 'Black can also bring out a piece, or try to hold on to the extra pawn.\n\nGood news: your next move doesn\'t change. D-pawn two squares, then take back on f4.',
      lines: [
        L('greedy-nc6', R + ' Nc6 d4 d6 Bxf4', 'Black brings a knight', 'You gave up nothing and own the middle. Bring your last bishop out and castle.'),
        L('greedy-bb4', R + ' Bb4 d4 Bxc3+ bxc3 d6 Bxf4', 'Black trades a bishop', 'Two bishops and a big center. Bishop to d3 next, then castle and attack.'),
        L('greedy-g5', R + ' g5 d4 g4 Bxf4 gxf3 Qxf3', 'Black hangs on with g5', 'You gave a knight for a huge attack. Bishop to c4 next, aiming at f7, then castle so your rook joins in.')] },
  ] },
  { title: 'When the knight goes to c6', lessons: [
    { id: 'calm', title: 'The other plan', sub: 'Bishop first, gambit later', icon: 'wB', video: 1070,
      intro: 'This is the reply you\'ll meet most: Black\'s first knight goes to c6, not f6. There\'s nothing to chase, so you use the other plan.\n\nRemember the order: bishop, d-pawn, f-pawn, knight, castle.',
      lines: [
        L('calm-bg4', T + ' Bc5 f4 d6 Nf3 Bg4 Na4 O-O Nxc5 dxc5 O-O', 'Black copies and pins', 'You have two bishops and a safe king. Look for a chance to push the f-pawn again.'),
        L('calm-exf4', T + ' Bc5 f4 exf4 Bxf4 d6 Nf3', 'Black takes the pawn', 'Everything is out. Queen to d2, then castle on the left.'),
        L('calm-bb4', T + ' Bb4 Ne2 O-O O-O', 'Black pins your knight', 'Now push the f-pawn with your rook behind it.')] },
    { id: 'copy', title: 'Punish the copycat', sub: 'Two checkmates hide in here', icon: 'bB', video: 885,
      intro: 'Black copies your bishop move. But that bishop was guarding the g7 pawn.\n\nYour queen jumps out to g4 and attacks it. If Black slips, it\'s checkmate on f7, like the Scholar\'s Mate you know.',
      lines: [
        L('copy-mate1', O + ' Nf6 Qxg7 Rg8 Qxf7#', 'Checkmate on f7', 'Checkmate in six moves. This really happens in beginner games.'),
        L('copy-mate2', O + ' g6 Qf3 Nd4 Qxf7#', 'Scholar\'s Mate, the smart way', 'Checkmate! Same picture as the Scholar\'s Mate, but this time you got there with a real opening.'),
        L('copy-rf8', O + ' Nf6 Qxg7 Rf8 Nf3', 'Black saves f7', 'A pawn up, and Black\'s king is stuck in the middle. D-pawn next, then castle.'),
        L('copy-g6', O + ' g6 Qf3 Nf6 Nge2 d6 d3', 'Black defends well', 'Bishop to g5 comes next and pins the knight. You have the easier game.')] },
    { id: 'trap', title: 'The queen trap', sub: 'Let Black take your pawn', icon: 'bQ', video: 895,
      intro: 'This is the reply beginners play most against your queen on g4: Black\'s queen comes out and threatens your f2 pawn.\n\nLet it go! You attack c7 and g7 while Black\'s queen gets lost in your half of the board.',
      lines: [
        L('trap-g6', Z + ' g6 Nh3 Qd4 d3', 'Trap the queen', 'The queen is caught. Next, c-pawn one square, and she\'s yours. Also keep an eye on the fork on c7.'),
        L('trap-d6', Z + ' d6 Qxg7', 'Black attacks your queen', 'The rook in the corner is next, and there\'s still a fork on c7.'),
        L('trap-bb6', Z + ' Bb6 Qxg7', 'Black guards c7', 'The rook in the corner is next. Then knight to f3 to attack the lost queen.')] },
    { id: 'ng4', title: 'Attack, don\'t defend', sub: 'When Black\'s knight heads for f2', icon: 'wN', video: 1130,
      intro: 'Black\'s knight comes to g4 and wants to fork your queen and rook from f2.\n\nYour attack is faster. Knight to g5, queen to h5, and Black\'s king falls first.',
      lines: [
        L('ng4-mate', K + ' Nf2 Qh5 O-O Qxh7#', 'Black forks, you mate', 'Checkmate! Black won a fork and lost the game.'),
        L('ng4-castle', K + ' O-O f5 Nf2 Qh5', 'Black castles first', 'Mate on h7 is coming. If Black pushes the h-pawn, crash in on f7.'),
        L('ng4-g6', K + ' Nf2 Qh5 g6 Bxf7+', 'Black hits your queen', 'The king has to run. Move your queen to f3 next and keep attacking.')] },
  ] },
  { title: 'When Black says no', lessons: [
    { id: 'nc6', title: 'Chase both knights', sub: 'Black guards with the wrong piece', icon: 'bN', video: 153,
      intro: 'Black doesn\'t take your pawn and guards e5 with a knight.\n\nThat\'s a mistake. Take on e5, then use your pawns to chase both knights.',
      lines: [
        L('nc6-c6', C + ' Nc6 e5 Ng8 Nf3', 'Back to c6', 'Your pawns rule the board. Bring your bishops out and castle.'),
        L('nc6-g6', C + ' Ng6 e5 Ng8 Nf3', 'Over to g6', 'Your pawns rule the board. Bishop to c4, then castle.')] },
    { id: 'd6', title: 'The calm no', sub: 'Black guards with a pawn', icon: 'bP', video: 221,
      intro: 'This is a sensible defense, so don\'t expect a quick win. In our sample, White scored just under half in these games.\n\nYour aim: good squares for every piece, castle, and open the f-file for your rook.',
      lines: [
        L('d6-nc6', D + ' Nc6 Bb5 Bd7 d3 Be7 O-O', 'Black develops', 'Now take on e5 at a good moment and your rook gets an open f-file.'),
        L('d6-bg4', D + ' Bg4 h3 Bxf3 Qxf3', 'Black pins your knight', 'You have two bishops and your queen is active. Bishop out, castle, use the f-file.'),
        L('d6-exf4', D + ' exf4 d4', 'Black takes late', 'Take on f4 with your bishop next. Big center, easy game.')] },
    { id: 'bishops', title: 'Black forgets the pawn', sub: 'If e5 is loose, take it', icon: 'bB',
      intro: 'Sometimes Black just brings a bishop out and forgets the pawn.\n\nSimple rule: Black didn\'t take and didn\'t guard e5? Take it.',
      lines: [
        L('bis-bc5', G + ' Bc5 fxe5 Ng8 d4 Bb6 Nf3', 'Bishop to c5', 'You\'re a clean pawn up with a huge center. Develop and castle.'),
        L('bis-bb4', G + ' Bb4 fxe5 Bxc3 dxc3 Nxe4 Qg4', 'Bishop to b4', 'Two things are hanging: the knight and g7. Black can\'t save both.')] },
    { id: 'qe7', title: 'The sneaky queen', sub: 'Black freezes your pawn', icon: 'wQ',
      intro: 'Black has one tricky way to save the knight: the queen lines up with your king so your pawn can\'t take.\n\nCopy her. Your queen steps in front of your king and the knight has to run again.',
      lines: [
        L('qe7-nc6', Q + ' Ng8 Nf3 Nc6 d4 d6 Nd5 Qd8 Nxc7+', 'The fork on c7', 'You win the rook in the corner at least. Then bring everyone else out.'),
        L('qe7-d6', Q + ' Ng8 Nf3 d6 Nd5 Qd8 Nxc7+', 'The fast version', 'You win the rook in the corner at least. Then bring everyone else out.')] },
  ] },
  { title: 'Tougher opponents', lessons: [
    { id: 'main', title: 'Black\'s best answer', sub: 'The counter-punch in the middle', icon: 'bP', video: 432,
      intro: 'Pushing the d-pawn is the best answer to your gambit. In beginner games it shows up about one time in eight.\n\nThe game is balanced here, so don\'t expect magic. You just need to know the next few moves.',
      lines: [
        L('main-nxc3', P + ' Nxc3 bxc3 Be7 d4 O-O Bd3', 'Black trades knights', 'Queen, bishop and rook all aim at the king. Knight to e2, castle, attack.'),
        L('main-ng4', G + ' d5 fxe5 Ng4 d4', 'The knight goes wrong', 'Black\'s knight is in trouble and you own the center.'),
        L('main-qh4', P + ' Qh4+ g3 Nxg3 hxg3 Qxh1 Qxh1', 'Black grabs too much', 'You won a queen and a knight for one rook. Trade pieces and bring it home.')] },
    { id: 'main2', title: 'Two harder replies', sub: 'What stronger players do', icon: 'bN', video: 600,
      intro: 'You\'ll rarely see these for now. Come back to this lesson when the others feel easy.\n\nThe key memory: if Black\'s knight comes to c6, pin it.',
      lines: [
        L('main2-nc6', P + ' Nc6 Bb5 Nxc3 dxc3 Be7 Bf4 O-O O-O-O', 'Knight to c6', 'You castled on opposite sides. Push your h-pawn at Black\'s king.'),
        L('main2-f5', P + ' f5 d3 Nxc3 bxc3 d4 Qg3 dxc3 Be2', 'Pawn to f5', 'About equal, but tricky for Black. Bishop to h5 check or bishop to f3 come next.')] },
    { id: 'others', title: 'Odd second moves', sub: 'Same rule, new faces', icon: 'bK',
      intro: 'Black can play other second moves too. The rule still works: no knight on f6? Bishop to c4.\n\nThen d-pawn, f-pawn, knight, castle.',
      lines: [
        L('oth-qh4', 'e4 e5 Nc3 Bc5 Bc4 Qh4 Qe2', 'Someone tries it on you', 'Knight to f3 next, and the black queen has to run.'),
        L('oth-bc5', 'e4 e5 Nc3 Bc5 Bc4 d6 d3 Nf6 f4 O-O Nf3', 'Bishop to c5', 'Your full setup is on the board. Watch the bishop on c5 before you castle.'),
        L('oth-d6', 'e4 e5 Nc3 d6 Bc4 Nf6 d3 Be7 f4 O-O Nf3', 'The quiet pawn', 'Castle next. Then open the f-file.')] },
    { id: 'note5', title: 'When there\'s no e5', sub: 'Nearly half of beginner games', icon: 'wN',
      intro: 'The Vienna needs Black to play e5. In beginner games that happens a bit more than half the time.\n\nThe rest of the time, there\'s no gambit. But your left knight still comes out, and good habits still win games.',
      lines: [
        L('ne5-d5', 'e4 d5 exd5 Qxd5 Nc3 Qd8 Nf3', 'Pawn to d5', 'You\'re two moves ahead. D-pawn two squares next, then bishop out and castle.'),
        L('ne5-c5', 'e4 c5 Nc3 Nc6 Nf3', 'Pawn to c5', 'Bishop out, castle, then play in the middle.'),
        L('ne5-e6', 'e4 e6 Nc3 d5 d4', 'Pawn to e6', 'Knight to f3 and bishop to d3 come next, then castle.'),
        L('ne5-c6', 'e4 c6 Nc3 d5 Nf3', 'Pawn to c6', 'If Black takes on e4, take back with your knight. Then develop and castle.')] },
  ] },
];
export const LESSONS = UNITS.flatMap(u => u.lessons);
export const LINES = LESSONS.flatMap(l => (l.lines || []).map(x => ({ ...x, lesson: l.id })));
