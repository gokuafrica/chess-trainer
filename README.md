# Vienna Gambit Trainer

Learn the Vienna Gambit by playing it. **[Open the trainer](https://gokuafrica.github.io/vienna-gambit-trainer/)** (made for phones, works on desktop).

- **17 short lessons, 45 lines.** Each reply by Black is taught with an arrow and a plain-words reason, then repeated from memory, then mixed with the others so you don't know which one is coming.
- **Review.** Lines you know come back after 1, 2, 4, 8, 16 and 35 days. Lines you miss come back the next day.
- **Full games.** Black picks a reply at roughly the rate real beginners do, then Stockfish plays on at a beginner level and warns you about big mistakes.

It is a static page with no build step, account or tracking. Progress stays in the browser's local storage.

## Where the content comes from

- Lines follow GothamChess's [WIN WITH 1. E4 | The Vienna Gambit](https://youtu.be/JVxENCPcCjU), adjusted where beginners play something else or the engine disagreed.
- Reply frequencies and win rates: about 29,000 Vienna games sampled from the [Lichess open database](https://database.lichess.org/) (June to November 2026). Games under 1200 average rating that reached 3.f4: White won 60% of 292 (margin about 6 points), and 65% of the 136 where Black took the pawn (about 8 points).
- Every White move was compared with Stockfish 19's first choice at about one second per position. None gives up more than about 0.7 pawns, and none turns a good position into a bad one.

## Develop

Serve the folder with any static server (`npx serve`, `python -m http.server`). All course text and lines are in `js/book.js`. After editing it, run `npm test`, which checks that moves are legal, every move has an explanation, and each position has one taught answer.

## Credits

GPL-3.0 (see `LICENSE`). Includes [Stockfish.js](https://github.com/nmrugg/stockfish.js) (GPL-3.0), [chess.js](https://github.com/jhlywa/chess.js) (BSD-2-Clause) and the cburnett piece set by Colin M.L. Burnett (GPL-2.0-or-later).
