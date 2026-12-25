# Chess Trainer

Learn to win chess games by playing. **[Open the trainer](https://gokuafrica.github.io/chess-trainer/)** (made for phones, works on desktop).

**Attack**
- **Find the win:** 560 easy puzzles in eight packs (checkmates, forks, free pieces), with the reason a wrong move fails.
- **Puzzle streak:** three hearts, rising difficulty.
- **The Fried Liver Attack:** 9 lessons, 27 lines, including Legal's Mate and when not to attack.

**Black**
- 10 lessons, 30 lines with the board turned around: stopping Scholar's Mate, defending against the Fried Liver, and the Stafford Gambit with its traps.

**Vienna**
- 17 short lessons, 45 lines on the Vienna Gambit.

Openings are taught one reply at a time: with an arrow and a plain-words reason, then from memory, then mixed. Known lines come back after 1, 2, 4, 8, 16 and 35 days. In full games Black picks a reply at roughly the rate real beginners do, then Stockfish plays on at a beginner level and warns you about big mistakes.

It is a static page with no build step, account or tracking. Progress stays in the browser's local storage.

## Where the content comes from

- Puzzles: [Lichess puzzle database](https://database.lichess.org/#puzzles) (CC0), White to win, rated up to about 1150. Each one is replayed and checked by `npm test`.
- Fried Liver frequencies and results: about 47,000 Lichess games under 1500 (August to November 2026). White won 70% of the 221 games with the f7 sacrifice (margin about 6 points).
- Black frequencies: about 30,000 Lichess games under 1500 (July to November 2026). Black won 56% of the 772 games that reached the Stafford main line (margin about 4 points). The gambit is objectively dubious: Stockfish gives White roughly two pawns. A few trap moves are taught on purpose although they aren't Stockfish's first choice.
- Vienna lines follow GothamChess's [WIN WITH 1. E4 | The Vienna Gambit](https://youtu.be/JVxENCPcCjU), adjusted where beginners play something else or the engine disagreed.
- Reply frequencies and win rates: about 29,000 Vienna games sampled from the [Lichess open database](https://database.lichess.org/) (June to November 2026). Games under 1200 average rating that reached 3.f4: White won 60% of 292 (margin about 6 points), and 65% of the 136 where Black took the pawn (about 8 points).
- In the two White courses, every White move was compared with Stockfish 19's first choice at about one second per position. None gives up more than about 0.7 pawns, and none turns a good position into a bad one.

## Develop

Serve the folder with any static server (`npx serve`, `python -m http.server`). Course text and lines are in `js/vienna.js` (Vienna), `js/fried.js` (Attack) and `js/black.js` (Black). After editing, run `npm test`, which checks that moves are legal, every move has an explanation, and each position has one taught answer.

## Credits

GPL-3.0 (see `LICENSE`). Includes [Stockfish.js](https://github.com/nmrugg/stockfish.js) (GPL-3.0), [chess.js](https://github.com/jhlywa/chess.js) (BSD-2-Clause) and the cburnett piece set by Colin M.L. Burnett (GPL-2.0-or-later).
