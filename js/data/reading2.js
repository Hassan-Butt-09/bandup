/* Reading pack 2 — more original passages (Academic + General Training) */
(function () {
  const App = window.App;
  const H = (v, t) => ({ v, t });
  const PARA = (n) => Array.from({ length: n }, (_, i) => H('ABCDEFGH'[i], 'Paragraph ' + 'ABCDEFGH'[i]));
  App.data.reading.push(
    {
      id: 'ac4', type: 'academic', title: 'Losing the Dark: The Problem of Light Pollution', time: 20, level: 'Medium',
      paragraphs: [
        ['A', 'Two centuries ago, almost every person on Earth could look up on a clear night and see the Milky Way. Today, according to a widely cited atlas of artificial sky brightness, around a third of humanity – including roughly 80 per cent of people in North America – can no longer see it from where they live. The cause is light pollution: artificial light that escapes upwards or sideways, where it serves no purpose, and is scattered by particles in the atmosphere to form a glowing dome over towns and cities.'],
        ['B', 'For astronomers, the consequences were obvious early on. Many observatories built near cities in the early twentieth century became almost useless within a few decades, and new telescopes are now placed on remote mountains in Chile, Hawaii and the Canary Islands. Some of these regions have passed laws that limit the type and direction of outdoor lighting in order to protect their skies, and these laws are often credited with keeping the observatories productive.'],
        ['C', 'The effects on wildlife are less visible but potentially more serious. Many species depend on natural cycles of light and dark. Newly hatched sea turtles find the ocean by moving towards the brightest horizon, which on an undeveloped beach is the sea reflecting moonlight; on a lit coastline, thousands crawl inland instead. Migrating birds that fly at night can become disoriented by brightly lit buildings, circling them until they are exhausted. Insects are drawn to streetlights in vast numbers, and some ecologists believe this contributes to the widely reported decline in insect populations, although the size of its contribution is still being investigated.'],
        ['D', 'Humans are affected too. Exposure to light in the evening, particularly blue-rich light, suppresses the production of melatonin, a hormone that helps regulate sleep. Several large studies have found associations between outdoor light at night and poorer sleep, and some researchers have proposed links with other health problems. However, most of this evidence comes from observational studies, and the indoor light from screens is probably a far greater source of evening exposure for most people than streetlights.'],
        ['E', 'One irony of the situation is that the switch to LED lighting, introduced largely to save energy, has in some places made light pollution worse. LEDs are so cheap to run that many towns have installed more lights than before, and early LED streetlights emitted a high proportion of blue light, which scatters more strongly in the atmosphere than the orange light of the sodium lamps they replaced. Satellite measurements suggest that the artificially lit area of the planet is still growing by around two per cent a year.'],
        ['F', 'Unlike most forms of pollution, however, light pollution can be reversed almost immediately. Shielding lamps so that they point only downwards, using warmer colours, dimming lights late at night and switching off those that are not needed can all reduce sky glow dramatically. Communities that have adopted such measures, sometimes to gain recognition as official ‘dark sky places’, have often found that they also cut their electricity bills – and that residents and tourists value the return of the stars.'],
      ],
      groups: [
        {
          type: 'match', instructions: 'Questions 1–4: Which paragraph contains the following information? Write the correct letter, A–F.', options: PARA(6),
          questions: [
            { q: 'an example of an animal that uses light to find its way to its habitat', a: 'C', exp: 'Sea turtles “find the ocean by moving towards the brightest horizon”.' },
            { q: 'a reason why a new technology has increased the amount of artificial light', a: 'E', exp: 'LEDs are cheap to run, so towns installed more lights.' },
            { q: 'a reference to the financial benefits of reducing light', a: 'F', exp: '“they also cut their electricity bills”.' },
            { q: 'the proportion of people who can no longer see a feature of the night sky', a: 'A', exp: '“around a third of humanity… can no longer see it”.' },
          ],
        },
        {
          type: 'tfng', instructions: 'Questions 5–9: Do the following statements agree with the information in the passage? Write TRUE, FALSE or NOT GIVEN.',
          questions: [
            { q: 'Some observatories near cities stopped being useful within a few decades of being built.', a: 'TRUE', exp: 'Paragraph B: “became almost useless within a few decades”.' },
            { q: 'Scientists have proved that streetlights are the main cause of falling insect numbers.', a: 'FALSE', exp: 'The size of its contribution “is still being investigated” – not proved, and not called the main cause.' },
            { q: 'Streetlights are probably the largest source of evening light exposure for most people.', a: 'FALSE', exp: 'Screens are “probably a far greater source”.' },
            { q: 'Sodium lamps were more expensive to run than LEDs.', a: 'TRUE', exp: 'LEDs were introduced “to save energy” and are “so cheap to run” – i.e. cheaper than what they replaced.' },
            { q: 'Most ‘dark sky places’ are located in Europe.', a: 'NOT GIVEN', exp: 'Their location is never mentioned.' },
          ],
        },
        {
          type: 'completion', instructions: 'Questions 10–13: Complete the summary. Choose ONE WORD ONLY from the passage for each answer.',
          questions: [
            { q: 'Light at night, especially blue light, reduces the body’s production of ______, which helps control sleep.', a: ['melatonin'], exp: 'Paragraph D.' },
            { q: 'Blue light ______ more strongly in the atmosphere than orange light.', a: ['scatters'], exp: 'Paragraph E: “which scatters more strongly”.' },
            { q: 'Satellite data show the lit area of the planet growing by about two per cent each ______.', a: ['year'], exp: '“around two per cent a year”.' },
            { q: 'Sky glow can be reduced by ______ lamps so that they point downwards.', a: ['shielding'], exp: 'Paragraph F: “Shielding lamps so that they point only downwards”.' },
          ],
        },
      ],
    },
    {
      id: 'ac5', type: 'academic', title: 'Too Much of a Good Thing? The Psychology of Choice', time: 20, level: 'Harder',
      paragraphs: [
        ['1', 'It seems obvious that more choice is better. If a shop offers ten varieties of jam instead of three, customers are more likely to find exactly what they want. Economic theory has traditionally assumed exactly this: a rational consumer can simply ignore options that do not interest them, so additional options can never make anyone worse off.'],
        ['2', 'In 2000, however, two psychologists published a study that challenged this assumption. In a supermarket, they set up a tasting stand that displayed either six or twenty-four varieties of jam. The larger display attracted more visitors, but only about 3 per cent of those who stopped at it went on to buy a jar, compared with around 30 per cent of those who saw the smaller selection. The researchers called this effect ‘choice overload’ and suggested that too many options can be demotivating.'],
        ['3', 'The jam study became one of the most famous experiments in social psychology, and the idea spread rapidly into business and popular culture. Companies were advised to reduce product ranges, and books argued that modern consumers were made anxious and unhappy by endless decisions. Yet when other researchers tried to repeat the finding, the results were mixed. A review that combined the results of about fifty experiments concluded that, on average, the effect of the number of options on people’s willingness to choose was close to zero.'],
        ['4', 'This does not mean that choice overload is a myth. Later analyses suggest that it appears under particular conditions: when the options are difficult to compare, when people do not have clear preferences, when the decision is complex, or when they feel under time pressure. A person who knows exactly which coffee they like will not be troubled by a long menu; someone ordering wine for the first time in an unfamiliar restaurant may well be.'],
        ['5', 'Personality also plays a role. Researchers distinguish between ‘maximisers’, who feel they must find the best possible option, and ‘satisficers’, who are content once they find an option that is good enough. Studies suggest that maximisers often make objectively better choices – for example, accepting jobs with higher starting salaries – but feel less satisfied with them, because they keep wondering about the alternatives they rejected.'],
        ['6', 'In my view, the lesson for designers and policymakers is not simply to offer fewer options, but to make choices easier to navigate. Sensible default options, clear categories and simple comparisons can give people the benefits of variety without the burden. The history of the jam study also carries a broader lesson: a single striking experiment, however memorable, is a weak foundation for sweeping conclusions.'],
      ],
      groups: [
        {
          type: 'mcq', instructions: 'Questions 1–4: Choose the correct letter, A, B, C or D.',
          questions: [
            { q: 'According to traditional economic theory, extra options', options: [H('A', 'confuse most consumers.'), H('B', 'cannot harm a rational consumer.'), H('C', 'increase prices.'), H('D', 'are only useful for expensive products.')], a: 'B', exp: '“additional options can never make anyone worse off”.' },
            { q: 'In the jam study, the larger display', options: [H('A', 'attracted fewer people than the smaller one.'), H('B', 'led to more sales overall.'), H('C', 'attracted more people but resulted in a lower proportion of purchases.'), H('D', 'was preferred by experienced shoppers.')], a: 'C', exp: 'More visitors, but 3% bought versus 30%.' },
            { q: 'What did the review of about fifty experiments find?', options: [H('A', 'Choice overload occurs in every situation.'), H('B', 'The average effect of the number of options was very small.'), H('C', 'The original study had been carried out incorrectly.'), H('D', 'People prefer fewer options when buying food.')], a: 'B', exp: '“the effect… was close to zero”. Nothing says the original study was done incorrectly.' },
            { q: 'The example of the wine order is used to show that choice overload', options: [H('A', 'mainly affects people with limited money.'), H('B', 'is more likely when someone lacks clear preferences.'), H('C', 'only happens in restaurants.'), H('D', 'can be avoided by asking for advice.')], a: 'B', exp: 'Someone ordering wine for the first time has no clear preferences.' },
          ],
        },
        {
          type: 'ynng', instructions: 'Questions 5–8: Do the following statements agree with the views of the writer? Write YES, NO or NOT GIVEN.',
          questions: [
            { q: 'Choice overload does not exist at all.', a: 'NO', exp: '“This does not mean that choice overload is a myth.”' },
            { q: 'Reducing the number of options is the best solution for policymakers.', a: 'NO', exp: 'The lesson is “not simply to offer fewer options”.' },
            { q: 'Supermarkets should stop offering tasting stands.', a: 'NOT GIVEN', exp: 'Never discussed.' },
            { q: 'Broad conclusions should not be based on one memorable experiment.', a: 'YES', exp: '“a single striking experiment… is a weak foundation for sweeping conclusions”.' },
          ],
        },
        {
          type: 'completion', instructions: 'Questions 9–12: Complete the sentences. Choose NO MORE THAN TWO WORDS from the passage for each answer.',
          questions: [
            { q: 'Choice overload is more likely when people are under ______.', a: ['time pressure'], exp: 'Paragraph 4.' },
            { q: 'People who accept an option once it is good enough are called ______.', a: ['satisficers'], exp: 'Paragraph 5.' },
            { q: 'Maximisers often get jobs with higher ______.', a: ['starting salaries'], exp: '“jobs with higher starting salaries”.' },
            { q: 'The writer suggests that sensible ______ can make choices easier.', a: ['default options', 'defaults'], exp: 'Paragraph 6: “Sensible default options”.' },
          ],
        },
      ],
    },
    {
      id: 'ac6', type: 'academic', title: 'The Secrets of Roman Concrete', time: 20, level: 'Medium',
      paragraphs: [
        ['A', 'Many of the structures built by the ancient Romans are still standing after two thousand years. The Pantheon in Rome, completed around 125 AD, still has the largest unreinforced concrete dome in the world. Harbour walls built by the Romans along the Mediterranean coast have survived constant attack by seawater. Modern concrete, by contrast, often begins to crack and crumble within fifty to a hundred years, particularly in marine environments. Understanding why Roman concrete lasts so long has become a goal for engineers seeking more durable and sustainable materials.'],
        ['B', 'Roman builders mixed lime with volcanic ash, rock and water. The ash, much of it taken from deposits near the town of Pozzuoli on the Bay of Naples, reacts chemically with lime to form a hard binding material. Modern concrete is based on Portland cement, which is produced by heating limestone and clay to around 1,450°C. Roman lime was heated to considerably lower temperatures, which is one reason researchers believe the ancient method could require less fuel.'],
        ['C', 'Seawater, which damages modern concrete, appears to have strengthened Roman harbour structures. In a study published in 2017, scientists examining samples from ancient piers found that seawater slowly dissolved parts of the volcanic material, allowing new minerals to grow in the gaps. One of these, a rare crystal called aluminous tobermorite, is difficult to produce even in a laboratory. These growing crystals appear to have reinforced the concrete over centuries rather than weakening it.'],
        ['D', 'A further discovery came in 2023. Researchers had long noticed small white lumps of lime scattered through Roman concrete and assumed they were a sign of careless mixing. Analysis now suggests that the lumps formed because the Romans mixed in quicklime, which reacts with water and generates intense heat. When cracks later formed and water entered them, the lumps dissolved and the calcium they released crystallised, filling the cracks. In other words, the concrete was able to repair itself.'],
        ['E', 'Roman concrete is not a perfect substitute for modern materials. It is weaker under compression than modern concrete, and it took much longer to set – an impractical drawback for today’s construction schedules. It was also never reinforced with steel, which is what allows modern concrete to be used in long bridges and tall buildings. Nevertheless, some companies are now developing cements that include volcanic ash or self-healing lime particles inspired by Roman methods, with the aim of extending the life of structures and reducing the large carbon emissions associated with cement production.'],
      ],
      groups: [
        {
          type: 'heading', instructions: 'Questions 1–5: Choose the correct heading for each paragraph from the list of headings.',
          options: [H('i', 'A material that heals its own damage'), H('ii', 'The ingredients and how they were prepared'), H('iii', 'Why Roman buildings were so large'), H('iv', 'Limitations and modern applications'), H('v', 'A surprising effect of the sea'), H('vi', 'An ancient material that outlasts modern ones'), H('vii', 'The decline of Roman engineering skills')],
          questions: [
            { q: 'Paragraph A', a: 'vi', exp: 'Roman structures still stand; modern concrete crumbles in 50–100 years.' },
            { q: 'Paragraph B', a: 'ii', exp: 'Lime, volcanic ash, heating temperatures.' },
            { q: 'Paragraph C', a: 'v', exp: 'Seawater strengthened the harbour structures – surprising, since it damages modern concrete.' },
            { q: 'Paragraph D', a: 'i', exp: '“the concrete was able to repair itself”.' },
            { q: 'Paragraph E', a: 'iv', exp: 'Weaknesses (compression, setting time, no steel) and modern companies’ products.' },
          ],
        },
        {
          type: 'tfng', instructions: 'Questions 6–9: Do the following statements agree with the information in the passage? Write TRUE, FALSE or NOT GIVEN.',
          questions: [
            { q: 'The Pantheon was built using steel reinforcement.', a: 'FALSE', exp: 'It is “unreinforced”, and Roman concrete “was never reinforced with steel”.' },
            { q: 'Portland cement is produced at higher temperatures than Roman lime.', a: 'TRUE', exp: 'Roman lime “was heated to considerably lower temperatures”.' },
            { q: 'Aluminous tobermorite is easy to make in modern laboratories.', a: 'FALSE', exp: 'It “is difficult to produce even in a laboratory”.' },
            { q: 'The Romans understood the chemistry of how their concrete repaired itself.', a: 'NOT GIVEN', exp: 'The passage doesn’t say what the Romans understood.' },
          ],
        },
        {
          type: 'short', instructions: 'Questions 10–13: Answer the questions. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage.',
          questions: [
            { q: 'Near which town was much of the Romans’ volcanic ash found?', a: ['pozzuoli'], exp: 'Paragraph B.' },
            { q: 'In which year was the study of ancient piers published?', a: ['2017'], exp: 'Paragraph C.' },
            { q: 'What did researchers previously think the white lumps showed?', a: ['careless mixing'], exp: 'Paragraph D: “a sign of careless mixing”.' },
            { q: 'What substance, mixed in by the Romans, produced intense heat?', a: ['quicklime'], exp: 'Paragraph D.' },
          ],
        },
      ],
    },
    {
      id: 'ac7', type: 'academic', title: 'Rebuilding the Reef', time: 20, level: 'Harder',
      paragraphs: [
        ['A', 'Coral reefs cover less than one per cent of the ocean floor, yet they support roughly a quarter of all marine species. They also protect coastlines from storms and provide food and income for hundreds of millions of people. In recent decades, however, reefs have suffered severe damage, above all from marine heatwaves. When water becomes too warm, corals expel the tiny algae that live inside their tissues and supply most of their energy. The corals turn white – a process known as bleaching – and, if the heat lasts too long, they starve.'],
        ['B', 'Faced with these losses, scientists and conservation groups have developed a range of restoration techniques. The most widespread is coral gardening. Small fragments are cut from healthy corals and grown in underwater nurseries, often hanging from frames that look like trees, before being attached to damaged reefs. Because many corals can grow from fragments, a single parent colony can produce hundreds of new pieces. Marine biologist Dr Lena Ortiz, who has run nurseries in the Caribbean for fifteen years, says the method is ‘simple enough for trained volunteers, which is its greatest strength’.'],
        ['C', 'Critics point out that gardening is slow and expensive relative to the scale of the problem. Dr Samuel Adeyemi, an economist who has studied restoration projects, estimates that most projects restore less than a hectare, while the world’s reefs cover around 250,000 square kilometres. ‘Restoration can help particular reefs that matter for tourism or coastal protection,’ he argues, ‘but it cannot replace action on the causes of the damage.’'],
        ['D', 'Other researchers are trying to make corals tougher. At several laboratories, scientists are breeding corals from colonies that survived previous heatwaves, in the hope that their offspring will tolerate higher temperatures. Professor Mei Tanaka, who leads one such programme, describes the approach as ‘assisted evolution’: speeding up a process that might happen naturally, but too slowly to keep pace with warming. She stresses that heat-tolerant corals may grow more slowly, so the benefits must be weighed against the costs.'],
        ['E', 'A newer technique uses sound. Healthy reefs are noisy places, full of the clicks and grunts of fish and shrimps, and young fish use these sounds to find a home. In one experiment, researchers placed underwater loudspeakers playing recordings of healthy reefs on damaged patches; these attracted twice as many young fish as silent patches. Dr Tom Ellery, who took part in the study, cautions that attracting fish is only useful if the habitat can support them once they arrive.'],
        ['F', 'Nearly all experts agree on one point: without large reductions in greenhouse gas emissions, restoration can only buy time. Restoration may, however, preserve the genetic diversity that reefs will need to recover if the climate stabilises.'],
      ],
      groups: [
        {
          type: 'match', instructions: 'Questions 1–4: Match each statement with the correct person, A–D.',
          options: [H('A', 'Dr Lena Ortiz'), H('B', 'Dr Samuel Adeyemi'), H('C', 'Professor Mei Tanaka'), H('D', 'Dr Tom Ellery')],
          questions: [
            { q: 'A method’s main advantage is that non-scientists can be trained to use it.', a: 'A', exp: '“simple enough for trained volunteers, which is its greatest strength”.' },
            { q: 'An improvement in one quality may come at the expense of another.', a: 'C', exp: 'Heat-tolerant corals “may grow more slowly”.' },
            { q: 'A technique is pointless unless the environment is suitable for the animals it brings.', a: 'D', exp: '“only useful if the habitat can support them”.' },
            { q: 'Restoration is worthwhile only for selected reefs of particular value.', a: 'B', exp: '“can help particular reefs that matter for tourism or coastal protection”.' },
          ],
        },
        {
          type: 'tfng', instructions: 'Questions 5–9: Do the following statements agree with the information in the passage? Write TRUE, FALSE or NOT GIVEN.',
          questions: [
            { q: 'Coral reefs support around 25 per cent of marine species.', a: 'TRUE', exp: '“roughly a quarter of all marine species”.' },
            { q: 'Bleached corals always die.', a: 'FALSE', exp: 'They starve only “if the heat lasts too long”.' },
            { q: 'Coral nurseries in the Caribbean are funded mainly by tourism companies.', a: 'NOT GIVEN', exp: 'Funding is not mentioned.' },
            { q: 'Recordings of healthy reefs attracted more young fish than silent areas.', a: 'TRUE', exp: '“twice as many young fish as silent patches”.' },
            { q: 'Most experts believe restoration alone can save the world’s reefs.', a: 'FALSE', exp: 'Without emission cuts “restoration can only buy time”.' },
          ],
        },
        {
          type: 'completion', instructions: 'Questions 10–12: Complete the sentences. Choose ONE WORD ONLY from the passage for each answer.',
          questions: [
            { q: 'Corals receive most of their energy from ______ living in their tissues.', a: ['algae'], exp: 'Paragraph A.' },
            { q: 'In coral gardening, fragments are grown in underwater ______.', a: ['nurseries'], exp: 'Paragraph B.' },
            { q: 'Restoration may help preserve the genetic ______ of reefs.', a: ['diversity'], exp: 'Paragraph F.' },
          ],
        },
      ],
    },
    {
      id: 'gt3', type: 'general', title: 'Westbridge Public Library — Services Guide', time: 15, level: 'Section 1',
      paragraphs: [
        ['Membership', 'Membership is free for anyone who lives, works or studies in Westbridge. To join, bring one form of photo identification and proof of your address, such as a recent utility bill. Children under 12 need a parent or guardian to sign their application form.'],
        ['Borrowing', 'Adult members may borrow up to 12 items at a time. Books and audiobooks can be borrowed for three weeks; DVDs and video games for one week. Items can be renewed up to three times online or by phone, unless another member has reserved them. A charge of 20p per day applies to overdue adult items. There are no fines on children’s items.'],
        ['E-library', 'Members can download e-books, e-magazines and audiobooks free of charge using the Westbridge Reads app. Your library card number and a four-digit PIN are needed to log in. PINs can be reset at any branch.'],
        ['Study spaces & computers', 'Free Wi-Fi is available throughout the building. Computers can be booked for up to two hours per day; printing costs 10p per black-and-white page and 50p per colour page. Group study rooms on the second floor can be reserved up to seven days in advance.'],
        ['Events', 'Free weekly events include Rhyme Time for under-fives (Tuesday mornings), a reading group for adults (first Thursday of each month) and English conversation practice (Saturday afternoons). Places on the coding club for 9–13-year-olds must be booked, as numbers are limited.'],
      ],
      groups: [
        {
          type: 'tfng', instructions: 'Questions 1–6: Do the following statements agree with the information in the text? Write TRUE, FALSE or NOT GIVEN.',
          questions: [
            { q: 'People who work in Westbridge but live elsewhere can join the library.', a: 'TRUE', exp: '“anyone who lives, works or studies in Westbridge”.' },
            { q: 'DVDs can be borrowed for the same length of time as books.', a: 'FALSE', exp: 'Books: three weeks; DVDs: one week.' },
            { q: 'Children are fined if they return books late.', a: 'FALSE', exp: '“There are no fines on children’s items.”' },
            { q: 'The library plans to start charging for e-books.', a: 'NOT GIVEN', exp: 'No plans are mentioned.' },
            { q: 'Colour printing is five times as expensive as black-and-white printing.', a: 'TRUE', exp: '50p vs 10p.' },
            { q: 'The coding club is open to adults.', a: 'FALSE', exp: 'It is for 9–13-year-olds.' },
          ],
        },
        {
          type: 'completion', instructions: 'Questions 7–10: Complete the notes. Write NO MORE THAN TWO WORDS AND/OR A NUMBER.',
          questions: [
            { q: 'To join, bring photo ID and ______ of your address.', a: ['proof'], exp: '“proof of your address”.' },
            { q: 'Maximum number of items an adult can borrow: ______', a: ['12', 'twelve'], exp: '“up to 12 items”.' },
            { q: 'To use the app you need your card number and a ______.', a: ['pin', 'four-digit pin', '4-digit pin'], exp: '“a four-digit PIN”.' },
            { q: 'Group study rooms are on the ______ floor.', a: ['second', '2nd'], exp: '“on the second floor”.' },
          ],
        },
      ],
    },
    {
      id: 'gt4', type: 'general', title: 'Seasonal Jobs at Greenfield Farm Park', time: 15, level: 'Section 2',
      paragraphs: [
        ['', 'Greenfield Farm Park is looking for friendly, reliable people to join our team from April to September. No previous experience is necessary for most roles, as full training is provided. All staff receive free entry for up to four family members and a 25% discount in the farm shop and café.'],
        ['A — Animal Assistants', 'Help our keepers feed and clean the animals and answer visitors’ questions. You must be comfortable working outdoors in all weathers and lifting heavy bags of feed. Minimum age 18. Early starts (7 a.m.) required.'],
        ['B — Café Team Members', 'Serve customers, prepare simple food and keep the café clean. A food hygiene certificate is an advantage but not essential – we will pay for you to take the course. Weekend availability is essential.'],
        ['C — Play Area Supervisors', 'Make sure children play safely in our indoor and outdoor play areas. A first aid qualification is required for this role, and all supervisors must complete a background check before starting.'],
        ['D — Tractor Ride Drivers', 'Drive our visitor tractor trailer around the farm and give a short talk about the animals. You must hold a full driving licence and have at least three years’ driving experience. Additional training on the tractor will be given.'],
        ['E — Weekend Ticket Office Staff', 'Sell tickets, process annual passes and handle cash and card payments. Good maths skills and a confident telephone manner are needed. Saturdays and Sundays only, 9 a.m. – 5 p.m.'],
        ['How to apply', 'Download an application form from our website and email it to jobs@greenfieldfarm.example by 15 March. Interviews will take place during the week beginning 22 March.'],
      ],
      groups: [
        {
          type: 'match', instructions: 'Questions 1–6: Which job, A–E, matches each statement? You may use any letter more than once.',
          options: [H('A', 'Animal Assistants'), H('B', 'Café Team Members'), H('C', 'Play Area Supervisors'), H('D', 'Tractor Ride Drivers'), H('E', 'Weekend Ticket Office Staff')],
          questions: [
            { q: 'The employer will pay for a qualification.', a: 'B', exp: '“we will pay for you to take the course”.' },
            { q: 'Applicants need to be physically strong.', a: 'A', exp: '“lifting heavy bags of feed”.' },
            { q: 'Staff will speak to groups of visitors about the farm’s animals.', a: 'D', exp: '“give a short talk about the animals”.' },
            { q: 'A check must be completed before the job starts.', a: 'C', exp: '“must complete a background check before starting”.' },
            { q: 'The job involves dealing with money.', a: 'E', exp: '“handle cash and card payments”.' },
            { q: 'Applicants must already have a medical qualification.', a: 'C', exp: '“A first aid qualification is required for this role.”' },
          ],
        },
        {
          type: 'short', instructions: 'Questions 7–9: Answer the questions. Write NO MORE THAN THREE WORDS AND/OR A NUMBER.',
          questions: [
            { q: 'How many family members can each staff member bring for free?', a: ['four', '4', 'up to four', 'up to 4'], exp: '“free entry for up to four family members”.' },
            { q: 'What discount do staff get in the shop and café?', a: ['25%', '25 percent', '25 per cent'], exp: '“a 25% discount”.' },
            { q: 'What is the closing date for applications?', a: ['15 march', 'march 15', '15th march'], exp: '“by 15 March”.' },
          ],
        },
      ],
    },
    {
      id: 'gt5', type: 'general', title: 'Working Safely with Computer Screens', time: 15, level: 'Section 2',
      paragraphs: [
        ['A', 'Employees who use a computer for an hour or more at a time as a significant part of their job are classed as ‘screen users’. The company is required to assess their workstations and reduce any risks. If you have not had a workstation assessment within the last two years, or if your equipment or duties have changed, contact your team’s safety representative.'],
        ['B', 'Your chair should support your lower back, and its height should allow your feet to rest flat on the floor with your thighs roughly horizontal. If your feet do not reach the floor, ask for a footrest. The top of the screen should be at or slightly below eye level and about an arm’s length away from you.'],
        ['C', 'Short, frequent breaks are better than occasional long ones. We recommend a break or a change of activity of five to ten minutes every hour. Breaks should be taken away from the screen where possible – for example, by making phone calls, filing or simply walking around.'],
        ['D', 'Screen users are entitled to a free eye test, paid for by the company, every two years, or sooner if an optician recommends it. If the test shows that you need glasses specifically for screen work, the company will contribute up to £75 towards the cost of a basic pair. Claims must be submitted to the HR department with your optician’s report.'],
        ['E', 'Employees who work from home for more than two days a week must complete an online self-assessment of their home workstation. The company can provide a laptop stand, separate keyboard and mouse on request.'],
      ],
      groups: [
        {
          type: 'heading', instructions: 'Questions 1–5: Choose the correct heading for each section, A–E.',
          options: [H('i', 'Taking time away from the screen'), H('ii', 'Who the rules apply to'), H('iii', 'Arranging your desk and chair'), H('iv', 'Help with vision costs'), H('v', 'Choosing a new computer'), H('vi', 'Remote working arrangements')],
          questions: [
            { q: 'Section A', a: 'ii', exp: 'Defines “screen users”.' },
            { q: 'Section B', a: 'iii', exp: 'Chair, feet, screen position.' },
            { q: 'Section C', a: 'i', exp: 'Breaks.' },
            { q: 'Section D', a: 'iv', exp: 'Eye tests and glasses.' },
            { q: 'Section E', a: 'vi', exp: 'Working from home.' },
          ],
        },
        {
          type: 'completion', instructions: 'Questions 6–9: Complete the sentences. Write NO MORE THAN TWO WORDS AND/OR A NUMBER.',
          questions: [
            { q: 'If your feet don’t touch the floor, you can request a ______.', a: ['footrest'], exp: 'Section B.' },
            { q: 'The screen should be about an ______ away.', a: ['arms length', "arm's length", 'arm’s length'], exp: 'Section B: “about an arm’s length away”.' },
            { q: 'The company pays up to £ ______ towards glasses for screen work.', a: ['75'], exp: 'Section D.' },
            { q: 'Glasses claims go to the ______ department.', a: ['hr', 'human resources'], exp: 'Section D.' },
          ],
        },
      ],
    },
  );
})();
