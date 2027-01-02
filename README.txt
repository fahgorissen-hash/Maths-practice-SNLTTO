README - Maths practice pages (St. Nicolaas Lyceum TTO) - handover notes
=========================================================================
Owner: Frank (teacher; classes 1HVT, 2HT, 2VT(b), 3HT, 3VT). Student practice pages on GitHub Pages.
Repo: fahgorissen-hash/Maths-practice-SNLTTO (GitHub says it moved; use that URL). Local clone used so far: /home/claude/maths-practice-snltto
Last pushed commit: 0418000 "Add pilot 2HT Probability chapter, frac answer form, page build tooling".
Commit trailers to use: Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com> / Claude-Session: https://claude.ai/code/session_012tVRDneqzDuCNdSF72MmSh

1. HOW THE SITE WORKS
---------------------
- One self-contained index.html per chapter: <class>-chapter-N/index.html (e.g. 2ht-chapter-4). No server needed.
- Each page = head/CSS/nav + script1 (NX core engine: tokenizer, parser, grading, formCheck, gridSVG) + script2 (chapter content) + script3 (shared UI).
- Only the nav/title/h1 and script2 differ between pages. Template page for new builds: 2ht-chapter-2/index.html.
- Home page: /index.html shows class buttons; each class is a <section class="cls" id="c-<class>"> of cards like <a class="card" href="2ht-chapter-4/" title="Title: topics"><i>4</i><b>Title</b><span>topics</span></a>. Every new chapter needs a card in its class section. Fits one screen (4 columns, 2 on phones); #2ht in the URL opens that class.
- Student progress is stored in localStorage, key nx-<cls>-chN-vX.

2. BUILD TOOLING (in _src/)
---------------------------
- _src/pages.json : registry {slug: {cls, title, note?}} - drives the chapter menus. Add every new page here.
- _src/<slug>.js  : content file for a chapter (function body of (NX,P), returns the content object).
- python3 _src/build.py <slug>   -> builds <slug>/index.html from template + content
- python3 _src/build.py --nav <cls>  -> regenerates the chapter menu in all pages of a class (e.g. --nav 2ht)
- Content object: { key:'nx-2ht-ch4-v1', SECTIONS:[{id,title,sub}], LESSONS:[] (empty = by-paragraph mode), G:{sec:[gen fns]}, XG:{sec:[extra gens]}, defaultMode:'para', GOALS:[[sec,"I can...",[genNames],tip]] }
- Generators: named functions (level)=>question. Helpers ch (choice), ex (typed expression), nu (number), p (paragraph), LR/PL (level scaling), frq (fraction answer), treeSVG/vennSVG/targetSVG/sfrac (figures).
- ex(html, ans, form, hint, steps, extra): form is 'frac', 'lowest', 'any'/null etc. (forgetting the form argument shifts everything - this was a real bug.)
- Question fields: type num|expr|choice|multi|point|click; hint (shown on click); steps (worked solution); needStep (student must type working); ansText.
- Engine detail: stepMode() decides if typed working is enforced; check() splits typed answers on '='; labels like "x=" and degree signs are stripped; number words are accepted on 1hvt-chapter-1.
- Pages on the OLD engine (1hvt-chapter-2, 1hvt-chapter-3, 2ht-chapter-3) cannot accept typed working (no E.parse), so they only show a "steps count" note. Frank has not yet answered whether to migrate them.
- Mandatory page-level ideas: demand an in-between step for angle calculations; degree symbol optional.

3. TESTING (do this for every new chapter)
------------------------------------------
- Playwright with chromium: module /opt/npm-tools/node_modules/playwright, executablePath /opt/pw-browsers/chromium.
- window.Ch3 exposes make(sec, level, recent), check(q, answer), SECTIONS, GOALS etc.
- Fuzz: for every section and level 0-3 generate ~150 questions; assert no throw, no NaN/undefined in html/steps/hint, and that check(q, correct answer) is ok. (Scripts fz.js/shot.js lived in the old scratchpad; rewrite if needed - ~30 lines.)
- Screenshot figures (trees, Venn, targets) and look at them; overlapping labels were fixed once already.
- Verify answers independently (brute force in the test) wherever a generator computes by formula.

