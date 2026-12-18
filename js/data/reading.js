/* Reading passages — original texts written for this app, modelled on IELTS format */
(function () {
  const App = window.App;
  const H = (v, t) => ({ v, t });
  App.data.reading = [
    {
      id: 'ac1', type: 'academic', title: 'The Hidden Value of Urban Trees', time: 20, level: 'Medium',
      paragraphs: [
        ['A', 'For most of the twentieth century, city planners regarded trees as little more than decoration. They were planted along avenues to soften the appearance of concrete and removed without much debate when roads needed widening. In recent decades, however, a growing body of research has forced a reassessment. Scientists now describe urban trees as ‘green infrastructure’, a term that places them in the same category as drains, power lines and roads – systems that deliver measurable services to the people who live around them.'],
        ['B', 'The most immediate of these services is cooling. Paved surfaces and buildings absorb heat during the day and release it slowly at night, which is why city centres are often several degrees warmer than the surrounding countryside, a phenomenon known as the urban heat island. Trees counter this effect in two ways. Their canopies block direct sunlight from reaching the ground, and they release water vapour through their leaves, a process that draws heat from the surrounding air. A study conducted in the Australian city of Melbourne found that streets with continuous tree cover were up to 6°C cooler at pavement level on summer afternoons than comparable streets with no trees.'],
        ['C', 'Trees also play a part in managing water. When heavy rain falls on hard surfaces, it runs quickly into drains, which can overflow and cause flooding. A mature tree can intercept a significant proportion of the rain that falls on it, holding water on its leaves and bark until it evaporates, while its roots create channels that help water soak into the soil. Engineers in several European cities have begun to include tree planting in flood-prevention schemes, sometimes at a fraction of the cost of enlarging underground pipes.'],
        ['D', 'The benefits are not only physical. Researchers in public health have reported links between access to green space and lower rates of stress and depression, and one frequently cited hospital study from the 1980s found that surgical patients whose windows overlooked trees recovered more quickly and requested fewer painkillers than those who faced a brick wall. Critics point out that such studies show association rather than cause: wealthier neighbourhoods tend to have more trees, and wealth itself is linked to better health. Nonetheless, more recent experiments, in which volunteers walked through either leafy or treeless streets, have produced similar results.'],
        ['E', 'Putting a monetary value on these services has become an important strategy for those who wish to protect urban trees. Software tools now allow councils to estimate how much carbon a city’s trees store, how much pollution they remove and how much they save in energy bills. In one American city, the annual value of these services was calculated at several million dollars, a figure that helped persuade local politicians to increase the budget for tree maintenance. Some ecologists are uneasy about this approach, arguing that it reduces nature to a balance sheet and ignores benefits that are difficult to measure, such as beauty or a sense of place.'],
        ['F', 'Despite growing recognition of their value, urban trees face serious threats. Many cities planted only one or two species in the past, leaving their tree populations vulnerable when a single disease arrives. Dutch elm disease, for example, killed millions of trees across Europe and North America in the twentieth century. Today, planners are encouraged to follow a rule of thumb that no single species should make up more than ten per cent of a city’s trees. Equally important is the problem of age: a newly planted sapling provides only a small fraction of the benefits of a mature tree, so protecting existing large trees is considered far more effective than planting new ones.'],
      ],
      groups: [
        {
          type: 'heading', instructions: 'Questions 1–6: Choose the correct heading for each paragraph from the list of headings. There are more headings than paragraphs.',
          options: [H('i', 'A change in how trees are viewed'), H('ii', 'Lowering city temperatures'), H('iii', 'Dangers of limited variety and age'), H('iv', 'Reducing the risk of flooding'), H('v', 'Possible effects on health'), H('vi', 'Why city trees are disappearing faster than ever'), H('vii', 'Calculating what trees are worth'), H('viii', 'How trees produce oxygen')],
          questions: [
            { q: 'Paragraph A', a: 'i', exp: '“city planners regarded trees as little more than decoration… forced a reassessment” = a change in how they are viewed.' },
            { q: 'Paragraph B', a: 'ii', exp: 'The whole paragraph is about cooling and the urban heat island.' },
            { q: 'Paragraph C', a: 'iv', exp: '“managing water… drains can overflow and cause flooding… flood-prevention schemes”.' },
            { q: 'Paragraph D', a: 'v', exp: 'Stress, depression, recovery after surgery = health. “Possible” fits because critics question cause.' },
            { q: 'Paragraph E', a: 'vii', exp: '“Putting a monetary value” = calculating what trees are worth.' },
            { q: 'Paragraph F', a: 'iii', exp: 'One or two species (limited variety) and the problem of age. Heading vi is a trap: the paragraph never says trees are disappearing faster.' },
          ],
        },
        {
          type: 'tfng', instructions: 'Questions 7–12: Do the following statements agree with the information in the passage? Write TRUE, FALSE or NOT GIVEN.',
          questions: [
            { q: 'Twentieth-century planners were reluctant to remove trees when roads were widened.', a: 'FALSE', exp: 'Trees were “removed without much debate” – the opposite of reluctant.' },
            { q: 'The urban heat island effect is stronger at night than during the day.', a: 'NOT GIVEN', exp: 'Heat is released at night, but the passage never compares the strength of the effect by day and night.' },
            { q: 'In Melbourne, some streets with trees were found to be as much as 6°C cooler than streets without trees.', a: 'TRUE', exp: '“up to 6°C cooler at pavement level” = as much as 6°C.' },
            { q: 'Planting trees can sometimes prevent floods more cheaply than enlarging pipes.', a: 'TRUE', exp: '“sometimes at a fraction of the cost of enlarging underground pipes”.' },
            { q: 'The 1980s hospital study has since been proven to be inaccurate.', a: 'NOT GIVEN', exp: 'Critics say such studies show association not cause; nobody says this study was proven inaccurate.' },
            { q: 'All ecologists support giving trees a financial value.', a: 'FALSE', exp: '“Some ecologists are uneasy about this approach”, so not all support it.' },
          ],
        },
        {
          type: 'completion', instructions: 'Questions 13–15: Complete the sentences. Choose ONE WORD ONLY from the passage for each answer.',
          questions: [
            { q: 'Trees cool the air partly by releasing water ______ through their leaves.', a: ['vapour', 'vapor'], exp: 'Paragraph B: “they release water vapour through their leaves”.' },
            { q: 'Planners are advised that no single species should make up more than ten per cent of a city’s ______.', a: ['trees'], exp: 'Paragraph F.' },
            { q: 'A newly planted ______ gives only a small fraction of the benefits of a mature tree.', a: ['sapling'], exp: 'Paragraph F: “a newly planted sapling”. Watch spelling — a misspelt answer scores zero.' },
          ],
        },
      ],
    },
    {
      id: 'ac2', type: 'academic', title: 'Farming Upwards: The Promise and Problems of Vertical Agriculture', time: 20, level: 'Medium',
      paragraphs: [
        ['1', 'Vertical farms grow crops in stacked layers inside buildings, lit by LED lamps rather than the sun. Most use hydroponics, a method in which plant roots sit in nutrient-rich water instead of soil. Supporters argue that such farms can be built inside or next to cities, so that food travels a few kilometres rather than hundreds, and that harvests can continue all year round regardless of the weather. Since around 2015, investors have poured billions of dollars into companies building these facilities in North America, Europe and Asia.'],
        ['2', 'The advantages are real. Because conditions are controlled, vertical farms need no pesticides, and because water is recirculated rather than lost to the ground, they can use up to 95 per cent less water than field agriculture. Yields per square metre of floor area are many times higher than in open fields, partly because crops can be grown on ten or more levels and partly because harvests are continuous rather than seasonal.'],
        ['3', 'Yet the industry has struggled. Several of the best-funded companies have gone bankrupt in recent years. The central problem is energy. In a field, sunlight is free; indoors, every particle of light must be produced by electricity. Lighting and climate control can account for more than half of a vertical farm’s operating costs, and when energy prices rose sharply, many businesses could no longer make a profit.'],
        ['4', 'The range of suitable crops is also narrow. Leafy greens such as lettuce, and herbs such as basil, are ideal because they grow quickly, take up little space and are almost entirely edible. Staple crops such as wheat and rice, by contrast, take months to mature and produce relatively little food per plant, so growing them indoors would be extremely costly. One researcher calculated that bread made from vertically farmed wheat would cost many times the price of an ordinary loaf.'],
        ['5', 'The environmental case depends heavily on where the electricity comes from. A farm powered by coal may be responsible for more greenhouse gas per kilogram of lettuce than lettuce grown in a field and transported across a continent. Where renewable energy is plentiful, as in parts of Scandinavia, the balance looks far more favourable, and some new farms are deliberately being built beside wind farms or data centres so that they can make use of waste heat.'],
        ['6', 'In my view, vertical farming will never replace conventional agriculture, and claims that it will ‘feed the world’ have done the industry more harm than good. It may, however, become a valuable specialist sector, supplying fresh greens to cities in harsh climates – desert regions or the far north – where importing fresh produce is expensive. The lesson of the past decade is that the technology works; what remains uncertain is whether the economics ever will.'],
      ],
      groups: [
        {
          type: 'mcq', instructions: 'Questions 1–4: Choose the correct letter, A, B, C or D.',
          questions: [
            { q: 'According to paragraph 1, supporters of vertical farming claim that it', options: [H('A', 'uses less electricity than traditional farms.'), H('B', 'reduces the distance food has to travel.'), H('C', 'is cheaper to build than greenhouses.'), H('D', 'can grow every type of crop.')], a: 'B', exp: '“food travels a few kilometres rather than hundreds”.' },
            { q: 'Vertical farms have high yields per square metre mainly because', options: [H('A', 'crops are grown on many levels and harvested continuously.'), H('B', 'they use special fertilisers.'), H('C', 'they use genetically modified seeds.'), H('D', 'the soil is enriched with nutrients.')], a: 'A', exp: 'Paragraph 2: “ten or more levels… harvests are continuous”. D is wrong – hydroponics uses water, not soil.' },
            { q: 'What has caused many vertical farming companies to fail?', options: [H('A', 'A lack of interest from investors'), H('B', 'The high cost of energy'), H('C', 'Shortages of water'), H('D', 'Consumers’ distrust of hydroponic food')], a: 'B', exp: '“The central problem is energy.” Investors actually poured in billions (A is wrong).' },
            { q: 'Leafy greens are well suited to vertical farms because they', options: [H('A', 'need very little light.'), H('B', 'grow fast and nearly all of the plant can be eaten.'), H('C', 'sell for a high price.'), H('D', 'do not need water.')], a: 'B', exp: '“grow quickly… almost entirely edible”.' },
          ],
        },
        {
          type: 'ynng', instructions: 'Questions 5–8: Do the following statements agree with the views of the writer? Write YES, NO or NOT GIVEN.',
          questions: [
            { q: 'Vertical farming will eventually take the place of traditional agriculture.', a: 'NO', exp: '“vertical farming will never replace conventional agriculture”.' },
            { q: 'Exaggerated claims have damaged the reputation of vertical farming.', a: 'YES', exp: '“claims that it will ‘feed the world’ have done the industry more harm than good”.' },
            { q: 'Governments should give financial support to vertical farms.', a: 'NOT GIVEN', exp: 'Government support is never mentioned.' },
            { q: 'It has been proven that vertical farming technology functions effectively.', a: 'YES', exp: '“the technology works”.' },
          ],
        },
        {
          type: 'completion', instructions: 'Questions 9–12: Complete the summary. Choose NO MORE THAN TWO WORDS from the passage for each answer.',
          questions: [
            { q: 'Indoors, plants are usually grown using a method called ______.', a: ['hydroponics'], exp: 'Paragraph 1.' },
            { q: 'Water use can be up to 95 per cent lower because the water is ______.', a: ['recirculated'], exp: 'Paragraph 2: “water is recirculated”.' },
            { q: 'A farm that relies on ______ for its power may produce more greenhouse gas than imported lettuce.', a: ['coal'], exp: 'Paragraph 5.' },
            { q: 'Some new farms are built next to data centres in order to use their ______.', a: ['waste heat'], exp: 'Paragraph 5: “make use of waste heat”.' },
          ],
        },
      ],
    },
    {
      id: 'ac3', type: 'academic', title: 'Sleeping On It: Memory and the Sleeping Brain', time: 20, level: 'Harder',
      paragraphs: [
        ['A', 'The advice to ‘sleep on’ a problem is found in many languages, and research now suggests it has a sound biological basis. For much of the twentieth century, sleep was regarded mainly as a period of rest in which the brain was largely inactive. The invention of the electroencephalogram (EEG), which records electrical activity through sensors placed on the scalp, overturned this view by revealing that the sleeping brain passes through distinct stages, some of them almost as active as waking.'],
        ['B', 'Of particular interest to memory researchers is slow-wave sleep, the deepest stage, which dominates the first half of the night. During this stage, a structure called the hippocampus, which temporarily stores new experiences, appears to ‘replay’ them. Experiments on rats showed that patterns of nerve-cell activity recorded while the animals ran through a maze were repeated, in compressed form, while they slept afterwards. This replay is thought to help transfer memories to the cortex, where they can be stored for the long term.'],
        ['C', 'Rapid eye movement (REM) sleep, which becomes longer towards morning, seems to serve a different purpose. In one well-known experiment, volunteers were given a mathematical task that contained a hidden shortcut. Those who slept for eight hours before returning to the task were more than twice as likely to discover the shortcut as those who stayed awake for the same period. Researchers suggest that REM sleep allows the brain to form unexpected connections between pieces of information, which may explain why creative insights sometimes arrive on waking.'],
        ['D', 'The practical consequences for students are significant. Studies consistently show that learners who stay up all night before an examination perform worse than those who sleep normally, even if they spend those extra hours revising. In one study, participants deprived of a night’s sleep showed a 40 per cent reduction in their ability to form new memories the following day. Short naps can also help: a nap of around 60 to 90 minutes that includes both slow-wave and REM sleep has been found to improve performance on some learning tasks almost as much as a full night.'],
        ['E', 'Not all questions have been answered. It is still unclear why some kinds of memory, such as learning a physical skill like playing the piano, appear to depend on lighter stages of sleep, and researchers disagree about how much the timing of sleep matters compared with its total amount. What is no longer in doubt, however, is that sleep is not wasted time but an active and essential part of learning.'],
      ],
      groups: [
        {
          type: 'tfng', instructions: 'Questions 1–5: Do the following statements agree with the information in the passage? Write TRUE, FALSE or NOT GIVEN.',
          questions: [
            { q: 'Before the EEG, it was widely believed that the brain did little during sleep.', a: 'TRUE', exp: 'Paragraph A: sleep was regarded as a period in which “the brain was largely inactive”.' },
            { q: 'Slow-wave sleep is most common in the early part of the night.', a: 'TRUE', exp: '“dominates the first half of the night”.' },
            { q: 'The rat experiments were carried out in European laboratories.', a: 'NOT GIVEN', exp: 'No location is mentioned.' },
            { q: 'Volunteers who stayed awake found the hidden shortcut more often than those who slept.', a: 'FALSE', exp: 'Sleepers were “more than twice as likely” to find it.' },
            { q: 'Researchers agree that the timing of sleep is more important than how long it lasts.', a: 'FALSE', exp: '“researchers disagree about how much the timing of sleep matters”.' },
          ],
        },
        {
          type: 'match', instructions: 'Questions 6–9: Which paragraph contains the following information? Write the correct letter, A–E. You may use any letter more than once.',
          options: [H('A', 'Paragraph A'), H('B', 'Paragraph B'), H('C', 'Paragraph C'), H('D', 'Paragraph D'), H('E', 'Paragraph E')],
          questions: [
            { q: 'a description of how a piece of equipment changed scientific opinion', a: 'A', exp: 'The EEG “overturned this view”.' },
            { q: 'advice about the length of a useful daytime sleep', a: 'D', exp: '“a nap of around 60 to 90 minutes”.' },
            { q: 'an example of memories being repeated in an animal', a: 'B', exp: 'Rats’ maze activity was “repeated… while they slept”.' },
            { q: 'a reference to a type of learning that is not fully understood', a: 'E', exp: 'Physical skills like playing the piano – “It is still unclear why”.' },
          ],
        },
        {
          type: 'short', instructions: 'Questions 10–12: Answer the questions. Choose NO MORE THAN THREE WORDS AND/OR A NUMBER from the passage.',
          questions: [
            { q: 'Which part of the brain temporarily stores new experiences?', a: ['hippocampus', 'the hippocampus'], exp: 'Paragraph B.' },
            { q: 'Where are memories moved to for long-term storage?', a: ['cortex', 'the cortex'], exp: 'Paragraph B.' },
            { q: 'By what percentage did sleep-deprived participants’ ability to form new memories fall?', a: ['40', '40%', '40 per cent', '40 percent', 'forty per cent', 'forty percent'], exp: 'Paragraph D: “a 40 per cent reduction”.' },
          ],
        },
      ],
    },
    {
      id: 'gt1', type: 'general', title: 'Harbourside Leisure Centre — Membership Options', time: 15, level: 'Section 1',
      paragraphs: [
        ['', 'Welcome to Harbourside Leisure Centre. We offer three types of membership to suit every lifestyle.'],
        ['Off-Peak — £24 per month', 'Use of the gym and swimming pool between 9 a.m. and 4 p.m. on weekdays, and all day at weekends. Classes are not included but can be booked for £5 each.'],
        ['Standard — £36 per month', 'Unlimited use of the gym and pool during all opening hours, plus up to four classes per month free of charge. Additional classes cost £3 each.'],
        ['Premium — £49 per month', 'Everything in Standard, plus unlimited classes, access to the sauna and steam room, and two free guest passes each month. Premium members may book classes up to 14 days in advance, compared with 7 days for other members.'],
        ['Joining', 'There is a one-off joining fee of £20, which is waived for students with a valid student card and for anyone joining during January. All new members receive a free induction session with a trainer, which must be completed before using the gym equipment.'],
        ['Opening hours', 'Monday–Friday 6 a.m.–10 p.m.; Saturday–Sunday 8 a.m.–8 p.m. The pool closes 30 minutes before the centre.'],
        ['Cancelling and freezing', 'Membership can be cancelled at any time with one month’s notice, given in writing at reception or by email. Members who wish to take a break, for example because of injury or travel, may freeze their membership for up to three months per year at a cost of £5 per month.'],
      ],
      groups: [
        {
          type: 'tfng', instructions: 'Questions 1–6: Do the following statements agree with the information in the text? Write TRUE, FALSE or NOT GIVEN.',
          questions: [
            { q: 'Off-Peak members can use the pool on Saturday evenings.', a: 'TRUE', exp: 'Off-Peak includes “all day at weekends”.' },
            { q: 'Standard members have to pay for every class they attend.', a: 'FALSE', exp: 'Four classes per month are free.' },
            { q: 'Premium members can bring a guest free of charge twice a month.', a: 'TRUE', exp: '“two free guest passes each month”.' },
            { q: 'Students with a valid card do not pay the joining fee.', a: 'TRUE', exp: 'The fee “is waived for students with a valid student card”.' },
            { q: 'The centre is planning to open for longer hours next year.', a: 'NOT GIVEN', exp: 'No plans are mentioned.' },
            { q: 'Members pay nothing while their membership is frozen.', a: 'FALSE', exp: 'Freezing costs £5 per month.' },
          ],
        },
        {
          type: 'completion', instructions: 'Questions 7–10: Complete the sentences. Write NO MORE THAN TWO WORDS AND/OR A NUMBER.',
          questions: [
            { q: 'Premium members can book classes up to ______ days ahead.', a: ['14', 'fourteen'], exp: '“up to 14 days in advance”.' },
            { q: 'Before using gym equipment, new members must complete an ______.', a: ['induction', 'induction session'], exp: '“free induction session… must be completed before using the gym equipment”.' },
            { q: 'On weekdays the pool closes at ______.', a: ['9.30', '9:30', '9.30pm', '9:30pm', '9.30 pm', '9:30 pm', '21:30', '21.30'], exp: 'Centre closes 10 p.m.; the pool closes 30 minutes earlier = 9.30 p.m.' },
            { q: 'To cancel, members must give one month’s ______.', a: ['notice'], exp: '“with one month’s notice”.' },
          ],
        },
      ],
    },
    {
      id: 'gt2', type: 'general', title: 'Flexible Working: A Guide for Staff', time: 15, level: 'Section 2',
      paragraphs: [
        ['A — Who can apply', 'All employees who have worked for the company for at least 26 weeks may make one flexible working request in any 12-month period. Requests can cover changes to the number of hours you work, the times you work, or your place of work – for example, working from home on some days.'],
        ['B — How to apply', 'Complete form FW1, which is available on the staff intranet, and send it to your line manager. Explain the change you would like, the date you would like it to start, and how you think it might affect your team. It is a good idea to suggest how any problems could be dealt with.'],
        ['C — What happens next', 'Your manager will arrange a meeting with you within 28 days of receiving your form. You may bring a colleague to this meeting if you wish. A written decision will normally be sent to you within two weeks of the meeting.'],
        ['D — Possible outcomes', 'Requests may be accepted in full, accepted with changes, or offered on a trial basis, usually for three months. A request can only be refused for a genuine business reason – for example, if the change would reduce the quality of work or if it would be impossible to reorganise work among other staff.'],
        ['E — Appeals', 'If your request is refused, you may appeal within 14 days by writing to the Human Resources department. Your appeal will be heard by a manager who was not involved in the original decision.'],
      ],
      groups: [
        {
          type: 'match', instructions: 'Questions 1–5: Which section, A–E, contains the following information?',
          options: [H('A', 'Section A'), H('B', 'Section B'), H('C', 'Section C'), H('D', 'Section D'), H('E', 'Section E')],
          questions: [
            { q: 'what to do if you disagree with the decision', a: 'E', exp: 'Appeals.' },
            { q: 'how long the company may take to reply after the meeting', a: 'C', exp: '“within two weeks of the meeting”.' },
            { q: 'the minimum length of time you must have worked for the company', a: 'A', exp: '“at least 26 weeks”.' },
            { q: 'reasons why a request might be turned down', a: 'D', exp: '“can only be refused for a genuine business reason – for example…”.' },
            { q: 'where to find the application form', a: 'B', exp: '“available on the staff intranet”.' },
          ],
        },
        {
          type: 'short', instructions: 'Questions 6–9: Answer the questions. Write NO MORE THAN THREE WORDS AND/OR A NUMBER.',
          questions: [
            { q: 'How many requests can an employee make in a 12-month period?', a: ['one', '1'], exp: 'Section A.' },
            { q: 'Who should the completed form be sent to?', a: ['line manager', 'your line manager', 'the line manager'], exp: 'Section B.' },
            { q: 'How long does a trial period usually last?', a: ['three months', '3 months'], exp: 'Section D.' },
            { q: 'Who may go with the employee to the meeting?', a: ['a colleague', 'colleague'], exp: 'Section C.' },
          ],
        },
      ],
    },
  ];
})();
