# pharmacy-wordle

Jayden Nguyen
April 6th 2026

This is a browser-based wordle style game that uses a CSV file with pharmacy related words as it's source.

Features:
- Dynamic word sizes
- 6 or less total guesses per game
- Word randomly selected from csv file
- Letter by letter feedback
    - Green: Correct letter and position
    - Yellow: Correct letter, wrong position
    - Gray: Letter not in word
- New Game button

Potential Features:
- Leaderboard
- Hints (Written down on csv file)
- Animations

Tech Stack:
- HTML for structure
- CSS for styling and responsive layout
- JavaScript for GameLogic
- CSV (Word Source)
- Github Pages (Deployment)

Rules:
- One word is randomly selected per game
- Word length determines board width
- Each guess must match word length
- All lowercase, CSV Should have no duplicates, blank lines.

Tests:
- Correct Guess
- Loss
- Backspace
- Invalid input (length)
- Repeated letters

Deployment:
The project will be deployed using GitHub Pages, allowing anyone to access the game via a public URL with no installation required.