4. TEXTBOOK SCOPE (KERN Wiskunde, English TTO edition) - CONFIRMED THIS SESSION
-------------------------------------------------------------------------------
Year 2 (2HT and 2VT use the same books):
  2-A:  1 Numbers | 2 Solid geometry | 3 Relationships | 4 Probability
  2-B:  5 Pythagoras' theorem | 6 Equations and inequalities | 7 Geometric reasoning | 8 Algebra
  (plus a short "MR" file in 2-B - not yet looked at; probably a mathematical-reasoning/revision part)
Year 3 (3HT uses "H3-TTO" = KERN 3 havo in English):
  1 Numbers and variables | 2 Geometric reasoning | 3 Relations | 4 Statistics | 5 Equations and inequalities | 6 Trigonometry | 7 Exponential growth | 8 Select topics from mathematics A, B and D
  3VT uses "V3-TTO" (vwo 3) - NO FILES RECEIVED YET, chapter list unknown.
Existing pages vs books: 2ht/2vt ch1 Numbers, ch2 Solid geometry, ch3 Relationships (2ht-3 already merges linear/proportional/quadratic/vertex form); 2ht-chapter-4 Probability (pilot, 5 sections 4.1-4.5, NOT yet on home page - numbering now confirmed as ch 4). 3ht ch1 Numbers and variables, ch2 Geometric reasoning; 3vt ch1 Numbers, ch2 Trigonometry (3VT numbering to be checked against V3-TTO). 1hvt ch1-3: Numbers, Plane figures, Relations.

SCOPE RULES FROM FRANK
- 2HT must NOT go beyond regular 2 havo (KERN 2 havo, Dutch). 2VT needs "a lot more maths" than 2HT (what extra: unknown - ask or infer from the TTO book sections vs the havo scope).
- Regular 2 havo scope (Dutch worked solutions H1-H8 were supplied): H1 Getallen, H2 Ruimtemeetkunde, H3 Lineaire verbanden, H4 Kansrekening, H5 Algebra, H6 Pythagoras, H7 Verbanden en vergelijkingen (parabolas), H8 Meetkundig redeneren. Chapter order and subjects inside chapters are shuffled in the TTO books -> cross-reference before writing questions.
- Students are ~half Flemish, half Dutch, know less than Dutch-curriculum materials assume -> simple English, little assumed background.
- Use the English book's notation: y = mx + b (gradient m, y-intercept b), "gradient", etc.
- Worked solutions should show full intermediate steps; use fresh numbers, not the textbook's own example numbers.

5. SOURCE FILES (attached by Frank; in the old session at /mnt/user-data/attachments/...; must be re-attached to a new project)
- H2-Uitwerkingen-H1..H8 (KERN 2 havo, Dutch; text extractable with pdftotext, headings partly missing)
- H3-TTO_Worked_solutions_Ch1..Ch8 (text PDFs, extractable)
- 2TTOA_Solutions_Ch1..Ch4, 2hvB-tto_H5..H8, 2hvB-tto_MR: SCANNED images (no text). pdftotext gives nothing. tesseract is installed (/usr/bin/tesseract): rasterize with pdftoppm -r 200 -gray, then OCR (was about to do this when interrupted - Frank declined that bulk command, so ask before running it again or read pages as images with the Read tool, pages parameter, max 20 pages per call).
- Not received: V3-TTO (3VT), the study guides.

