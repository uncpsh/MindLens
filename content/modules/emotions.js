/*
 * Module 02: Emotional Awareness & Regulation
 *
 * Full learning content for the MindLens learning engine. Everything a student sees in
 * this module comes from this file; the engine supplies the logic.
 *
 * Answer mapping keys (one per option):
 *   correct: true          accurate understanding of the question's concept
 *   misconception: 'M02-A' evidence of a catalogued misconception
 *   inaccurate: true        inaccurate, but not one of the catalogued misconceptions
 *   unsure: true            "I'm not sure" (insufficient evidence)
 *   clarify: true           "I have a different interpretation" (opens clarifying statements)
 *
 * Wording: the module says "unpleasant" rather than "negative" emotions where it can, so
 * the wording itself doesn't suggest these emotions are bad.
 *
 * Status: DRAFT. Written for the prototype; needs literature verification and review by
 * qualified mental health educators before use with young people.
 */
(function (ML) {
  'use strict';

  ML.content.registerModule({
    id: 'emotions',
    version: '0.1.0',
    reviewStatus: 'draft',
    reviewNote:
      'Draft prototype content. It needs literature verification and review by qualified mental health educators before it is used with young people.',
    settings: { maxFollowUps: 3, maxSupportRounds: 2, exitLevel: 2 },

    objectives: [
      'Explain why unpleasant emotions, like fear, sadness and anger, are a normal part of life and can carry useful information.',
      'Notice and name emotions in everyday situations, including mixed emotions.',
      'Explain why people can feel differently about the same event.',
      'Tell managing emotions apart from hiding them or getting rid of them, and describe several ways people manage emotions.',
      'Apply these ideas to situations you haven’t seen before.'
    ],

    // ------------------------------------------------------------------ concepts
    concepts: [
      {
        id: 'C02-1',
        title: 'What emotions do',
        misconception: 'M02-A',
        prerequisites: [],
        summary:
          'All emotions, including unpleasant ones like fear, sadness and anger, are a normal part of life. They often carry useful information about what matters to us. Noticing and naming them helps more than trying to make them disappear.'
      },
      {
        id: 'C02-2',
        title: 'Managing isn’t hiding',
        misconception: 'M02-B',
        prerequisites: ['C02-1', 'C02-3'],
        summary:
          'Managing emotions isn’t the same as hiding them. It means influencing how strong a feeling gets, how long it lasts and how you show it, using strategies like taking a pause, rethinking a situation, calming your body or talking to someone.'
      },
      {
        id: 'C02-3',
        title: 'Same event, different feelings',
        misconception: 'M02-C',
        prerequisites: ['C02-1'],
        summary:
          'People can feel different emotions about the same event because of what it means to them, their past experiences and what else is going on. One person can also feel mixed emotions at once. A different feeling isn’t a wrong one.'
      }
    ],

    misconceptions: [
      {
        id: 'M02-A',
        concept: 'C02-1',
        statement: 'Negative emotions should always be eliminated.',
        note: 'Also covers avoiding situations so an unpleasant feeling never comes up, and the idea that still feeling some sadness means someone isn’t coping.'
      },
      {
        id: 'M02-B',
        concept: 'C02-2',
        statement: 'Emotion regulation means suppressing emotions.',
        note: 'Briefly holding back an expression can be a reasonable choice; the misconception is treating hiding as the whole of managing emotions. The opposite absolute view, that every feeling should be let out at once, is mapped as inaccurate.'
      },
      {
        id: 'M02-C',
        concept: 'C02-3',
        statement: 'People should feel the same emotions in similar situations.',
        note: 'Includes the idea that there is one right feeling for a situation, and that a person can only feel one emotion at a time.'
      }
    ],

    // ------------------------------------------------------------------ check-in
    preAssessment: [
      {
        id: 'E-PRE-1',
        concept: 'C02-1',
        scenario: {
          characters: [{ name: 'Hiro' }],
          text: 'Hiro’s best friend is moving to another city next week. Hiro feels sad whenever he thinks about it, and he keeps remembering all the fun they’ve had together.'
        },
        prompt: 'What can we reasonably say about Hiro’s sadness?',
        options: [
          { id: 'A', text: 'Sadness is a bad feeling, so Hiro should get rid of it as fast as he can.', misconception: 'M02-A' },
          { id: 'B', text: 'His sadness makes sense. It shows how much the friendship matters to him.', correct: true },
          { id: 'C', text: 'The best way for Hiro to handle it is to keep it to himself and act like everything is fine.', misconception: 'M02-B' },
          { id: 'D', text: 'I have a different interpretation.', clarify: true },
          { id: 'E', text: 'I’m not sure.', unsure: true }
        ],
        clarify: {
          prompt: 'Which of these statements are closest to your understanding?',
          statements: [
            { id: 's1', text: 'Feeling sad is a sign that something has gone wrong and needs fixing.', misconception: 'M02-A' },
            { id: 's2', text: 'Handling feelings well means not letting anyone see them.', misconception: 'M02-B' },
            { id: 's3', text: 'Sadness can show us what, or who, matters to us.', correct: true, concept: 'C02-1' },
            { id: 's4', text: 'Hiro could feel sad and still find ways to cope, like talking to someone or planning a goodbye.', correct: true, concept: 'C02-2' },
            { id: 'none', text: 'None of these', none: true }
          ]
        }
      },
      {
        id: 'E-PRE-2',
        concept: 'C02-3',
        scenario: {
          compare: [
            { name: 'Rhea', text: 'Rhea feels thrilled. She has been hoping to make the team for two years.' },
            { name: 'Tara', text: 'Tara feels proud, but also nervous. She has never played on a team before and doesn’t know anyone else on it.' }
          ],
          intro: 'Rhea and Tara both just found out they made the school soccer team.'
        },
        prompt: 'How might we explain their different feelings?',
        options: [
          { id: 'A', text: 'They got the same news, so they should feel the same way. Tara is reacting the wrong way.', misconception: 'M02-C' },
          { id: 'B', text: 'The news may mean different things to each of them. And Tara can feel proud and nervous at the same time.', correct: true },
          { id: 'C', text: 'Tara should keep her nervousness hidden so it doesn’t spoil the good news.', misconception: 'M02-B' },
          { id: 'D', text: 'I have a different interpretation.', clarify: true },
          { id: 'E', text: 'I’m not sure.', unsure: true }
        ],
        clarify: {
          prompt: 'Which of these statements are closest to your understanding?',
          statements: [
            { id: 's1', text: 'If two people get the same news, they should feel about the same.', misconception: 'M02-C' },
            { id: 's2', text: 'Tara should push her nervous feeling down so she can enjoy the good news.', misconception: 'M02-B' },
            { id: 's3', text: 'Making the team might mean something different to Rhea than it does to Tara.', correct: true, concept: 'C02-3' },
            { id: 's4', text: 'Feeling proud and nervous at the same time is common.', correct: true, concept: 'C02-3' },
            { id: 'none', text: 'None of these', none: true }
          ]
        }
      }
    ],

    // ------------------------------------------------------------------ follow-up questions
    // Used to confirm a possible misconception, resolve mixed answers, or explore a
    // concept the check-in did not cover. Two per concept so a second, different
    // situation is available when the first one doesn't settle things.
    followUps: [
      {
        id: 'E-FU-1A',
        concept: 'C02-1',
        scenario: {
          characters: [{ name: 'Isla' }],
          text: 'Isla is walking her small dog in the park when a big dog off its leash runs toward them, barking. Isla feels a jolt of fear. She scoops up her dog and steps back until the owner calls the big dog away.'
        },
        prompt: 'Does this situation suggest that unpleasant emotions should always be gotten rid of?',
        options: [
          { id: 'a', text: 'Yes. Fear is a bad feeling, and Isla would be better off never feeling it.', misconception: 'M02-A' },
          { id: 'b', text: 'No. Here, fear helped Isla notice a possible risk and act quickly to keep her dog safe.', correct: true },
          { id: 'c', text: 'No. It shows that fear is always right, so Isla should stay away from every dog from now on.', inaccurate: true },
          { id: 'd', text: 'I see it differently.', clarify: true },
          { id: 'e', text: 'I’m not sure.', unsure: true }
        ]
      },
      {
        id: 'E-FU-1B',
        concept: 'C02-1',
        scenario: {
          characters: [{ name: 'Femi' }],
          text: 'Femi tried out for a solo in the school band but didn’t get it. He feels disappointed and a bit angry, and spends the evening thinking about it. The next day, he asks the band teacher what he could work on for next time.'
        },
        prompt: 'What’s the most reasonable way to think about Femi’s feelings?',
        options: [
          { id: 'a', text: 'Femi should have stopped himself from feeling disappointed, because unpleasant feelings are a waste of time.', misconception: 'M02-A' },
          { id: 'b', text: 'His disappointment shows the solo mattered to him, and it seems to have pushed him to ask how to improve.', correct: true },
          { id: 'c', text: 'Feeling angry at all means Femi handled the news badly.', misconception: 'M02-A' },
          { id: 'd', text: 'I see it differently.', clarify: true },
          { id: 'e', text: 'I’m not sure.', unsure: true }
        ]
      },
      {
        id: 'E-FU-2A',
        concept: 'C02-2',
        scenario: {
          characters: [{ name: 'Omar' }],
          text: 'Omar is losing a close online match, and another player keeps trash-talking him in the chat. Omar feels his anger rising. He mutes the chat, takes a few slow breaths and focuses on his next move.'
        },
        prompt: 'What is Omar doing with his anger?',
        options: [
          { id: 'a', text: 'He’s managing it. He changed what he pays attention to and calmed his body, without pretending he isn’t angry.', correct: true },
          { id: 'b', text: 'Nothing useful. Managing anger means pushing it down and acting like nothing is wrong.', misconception: 'M02-B' },
          { id: 'c', text: 'He should have typed back exactly what he felt, because letting anger out right away is always the healthiest choice.', inaccurate: true },
          { id: 'd', text: 'I see it differently.', clarify: true },
          { id: 'e', text: 'I’m not sure.', unsure: true }
        ]
      },
      {
        id: 'E-FU-2B',
        concept: 'C02-2',
        scenario: {
          compare: [
            { name: 'Pia', text: 'Pia feels hurt. She tells herself, “I’m fine,” keeps smiling and pushes the feeling down every time it comes back. Days later, she still feels tense around her friend.' },
            { name: 'Quinn', text: 'Quinn feels hurt and angry. She goes for a walk to cool down, and the next day she talks to her friend about what happened.' }
          ],
          intro: 'Pia and Quinn each had an argument with a friend this week.'
        },
        prompt: 'Which statement fits best?',
        options: [
          { id: 'a', text: 'Pia is managing her emotions better, because she isn’t letting them show.', misconception: 'M02-B' },
          { id: 'b', text: 'Quinn worked with her feelings and with the problem. Pushing feelings down, like Pia, often doesn’t make them go away.', correct: true },
          { id: 'c', text: 'Quinn shouldn’t have felt hurt and angry in the first place.', misconception: 'M02-A' },
          { id: 'd', text: 'I see it differently.', clarify: true },
          { id: 'e', text: 'I’m not sure.', unsure: true }
        ]
      },
      {
        id: 'E-FU-3A',
        concept: 'C02-3',
        scenario: {
          characters: [{ name: 'Gabe' }, { name: 'Nico' }, { name: 'Elif' }],
          text: 'Three friends are in line for the same roller coaster. Gabe can’t wait. Nico feels scared and decides to wait at the exit. Elif feels excited and nervous at the same time.'
        },
        prompt: 'What best explains their different feelings?',
        options: [
          { id: 'a', text: 'Gabe is the only one feeling the right way about a roller coaster.', misconception: 'M02-C' },
          { id: 'b', text: 'People can feel differently about the same ride because of what they enjoy, their past experiences and how they see it. Elif can feel two things at once.', correct: true },
          { id: 'c', text: 'Nico should hide that he’s scared so the others don’t notice.', misconception: 'M02-B' },
          { id: 'd', text: 'I see it differently.', clarify: true },
          { id: 'e', text: 'I’m not sure.', unsure: true }
        ]
      },
      {
        id: 'E-FU-3B',
        concept: 'C02-3',
        scenario: {
          characters: [{ name: 'Uma' }],
          text: 'On the last day of middle school, Uma feels excited about summer and about starting high school. She also feels sad about leaving her favorite teacher and some friends who are going to other schools.'
        },
        prompt: 'What’s the most accurate way to describe Uma’s feelings?',
        options: [
          { id: 'a', text: 'She can’t really feel happy and sad at the same time, so one of these feelings must not be real.', misconception: 'M02-C' },
          { id: 'b', text: 'It’s common to feel mixed emotions about a big change. Both feelings can be real at once.', correct: true },
          { id: 'c', text: 'Most of her classmates seem excited, so Uma should feel only excited too.', misconception: 'M02-C' },
          { id: 'd', text: 'I see it differently.', clarify: true },
          { id: 'e', text: 'I’m not sure.', unsure: true }
        ]
      }
    ],

    // Clarifying statements used when a student picks "I see it differently" on a follow-up.
    conceptClarify: {
      'C02-1': {
        prompt: 'Which of these statements are closest to what you think?',
        statements: [
          { id: 's1', text: 'Feeling sad, scared or angry means something has gone wrong.', misconception: 'M02-A' },
          { id: 's2', text: 'The best thing to do with an unpleasant feeling is to get rid of it fast.', misconception: 'M02-A' },
          { id: 's3', text: 'Unpleasant emotions can carry useful information, like what matters to us.', correct: true, concept: 'C02-1' },
          { id: 's4', text: 'Noticing and naming a feeling can help you understand it.', correct: true, concept: 'C02-1' },
          { id: 'none', text: 'None of these', none: true }
        ]
      },
      'C02-2': {
        prompt: 'Which of these statements are closest to what you think?',
        statements: [
          { id: 's1', text: 'Managing emotions means not showing them.', misconception: 'M02-B' },
          { id: 's2', text: 'People who are good at managing emotions just push their feelings down.', misconception: 'M02-B' },
          { id: 's3', text: 'There are many ways to manage emotions, like taking a pause, rethinking things or talking to someone.', correct: true, concept: 'C02-2' },
          { id: 's4', text: 'You can feel something strongly and still choose how to act on it.', correct: true, concept: 'C02-2' },
          { id: 'none', text: 'None of these', none: true }
        ]
      },
      'C02-3': {
        prompt: 'Which of these statements are closest to what you think?',
        statements: [
          { id: 's1', text: 'There’s usually one right way to feel about a situation.', misconception: 'M02-C' },
          { id: 's2', text: 'A person can only really feel one emotion at a time.', misconception: 'M02-C' },
          { id: 's3', text: 'What an event means to someone shapes how they feel about it.', correct: true, concept: 'C02-3' },
          { id: 's4', text: 'It’s common to feel two different emotions at once, like proud and nervous.', correct: true, concept: 'C02-3' },
          { id: 'none', text: 'None of these', none: true }
        ]
      }
    },

    // ------------------------------------------------------------------ lessons
    // challenge: think before any explanation (Stage 1). Each option's bridge opens the
    //            explanation in a way that responds to the student's answer (Stage 2).
    // cards:     one idea per screen. Cards marked core are used in shorter paths.
    // support:   two different ways to re-teach the idea after a missed practice item.
    lessons: {
      'C02-1': {
        challenge: {
          id: 'E-CH-1',
          intro: 'Before we explain anything, think about what’s going on for Dani.',
          scenario: {
            characters: [{ name: 'Dani' }],
            text: 'Dani forgot her best friend’s birthday. When she realizes the next morning, she feels a heavy wave of guilt. She sends her friend a message to say sorry and makes her a card at lunch.'
          },
          prompt: 'Guilt is an unpleasant feeling. Did it do anything useful for Dani?',
          options: [
            {
              id: 'a',
              text: 'No. Guilt is a bad feeling, and Dani would be better off without it.',
              bridge:
                'Lots of people see unpleasant feelings as bad or useless. Dani’s story suggests her guilt did something here. Let’s look at what.'
            },
            {
              id: 'b',
              text: 'Yes. It showed her that the friendship matters and pushed her to make things right.',
              bridge: 'You spotted that the feeling carried a message and led to action. Let’s see how that works for other emotions too.'
            },
            {
              id: 'c',
              text: 'It helped this time, but usually unpleasant feelings just get in the way.',
              bridge:
                'Unpleasant feelings can get in the way, especially when they’re very strong or last a long time. But often they carry useful information. Let’s look at how.'
            },
            { id: 'd', text: 'I’m not sure yet.', bridge: 'That’s a fair place to start. Let’s look at what emotions are and what they can do.' }
          ]
        },
        cards: [
          {
            id: 'what-are-emotions',
            title: 'What are emotions?',
            body: 'Emotions are reactions to things that matter to us. They often show up in a few ways at once:',
            points: [
              'In your body: a racing heart, a tight throat, warm cheeks or butterflies.',
              'In your thoughts: “That’s not fair!” or “What if it goes wrong?”',
              'In what you feel like doing: hiding, hugging someone, shouting or celebrating.'
            ],
            aside: 'Emotions usually rise and then fade. A strong one can linger as a mood for a while, but feelings change.'
          },
          {
            id: 'messages',
            core: true,
            kind: 'factors',
            title: 'Unpleasant emotions carry messages',
            body: 'Feelings like fear, sadness and anger are uncomfortable, but they often tell us something useful and help us respond.',
            factors: [
              { label: 'Fear', text: 'Something might be risky. Fear can help you slow down, be careful or get ready.' },
              { label: 'Sadness', text: 'You’ve lost something, or someone, that matters. Sadness can help you slow down, and it can show others you could use some support.' },
              { label: 'Anger', text: 'Something feels unfair, or something is blocking what you want. Anger can give you energy to stand up for yourself or fix a problem.' },
              { label: 'Guilt', text: 'You may have done something that goes against what you care about. Guilt can push you to make things right.' },
              { label: 'Disappointment', text: 'Something you hoped for didn’t happen. Disappointment shows what you care about and can help you plan for next time.' }
            ],
            aside: 'These messages are clues, not facts. Fear can show up when nothing is really dangerous, so it helps to check what a feeling is about.'
          },
          {
            id: 'naming',
            kind: 'compare-table',
            title: 'More than “bad”',
            columns: ['A more precise name', 'What it might be about'],
            rows: [
              { label: '“I feel bad” after forgetting a friend’s birthday', values: ['Guilty', 'Wanting to make things right'] },
              { label: '“I feel bad” after a friend cancels plans', values: ['Disappointed, or maybe lonely', 'Missing time with that friend'] },
              { label: '“I feel bad” before a solo at the school concert', values: ['Nervous', 'Wanting it to go well'] }
            ],
            takeaway:
              'Naming a feeling more precisely can make it easier to understand what it’s about and what might help. Research suggests that people who can tell their unpleasant feelings apart in more detail often cope with them better.'
          },
          {
            id: 'reframe',
            core: true,
            kind: 'reframe',
            title: 'Rethinking a common idea',
            common: 'Negative emotions, like sadness, fear and anger, should always be gotten rid of.',
            better:
              'Unpleasant emotions are a normal part of life, and they often carry useful information. The goal isn’t to get rid of them, but to notice them, understand what they’re about and decide what to do.',
            also:
              'Accepting a feeling doesn’t mean giving in to it or feeling that way forever. Studies suggest that people who tend to accept unpleasant feelings, instead of judging them as bad, often feel less weighed down by them.'
          },
          {
            id: 'summary',
            core: true,
            kind: 'summary',
            title: 'Key ideas',
            points: [
              'Emotions are reactions to things that matter to us.',
              'Unpleasant emotions are normal and often carry useful messages.',
              'Noticing and naming a feeling helps more than trying to make it disappear.'
            ],
            extra: {
              title: 'When a feeling sticks around',
              points: [
                'It stays strong for weeks rather than days',
                'It gets in the way of school, sleep or friendships',
                'It feels like too much to handle alone'
              ],
              note: 'Then it can really help to talk to a trusted adult, like a family member, teacher or school counselor. The Support and resources page lists more options.'
            }
          }
        ],
        support: [
          {
            id: 'C02-1-S1',
            kind: 'analogy',
            title: 'Think of a dashboard light',
            intro: 'Here’s a different way to picture it.',
            body: 'A warning light on a car’s dashboard isn’t nice to see, but it’s useful: it tells the driver to check something. Covering the light with tape wouldn’t fix anything. Sometimes a light comes on when nothing is wrong, but it’s still worth a look. Unpleasant emotions work in a similar way. They’re signals to check, not problems to make disappear.',
            check: {
              question: 'What might guilt be signaling for someone who forgot to reply to a friend’s message?',
              answer: 'That the friendship matters to them, and that a quick reply or a sorry might help.'
            }
          },
          {
            id: 'C02-1-S2',
            kind: 'walkthrough',
            title: 'One feeling, three questions',
            intro: 'Let’s work through a new situation together, one question at a time.',
            scenario: {
              characters: [{ name: 'Jonah' }],
              text: 'Jonah’s older brother borrowed Jonah’s bike without asking and left it out in the rain. When Jonah finds it, he feels angry.'
            },
            steps: [
              { question: 'What might Jonah’s anger be telling him?', answer: 'Something feels unfair: his bike was used without asking and left out in the rain.' },
              { question: 'Would it help Jonah to get rid of the feeling right away?', answer: 'Not really. The anger is pointing to a real problem worth sorting out.' },
              { question: 'What could Jonah do with the message?', answer: 'Cool down a little, then tell his brother how he feels and ask him to check first next time.' }
            ],
            takeaway: 'Jonah’s anger was unpleasant, but it pointed to something that mattered and helped him stand up for himself.'
          }
        ]
      },

      'C02-2': {
        challenge: {
          id: 'E-CH-2',
          intro: 'Before we explain anything, compare how these two teammates handle the same moment.',
          scenario: {
            compare: [
              {
                name: 'Kira',
                text: 'Kira feels frustrated and disappointed. She keeps a blank face, says “Whatever, I don’t care,” and pushes the feeling down. That night, she can’t stop replaying the debate in her head.'
              },
              {
                name: 'Maddie',
                text: 'Maddie feels frustrated and disappointed too. She lets herself be upset for a while, talks it over with their coach and tells herself, “We made the final. We can learn from this.” By the evening, she feels calmer.'
              }
            ],
            intro: 'Kira and Maddie are on the same debate team. They just lost in the final.'
          },
          prompt: 'Both of them felt frustrated. What’s the main difference in how they handled it?',
          options: [
            {
              id: 'a',
              text: 'Kira handled it better, because she didn’t let anyone see how she felt.',
              bridge:
                'Keeping a straight face can look like being in control. But Kira’s feeling didn’t go away; it came back that night. Let’s look at why hiding a feeling and managing it aren’t the same thing.'
            },
            {
              id: 'b',
              text: 'Maddie used strategies, like talking it through and seeing the loss another way, that helped the feeling ease. Kira mostly pushed hers down.',
              bridge: 'You spotted the difference between hiding a feeling and working with it. Let’s look at the strategies Maddie used, and some others.'
            },
            {
              id: 'c',
              text: 'Neither of them handled it well. If they were good at managing emotions, they wouldn’t feel frustrated at all.',
              bridge:
                'It’s a common idea that managing emotions means not feeling them. But managing is about what you do with a feeling, not about never having it. Let’s look closer.'
            },
            { id: 'd', text: 'I’m not sure yet.', bridge: 'That’s a fair place to start. Let’s look at what managing emotions really involves.' }
          ]
        },
        cards: [
          {
            id: 'what-managing-means',
            title: 'What does managing emotions mean?',
            body: 'Managing emotions, also called emotion regulation, means influencing your feelings: how strong they get, how long they last and how you show them. It doesn’t mean switching feelings off.',
            points: [
              'You can manage a feeling before it builds up, while it’s happening or afterwards.',
              'You can work on the situation, your thoughts, your body or what you do.',
              'Feeling something strongly and choosing how to act on it can happen at the same time.'
            ],
            aside: 'Everyone manages emotions in some way, every day. It’s a skill people keep building as they grow.'
          },
          {
            id: 'toolbox',
            core: true,
            kind: 'factors',
            title: 'Many ways to manage a feeling',
            body: 'People use lots of different strategies. Here are some common ones:',
            factors: [
              { label: 'Change the situation', text: 'Step away for a moment, ask for help or fix the problem, like muting a game chat that’s getting heated.' },
              { label: 'Shift your attention', text: 'Focus on something else for a while, like music, a walk or the next task.' },
              { label: 'Rethink it', text: 'Look at the situation another way: “We made the final” instead of “We failed.” Psychologists call this reappraisal.' },
              { label: 'Calm your body', text: 'Slow breathing, movement or rest can turn down the intensity of a strong feeling.' },
              { label: 'Name it and share it', text: 'Putting a feeling into words, or talking it over with someone you trust, can make it easier to handle.' }
            ],
            aside: 'What works best can depend on the situation and the person. Having a few options to choose from helps.'
          },
          {
            id: 'hiding-vs-managing',
            kind: 'compare-table',
            title: 'Hiding a feeling or managing it?',
            columns: ['Pushing it down', 'Managing it'],
            rows: [
              { label: 'What it looks like', values: ['Saying “I don’t care” and acting like nothing happened', 'Noticing the feeling, then trying a pause, a new way of seeing it or a talk'] },
              { label: 'What happens to the feeling', values: ['Often stays, even if nobody can see it', 'Often eases as it’s worked through'] },
              { label: 'What others notice', values: ['It can be harder for them to understand or support you', 'They can understand what’s going on and help'] }
            ],
            takeaway:
              'Choosing not to show a feeling for a moment can make sense, like keeping a straight face during a card game. But pushing feelings down as a habit tends to work less well than strategies that deal with the feeling or the problem.'
          },
          {
            id: 'reframe',
            core: true,
            kind: 'reframe',
            title: 'Rethinking a common idea',
            common: 'Managing emotions means hiding them or pushing them down.',
            better:
              'Managing emotions means influencing how strong a feeling gets, how long it lasts and how you show it. There are many ways to do this, like taking a pause, rethinking the situation or talking to someone. Hiding a feeling is only one option, and it often doesn’t make the feeling go away.',
            also: 'The opposite isn’t the goal either. Managing emotions doesn’t mean letting every feeling out at full volume. It means choosing what fits the situation.'
          },
          {
            id: 'summary',
            core: true,
            kind: 'summary',
            title: 'Key ideas',
            points: [
              'Managing emotions is about what you do with a feeling, not about never having it.',
              'Strategies include changing the situation, shifting attention, rethinking it, calming your body and talking to someone.',
              'Hiding a feeling for a moment can make sense, but pushing feelings down as a habit tends to work less well.'
            ],
            extra: {
              title: 'Healthy ways people manage strong feelings',
              points: ['Taking a few slow breaths', 'Going for a walk or moving their body', 'Writing, drawing or playing music', 'Talking to someone they trust'],
              note: 'What helps differs from person to person. If strong feelings keep getting in the way, a trusted adult can help, and the Support and resources page lists more options.'
            }
          }
        ],
        support: [
          {
            id: 'C02-2-S1',
            kind: 'timeline',
            title: 'Two ways to handle stage nerves',
            intro: 'Here are two ways someone could handle feeling nervous before the class play.',
            timelines: [
              { label: 'Pushing it down', steps: ['Feels nervous before the play', 'Thinks, “Stop it. Don’t be nervous.”', 'The nerves keep coming back', 'Feels tense the whole time'] },
              {
                label: 'Managing it',
                steps: ['Feels nervous before the play', 'Names it: “I’m nervous because this matters to me”', 'Takes slow breaths and runs through the first line', 'Still a bit nervous, but it feels manageable']
              }
            ],
            takeaway: 'Managing the nerves didn’t make them disappear. It made them easier to work with.'
          },
          {
            id: 'C02-2-S2',
            kind: 'walkthrough',
            title: 'Choosing a strategy',
            intro: 'Let’s work through a new situation together, one question at a time.',
            scenario: {
              characters: [{ name: 'Caleb' }],
              text: 'Caleb is watching the last few minutes of a close basketball game when his little brother grabs the remote and switches the channel. Caleb feels a surge of anger.'
            },
            steps: [
              { question: 'Does managing his anger mean Caleb has to pretend he isn’t annoyed?', answer: 'No. He can feel annoyed and still choose what to do next.' },
              { question: 'What could help turn down the intensity first?', answer: 'Taking a breath, or counting to five before he reacts.' },
              { question: 'What could he do about the problem itself?', answer: 'Ask for the remote back calmly, or ask a parent to help them agree on a TV plan.' }
            ],
            takeaway: 'Managing anger here means working with the feeling and the problem, not hiding the feeling.'
          }
        ]
      },

      'C02-3': {
        challenge: {
          id: 'E-CH-3',
          intro: 'The teacher announces that everyone will get new seats tomorrow. Select each student to hear what they’re thinking.',
          scenario: {
            characters: [
              { name: 'Bella', quote: true, detail: 'Yes! I’ve been stuck at the back all year. Maybe I’ll finally be able to see the board.' },
              { name: 'Seth', quote: true, detail: 'My best friend sits next to me. What if we get split up?' },
              { name: 'Ari', quote: true, detail: 'Kind of exciting, kind of scary. I still don’t know many people in this class.' }
            ],
            text: 'One announcement, three students.'
          },
          prompt: 'Why might Bella, Seth and Ari feel so differently about the same news?',
          options: [
            {
              id: 'a',
              text: 'Some of them are feeling the wrong thing.',
              bridge: 'It can seem like there’s one right way to feel about news like this. Let’s look at why different feelings often make sense.'
            },
            {
              id: 'b',
              text: 'The change means something different to each of them, because of their friends, their seat and how well they know the class.',
              bridge: 'You noticed that the same news carries different meanings. That’s the key idea. Let’s name what shapes those meanings.'
            },
            {
              id: 'c',
              text: 'Ari is just confused, because you can’t be excited and scared at the same time.',
              bridge: 'Feeling two things at once can seem confusing, but it’s actually very common. Let’s look at mixed feelings too.'
            },
            { id: 'd', text: 'I’m not sure yet.', bridge: 'That’s a fair place to start. Let’s look at what each student brings to the same news.' }
          ]
        },
        cards: [
          {
            id: 'appraisal',
            title: 'It depends on what it means to you',
            body: 'An event doesn’t come with a feeling attached. How someone feels depends a lot on what the event means to them. Psychologists call these quick judgments appraisals, and people make them fast, often without noticing:',
            points: ['Is this good or bad for something I care about?', 'Is it fair? Who or what caused it?', 'Can I handle it?'],
            aside: 'Two people can answer these questions differently about the same event, so they can feel very differently about it. One event can also mean more than one thing to the same person, which is why mixed feelings are so common.'
          },
          {
            id: 'shapers',
            core: true,
            kind: 'factors',
            title: 'What shapes how someone feels',
            body: 'Many things can shape what an event means to someone, and so how they feel about it:',
            factors: [
              { label: 'What they care about', text: 'A seat change matters more to someone whose best friend sits next to them.' },
              { label: 'Past experiences', text: 'Someone who enjoyed something before may look forward to it. Someone who had a hard time with it may feel uneasy.' },
              { label: 'What else is going on', text: 'Being tired, having a busy week or getting good news earlier in the day can all color how something feels.' },
              { label: 'Personality', text: 'Some people tend to enjoy surprises and new things. Others prefer things to stay the same.' },
              { label: 'Family and culture', text: 'The values and habits people grow up with can shape what an event means to them.' }
            ]
          },
          {
            id: 'three-meanings',
            kind: 'compare-table',
            title: 'One announcement, three meanings',
            columns: ['Bella', 'Seth', 'Ari'],
            rows: [
              { label: 'What new seats mean', values: ['A better view of the board', 'Maybe not sitting with his best friend', 'A chance to meet people, and a step into the unknown'] },
              { label: 'Feeling', values: ['Excited', 'Worried', 'Excited and scared'] }
            ],
            takeaway: 'Same news, three meanings, so three different feelings. Ari’s mixed feelings show that one person can feel two emotions at once.'
          },
          {
            id: 'reframe',
            core: true,
            kind: 'reframe',
            title: 'Rethinking a common idea',
            common: 'People in the same situation should feel the same way.',
            better:
              'People often feel differently about the same event, because it means different things to them. A different feeling isn’t a wrong one. One person can also feel more than one emotion at once, like proud and nervous.',
            also: 'Even the same person can feel differently about a similar event on a different day.'
          },
          {
            id: 'summary',
            core: true,
            kind: 'summary',
            title: 'Key ideas',
            points: [
              'The same event can mean different things to different people, so they can feel differently about it.',
              'What someone cares about, their past experiences and what else is going on all play a part.',
              'Mixed feelings are common. Feeling happy and sad at once can make complete sense.'
            ],
            extra: {
              title: 'A useful question',
              points: ['When someone feels differently from you about the same thing, try asking yourself: “What might this mean to them?”']
            }
          }
        ],
        support: [
          {
            id: 'C02-3-S1',
            kind: 'analogy',
            title: 'Same song, different memories',
            intro: 'Here’s a different way to picture it.',
            body: 'Imagine a song playing at a party. For one person, it’s the song from a great summer, so it makes them happy. For another, it’s the song from a goodbye, so it makes them a little sad. For someone else, it’s just a song. The music is the same, but what it means to each person is different, and that changes how it feels. For some people, it might even bring up happy and sad feelings at once.',
            check: {
              question: 'Why might the same school dance feel exciting to one student and awkward to another?',
              answer: 'It may mean different things to them, like a fun night with friends or a worry about not knowing anyone there.'
            }
          },
          {
            id: 'C02-3-S2',
            kind: 'walkthrough',
            title: 'One change, mixed feelings',
            intro: 'Let’s work through a situation where one person feels more than one thing.',
            scenario: {
              characters: [{ name: 'Vik' }],
              text: 'Vik has been chosen to move up to the top team at his hockey club. It’s a big step, but it means leaving the teammates he has played with for three years.'
            },
            steps: [
              { question: 'What might Vik feel about being chosen?', answer: 'Proud and excited.' },
              { question: 'What might he feel about leaving his old team?', answer: 'Sad, and maybe nervous about fitting in with new teammates.' },
              { question: 'Can all of these feelings be real at once?', answer: 'Yes. Each one is about a different part of the same change.' }
            ],
            takeaway: 'Mixed feelings make sense when one event touches several things a person cares about.'
          }
        ]
      }
    },

    // ------------------------------------------------------------------ practice
    // level 1 = high support (explicit hints), 2 = moderate (one hint), 3 = low support
    // (complex situation, no hints). Hints are only shown up to the level's allowance.
    practice: [
      // C02-1 What emotions do
      {
        id: 'E-P1-1',
        concept: 'C02-1',
        level: 1,
        type: 'multi',
        scenario: {
          characters: [{ name: 'Luca' }],
          text: 'Luca’s team lost the final of the school basketball tournament. On the bus home, he feels disappointed and frustrated. A friend says, “Just stop feeling bad. It’s pointless.”'
        },
        prompt: 'Which of these are accurate about Luca’s feelings?',
        options: [
          { id: 'a', text: 'His disappointment shows that winning mattered to him.', correct: true },
          { id: 'b', text: 'Feeling disappointed after a loss is a normal reaction.', correct: true },
          { id: 'c', text: 'His frustration could help him figure out what the team wants to work on.', correct: true },
          {
            id: 'd',
            text: 'His friend is right. Luca should switch off these feelings as fast as he can.',
            misconception: 'M02-A',
            feedback: 'Unpleasant feelings after a loss are normal, and they can’t simply be switched off. They show what mattered to Luca and can help him plan for next time. Usually they ease with time.'
          }
        ],
        hints: ['Think about what disappointment might tell Luca about what he cares about.', 'Is feeling bad after a loss unusual, or common?'],
        scaffold: 'Go through each statement and ask: is it about what the feeling tells Luca, or about getting rid of the feeling?',
        partialFeedback: 'You’re on the right track. More than one of these statements is accurate.',
        explanation:
          'Disappointment and frustration after a loss are normal. They show that the game mattered to Luca and can even help the team decide what to practice. Switching them off isn’t possible or needed; they usually ease over time.'
      },
      {
        id: 'E-P1-2',
        concept: 'C02-1',
        level: 2,
        type: 'match',
        prompt: 'Match each feeling with the message it might be carrying.',
        items: [
          { id: 'i1', text: 'Fear while standing at the edge of a high diving board', answer: 't1' },
          { id: 'i2', text: 'Guilt after snapping at a younger brother', answer: 't2' },
          { id: 'i3', text: 'Sadness when a grandparent moves far away', answer: 't3' },
          { id: 'i4', text: 'Anger when a teammate takes credit for an idea that wasn’t theirs', answer: 't4' }
        ],
        targets: [
          { id: 't1', label: 'Something might be risky, so take care' },
          { id: 't2', label: 'I went against what I care about, so I could make it right' },
          { id: 't3', label: 'Someone who matters to me is further away now' },
          { id: 't4', label: 'Something feels unfair' }
        ],
        hints: ['For each feeling, ask: what is it about? A risk, a mistake, a loss or something unfair?'],
        scaffold: 'Look at what happened in each situation. Is it a risk, a mistake, a loss or something unfair? Then find the message that fits.',
        partialFeedback: 'Some of your matches fit. Look again at what each situation is about.',
        explanation:
          'Each unpleasant feeling points to something: fear to a possible risk, guilt to a chance to make things right, sadness to a loss and anger to something unfair. That’s why these feelings can be useful, not just uncomfortable.'
      },
      {
        id: 'E-P1-3',
        concept: 'C02-1',
        level: 2,
        scenario: {
          characters: [{ name: 'Hiro' }],
          text: 'A month after his best friend moved away, Hiro still feels sad sometimes, especially at lunch. He video-calls his friend on weekends and has started sitting with a new group at school.'
        },
        prompt: 'What’s the most reasonable way to think about how Hiro is doing?',
        options: [
          { id: 'a', text: 'His sadness has eased, and he’s found ways to stay connected and meet new people. Feeling sad about the move was a normal part of the change.', correct: true },
          {
            id: 'b',
            text: 'Hiro still feels sad sometimes, so he hasn’t dealt with it properly.',
            misconception: 'M02-A',
            feedback: 'Missing a friend now and then is normal, even when things are going well. A feeling doesn’t have to disappear completely for someone to be coping. Hiro’s sadness has eased, and he’s staying connected.'
          },
          {
            id: 'c',
            text: 'It would have been better if Hiro had never felt sad about the move at all.',
            misconception: 'M02-A',
            feedback: 'Hiro’s sadness showed how much the friendship mattered, and it may be part of why he keeps in touch. Never feeling sad about losing daily time with a best friend wouldn’t be realistic, or necessarily better.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        hints: ['Compare how Hiro feels now with how he felt when his friend first left.'],
        scaffold: 'Look at what has changed for Hiro: how often he feels sad, and what he is doing.',
        explanation:
          'Sadness about a friend moving away is normal, and it usually eases with time. Hiro still misses his friend sometimes, and that’s okay. He’s coping by staying in touch and making new connections.'
      },
      {
        id: 'E-P1-4',
        concept: 'C02-1',
        level: 3,
        scenario: {
          characters: [{ name: 'Bella' }],
          text: 'Bella used to love singing. At last year’s school concert, she felt so nervous that her voice shook. Since then, she has said no to every chance to sing in front of others, so she never has to feel that way again. She misses singing.'
        },
        prompt: 'What’s the most reasonable way to think about this?',
        options: [
          {
            id: 'a',
            text: 'Staying away from the nervous feeling has also kept Bella from something she loves. Nerves before performing are common and often get easier to handle with practice. Small steps, like singing for a couple of friends first, could help her get back to it.',
            correct: true
          },
          {
            id: 'b',
            text: 'Bella is doing the right thing. If something makes you nervous, it’s best to stay away from it so the feeling goes away.',
            misconception: 'M02-A',
            feedback: 'Avoiding the nervous feeling has also kept Bella from something she loves. Nerves before performing are very common, and they don’t need to disappear for someone to perform. They often get easier to handle with practice and support.'
          },
          {
            id: 'c',
            text: 'Bella should sign up for a solo at the biggest concert of the year, so she gets over her nerves in one go.',
            inaccurate: true,
            feedback: 'Jumping straight to the hardest step isn’t the only option, and it may feel like too much. Smaller steps, like singing for a few friends first, can make nerves easier to work with.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        scaffold: 'Think about what Bella has given up to avoid feeling nervous, and whether the nerves need to disappear completely for her to sing again.',
        explanation:
          'Trying never to feel nervous has cost Bella something she loves. Nervousness before performing is a normal, unpleasant feeling, not a sign she should stop. Working with it, one small step at a time, is more likely to help than avoiding it.'
      },

      // C02-2 Managing isn't hiding
      {
        id: 'E-P2-1',
        concept: 'C02-2',
        level: 1,
        type: 'multi',
        scenario: {
          characters: [{ name: 'Tara' }],
          text: 'Before her first soccer match, Tara feels so nervous that her hands are shaking. Her coach tells her, “Nerves are normal. Let’s find a way to work with them.”'
        },
        prompt: 'Which of these could help Tara manage her nerves?',
        options: [
          { id: 'a', text: 'Taking a few slow, deep breaths', correct: true },
          { id: 'b', text: 'Reminding herself, “I’ve practiced for this. Nerves mean I care.”', correct: true },
          { id: 'c', text: 'Telling a teammate how she feels', correct: true },
          {
            id: 'd',
            text: 'Keeping a blank face and pushing the nerves down until they disappear',
            misconception: 'M02-B',
            feedback: 'Pushing nerves down usually doesn’t make them disappear, and it’s only one option. Breathing, encouraging self-talk and talking to someone work with the feeling instead.'
          }
        ],
        hints: ['Her coach said to work with the nerves, not to get rid of them.', 'Look for options that calm her body, change how she sees the nerves or involve another person.'],
        scaffold: 'Ask of each option: does it work with Tara’s nerves, or does it just try to hide them?',
        partialFeedback: 'You’re on the right track. There’s more than one helpful strategy here.',
        explanation:
          'Slow breathing calms the body, encouraging self-talk changes how Tara sees her nerves, and talking to a teammate brings in support. Each one works with the feeling. Pushing nerves down usually doesn’t make them go away.'
      },
      {
        id: 'E-P2-2',
        concept: 'C02-2',
        level: 2,
        type: 'match',
        prompt: 'Match each action with the kind of strategy it is.',
        items: [
          { id: 'i1', text: 'Moving to a quieter table when friends get too loud to study', answer: 'situation' },
          { id: 'i2', text: 'Listening to a favorite song to take a break from a worry', answer: 'attention' },
          { id: 'i3', text: 'Thinking, “One bad grade doesn’t decide everything. I can ask for help.”', answer: 'rethink' },
          { id: 'i4', text: 'Taking slow breaths before walking on stage', answer: 'body' },
          { id: 'i5', text: 'Smiling and saying “I’m fine” while feeling upset inside', answer: 'hide' }
        ],
        targets: [
          { id: 'situation', label: 'Changing the situation' },
          { id: 'attention', label: 'Shifting attention' },
          { id: 'rethink', label: 'Rethinking it' },
          { id: 'body', label: 'Calming the body' },
          { id: 'hide', label: 'Hiding the feeling' }
        ],
        hints: ['For each action, ask what it changes: where the person is, what they focus on, how they think, how their body feels or what they show.'],
        scaffold: 'Take one action at a time. Is the person changing where they are, what they focus on, how they think about it, how their body feels or only what others can see?',
        partialFeedback: 'Some of your matches fit. Look again at what each action changes.',
        explanation:
          'Each action is a different way to manage a feeling. Hiding a feeling is one strategy, but only one of many, and it changes what others see more than how the person feels inside.'
      },
      {
        id: 'E-P2-3',
        concept: 'C02-2',
        level: 2,
        scenario: {
          characters: [{ name: 'Elif' }],
          text: 'Elif is furious when her younger brother deletes her saved game. She wants to yell at him. Instead, she goes to her room for ten minutes, then tells him calmly how upset she is and asks him to say sorry.'
        },
        prompt: 'What best describes what Elif did?',
        options: [
          { id: 'a', text: 'She managed her anger. She gave it time to cool down, then still told her brother how she felt.', correct: true },
          {
            id: 'b',
            text: 'She hid her anger, which is what managing emotions means.',
            misconception: 'M02-B',
            feedback: 'Elif didn’t hide her anger. She told her brother she was upset. Managing it meant choosing when and how to show it, not keeping it secret.'
          },
          {
            id: 'c',
            text: 'She should have yelled right away, because holding in a feeling for even a minute is unhealthy.',
            inaccurate: true,
            feedback: 'A short pause isn’t the same as bottling a feeling up. Elif still expressed her anger, just in a way that was more likely to solve the problem.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        hints: ['Did Elif keep her anger a secret?'],
        scaffold: 'Look at the two things Elif did: what she did first, and what she did after ten minutes.',
        explanation:
          'Elif felt angry and didn’t pretend otherwise. She paused to let the feeling cool, then expressed it in a way her brother could hear. That’s managing an emotion: shaping how and when it’s shown, not hiding it.'
      },
      {
        id: 'E-P2-4',
        concept: 'C02-2',
        level: 3,
        scenario: {
          characters: [{ name: 'Seth' }],
          text: 'Seth has felt jealous since his best friend started spending more time with a new group. Every time the feeling comes up, Seth tells himself, “Stop it, it’s stupid,” and acts like he doesn’t care. Weeks later, the jealousy is still there, and he has started snapping at his friend over small things.'
        },
        prompt: 'What’s going on, and what might help?',
        options: [
          {
            id: 'a',
            text: 'Pushing the feeling down hasn’t made it go away, and it seems to be coming out in other ways. Naming it, thinking about what it’s about and talking honestly with his friend or someone he trusts could help.',
            correct: true
          },
          {
            id: 'b',
            text: 'Seth just needs to push the feeling down harder until it disappears.',
            misconception: 'M02-B',
            feedback: 'Seth has been pushing the jealousy down for weeks, and it’s still there. Hiding a feeling often doesn’t make it go away. Strategies that work with the feeling, like naming it or talking about it, are more likely to help.'
          },
          {
            id: 'c',
            text: 'Seth should tell his friend he’s not allowed to hang out with the new group.',
            inaccurate: true,
            feedback: 'That would try to control his friend instead of managing his own feeling. Talking honestly about how he feels is more likely to help the friendship.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        scaffold: 'Think about what pushing the feeling down has done so far, and what strategies might work with the feeling instead.',
        explanation:
          'Weeks of pushing the jealousy down haven’t made it go away, and it’s leaking out as snapping. Naming the feeling, understanding what it’s about, perhaps missing his friend, and talking about it are more likely to help Seth and the friendship.'
      },

      // C02-3 Same event, different feelings
      {
        id: 'E-P3-1',
        concept: 'C02-3',
        level: 1,
        type: 'multi',
        scenario: {
          characters: [
            { name: 'Femi', feels: 'Feels thrilled', detail: 'Plays in the school band and has been hoping for a chance to perform.' },
            { name: 'Isla', feels: 'Feels disappointed', detail: 'Runs track and was hoping to win the relay this year.' },
            { name: 'Omar', feels: 'Feels relieved and a bit nervous', detail: 'Doesn’t enjoy sports day, but feels shy about being on stage.' }
          ],
          text: 'The school announces that this year’s sports day will be replaced by a talent show. Select each student to learn a little more about them.'
        },
        prompt: 'Which of these help explain why they feel so differently about the same news?',
        options: [
          { id: 'a', text: 'What each of them enjoys', correct: true },
          { id: 'b', text: 'What each of them was hoping for this year', correct: true },
          { id: 'c', text: 'That one piece of news can bring up more than one feeling at once', correct: true },
          {
            id: 'd',
            text: 'Some of them are feeling the wrong way about the news',
            misconception: 'M02-C',
            feedback: 'There isn’t one right way to feel about the change. Each reaction makes sense given what the news means to each student.'
          }
        ],
        hints: ['Select each student to learn more about them.', 'Look at Omar. Is he feeling just one thing?'],
        scaffold: 'For each student, ask: what does a talent show mean to them? Then look at whether anyone feels more than one thing.',
        partialFeedback: 'You’re on the right track. Several things help explain their different feelings.',
        explanation:
          'Femi gets the chance he hoped for, Isla loses one, and Omar is glad to skip sports day but shy about the stage. The same news means something different to each of them, and Omar shows that one event can bring up mixed feelings.'
      },
      {
        id: 'E-P3-2',
        concept: 'C02-3',
        level: 2,
        scenario: {
          characters: [{ name: 'Dani' }],
          text: 'Dani’s older sister is leaving for college in another state. At the farewell dinner, Dani feels proud of her sister and happy for her, but also sad and a bit lonely. Dani wonders, “Is it wrong to feel sad when this is good news?”'
        },
        prompt: 'What’s the most accurate way to think about Dani’s feelings?',
        options: [
          { id: 'a', text: 'Mixed feelings are common when good news also means a loss. Dani can be happy for her sister and sad to see her go at the same time.', correct: true },
          {
            id: 'b',
            text: 'Dani should feel only happy, because it’s good news for her sister.',
            misconception: 'M02-C',
            feedback: 'There isn’t one right feeling for a big change like this. Dani’s sadness doesn’t cancel out her happiness. Both make sense.'
          },
          {
            id: 'c',
            text: 'Her sadness means she isn’t really happy for her sister.',
            misconception: 'M02-C',
            feedback: 'Being sad about missing someone and happy for them can both be true at once. One feeling doesn’t cancel out the other.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        hints: ['Can one event be both good and hard for the same person?'],
        scaffold: 'Think about two parts of the same event: the good news for Dani’s sister, and Dani seeing her less often.',
        explanation:
          'Big changes often bring mixed feelings. Dani’s pride and happiness are about her sister’s good news, and her sadness is about missing her. Both feelings are real.'
      },
      {
        id: 'E-P3-3',
        concept: 'C02-3',
        level: 2,
        type: 'match',
        prompt: 'A storm cancels Saturday’s soccer game. Match each player’s feeling with what the news might mean to them.',
        items: [
          { id: 'i1', text: 'Feels relieved', answer: 't1' },
          { id: 'i2', text: 'Feels disappointed', answer: 't2' },
          { id: 'i3', text: 'Feels excited', answer: 't3' },
          { id: 'i4', text: 'Feels relieved, but a little guilty', answer: 't4' }
        ],
        targets: [
          { id: 't1', label: 'Gets extra time to finish a big project' },
          { id: 't2', label: 'Was going to play their first game as team captain' },
          { id: 't3', label: 'Loves watching storms from the window' },
          { id: 't4', label: 'Was nervous about the game, but knows the team was looking forward to it' }
        ],
        hints: ['Think about what each player was expecting from Saturday.'],
        scaffold: 'For each feeling, ask: what would make someone feel this way about a canceled game? Look for the match that explains two feelings at once.',
        partialFeedback: 'Some of your matches fit. Look again at what each player was expecting.',
        explanation:
          'The same news meant extra time, a missed chance, a fun storm or a mix of relief and guilt. Different meanings lead to different feelings, including mixed ones.'
      },
      {
        id: 'E-P3-4',
        concept: 'C02-3',
        level: 3,
        scenario: {
          characters: [{ name: 'Quinn' }],
          text: 'Every year, Quinn’s family celebrates Grandma’s birthday at her house. This year, the party is moving to a big restaurant. Quinn’s cousins are thrilled. Quinn is looking forward to seeing everyone, but also feels sad, because the parties at Grandma’s house hold special memories for her. A cousin says, “Why are you being so dramatic? Everyone else is happy.”'
        },
        prompt: 'What’s the most reasonable way to think about this?',
        options: [
          { id: 'a', text: 'The change may mean something different to Quinn because of her memories. Her mixed feelings make sense, even if her cousins feel differently.', correct: true },
          {
            id: 'b',
            text: 'If everyone else is happy, Quinn should be too. She’s overreacting.',
            misconception: 'M02-C',
            feedback: 'People can feel differently about the same change. Quinn has memories and reasons her cousins may not share, so her feelings make sense.'
          },
          {
            id: 'c',
            text: 'Quinn’s cousins must not care about Grandma’s house at all.',
            inaccurate: true,
            feedback: 'Being excited about the restaurant doesn’t mean the cousins don’t care. The change just means something different to them.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        scaffold: 'Think about what the parties at Grandma’s house might mean to Quinn, and whether they might mean something different to her cousins.',
        explanation:
          'The same change means different things to different people. For Quinn, it touches special memories, so she feels both glad and sad. Her cousins see it differently, and neither reaction is wrong.'
      }
    ],

    // ------------------------------------------------------------------ transfer test
    // New situations (a teacher leaving, climbing, social media, a school project, a TV
    // finale, a new pet) that the lessons and practice did not use, with characters who
    // appear nowhere else. Two per concept: the second is used only after extra support,
    // and the two results are recorded separately.
    transfer: [
      {
        id: 'E-T1-1',
        concept: 'C02-1',
        scenario: {
          characters: [{ name: 'Asha' }],
          text: 'Asha’s favorite teacher is leaving the school at the end of the year. Asha feels sad every time she thinks about it. A friend tells her, “Cheer up! There’s no point feeling sad about it.”'
        },
        prompt: 'What’s the most accurate way to think about Asha’s sadness?',
        options: [
          { id: 'a', text: 'Feeling sad about losing someone who matters is normal. Her sadness shows how much the teacher meant to her, and it will likely ease with time.', correct: true },
          {
            id: 'b',
            text: 'Her friend is right. Sadness is bad for her, so she should switch it off as quickly as possible.',
            misconception: 'M02-A',
            feedback: 'Sadness about a loss is a normal reaction, not something to switch off. It shows the teacher mattered to Asha, and it usually eases with time.'
          },
          {
            id: 'c',
            text: 'Feeling this sad means something must be wrong with Asha.',
            inaccurate: true,
            feedback: 'Feeling sad when someone important leaves is a common reaction. On its own, it doesn’t mean anything is wrong with her.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        explanation:
          'Asha’s sadness fits the situation: someone who matters to her is leaving. Unpleasant feelings like this are normal, carry a message about what matters, and usually ease over time.'
      },
      {
        id: 'E-T1-2',
        concept: 'C02-1',
        scenario: {
          characters: [{ name: 'Bruno' }],
          text: 'Bruno is trying an indoor climbing wall for the first time. Halfway up, he feels a rush of fear. He stops, checks his harness and footing, and then keeps climbing.'
        },
        prompt: 'What does this suggest about Bruno’s fear?',
        options: [
          { id: 'a', text: 'His fear helped him slow down and check that he was safe. Unpleasant feelings can be useful.', correct: true },
          {
            id: 'b',
            text: 'Fear only gets in the way. Bruno would have climbed better if he hadn’t felt any.',
            misconception: 'M02-A',
            feedback: 'Here, fear prompted Bruno to check his harness and footing, which is a useful thing to do on a climbing wall.'
          },
          {
            id: 'c',
            text: 'His fear proves the wall was truly dangerous, so he should never climb again.',
            inaccurate: true,
            feedback: 'Feelings are clues, not facts. Fear prompted a useful safety check, but it doesn’t prove the activity is too dangerous.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        explanation:
          'Bruno’s fear carried a message, “check that you’re safe,” and he acted on it. Then he kept going. Unpleasant feelings like fear can be useful signals, not just problems to get rid of.'
      },
      {
        id: 'E-T2-1',
        concept: 'C02-2',
        scenario: {
          characters: [{ name: 'Cleo' }],
          text: 'Cleo sees photos online of her friends at the movies on a night she wasn’t invited. She feels hurt and left out.'
        },
        prompt: 'Which response is the best example of Cleo managing her feelings?',
        options: [
          { id: 'a', text: 'She notices she feels hurt, puts her phone away for a while, and later asks one of her friends about it calmly.', correct: true },
          {
            id: 'b',
            text: 'She tells herself she doesn’t care, likes all the photos and pushes the hurt down every time it comes back.',
            misconception: 'M02-B',
            feedback: 'Acting like she doesn’t care might hide the feeling for a while, but it doesn’t deal with it. The hurt is likely to stick around, and her friends won’t know how she feels.'
          },
          {
            id: 'c',
            text: 'She posts an angry comment under the photos right away, because letting every feeling out is always best.',
            inaccurate: true,
            feedback: 'Sharing feelings can help, but an angry public comment in the moment may make things worse. Managing a feeling includes choosing when and how to share it.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        explanation:
          'Cleo names the feeling, takes a break from what’s making it stronger, and then deals with the problem by talking to a friend. That’s managing a feeling: working with it rather than hiding it or letting it out without thinking.'
      },
      {
        id: 'E-T2-2',
        concept: 'C02-2',
        scenario: {
          compare: [
            { name: 'Dev', text: 'Dev feels disappointed. He says, “It’s fine,” and refuses to talk or think about it. For days, he gets grumpy whenever science comes up.' },
            { name: 'Willa', text: 'Willa feels disappointed too. She lets herself be upset for an evening, then reads the teacher’s comments and thinks, “Now I know what to work on.”' }
          ],
          intro: 'Dev and Willa both got a lower grade than they hoped for on a science project.'
        },
        prompt: 'Which statement fits best?',
        options: [
          { id: 'a', text: 'Willa worked with her disappointment by giving it some time and rethinking the result. Dev mostly pushed his down, and it kept coming back.', correct: true },
          {
            id: 'b',
            text: 'Dev managed his emotions better, because he didn’t show he was upset.',
            misconception: 'M02-B',
            feedback: 'Not showing a feeling isn’t the same as managing it. Dev’s disappointment kept coming back as grumpiness, while Willa’s eased once she worked with it.'
          },
          {
            id: 'c',
            text: 'Willa only handled it well because she’s naturally calmer than Dev.',
            inaccurate: true,
            feedback: 'Personality can play a part, but Willa also used strategies: giving the feeling some time and looking at the result another way. These are things anyone can try.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        explanation:
          'Both felt disappointed. Willa let the feeling be there, then rethought the result as a guide for next time. Dev pushed his feeling down, and it kept leaking out. Managing a feeling isn’t the same as hiding it.'
      },
      {
        id: 'E-T3-1',
        concept: 'C02-3',
        scenario: {
          characters: [{ name: 'Xavi' }],
          text: 'Xavi and two friends watch the last episode of their favorite series together. One friend cheers at the ending. The other is annoyed by it. Xavi feels happy about how it ended, but sad that the show is over.'
        },
        prompt: 'What best explains their reactions?',
        options: [
          { id: 'a', text: 'The ending may mean different things to each of them. And Xavi can be happy about the ending and sad that it’s over at the same time.', correct: true },
          {
            id: 'b',
            text: 'They watched the same episode, so they should all feel the same way about it.',
            misconception: 'M02-C',
            feedback: 'People can react differently to the same ending, depending on what they hoped for and what the show meant to them.'
          },
          {
            id: 'c',
            text: 'Xavi must be confused, because you can’t feel happy and sad at once.',
            misconception: 'M02-C',
            feedback: 'Mixed feelings are common. Xavi can be happy with how it ended and sad that it’s over, because each feeling is about a different part of the same moment.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        explanation:
          'Each friend brought different hopes to the same ending, so they felt differently. Xavi’s mixed feelings make sense too: one moment can touch more than one thing a person cares about.'
      },
      {
        id: 'E-T3-2',
        concept: 'C02-3',
        scenario: {
          compare: [
            { name: 'Yara', text: 'Yara has always wanted a dog and can’t wait to meet him.' },
            { name: 'Zane', text: 'Zane was once knocked over by a big dog. He feels uneasy, but also a little curious.' }
          ],
          intro: 'Yara and Zane are twins. Their family is adopting a big, playful dog.'
        },
        prompt: 'What’s the most reasonable expectation?',
        options: [
          { id: 'a', text: 'They may feel quite differently about the new dog because of their past experiences, and Zane can feel uneasy and curious at once.', correct: true },
          {
            id: 'b',
            text: 'They’re twins, so they should feel the same way about the dog.',
            misconception: 'M02-C',
            feedback: 'Even twins bring different experiences to the same event. Zane’s past experience with a big dog can make the same news feel different to him.'
          },
          {
            id: 'c',
            text: 'Zane’s unease means he’ll never like the dog.',
            inaccurate: true,
            feedback: 'Feelings can change as experiences change. Zane’s unease makes sense now, and it may shift as he gets to know the dog.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        explanation:
          'Yara and Zane face the same event, but Zane’s past experience gives it a different meaning for him. His mix of unease and curiosity makes sense, and it may change over time.'
      }
    ],

    completion: {
      rule: 'Every concept has an independent transfer attempt. A concept counts as mastered only with an accurate first attempt in a new situation (Demonstrated transfer).',
      masteredStatus: 'transfer'
    },

    references: [
      {
        type: 'educational',
        org: 'UNICEF Latin America and the Caribbean',
        title: 'How to Understand Your Emotions',
        url: 'https://www.unicef.org/lac/en/crianza/seguridad-proteccion/how-to-understand-your-emotions',
        usedFor: 'Emotions as natural and carrying messages (fear, frustration, sadness), not bottling feelings up, healthy outlets and asking a trusted adult for help.'
      },
      {
        type: 'academic',
        citation:
          'Ford, B. Q., Lam, P., John, O. P., & Mauss, I. B. (2018). The psychological health benefits of accepting negative emotions and thoughts: Laboratory, diary, and longitudinal evidence. Journal of Personality and Social Psychology, 115(6), 1075–1092.',
        url: 'https://doi.org/10.1037/pspp0000157',
        usedFor: 'Accepting unpleasant emotions, rather than judging them, is linked with less negative emotion and better psychological health (What emotions do).'
      },
      {
        type: 'academic',
        citation:
          'Kashdan, T. B., Barrett, L. F., & McKnight, P. E. (2015). Unpacking emotion differentiation: Transforming unpleasant experience by perceiving distinctions in negativity. Current Directions in Psychological Science, 24(1), 10–16.',
        url: 'https://doi.org/10.1177/0963721414550708',
        usedFor: 'Naming unpleasant feelings precisely (emotion differentiation) and its links with coping.'
      },
      {
        type: 'academic',
        citation: 'Gross, J. J. (2002). Emotion regulation: Affective, cognitive, and social consequences. Psychophysiology, 39(3), 281–291.',
        url: 'https://doi.org/10.1017/S0048577201393198',
        usedFor: 'The process model of emotion regulation, and why hiding a feeling (suppression) reduces what others see but not the feeling itself (Managing isn’t hiding).'
      },
      {
        type: 'academic',
        citation:
          'Gross, J. J., & John, O. P. (2003). Individual differences in two emotion regulation processes: Implications for affect, relationships, and well-being. Journal of Personality and Social Psychology, 85(2), 348–362.',
        url: 'https://doi.org/10.1037/0022-3514.85.2.348',
        usedFor: 'Habitual reappraisal and suppression and their links with well-being and relationships.'
      },
      {
        type: 'academic',
        citation: 'Siemer, M., Mauss, I., & Gross, J. J. (2007). Same situation—different emotions: How appraisals shape our emotions. Emotion, 7(3), 592–600.',
        url: 'https://doi.org/10.1037/1528-3542.7.3.592',
        usedFor: 'Appraisals explain why people feel different emotions in the same situation (Same event, different feelings).'
      },
      {
        type: 'academic',
        citation: 'Larsen, J. T., McGraw, A. P., & Cacioppo, J. T. (2001). Can people feel happy and sad at the same time? Journal of Personality and Social Psychology, 81(4), 684–696.',
        url: 'https://doi.org/10.1037/0022-3514.81.4.684',
        usedFor: 'Mixed emotions, for example on graduation day or when moving out.'
      }
    ]
  });
})((globalThis.ML = globalThis.ML || {}));
