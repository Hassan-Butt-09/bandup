/* Writing prompts, structures, model answers and descriptor guide (original content) */
(function () {
  const App = window.App;
  App.data.writing = {
    task1Academic: [
      {
        id: 'a1', kind: 'line', title: 'Household internet access',
        prompt: 'The graph below shows the percentage of households with internet access in three countries between 2000 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
        chart: { type: 'line', unit: '%', max: 100, categories: ['2000', '2005', '2010', '2015', '2020'], series: [{ name: 'Country A', values: [20, 45, 70, 85, 93] }, { name: 'Country B', values: [8, 20, 42, 66, 88] }, { name: 'Country C', values: [2, 6, 15, 38, 71] }] },
        model: `The line graph compares the proportion of homes with internet access in three countries over a twenty-year period from 2000.

Overall, access rose dramatically in all three nations, and although Country A remained the most connected throughout, the gap between the countries narrowed considerably by 2020.

In 2000, one in five households in Country A had internet access, compared with only 8% in Country B and a mere 2% in Country C. Country A then saw the steepest early growth, with the figure more than tripling to 70% by 2010. After this point, its growth slowed, and the figure levelled off at 93% in 2020.

Country B followed a similar but slightly delayed pattern. Its figure climbed steadily to 42% in 2010 and then increased more sharply, reaching 88% by the end of the period, just five percentage points below Country A.

Country C started from the lowest base and grew only slowly in the first decade, to 15% in 2010. However, it experienced the most rapid expansion in the final ten years, soaring to 71% in 2020, although it still lagged behind the other two countries.`,
      },
      {
        id: 'a2', kind: 'bar', title: 'Leisure time by age group',
        prompt: 'The chart below shows the average number of hours per week that people in four age groups in one country spent on three leisure activities. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
        chart: { type: 'bar', unit: 'hours', max: 24, categories: ['16–24', '25–44', '45–64', '65+'], series: [{ name: 'Social media', values: [14, 9, 5, 2] }, { name: 'Television', values: [8, 10, 14, 21] }, { name: 'Sport / exercise', values: [6, 5, 4, 3] }] },
      },
      {
        id: 'a3', kind: 'table', title: 'Water use by sector',
        prompt: 'The table below shows how water was used in four regions in 2020, as a percentage of total water use. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
        chart: { type: 'table', columns: ['Region', 'Agriculture', 'Industry', 'Domestic'], rows: [['North', '72%', '18%', '10%'], ['South', '85%', '6%', '9%'], ['East', '38%', '47%', '15%'], ['West', '45%', '30%', '25%']] },
      },
    ],
    task1General: [
      {
        id: 'g1', kind: 'formal', title: 'Faulty appliance — complaint',
        prompt: 'You recently bought a washing machine from a local shop, but it has stopped working.\n\nWrite a letter to the shop manager. In your letter:\n• give details of your purchase\n• describe the problem\n• say what you would like the shop to do',
        bullets: [['bought', 'purchase', 'purchased', 'receipt', 'model'], ['stopped', 'problem', 'fault', 'broken', 'noise', 'leak', 'working'], ['refund', 'replace', 'replacement', 'repair', 'exchange']],
        model: `Dear Sir or Madam,

I am writing to complain about a washing machine that I purchased from your Bridge Street branch on 3 March. It was a Velto 800 model, which cost £420, and I have kept the receipt.

For the first two weeks the machine worked perfectly. However, last Saturday it stopped in the middle of a wash cycle and has not worked since. The display now shows an error code, and the door remains locked with wet clothes inside. I have followed every instruction in the manual, including switching the machine off for an hour, but nothing has helped.

As the machine is less than a month old and still under guarantee, I would be grateful if you could arrange for it to be collected and replaced with a new one as soon as possible. If a replacement is not available, I would expect a full refund. I am at home every weekday after 4 p.m., and you can contact me on 07700 900123.

I look forward to hearing from you.

Yours faithfully,
Ana Torres`,
      },
      {
        id: 'g2', kind: 'semi-formal', title: 'Time off for a course',
        prompt: 'You would like to take a two-week course to improve your work skills, but you need time off work to do it.\n\nWrite a letter to your manager. In your letter:\n• explain what the course is\n• say why you want to do it\n• explain how your work will be covered while you are away',
        bullets: [['course', 'training', 'programme', 'program'], ['because', 'improve', 'benefit', 'skills', 'help'], ['cover', 'colleague', 'while', 'away', 'arrange', 'handover']],
      },
      {
        id: 'g3', kind: 'informal', title: 'A friend visiting your city',
        prompt: 'A friend from another country is coming to visit your city for a few days.\n\nWrite a letter to your friend. In your letter:\n• suggest some places to visit\n• give advice about travelling around the city\n• offer to meet them during their stay',
        bullets: [['visit', 'museum', 'park', 'market', 'place', 'beach', 'see'], ['bus', 'metro', 'train', 'taxi', 'walk', 'travel', 'ticket', 'transport'], ['meet', 'dinner', 'show you', 'free', 'pick you up']],
      },
    ],
    task2: [
      { id: 't1', type: 'opinion', prompt: 'Some people believe that university education should be free for all students. To what extent do you agree or disagree?', model: true },
      { id: 't2', type: 'opinion', prompt: 'Online learning will soon replace traditional classroom teaching. To what extent do you agree or disagree?' },
      { id: 't3', type: 'discussion', prompt: 'Some people think governments should invest in public transport, while others believe that building more roads is the better solution to traffic problems. Discuss both views and give your own opinion.' },
      { id: 't4', type: 'discussion', prompt: 'Some people say that children should start formal education at a very early age, while others think they should not begin school until they are at least seven. Discuss both views and give your own opinion.' },
      { id: 't5', type: 'problem', prompt: 'In many cities around the world, the cost of housing is rising rapidly. What are the causes of this problem, and what measures could be taken to solve it?' },
      { id: 't6', type: 'problem', prompt: 'Obesity rates among children are increasing in many countries. Why is this happening, and what can be done to address the problem?' },
      { id: 't7', type: 'advdis', prompt: 'More and more people are working from home rather than in an office. Do the advantages of this development outweigh the disadvantages?', model: true },
      { id: 't8', type: 'advdis', prompt: 'Many tourists now choose to travel to remote natural areas. What are the advantages and disadvantages of this trend?' },
      { id: 't9', type: 'twopart', prompt: 'Many people today spend a large part of their free time on social media. Why is this? Is this a positive or negative development?' },
      { id: 't10', type: 'twopart', prompt: 'Fewer people are buying printed newspapers than in the past. Why is this happening, and what are the consequences of this change?' },
    ],
    structures: {
      opinion: ['Intro: paraphrase the question + clear position (e.g. “I largely agree…”).', 'Body 1: main reason for your view + explanation + specific example.', 'Body 2: second reason (or concede the other side, then show why your view is stronger).', 'Conclusion: restate your position in new words; no new ideas.'],
      discussion: ['Intro: paraphrase both views + state which you favour.', 'Body 1: explain view A fairly (why people hold it) + example.', 'Body 2: explain view B + example, and make clear this is (or is not) your view.', 'Conclusion: summarise both and restate your opinion.'],
      problem: ['Intro: paraphrase the issue + preview causes and solutions.', 'Body 1: 2 causes, each explained with a consequence or example.', 'Body 2: 2 solutions that match the causes; say who should act and how.', 'Conclusion: summarise; optionally say which solution is most effective.'],
      advdis: ['Intro: paraphrase + if asked “outweigh?”, give your answer immediately.', 'Body 1: advantages (2 developed points).', 'Body 2: disadvantages (2 developed points).', 'Conclusion: weigh them and state your judgement clearly.'],
      twopart: ['Intro: paraphrase + brief answer to BOTH questions.', 'Body 1: answer question 1 fully (reasons + examples).', 'Body 2: answer question 2 fully (your view + justification).', 'Conclusion: summarise both answers.'],
    },
    models: {
      t1: `It is often argued that higher education should be provided free of charge to every student. While I accept that this policy would bring important benefits, I believe that universal free tuition is neither affordable nor the fairest way to widen access, so I largely disagree.

Supporters of free university education rightly point out that tuition fees can discourage talented young people from poorer families. A student who knows that a degree will leave them with debts equal to several years’ salary may decide not to apply at all, and society loses the doctor or engineer that person might have become. Countries such as Germany, which charge little or nothing, also argue that graduates repay the investment through higher taxes over their working lives.

However, making university completely free for everyone has serious drawbacks. Firstly, it is extremely expensive, and the money must come either from higher taxes or from cuts to other services, such as primary schools, which arguably do more to reduce inequality. Secondly, the main beneficiaries of free tuition are often students from wealthy backgrounds, who were always likely to attend university. In effect, a cleaner or shop assistant who never studied would help to pay for the education of a future lawyer.

A fairer alternative is a targeted system, in which students from low-income households receive generous grants, while others repay their fees only once their earnings pass a certain level. This removes the financial barrier for those who need help most without placing an unreasonable burden on the public purse.

In conclusion, although free higher education has an obvious appeal, I believe that support should be directed at those who genuinely need it rather than offered to all.`,
      t7: `In recent years, a growing number of employees have begun working from home instead of travelling to an office. In my view, although this trend has some genuine drawbacks, its benefits are considerably greater.

The most obvious advantage is the time and money saved by not commuting. A worker who previously spent ninety minutes a day on crowded trains can now use that time to rest, exercise or care for their family, which is likely to improve both well-being and productivity. Furthermore, remote working allows companies to recruit from a much wider area, so a skilled designer living in a small town no longer has to move to an expensive city to find a suitable job. There are environmental gains too, as fewer cars on the road means lower emissions.

Admittedly, working from home is not without its problems. Many people find it difficult to separate their professional and personal lives, and they may end up working longer hours than they did in the office. In addition, younger employees in particular can miss out on the informal learning that comes from sitting beside experienced colleagues, and some report feeling isolated. These problems are real, but they can largely be managed, for example through clear rules about working hours and regular days when teams meet in person.

In conclusion, while remote working can blur the boundaries between home and work and reduce face-to-face contact, the savings in time and money, the wider job opportunities and the environmental benefits outweigh these disadvantages, especially when companies adopt a sensible hybrid approach.`,
    },
    task1Tips: {
      academic: ['Paraphrase the prompt in your first sentence — never copy it.', 'Write a separate OVERVIEW (2 sentences) with the main trends/biggest differences, no numbers needed. Without an overview, Task Achievement is capped at 5.', 'Group the data logically (e.g. rising vs falling, highest vs lowest) — don’t describe every number.', 'Support each point with accurate figures and use comparisons (twice as much, slightly higher than).', 'No opinions, no reasons, no conclusion with new ideas. Aim for 160–190 words in 20 minutes.'],
      general: ['Identify the tone from who you are writing to: formal (unknown person), semi-formal (known, professional), informal (friend).', 'Open with the purpose of the letter in the first sentence or two.', 'Cover ALL THREE bullet points in separate paragraphs and extend each with details.', 'Use matching sign-offs: Dear Sir or Madam → Yours faithfully; Dear Mr Lee → Yours sincerely; Dear Sam → Best wishes / Take care.', 'Aim for 160–190 words in 20 minutes.'],
    },
    descriptors: {
      TR: { name: 'Task Response / Achievement', 5: 'Addresses the task only partly; position unclear or ideas undeveloped; may be under length.', 6: 'Addresses all parts, but some more fully than others; position present but conclusions may be unclear or repetitive.', 7: 'Addresses all parts; clear position throughout; main ideas extended and supported, though some may over-generalise.', 8: 'Sufficiently addresses all parts; well-developed response with relevant, extended and supported ideas.' },
      CC: { name: 'Coherence & Cohesion', 5: 'Some organisation but lacks overall progression; linking is inadequate, inaccurate or overused; paragraphing may be missing.', 6: 'Arranges information coherently with clear overall progression; uses linking devices but some are mechanical or faulty; paragraphing not always logical.', 7: 'Logically organised with clear progression; range of linking devices with some under/over-use; clear central topic in each paragraph.', 8: 'Sequences ideas logically; manages all aspects of cohesion well; uses paragraphing sufficiently and appropriately.' },
      LR: { name: 'Lexical Resource', 5: 'Limited range, minimally adequate; noticeable spelling/word-formation errors that may cause difficulty.', 6: 'Adequate range; attempts less common vocabulary with some inaccuracy; errors don’t impede communication.', 7: 'Sufficient range for flexibility and precision; less common items with awareness of style and collocation; occasional errors.', 8: 'Wide range used fluently and flexibly; skilful use of uncommon items; rare errors in word choice/spelling.' },
      GRA: { name: 'Grammatical Range & Accuracy', 5: 'Limited range; attempts complex sentences but they are less accurate than simple ones; frequent errors.', 6: 'Mix of simple and complex forms; some errors in grammar and punctuation, but they rarely reduce communication.', 7: 'Variety of complex structures; frequent error-free sentences; good control though a few errors persist.', 8: 'Wide range of structures; the majority of sentences are error-free; only very occasional errors.' },
    },
  };
})();