6. STATE OF WORK / NEXT STEPS
-----------------------------
Done and pushed: number words on 1hvt-ch1; label/degree handling in typed step chains; demanded steps for angle calculations; older-engine trap fix; form:'frac' answer check (9 newer pages); build tooling; 2ht-chapter-4 Probability pilot (fuzz-tested, ~3000 questions, visuals checked).
Frank's main request (Oct 22): "add all the chapters for all the classes". By-lesson sorting is NOT wanted yet (he will supply the study guides) - keep LESSONS:[] / by-paragraph mode. Most effort goes into content.
Suggested order:
 1. Add the 2ht-chapter-4 card to the home page + run python3 _src/build.py --nav 2ht; commit/push.
 2. 2HT chapters 5-8 (Pythagoras, Equations and inequalities, Geometric reasoning, Algebra), restricted to the 2 havo scope. Read the book sections (OCR/images) for section lists and question styles, write _src/2ht-chapter-N.js, add to pages.json, build, fuzz, screenshot, push.
 3. 2VT: same chapters 4-8 plus the extra material beyond 2HT (find out what with Frank / from the books: sections present in the TTO book but absent from 2 havo).
 4. 3HT chapters 3-8 (Relations, Statistics, Equations and inequalities, Trigonometry, Exponential growth, Select topics A/B/D); ch1-2 exist. Worked solutions are text-extractable.
 5. 3VT after V3-TTO is supplied (existing 3vt pages: Numbers, Trigonometry).
 6. 1HVT: chapters beyond 3 once a book/chapter list is known (not supplied).
 7. Ask Frank whether to migrate the 3 old-engine pages (1hvt-ch2, 1hvt-ch3, 2ht-ch3).
 8. By-lesson mode when the study guides arrive.
Each new chapter: read solutions -> design generators (levels 0-2 + extras) -> write _src/<slug>.js -> build -> fuzz test -> screenshots -> update pages.json, home page, nav -> commit -> push. Keep a task list; finish with a check of answers.

7. KNOWN GOTCHAS
----------------
- Frank's computer folders were not reachable (device bridge disconnected); if linked again, sync there too.
- The repo remote prints "repository moved" warnings on push; pushes still succeed.
- The user's stop hook complains about unpushed commits - always push after committing.
- Frank's tone: wants results, short reports, one clear next step; asks questions only when truly blocked.

Tab icon: favicon.svg (plus favicon-32.png and apple-touch-icon.png) in the root. The build template (2ht-chapter-2) links it, so new pages get it automatically.

By-lesson lists (chapters 3-8, school year 2026-27)
The lesson cards on the chapter 3-8 pages are generated from the trimester 2 and 3 study guides.
Each guide day becomes one lesson; the exercise numbers are matched to the book's paragraphs
(from the worked solutions) to choose the question types. The data sits in each _src content file
between "lessons (generated from the 2026-27 study guides)" and "end lessons", one list per class.
The generator scripts and exercise maps are kept in the project files: site/lesson-tools/.
No lessons: 3HT/3VT chapter 4 (poster assignment). 3VT chapter 8 is not taught in 2026-27. 2VT follows the 2VTb guide (Frank teaches 2VTb only).

3HT chapter 2 (2026-10-28): the 3HT P1 study guide changed week 44 Thu from ex 55-58 (medians) to
ex 67-69 (circumscribed circle). 3ht-chapter-2 is a standalone page (no _src file): 2.4 is now
"Altitudes" only (median, centroid and midpoint questions removed), and a new 2.5 "Circumscribed
circle" was added (definition, equal radii, where the centre lies, click the centre on a grid,
extras: right-angled triangle centre and radius). Lesson L7 (Thu 29 Oct) now uses 2.5.

Knowledge web (2026-12-23)
Folder knowledge-web/ is built, not edited by hand: source, build steps and tests are in the project files,
site/knowledge-web/ (README there). It uses the questions, learning goals and saved progress of the chapter pages,
so build it again after changing a chapter. For this, every page's record() also saves "gen": per question type and
level, the right answers in a row now and the best row. Add ?teacher to its address for the teacher's tools.
Linked at the top of the home page.

