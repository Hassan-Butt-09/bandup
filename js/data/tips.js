/* Strategy library — practical, exam-tested advice (original wording) */
(function () {
  const App = window.App;
  App.data.tips = [
    {
      id: 'overview', title: 'How IELTS works', icon: '🎯',
      items: [
        ['Format', 'Listening 30 min (4 parts, 40 questions) · Reading 60 min (3 texts, 40 questions) · Writing 60 min (Task 1 + Task 2) · Speaking 11–14 min (3 parts, face-to-face). On computer-delivered IELTS, Listening has no extra transfer time; on paper you get 10 minutes to transfer.'],
        ['Scoring', 'Each skill gets a band from 0 to 9 in half bands. Your overall band is the average, rounded to the nearest half band (6.25 → 6.5, 6.75 → 7.0, 6.125 → 6.0).'],
        ['Writing weight', 'Task 2 is worth twice as much as Task 1. Never let Task 1 eat into Task 2 time.'],
        ['The 4 criteria', 'Writing and Speaking are marked on four equal criteria. Fixing your weakest criterion is the fastest way to raise your band.'],
        ['What moves scores fastest', '1) Knowing the format so no marks are lost to surprises. 2) Strategy per question type. 3) Timed practice. 4) Reviewing every mistake and why you made it. 5) Feedback on writing and speaking.'],
      ],
    },
    {
      id: 'listening', title: 'Listening strategies', icon: '🎧',
      items: [
        ['Read ahead and predict', 'In the pause before each part, underline key words and predict the answer type: a number? a name? a noun? a plural? This alone often adds 3–5 correct answers.'],
        ['Expect distractors', 'Speakers often say one answer and then correct themselves (“Thursday… no, Friday”). Wait for the final answer — especially in Part 1.'],
        ['Synonyms, not echoes', 'The question uses different words from the audio. “Inexpensive” in the question may be “didn’t cost much” in the recording.'],
        ['Don’t get stuck', 'If you miss an answer, let it go immediately and listen for the next one. Questions follow the order of the recording.'],
        ['Spelling & word limits', 'Misspelt answers score zero. “ONE WORD AND/OR A NUMBER” means 2 words is wrong. Practise spelling days, months, common names and plurals.'],
        ['Part 4', 'It is one speaker with no break. Use the headings on the notes as signposts to follow where you are.'],
        ['Train your ear', 'Listen daily to podcasts or lectures in British, Australian and North American accents; shadow (repeat aloud) a few sentences each day.'],
      ],
    },
    {
      id: 'reading', title: 'Reading strategies', icon: '📖',
      items: [
        ['Time budget', '20 minutes per passage, and the third passage is the hardest — don’t spend 30 minutes on passage 1. Answers are not given extra time to transfer.'],
        ['Skim first (2–3 min)', 'Read the title, first sentence of each paragraph and the last paragraph to build a mental map. Then go to the questions.'],
        ['Scan for anchors', 'Find names, numbers, dates and capitalised words from the question in the text — the answer is usually nearby.'],
        ['True / False / Not Given', 'TRUE = the text says the same thing. FALSE = the text says the opposite. NOT GIVEN = the text says nothing about it. Never use your own knowledge. Watch for qualifiers: all, some, always, only, most.'],
        ['Yes / No / Not Given', 'Same logic, but about the WRITER’S opinion rather than facts.'],
        ['Matching headings', 'Do this first if it appears — it gives you the structure of the passage. The heading matches the MAIN idea of the whole paragraph, not one detail. Cross out headings used in examples.'],
        ['Completion questions', 'Answers usually come in text order. Check grammar: the gap may need a plural noun or an adjective. Copy spelling exactly from the text.'],
        ['Matching information', 'These are not in order and the information may be a small detail. Leave them until after other question types for the same passage.'],
        ['Never leave blanks', 'There is no penalty for wrong answers. Always guess.'],
      ],
    },
    {
      id: 'writing', title: 'Writing strategies', icon: '✍️',
      items: [
        ['Timing', 'Task 1: 20 min (150+ words). Task 2: 40 min (250+ words). Many strong candidates do Task 2 first.'],
        ['Plan for 5 minutes', 'Decide your position, two main ideas, and one example for each before writing. Planned essays score higher on coherence and task response.'],
        ['Answer the actual question', 'Underline every part of the question. A “discuss both views and give your opinion” essay without your opinion cannot get above Band 5 for Task Response.'],
        ['One main idea per paragraph', 'Topic sentence → explanation → example → link back. Four or five paragraphs is ideal.'],
        ['Task 1 overview', 'Always include an overview of the main trends. It is the single most common reason for low Task 1 scores.'],
        ['Natural linking', 'Use a range of linkers, but don’t start every sentence with one. Referencing (this, these, such, which) is as important as “moreover”.'],
        ['Vocabulary precision over show', 'Use less common words only when you know their collocations. “Make a crucial role” is worse than “play an important role”.'],
        ['Grammar range with control', 'Mix simple, compound and complex sentences (relative clauses, conditionals, passives). Band 7 needs frequent error-free sentences.'],
        ['Leave 3 minutes to check', 'Look for your personal error patterns: articles, plurals, subject–verb agreement, spelling.'],
        ['Avoid', 'Memorised templates that don’t fit, informal words (kids, stuff, a lot of), contractions (don’t), bullet points, and writing under the word count.'],
      ],
    },
    {
      id: 'speaking', title: 'Speaking strategies', icon: '🗣️',
      items: [
        ['Part 1 (4–5 min)', 'Answer + reason + example, about 2–3 sentences. Don’t give one-word answers, but don’t make speeches either.'],
        ['Part 2 (3–4 min)', 'Use the full minute to note key words (not sentences) for each bullet. Speak for the full 2 minutes: a story with past details works best.'],
        ['Part 3 (4–5 min)', 'Abstract and general: give your view, explain why, compare (past vs present, young vs old), give an example, and consider the other side.'],
        ['Fluency beats perfection', 'Keep going after small mistakes. Use natural fillers (“That’s an interesting question…”) instead of silence or “ummm”.'],
        ['Don’t memorise answers', 'Examiners are trained to spot memorised language and it can lower your score. Prepare ideas and vocabulary, not scripts.'],
        ['Pronunciation', 'Clarity, word stress and sentence stress matter more than accent. Record yourself and listen back every week.'],
        ['Ask if you don’t understand', '“Could you repeat the question, please?” is fine in every part.'],
      ],
    },
    {
      id: 'mistakes', title: 'Most common score killers', icon: '⚠️',
      items: [
        ['Exceeding word limits', '“NO MORE THAN TWO WORDS” — three words is wrong even if the meaning is right.'],
        ['Writing under length', 'Under 250 words in Task 2 or 150 in Task 1 is penalised in Task Response.'],
        ['Copying the question', 'Copied words from the prompt are not counted towards your word total.'],
        ['Off-topic essays', 'Writing about “technology” when the question is about “technology in schools” limits Task Response.'],
        ['Running out of time in Reading', 'Usually caused by over-reading the passage. Read the questions first and look for specific information.'],
        ['Very short Speaking answers', 'Examiners can only rate the language you produce.'],
      ],
    },
    {
      id: 'testday', title: 'Test-day checklist', icon: '✅',
      items: [
        ['The day before', 'Light review only. Prepare ID (the same one used for registration), check your test time and route, sleep 7–9 hours.'],
        ['Morning', 'Eat a proper breakfast, bring water, arrive early. Do a 10-minute English warm-up: read an article aloud, listen to a podcast.'],
        ['Listening', 'Use pauses to read ahead. On paper: write in CAPITALS to avoid case/handwriting issues.'],
        ['Reading', 'Strict 20-minute rule per passage. Guess every unanswered question before time ends.'],
        ['Writing', 'Plan Task 2 for 5 minutes. Count words roughly (lines × average words per line on paper).'],
        ['Speaking', 'Treat it as a conversation. Smile, keep eye contact, extend answers. It’s fine to correct yourself once.'],
        ['After', 'If one skill is within half a band of your target, consider One Skill Retake (where available) instead of re-sitting all four.'],
      ],
    },
  ];
})();
