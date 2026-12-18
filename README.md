# BandUp — Personal IELTS Coach

**Use it online:** https://hassan-butt-09.github.io/bandup/ — free, no sign-up. Your progress is saved only in your own browser.

A web app that builds a **personal, adaptive day-by-day IELTS plan** from your test date, daily study time,
target band and current level, then trains you with realistic timed practice and instant band scoring.
See [PLAN.md](PLAN.md) for the full product plan and the reasoning behind it.

## How to run
No installation or internet connection needed (the optional AI examiner needs internet).

- **Easiest:** double-click `index.html` and it opens in your browser. Use **Chrome or Edge** for listening audio,
  speech recognition and recording.
- **Recommended (mic permissions are remembered):** serve the folder locally:
  ```powershell
  python -m http.server 8000
  ```
  then open http://localhost:8000

Your progress is saved in the browser (localStorage). Use **Settings → Export data** to back it up or move it to another device.

## What's inside
| Area | What it does |
|---|---|
| Onboarding | Test type, date, minutes per day, study days, target (with presets for university, nursing, Canada CLB 9, Australia PR), current level or self-assessment, weak areas |
| Plan engine | Feasibility check (hours available vs needed), 4 phases (Foundation → Skill building → Exam simulation → Final review/taper), gap-weighted daily tasks, diagnostic on day 1, scheduled mock tests, automatic re-balancing as your bands change |
| Dashboard | Countdown, today's tasks, predicted band now vs on test day, readiness, streak, weakest question types, coach tip |
| Listening | 4 section-style tests read aloud with multiple voices, exam mode (plays once) / practice mode, transcripts, official band conversion |
| Reading | Academic and General Training passages with T/F/NG, Y/N/NG, headings, MCQ, completion, matching, short answer; 20-minute timer; explanations for every answer |
| Writing | Academic charts and GT letters (Task 1), all five Task 2 essay types; timer; word count; automatic analysis on the 4 official criteria; highlights; model answers; self-assessment |
| Speaking | Parts 1–3 and full test with examiner voice, cue-card prep timer, recording and playback, live transcription, fluency/vocabulary/grammar analysis |
| Vocabulary & grammar | Spaced-repetition flashcards (SM-2), quizzes, collocations, paraphrase bank; targeted grammar drills |
| Mock test | Full timed L → R → W → S or split Part A/Part B, official-style score report |
| Progress | Band trend chart, study minutes, accuracy by question type, error log with explanations, history |
| AI examiner (optional) | Add your Anthropic API key in Settings for examiner-style feedback, corrections and an improved version of your essays and speaking answers (Claude Opus 5.5 by default) |

## Notes on scoring
- Listening and Reading use the official raw-score → band tables (shorter sets are scaled to /40).
- The overall band is the average of the four skills, rounded the IELTS way (x.25 → x.5, x.75 → next whole band).
- Writing and Speaking estimates without the AI examiner are based on measurable features (length, paragraphing,
  linking range, vocabulary variety, sentence complexity, accuracy signals). They're a guide, not an official score.

## Project layout
```
index.html            app shell
css/styles.css        styles
js/core.js            state, storage, band maths, speech, router
js/planner.js         plan generation, feasibility, adaptation
js/ui.js              charts and shared widgets
js/ai.js              optional AI examiner
js/data/*.js          practice content (passages, scripts, prompts, vocab, grammar, tips)
js/pages/*.js         screens
```
Current library: 12 reading passages (7 Academic, 5 General Training), 8 listening tests (two per section), 6 Academic Task 1 charts, 6 GT letters, 22 Task 2 prompts, 18 Part 1 topics, 20 cue cards with Part 3 questions, 123 vocabulary items and 54 grammar questions. Mock tests pick the reading and listening sets you have used least, so each mock uses fresh material while it lasts.

To add content, append items to the arrays in `js/data/*.js`, or add a new pack file like `js/data/reading2.js` and load it in `index.html` after the base data files. The engines pick them up automatically.