My mistakes (2026-12-23)
A question that is wrong twice, whose solution is shown, or that is wrong in a test preparation is saved as question type + level
(st.miss in the page's own saved progress). The menu button "My mistakes" asks it again with new numbers (engine: makeGen).
Right on the first try without a hint: back once more, tomorrow or later. Right again: off the list. Right answers in normal practice
at the same level or harder count too. My mistakes does not change Done or the levels; the learning goals do count.
localStorage "mp-mistakes" = {storage key: {u: page, t: title, d: [days]}}; the home page reads it. <page>/#mistakes opens the list.
The knowledge web has the same per skill (knowledge-web/#mistakes=<skill>.<class>); the daily mix saves its mistakes there.
All in script 3 of 2ht-chapter-2 (the template): after a change build every page again. Test: node _src/tests/my-mistakes.js

STEPS IN THE WORKING (24 Dec 2026)
Which question types ask for in-between steps: the lists MUSTN (number answers), MUSTX (expressions), MUSTIF (only when the
solution has more than one step) and ONPAPER (several answers: only the note "write it on paper") in script 3 of every chapter page.
stepGap() finds a missing step, lineStep() reads a typed line with = signs,
TRY holds the types where a student tries values. All 40 pages have the same script: change all of them, then build the knowledge web and the entry check again.
An answer without its steps never counts (block "STEPS: a correct answer ..." in script 3). needAsk() asks for the step twice, the 3rd time it shows
the line from the solution to type over (counts as a hint). Test preparation: one warning, then the answer does not count (testSteps).
A last easy calculation may stay in the head. An unfinished calculation such as (3*1)/(8*10) is a good step, not the answer (unfinished()).
Test (types only the answer, the full solution, and a wrong answer after it): node _src/tests/steps-screen.js [first page] [last page]
Equations with two solutions (a question with the boxes smallest / largest) use one answer box: the steps, and then both solutions in one line,
"x = 3 or x = 5", in any order (twoOf, twoGate). This also holds for the knowledge web's own questions. No question asks for the smallest first;
three solutions in three boxes also count in any order (anyOrder: true). x^2 = 4 and equations that are already factorised need no step. Test: node _src/tests/two-solutions.js
Filling in a table (fillTable(): a table with "missing value", "missing number" or "complete the table" in the question) asks for no steps and no
substitution line; a typed line is still read. One value to calculate from a formula does need its line. Test: node _src/tests/fill-table.js
The verb decides: "calculate" means that a calculation must be shown, also for one missing value in a table. Exceptions: a bare sum, where the
question is the calculation (2/3 x 2/3, -4 + 9, 6^3), and equal angles, where there is nothing to calculate. Points and choices get the extra box
(list CALCT). Test, with the list of exceptions: node _src/tests/calculate.js

SUBSTITUTION (24 Dec 2026)
Whenever numbers are filled into a formula, or one equation into another, the student types that line, at every level. A bare answer never counts.
Script 3 of every chapter page, between "SUBSTITUTION:" and "end of substitution". The list SUBT says which question types and which lines of the
solution are the substitution; subNeed() makes the lines, subOK() reads a typed line (any correct form), subGate() runs before check().
NEW QUESTION TYPE with a substitution: add its name to SUBT in all 40 pages. If the solution does not show the line, subNeed() adds it.
Number and expression questions use the normal answer box; other questions get an extra box. Filling in a table: not asked (see above).
Help: 1st time what to write, 2nd time the line with empty boxes, 3rd time the line itself (counts as a hint). Test preparation: one warning, then not counted.
A line through (0, b): b may be read off, so no substitution for b; the gradient from two points is still asked (readB() in script 3, test _src/tests/read-off-b.js).
Left out: proportional tables, graph reading, "for which x" by working backwards (1HVT chapter 3), y = x and y = -x, trigonometry (asks for the ratio already).
Test: node _src/tests/substitution.js [first page] [last page] [samples]

FORMULA EDITOR (24 Dec 2026)
formula-editor/editor.js turns every typed answer box (#in0, #in1, ..., #sub0) into a box that shows fractions, powers and roots as written on paper.
One file, loaded at the end of every chapter page, the knowledge web's skill page, the daily mix and the entry check (new pages get it from the template).
It does not touch script 3: the old text box stays in the page, hidden, and holds the answer as plain text, so the checker reads what it always read.
Typing a line gives exactly that line back. / ^ and a typed root close by themselves (1/2+1/3); boxes made with a button stay open until the arrow key, Tab or a click.
A page copied without this file falls back to the plain text box. New kinds of answer text: check them with node _src/tests/formula-editor.js
Answers shown back (accepted steps, recent answers, messages about a typed line) use the same drawing: asTyped() in script 3, FormulaEditor.html().

WEEKLY CHECK (25 Dec 2026)
_src/tests/weekly-check.js answers every question type of the 40 chapter pages and the knowledge web the way a student would, with new numbers every day.
Target: 0 broken questions (BROKEN), 0 correct answers refused (REFUSED), 0 true steps called wrong (STEP), 0 problems in the knowledge web (WEB).
It types the answer in several correct ways, follows the steps that the page asks for, works out the calculations in every solution again by itself,
and opens the theory and practice screen of every skill. It prints one example per problem, with a seed: the same seed gives the same questions.
Run: node _src/tests/weekly-check.js [seed] [samples] [one page, for example 2ht-chapter-4 or web/own]. About 2 minutes.
It cannot tell if a question is unclear or a drawing is wrong, and an answer that is wrong in the same way in the solution is only found when a calculation in it is not true.

NATURAL WORKING (25 Dec 2026)
A right calculation that is one operation away from the answer counts as a step, also when the solution goes another way: 72 + 72 = 144 before
180 - 144 (onWay() in script 3). The square of the answer counts too after a Pythagoras line: 176, and then its root. "49/12 = 5" gets its own message:
that = sign is not true, 49/12 is the step and 5 the answer. The whole quadratic formula in one line also shows the discriminant.
27 Dec 2026: in a question that asks for a point, a line such as "x − 9 = 0", "x = 9" or "6x = -12" is a step and never a wrong answer, also in test
preparation (ptStep() in script 3). A list such as "HTT, THT" or "5, 7, 9, 11", and an answer that cannot be read, is not marked wrong either.
In the balance method "x = 20 : 5 = 4" and "5x = -9 + 14 = 5" are read (eqChain()). "8 = -3 x -4 + b": x is a times sign when the line then shows the
substitution (xMin()). A true calculation that is not on the way to the answer gets "That calculation is right. Check that it helps you", not "Good step".
formulaFromText asks for no working when the start value and the amount are both in the text. tidySteps() in script 1 cleans every solution: "= 4 = 4",
"+ 0" and a ≈ in front of an exact result.
Test: node _src/tests/natural-working.js

AFTER A RIGHT CALCULATION (28 Dec 2026)
"Now type the final number" is only said when that number is then accepted: stepNext() first names what is still missing (the substitution, or a number that
comes from nowhere). One line that holds the whole calculation shows every substitution in it (subWhole): 8 x 5 x 9 : 3, pi x (20 : 2)^2.
Tests: node _src/tests/final-number.js, and node _src/tests/wording.js for texts such as "31th" and "GBP 0.5".

COPYING THE QUESTION (28 Dec 2026)
"17 + 4 x 7 =" typed over from the question, with or without the answer behind it, is not a step: ownStep() in script 3 compares the line with askedCalc(),
the calculation in the question (own questions of the knowledge web: q.calc). Mixed fractions, powers and brackets around it are read too. A question that is
one single step (2/3 + 2/3) is exempt. "My recent answers" saves the question with logTx() and draws it with logShow(): real fractions, roots and powers.
Substitution: 2² counts for 2 · 2, and one line with every number in it and the right answer counts too, such as (47 − 2 × 13.5) : 2.
Test: node _src/tests/copy-question.js

PRACTICE SCREEN (28 Dec 2026)
One note at most above the answer box: "Show your calculation" / "Show your steps" wherever a step is required (stepMode enforce), EQSUB for substitution with the
balance method, STEPNOTE (paper) only where there is more than one step. Paper sums (longDiv, divDec, bigMul) and one-step sums ask for no typed step.
keyIn(): a key such as √ or π is only shown when questions of that section use it. fitFig(): a figure to click on shrinks so that Check stays visible (not on a phone).
leftNote(): after 10/10, what is still needed for the star or the Master Mix. All prices are in euros.

UNITS IN THE ANSWER, CLICK QUESTIONS, MAP SEARCH (28 Dec 2026)
unitOut() in script 3 reads a unit behind the answer: 24 cm², 24 cm^2 and 24 cm2 are all right. A wrong unit gives "Check the unit" and is not counted as a mistake.
unitWant(q) finds the wanted unit in the question; a question without one never complains. Test: _src/tests/units.js (LIST=1 shows the unit of every question type).
toTop() after every new question: the question starts in view and Check fits when it can. onePt(q): when one point is asked, a new click moves the point.
nearMiss(): "4 of the 5 points that you clicked are right", and for the protractor "Almost" or "You used the other row of numbers".
Knowledge web: the search shows a list for several hits and "Did you mean" after a typing mistake; Fit zooms to the chosen class. run.js keeps rootSides and exactSide
to the side that each Pythagoras skill is about. Tests: _src/tests/practice-screen.js, and _src/tests/triangles.js (every triangle with three given sides must exist).

QUESTION TYPE CHECK (29 Dec 2026)
A choice question with two options never comes up above Mild (make() in script 1 skips it), so an Extra spicy type needs at least three options, or a click or typed answer.
otherExample() in script 1: "Type for example ..." gets another number when it would show the answer.
Script 3: q.eqAt = the value of x when an equation helps but x is not the answer (rectangleEq); decProb() accepts 0.72 or 72% for 18/25 unless the question asks for a fraction;
bareStep() takes √(2² + 3²) without an = sign as a step; stepGap() knows the prime factors of the numbers in HCF and LCM questions.
Only write "Round to 2 decimals" when the answer can need rounding, else "if needed".
formula-editor/editor.js: room() makes the space under the box smaller as the box grows, so that Check stays in its place.
Test: _src/tests/question-types.js

FLEXIBLE ANSWERS (29 Dec 2026)
Students found the pages too strict about how an answer is typed. Script 3 of every chapter page, between "FLEXIBLE ANSWERS" and "end of flexible answers":
check() is what the Check button calls, checkOne() is the marking itself. The rules stay the same: steps, the % sign, rounding and true = signs are still asked.
- cleanAns() takes away what does no harm: a full stop, "the answer is", "about", a word behind a number (17 marbles), "percent" for %, capitals (X^9 for x^9), and
  reads 1,200 as 1200 when that number belongs to the question (bigNum). cleanPt() reads points such as x = 3, y = -2, A(3, -2) and (3 | -2).
- A typing problem (cannot be read, no % sign, not rounded or simplified yet) never counts as a wrong try: freeSlip(). In test preparation: one warning per question, slipTest().
- Several steps on one line, with ; or a comma and a space, "so", "then" or an arrow between them: partsOf() cuts the line, and the parts are checked one by one.
- keepAns() remembers an answer that was typed without its steps; as soon as the step is there, tryKept() gives in that answer. Wrong: the student types a new one.
- "I think my answer is right": a button after a wrong answer or two refusals. It shows the question and everything typed in one box, with how to take a screenshot
  on this device, to send to the teacher. Saved only on the device itself (localStorage "mp-right", the last 20). Nothing is sent by the page.
Test: node _src/tests/flexible-answers.js (right answers in many notations, and wrong answers in the same notations, on all pages).

PHONES (2 Jan 2027)
Everything for a screen up to 760 px wide is in one block at the end of the styles ("phone") and one block in script 3 ("phones"); a computer screen is not changed.
- nav.fold / .mtop: the topics are one button that opens the list. The chapter menu and the levels are one line that slides.
- The bar with Check sticks to the bottom (.btns), and the feedback stands above it. showFb() scrolls to the feedback.
- interactive-widget=resizes-content in the viewport line makes an Android page lower when the keyboard opens; on an iPhone --kb lifts the bar. kbCheck() sees the
  keyboard and sets body.kb; phoneFit() and seeBox() then keep the question, or at least the box with the cursor, in view.
- On a phone a new question does not open the keyboard by itself, but a keyboard that is already open stays open.
The knowledge web, the entry check and the daily mix use the same blocks (knowledge-web/site.css and ui.js, entry-check/ui.js).
Test: node _src/tests/phone.js
