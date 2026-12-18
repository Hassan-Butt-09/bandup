/* Content pack 2: more writing prompts, speaking topics, vocabulary and grammar (original) */
(function () {
  const App = window.App;
  const W = App.data.writing;

  /* ---------- Writing Task 1 (Academic) ---------- */
  W.task1Academic.push(
    {
      id: 'a4', kind: 'line', title: 'Energy sources for electricity',
      prompt: 'The graph below shows the percentage of electricity generated from coal, natural gas and renewable sources in one country between 1990 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      chart: { type: 'line', unit: '%', max: 70, categories: ['1990', '1995', '2000', '2005', '2010', '2015', '2020'], series: [{ name: 'Coal', values: [65, 60, 52, 45, 35, 20, 8] }, { name: 'Natural gas', values: [10, 18, 30, 38, 42, 40, 36] }, { name: 'Renewables', values: [3, 4, 5, 8, 14, 30, 48] }] },
    },
    {
      id: 'a5', kind: 'bar', title: 'Commuting methods',
      prompt: 'The chart below shows how workers in one city travelled to work in 2005 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      chart: { type: 'bar', unit: '% of workers', max: 50, categories: ['Car', 'Bus', 'Train', 'Bicycle', 'Walking', 'Work from home'], series: [{ name: '2005', values: [46, 20, 12, 4, 15, 3] }, { name: '2025', values: [31, 15, 17, 11, 12, 14] }] },
    },
    {
      id: 'a6', kind: 'table', title: 'Household spending',
      prompt: 'The table below shows the percentage of household income spent on five categories in three countries in 2024. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      chart: { type: 'table', columns: ['Category', 'Country X', 'Country Y', 'Country Z'], rows: [['Housing', '32%', '24%', '18%'], ['Food', '12%', '20%', '34%'], ['Transport', '14%', '16%', '10%'], ['Leisure', '11%', '9%', '4%'], ['Healthcare', '8%', '5%', '6%']] },
    },
  );

  /* ---------- Writing Task 1 (General Training) ---------- */
  W.task1General.push(
    {
      id: 'g4', kind: 'formal', title: 'Noise from building work',
      prompt: 'Construction work near your home has been causing a lot of noise.\n\nWrite a letter to the local council. In your letter:\n• describe the situation\n• explain how it is affecting you\n• say what you would like the council to do',
      bullets: [['construction', 'building', 'work', 'site', 'noise', 'drilling'], ['sleep', 'affect', 'children', 'concentrate', 'work from home', 'tired'], ['would like', 'request', 'limit', 'hours', 'investigate', 'ask']],
    },
    {
      id: 'g5', kind: 'semi-formal', title: 'Suggestion for your workplace',
      prompt: 'You have an idea that could improve your workplace.\n\nWrite a letter to your manager. In your letter:\n• describe your idea\n• explain how it would help the company\n• suggest how it could be introduced',
      bullets: [['idea', 'suggest', 'propose', 'introduce'], ['help', 'improve', 'save', 'benefit', 'productivity', 'staff'], ['start', 'trial', 'first', 'step', 'meeting', 'introduced']],
    },
    {
      id: 'g6', kind: 'informal', title: 'Thanking a friend',
      prompt: 'You recently stayed with a friend for a week while you were travelling.\n\nWrite a letter to your friend. In your letter:\n• thank them for their hospitality\n• describe what you enjoyed most about your stay\n• invite them to visit you',
      bullets: [['thank', 'grateful', 'kind'], ['enjoyed', 'loved', 'favourite', 'best', 'memorable'], ['invite', 'come', 'visit', 'stay with me', 'welcome']],
    },
  );

  /* ---------- Writing Task 2 ---------- */
  W.task2.push(
    { id: 't11', type: 'opinion', prompt: 'Governments should spend more money on protecting the environment than on space exploration. To what extent do you agree or disagree?' },
    { id: 't12', type: 'opinion', prompt: 'It is more important for schools to teach practical life skills, such as managing money, than academic subjects. To what extent do you agree or disagree?' },
    { id: 't13', type: 'opinion', prompt: 'Professional athletes and entertainers are paid far too much compared with workers such as nurses and teachers. To what extent do you agree or disagree?' },
    { id: 't14', type: 'discussion', prompt: 'Some people believe that the best way to reduce crime is to give longer prison sentences. Others think there are better ways to reduce crime. Discuss both views and give your own opinion.' },
    { id: 't15', type: 'discussion', prompt: 'Some people think that museums should be free for everyone, while others believe visitors should pay an entrance fee. Discuss both views and give your own opinion.' },
    { id: 't16', type: 'problem', prompt: 'In many countries, young people are finding it increasingly difficult to find their first job. What are the reasons for this, and what can be done to help them?' },
    { id: 't17', type: 'problem', prompt: 'Many people today do not get enough physical exercise. What are the causes of this, and what solutions can you suggest?' },
    { id: 't18', type: 'advdis', prompt: 'An increasing number of people are choosing to live alone. Do the advantages of this trend outweigh the disadvantages?' },
    { id: 't19', type: 'advdis', prompt: 'Many companies now use artificial intelligence to carry out tasks that were previously done by people. What are the advantages and disadvantages of this development?' },
    { id: 't20', type: 'twopart', prompt: 'In many countries, people are getting married and having children later in life than in the past. Why is this happening? Is it a positive or negative development?' },
    { id: 't21', type: 'twopart', prompt: 'Many people prefer to buy products online rather than in shops. What are the reasons for this? How will this affect town centres in the future?' },
    { id: 't22', type: 'twopart', prompt: 'Plastic waste is a growing problem in many parts of the world. Who should be responsible for reducing it: governments, companies or individuals? What measures would be most effective?' },
  );

  /* ---------- Speaking ---------- */
  const SPK = App.data.speaking;
  SPK.part1.push(
    { topic: 'Shopping', qs: ['Do you enjoy shopping?', 'Do you prefer shopping online or in shops?', 'What was the last thing you bought?', 'Are there any shops you visit often?'] },
    { topic: 'Transport', qs: ['How do you usually travel around your city?', 'Is public transport good where you live?', 'Do you like travelling by car?', 'How do you think transport will change in the future?'] },
    { topic: 'Holidays', qs: ['How do you usually spend your holidays?', 'Do you prefer relaxing or active holidays?', 'Where did you go on your last holiday?', 'Do you like to plan your holidays carefully?'] },
    { topic: 'Photographs', qs: ['Do you like taking photos?', 'What do you usually take photos of?', 'Do you prefer photos on your phone or printed photos?', 'Do you like being in photos?'] },
    { topic: 'Neighbours', qs: ['Do you know your neighbours well?', 'How often do you talk to them?', 'Have your neighbours ever helped you?', 'What makes a good neighbour?'] },
    { topic: 'Mornings', qs: ['Are you a morning person?', 'What do you usually do in the morning?', 'Do you eat breakfast every day?', 'Has your morning routine changed recently?'] },
    { topic: 'Art', qs: ['Do you like art?', 'Did you do art at school?', 'Have you ever been to an art gallery?', 'Is there any art in your home?'] },
    { topic: 'Clothes', qs: ['What kind of clothes do you like to wear?', 'Do you spend a lot of money on clothes?', 'Do you wear different clothes at weekends?', 'Have fashions changed much in your country?'] },
  );
  SPK.part2.push(
    { card: 'Describe a time when you were very busy.', points: ['when it was', 'what you had to do', 'how you managed your time', 'and explain how you felt during this time'], part3: ['Why are people busier today than in the past?', 'Is it good for children to have many activities after school?', 'How can people manage stress at work?', 'Do you think working hours will become shorter in the future?'] },
    { card: 'Describe a website or app that you use often.', points: ['what it is', 'how you found it', 'what you use it for', 'and explain why you like it'], part3: ['What are the advantages of shopping online?', 'Do people spend too much time on their phones?', 'How can parents protect children online?', 'Will people still visit libraries in the future?'] },
    { card: 'Describe a teacher who you remember well.', points: ['who the teacher was', 'what subject they taught', 'what they were like', 'and explain why you remember them'], part3: ['What qualities make a good teacher?', 'Should teachers be paid more?', 'Can technology replace teachers?', 'How has education changed since your parents were at school?'] },
    { card: 'Describe a journey that took longer than expected.', points: ['where you were going', 'how you travelled', 'why it took longer', 'and explain how you felt about it'], part3: ['How can cities reduce traffic congestion?', 'Is it better to travel by train or plane?', 'Why do some people enjoy long journeys?', 'How will transport change in the next 50 years?'] },
    { card: 'Describe an interesting old person you have met.', points: ['who the person is', 'how you know them', 'what they have told you', 'and explain why you find them interesting'], part3: ['What can young people learn from older people?', 'How are elderly people treated in your country?', 'Is it better for old people to live with their families or in care homes?', 'How will an ageing population affect society?'] },
    { card: 'Describe a time you changed your opinion about something.', points: ['what the opinion was', 'when you changed it', 'what made you change it', 'and explain how you feel about it now'], part3: ['Why do people change their opinions?', 'Do the media influence people’s opinions too much?', 'Is it a weakness or a strength to change your mind?', 'Are young people more open-minded than older people?'] },
    { card: 'Describe a place in your city where people go to relax.', points: ['where it is', 'what it looks like', 'what people do there', 'and explain why it is a good place to relax'], part3: ['Why is it important for people to relax?', 'Do people in cities have enough public space?', 'Should governments spend more on parks?', 'How do people in your country relax compared with the past?'] },
    { card: 'Describe something you bought that you were happy with.', points: ['what it was', 'where you bought it', 'why you bought it', 'and explain why you were happy with it'], part3: ['Why do people buy things they don’t need?', 'How does advertising influence what we buy?', 'Is it better to buy cheap or expensive products?', 'Should children be taught about managing money?'] },
    { card: 'Describe a problem you solved.', points: ['what the problem was', 'when it happened', 'how you solved it', 'and explain how you felt after solving it'], part3: ['What problems do young people face today?', 'Is it better to solve problems alone or with others?', 'What skills help people solve problems?', 'Should schools teach problem-solving?'] },
    { card: 'Describe a sport or game you enjoyed as a child.', points: ['what it was', 'who you played it with', 'where you played it', 'and explain why you enjoyed it'], part3: ['Are children less active than in the past?', 'Should competitive sport be compulsory at school?', 'Why are video games so popular?', 'What are the benefits of team sports?'] },
  );

  /* ---------- Vocabulary ---------- */
  const V = [
    ['curb', 'v', 'to control or limit something bad', 'New laws aim to curb air pollution.', 'Environment'],
    ['carbon footprint', 'n', 'the amount of greenhouse gas a person or activity produces', 'Flying greatly increases your carbon footprint.', 'Environment'],
    ['endangered', 'adj', 'at risk of no longer existing', 'Tigers are an endangered species.', 'Environment'],
    ['landfill', 'n', 'a place where waste is buried', 'Most plastic ends up in landfill.', 'Environment'],
    ['cutting-edge', 'adj', 'the most advanced', 'The lab uses cutting-edge equipment.', 'Technology'],
    ['user-friendly', 'adj', 'easy to use', 'The app is extremely user-friendly.', 'Technology'],
    ['cybersecurity', 'n', 'protection of computer systems from attack', 'Banks invest heavily in cybersecurity.', 'Technology'],
    ['artificial intelligence', 'n', 'computer systems that perform tasks needing human intelligence', 'Artificial intelligence is transforming healthcare.', 'Technology'],
    ['nutritious', 'adj', 'containing substances that help growth and health', 'School meals should be nutritious.', 'Health'],
    ['chronic', 'adj', 'lasting a long time (of illness)', 'Chronic stress can damage the heart.', 'Health'],
    ['mental health', 'n', 'a person’s psychological well-being', 'Social media may affect teenagers’ mental health.', 'Health'],
    ['in moderation', 'phr', 'in reasonable amounts', 'Sugar is fine in moderation.', 'Health'],
    ['critical thinking', 'n', 'the ability to analyse and judge information', 'Universities value critical thinking.', 'Education'],
    ['extracurricular', 'adj', 'outside the normal school curriculum', 'Extracurricular activities build confidence.', 'Education'],
    ['dropout rate', 'n', 'the percentage of students who leave before finishing', 'The dropout rate has fallen.', 'Education'],
    ['lifelong learning', 'n', 'continuing to learn throughout life', 'Lifelong learning is essential in a changing job market.', 'Education'],
    ['job security', 'n', 'confidence that you will keep your job', 'Many young workers lack job security.', 'Work & economy'],
    ['gig economy', 'n', 'work based on short-term, flexible jobs', 'Delivery riders are part of the gig economy.', 'Work & economy'],
    ['recession', 'n', 'a period when the economy shrinks', 'Unemployment rose during the recession.', 'Work & economy'],
    ['entrepreneur', 'n', 'a person who starts a business', 'Young entrepreneurs need access to funding.', 'Work & economy'],
    ['cost of living', 'n', 'the money needed for basic expenses', 'The cost of living has soared.', 'Work & economy'],
    ['peer pressure', 'n', 'influence from people of the same age', 'Teenagers often smoke because of peer pressure.', 'Society & culture'],
    ['generation gap', 'n', 'differences in attitudes between young and old', 'Technology has widened the generation gap.', 'Society & culture'],
    ['stereotype', 'n', 'a fixed, oversimplified idea about a group', 'The media often reinforce gender stereotypes.', 'Society & culture'],
    ['volunteer', 'v/n', 'to work without pay to help others', 'Many retirees volunteer in hospitals.', 'Society & culture'],
    ['overcrowded', 'adj', 'with too many people', 'Overcrowded trains are a daily problem.', 'Cities & transport'],
    ['public amenities', 'n', 'facilities like parks and libraries', 'New housing must include public amenities.', 'Cities & transport'],
    ['sprawl', 'n', 'uncontrolled spread of a city into the countryside', 'Urban sprawl destroys farmland.', 'Cities & transport'],
    ['commuter', 'n', 'a person who travels regularly to work', 'Commuters face rising fares.', 'Cities & transport'],
    ['crack down on', 'phr v', 'to deal with something more strictly', 'Police are cracking down on speeding.', 'Government & law'],
    ['public spending', 'n', 'money spent by the government', 'Public spending on health has risen.', 'Government & law'],
    ['ban', 'v/n', 'to officially forbid', 'Several cities have banned diesel cars.', 'Government & law'],
    ['reoffend', 'v', 'to commit another crime', 'Education reduces the chance that prisoners will reoffend.', 'Government & law'],
    ['target audience', 'n', 'the group a message is aimed at', 'Children are the target audience of many adverts.', 'Media & advertising'],
    ['biased', 'adj', 'unfairly favouring one side', 'Some newspapers are politically biased.', 'Media & advertising'],
    ['go viral', 'phr', 'to spread quickly online', 'The video went viral overnight.', 'Media & advertising'],
    ['clinical trial', 'n', 'a test of a new medical treatment on people', 'The drug passed its clinical trials.', 'Science & research'],
    ['peer-reviewed', 'adj', 'checked by other experts before publication', 'Cite peer-reviewed studies.', 'Science & research'],
    ['remain stable', 'phr', 'stay at the same level', 'Prices remained stable until 2010.', 'Describing data'],
    ['peak', 'v/n', 'to reach the highest point', 'Visitor numbers peaked at 2 million.', 'Describing data'],
    ['a fraction of', 'phr', 'a small part of', 'Renewables were a fraction of the total in 1990.', 'Describing data'],
    ['overtake', 'v', 'to become greater than', 'Gas overtook coal in 2010.', 'Describing data'],
    ['the majority of', 'phr', 'most of', 'The majority of workers drove to work.', 'Describing data'],
    ['compelling', 'adj', 'very convincing', 'There is compelling evidence for this view.', 'Society & culture'],
    ['undermine', 'v', 'to gradually weaken', 'Fake news undermines trust in the media.', 'Media & advertising'],
    ['flourish', 'v', 'to grow or develop successfully', 'Small businesses flourish with low taxes.', 'Work & economy'],
    ['tangible', 'adj', 'real and able to be shown', 'The policy has produced tangible results.', 'Government & law'],
  ];
  V.forEach(([w, pos, def, ex, topic], i) => App.data.vocab.push({ id: 'w2_' + i, w, pos, def, ex, topic }));

  /* ---------- Grammar ---------- */
  const G = (topic, q, options, a, exp) => ({ topic, q, options, a, exp });
  App.data.grammar.push(
    G('Articles & countability', 'Many people have ___ access to the internet now.', ['an', 'the', '— (no article)'], 2, '“Access” is uncountable here: have access to.'),
    G('Articles & countability', 'She gave me some useful ___ about the exam.', ['advices', 'advice', 'an advice'], 1, '“Advice” is uncountable. Say “a piece of advice”.'),
    G('Articles & countability', 'There are ___ people who cannot afford healthcare.', ['much', 'a great deal of', 'many'], 2, '“People” is countable plural → many / a large number of.'),
    G('Subject–verb agreement', 'The data from the survey ___ that most people support the plan.', ['suggests', 'suggesting', 'suggest to'], 0, 'In IELTS writing “data” is commonly used with a singular verb (plural “the data suggest” is also accepted).'),
    G('Subject–verb agreement', 'A large proportion of the students ___ from overseas.', ['comes', 'come', 'is coming'], 1, 'Proportion/majority of + plural noun usually takes a plural verb.'),
    G('Tenses for data & trends', 'The percentage of renewable energy ___ every year since 2010.', ['increased', 'has increased', 'increases'], 1, 'Since + past point to now → present perfect.'),
    G('Tenses for data & trends', 'In 1990, coal ___ for 65% of electricity.', ['accounts', 'accounted', 'has accounted'], 1, 'A specific past year → past simple.'),
    G('Complex sentences & relative clauses', 'Cities ___ invest in public transport tend to have less pollution.', ['what', 'which', 'who'], 1, '“Which” (or “that”) for things in a defining relative clause.'),
    G('Complex sentences & relative clauses', 'This is the town ___ I grew up.', ['which', 'where', 'what'], 1, '“Where” = in which, for places.'),
    G('Conditionals', 'If young people ___ more financial education, fewer would get into debt.', ['receive', 'received', 'had received'], 1, 'Second conditional for hypothetical present/future.'),
    G('Conditionals', 'Had the government acted earlier, the crisis ___.', ['would be avoided', 'would have been avoided', 'will be avoided'], 1, 'Inverted third conditional: Had + subject + past participle, would have + past participle.'),
    G('Comparatives & superlatives', 'The number of cyclists in 2025 was ___ in 2005.', ['nearly three times higher than', 'nearly three times as higher as', 'nearly three times high than'], 0, '“X times higher than” or “X times as high as”.'),
    G('Comparatives & superlatives', 'The ___ people earn, the more they tend to spend.', ['much', 'more', 'most'], 1, 'Double comparative: The more…, the more…'),
    G('Prepositions & collocations', 'Many students are not aware ___ the risks.', ['about', 'of', 'for'], 1, 'Aware of.'),
    G('Prepositions & collocations', 'Exercise has a significant impact ___ mental health.', ['to', 'in', 'on'], 2, 'Impact on / effect on / influence on.'),
    G('Prepositions & collocations', 'Governments should ___ a balance between growth and the environment.', ['make', 'strike', 'do'], 1, 'Collocation: strike a balance.'),
    G('Punctuation & run-on sentences', 'Which sentence is correct?', ['Although prices rose, sales increased.', 'Although prices rose. Sales increased.', 'Although prices rose, but sales increased.'], 0, 'Don’t use “although” and “but” together; an “although” clause cannot stand alone.'),
    G('Passive voice', 'Thousands of new homes ___ in the city next year.', ['will build', 'will be built', 'are building'], 1, 'Future passive: will be + past participle.'),
    G('Linking & cohesion', 'Electric cars produce no exhaust fumes. ___, they are still expensive.', ['Nevertheless', 'Furthermore', 'Consequently'], 0, 'Contrast → nevertheless / however.'),
    G('Linking & cohesion', 'Many young people cannot afford houses. ___, more of them live with their parents.', ['On the other hand', 'Consequently', 'For instance'], 1, 'Result → consequently / as a result.'),
  );
})();
