# Beat The Spirit Dragon

[Open the puzzle](https://markma7373.github.io/beatthespiritdragon/)

Your opponent plays Hollow Trees, Eureka, and Ugin, the Spirit Dragon.
You also have Hollow Trees and Eureka. Choose a third card that wins both on the play and on the draw for a 6–0 (WW) result.
The portrait uses Ugin_Profile.png with the colorless card border.

## Customize a puzzle

- Set `portrait` in puzzle.js to a relative image path or leave it empty.
  The square frame uses the colorless card color. Change
  `--portrait-border` in style.css to customize it.
- Replace both TBD descriptions and the appropriate card slots in rule.html.
  The unknown card uses the rightmost part of img/ans.png via the unknown-card class.
- Review the card restrictions in note.html. Related puzzles are in others.html.
- The empty list displays **0 of 0 answers found**. The entry field and Check
  button activate automatically when you add answers. No starter answer is assumed.
- Progress is scoped to the site's origin and project directory. Title changes
  keep progress. A different project directory starts fresh.

## Maintain the answer list

Each entry in [answers.js](answers.js) contains a `code` and a `hashes` array.
For a double-faced card, calculate the hint from the front name and accept
both that name and the full name separated by ` // `.

- Start the code with `C` (colorless), `W` (white), `U` (blue), `B` (black),
  `R` (red), `G` (green), `Z` (multicolor), `A` (artifact), or `L` (land).
- Append the word lengths from the English name, separated by underscores.
  Count punctuation as part of the word. Use a suffix such as `b` to distinguish
  entries with the same code.
- For each accepted name, apply Unicode NFKC normalization, trim leading and
  trailing whitespace, and convert to lowercase. Encode the result as UTF-8 and
  store its SHA-256 digest as lowercase hexadecimal. Keep the English name’s
  hash first because saved progress uses it as the answer’s identifier.

Keep plaintext names out of [answers.js](answers.js). The answer table and
shared progress use the same automatic ordering. Categories follow `CWUBRGZAL`.
Within each category, compare word lengths numerically from left to right.
If one sequence is a prefix of another, the shorter sequence comes first.
Identical length sequences keep their source order, ignoring suffixes such as
`b`. Answer checking runs
in the browser against the public hashes.
