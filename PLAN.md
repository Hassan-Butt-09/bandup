# BandUp IELTS Coach — Product & Build Plan

## 1. Goal
A web app that takes a learner from *where they are* to *the exact band they need* by a fixed test date,
using a personalised, adaptive day-by-day plan, realistic timed practice, instant scoring with official
band conversions, and targeted feedback on Writing and Speaking.

## 2. Who it is for
- Academic candidates (university admission) and General Training candidates (migration / work).
- Any starting level from ~Band 4 to 7.5, aiming for 5.5 – 8.5+.
- People with very different time budgets: 30 min/day for 2 weeks up to 4 h/day for 6 months.

## 3. Core principles (what actually raises scores)
| Principle | How the app applies it |
|---|---|
| **Diagnose first** | Day 1 of every plan is a diagnostic in all four skills; results replace self-estimates. |
| **Spend time where the gap is** | Daily minutes are split across skills by *gap to target × skill weakness*, not evenly. |
| **Deliberate practice by question type** | Reading/Listening results are tracked per question type (T/F/NG, headings, gap-fill…); the plan rotates the weakest types more often. |
| **Exam conditions early and often** | Timed practice from week 1; full mock tests weekly, more often in the final phase. |
| **Feedback loop on productive skills** | Writing analyser (4 official criteria), speaking transcript analysis, band-descriptor self-review, optional AI examiner. |
| **Spaced repetition for vocabulary** | SM-2 flashcards with IELTS topic vocabulary, collocations and paraphrase sets. |
| **Error log** | Every wrong answer is saved with the explanation and resurfaces in reviews. |
| **Realistic targets** | Feasibility check (≈ hours needed per half-band) warns early if the date/target/time combination is unrealistic and suggests fixes. |
| **Taper** | Last 2 days are light review + test-day strategy, no new heavy work. |

## 4. Personalisation inputs (onboarding)
1. Name, test type (Academic / General Training), test date (→ days left).
2. Study time: minutes per day + which weekdays.
3. Target: overall band + optional per-skill minimums (e.g. UKVI/nursing 7.0 each).
4. Current level: previous IELTS scores **or** a guided self-assessment per skill (descriptor cards) — later
   overwritten by real diagnostic results.
5. Self-reported weak areas (e.g. time management, spelling, Task 2 ideas, fluency).

## 5. Plan engine
- **Hours available** = study days × minutes/day.
- **Hours needed** ≈ largest per-skill gap ÷ 0.5 × 60–90 h (scaled down for low starting bands, up above 7).
- **Feasibility** → “On track / Tight / Unrealistic” with concrete suggestions (more minutes, later date, lower interim target).
- **Phases** (scaled to days left):
  1. Diagnose & Foundation (~25%): format mastery, strategies per question type, grammar & core vocab.
  2. Skill Building (~40%): targeted question-type drills, writing structures, speaking parts.
  3. Exam Simulation (~25%): timed full sections, weekly→twice-weekly full mocks.
  4. Final Review (~10%): error log, weak types, test-day routine, taper.
- **Daily allocation**: weight(skill) = 1 + 2·max(0, target − estimate); vocab/grammar get 10–20%.
  Each block becomes a concrete task that deep-links into the practice module (e.g. Reading → T/F/NG focus, 20 min).
- **Adaptive**: after every scored practice the skill estimate updates (exponential moving average);
  the remaining plan is regenerated on request or automatically weekly, keeping completed history.

## 6. Modules
| Module | Features |
|---|---|
| Dashboard | Countdown, today’s tasks, predicted band vs target per skill, streak, readiness score. |
| My Plan | Full calendar by week & phase, feasibility analysis, strategy explanation, regenerate. |
| Listening | 4 section-style tests (form, monologue, discussion, lecture) read by text-to-speech with multiple voices; exam mode (play once) / practice mode (replay, transcript); band conversion. |
| Reading | Academic & General passages; T/F/NG, Y/N/NG, headings, MCQ, sentence/summary completion, matching info; timer; per-type accuracy; explanations. |
| Writing | Task 1 (Academic charts rendered in-app / GT letters) and Task 2 (all essay types); timer, live word count, automatic analysis on TR/CC/LR/GRA, model answers & structures, descriptor self-assessment, optional AI examiner. |
| Speaking | Parts 1-3 with examiner voice, 1-min prep + 2-min talk timers, recording & playback, live transcription (Chrome/Edge), fluency/lexical analysis, optional AI examiner. |
| Vocabulary | Topic word bank, collocations, SM-2 spaced repetition, quiz mode. |
| Grammar | Drills on the errors that cost the most marks (articles, agreement, tenses, comparatives, conditionals, punctuation). |
| Mock Test | Full timed L → R → W sequence + Speaking, single combined band report. |
| Strategy & Tips | Per skill, per question type, band-descriptor guide, common mistakes, test-day checklist. |
| Progress | Band trend charts, accuracy by question type, error log review, study minutes, export/import data. |

## 7. Scoring
- Listening & Reading: official raw-score → band tables (Academic and GT Reading differ); shorter sets are scaled to /40.
- Overall: mean of 4 skills rounded to nearest 0.5 (x.25 → x.5, x.75 → next whole), exactly as IELTS does.
- Writing/Speaking: heuristic estimate across the 4 official criteria + learner self-assessment; optional AI examiner
  (Claude, using the learner’s own API key, stored only in their browser).

## 8. Technical design
- Static, offline-first web app: `index.html` + vanilla JS + CSS, no build step, works by double-clicking.
- State in `localStorage` (profile, plan, results, error log, SRS, essays); JSON export/import for backup.
- Hash router (`#/dashboard`, `#/reading`, …).
- Browser APIs: SpeechSynthesis (listening, examiner), SpeechRecognition (transcripts), MediaRecorder (recordings).
- Files: `js/core.js` (state, bands, router, helpers), `js/planner.js`, `js/data/*.js` (content), `js/pages/*.js` (screens), `js/ai.js`.

## 9. Build milestones
1. Core + planner + onboarding + dashboard + plan page.
2. Reading & Listening engines + content + band conversion.
3. Writing & Speaking studios + analysers.
4. Vocabulary SRS, grammar, tips library.
5. Mock test runner, progress analytics, error log, export.
6. Optional AI examiner; browser test pass.

## 10. Future extensions
More content packs (admin-editable JSON), accounts & cloud sync, teacher dashboard, mobile PWA install,
pronunciation scoring, community essay review.
