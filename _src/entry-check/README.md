# Entry check

Page: `entry-check/` (choose a chapter) and `entry-check/#2ht-chapter-6` (one check). About ten questions on what a chapter builds on, then a list of skills to repair first, with the theory and practice of the knowledge web.

- `chapters.txt`: which skills each check asks. Edit this to change a check.
- `build.py`: `python3 _src/entry-check/build.py` writes `entry-check/data.js` and `entry-check/ui.js`. It stops if a skill is not taught before the chapter or if the chapter does not build on it. Run it again after the knowledge web or the shared page template (`2ht-chapter-2/index.html`) has changed.
- `primary.json`: the primary school skills of the knowledge web (skills without a class). Update it when that list changes.
- `entry-check/index.html`, `check.js` and `results.js` are edited by hand.
- Test: `node _src/entry-check/tests/checks.js [folder for screenshots]`.

## How a skill is judged
Questions have the level Medium and come from the newest chapter before this one that has the skill; primary school skills use the knowledge web's own questions.
One mistake: one more question on the same skill at the end. "I don't know": no second question.
- `ok`: right
- `check`: one mistake, then right ("Practise a little")
- `gap`: wrong twice, or "I don't know" ("Repair")

The list shows `gap` before `check`, and within those the skills that lie deepest in the knowledge web first. "Check these skills again" asks two questions per skill on the list and replaces their results. A check does not count as practice.

## How results are stored (for other pages)
In the browser only, one entry per chapter: `localStorage["entry-check|2ht-chapter-6"]`

    {"v":1, "date":"2026-12-23", "done":true, "res":{"eqboth":"ok","roots":"check","exp1":"gap"}}

The keys of `res` are skill ids of the knowledge web (`KWS` in `knowledge-web/skills.js`). `done` is false until the first round is finished; `run` holds the answers of a round that is not finished.
`entry-check/results.js` has no dependencies: `EntryCheck.weak('2HT')` gives `[{id, state, chapter, date}]`, the newest result per skill, gaps first, without the skills that were right. `EntryCheck.all('2HT')` includes those too.
