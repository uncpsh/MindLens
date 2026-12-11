/*
 * Module 03: Understanding Anxiety & Depression
 *
 * Full learning content for the MindLens learning engine. Everything a student sees in
 * this module comes from this file; the engine supplies the logic.
 *
 * Answer mapping keys (one per option):
 *   correct: true          accurate understanding of the question's concept
 *   misconception: 'M03-A' evidence of a catalogued misconception
 *   inaccurate: true        inaccurate, but not one of the catalogued misconceptions
 *   unsure: true            "I'm not sure" (insufficient evidence)
 *   clarify: true           "I have a different interpretation" (opens clarifying statements)
 *
 * Sensitivity notes for reviewers: this is the most sensitive module. Conditions are
 * described at the level of public educational sources (NIMH, WHO, CDC). The NIMH
 * two-week description is attributed and framed as what professionals look at, never as
 * a self-check. Situations avoid crisis content; where distress lasts, the accurate
 * option points to a trusted adult or other support.
 *
 * Status: DRAFT. Written for the prototype; needs literature verification and review by
 * qualified mental health educators before use with young people.
 */
(function (ML) {
  'use strict';

  ML.content.registerModule({
    id: 'anxiety-depression',
    version: '0.1.0',
    reviewStatus: 'draft',
    reviewNote:
      'Draft prototype content. It needs literature verification and review by qualified mental health educators before it is used with young people.',
    settings: { maxFollowUps: 3, maxSupportRounds: 2, exitLevel: 2 },

    objectives: [
      'Explain how everyday worry and sadness differ from anxiety disorders and depression.',
      'Describe why how long something lasts, how intense it is and how much it affects everyday life matter more than any single sign.',
      'Explain why depression is more than sadness and isn’t something a person can simply think their way out of.',
      'Recognize that people can be having a hard time even when they seem fine, without labelling anyone.',
      'Know that only professionals diagnose, and that reaching out is reasonable whenever difficulties last or get in the way.',
      'Apply these ideas to situations you haven’t seen before.'
    ],

    // ------------------------------------------------------------------ concepts
    concepts: [
      {
        id: 'C03-1',
        title: 'Everyday worry or something more?',
        misconception: 'M03-A',
        prerequisites: [],
        summary:
          'Feeling anxious is a common part of life and often passes. An anxiety disorder is a mental health condition where worry or fear lasts, is hard to control and gets in the way of everyday life. One sign can’t tell us much, and only qualified professionals can diagnose.'
      },
      {
        id: 'C03-2',
        title: 'More than sadness',
        misconception: 'M03-B',
        prerequisites: ['C03-1'],
        summary:
          'Depression is a mental health condition that involves more than sadness, such as losing interest, low energy and trouble concentrating. It lasts and affects everyday life. It isn’t a choice, so “just think positive” doesn’t fit, and reaching out for support is a reasonable step.'
      },
      {
        id: 'C03-3',
        title: 'Not always visible',
        misconception: 'M03-C',
        prerequisites: ['C03-1', 'C03-2'],
        summary:
          'People can be having a hard time even when they seem fine. Difficulties can be hidden, or show in less obvious ways like irritability or pulling away. Lasting changes tell us more than appearances, and checking in kindly is reasonable, without labelling anyone.'
      }
    ],

    misconceptions: [
      {
        id: 'M03-A',
        concept: 'C03-1',
        statement: 'Experiencing anxiety automatically means someone has an anxiety disorder.',
        note: 'Also covers labelling yourself or others from a single sign, such as one nervous day or a body reaction.'
      },
      {
        id: 'M03-B',
        concept: 'C03-2',
        statement: 'Depression is simply feeling sad and can always be overcome by thinking positively.',
        note: 'Covers both parts: treating depression as the same as sadness (so any sadness looks like depression), and treating it as a matter of attitude.'
      },
      {
        id: 'M03-C',
        concept: 'C03-3',
        statement: 'Someone must appear visibly distressed to be experiencing psychological difficulties.',
        note: 'Covers judging how someone is doing from appearance, grades, busyness or social media.'
      }
    ],

    // ------------------------------------------------------------------ check-in
    preAssessment: [
      {
        id: 'A-PRE-1',
        concept: 'C03-1',
        scenario: {
          characters: [{ name: 'Bea' }],
          text: 'Bea is trying out for a solo in the school choir on Friday. She has felt worried about it all week, and on Thursday night she has trouble falling asleep. At school she still seems cheerful. She tells a friend, “I think I have anxiety.”'
        },
        prompt: 'What can we reasonably conclude about Bea’s experience?',
        options: [
          { id: 'A', text: 'Her worry and poor sleep mean she has an anxiety disorder.', misconception: 'M03-A' },
          {
            id: 'B',
            text: 'Worry before something important is common. One worried week can’t tell us she has a condition. How long it lasts and how much it gets in the way would matter more.',
            correct: true
          },
          { id: 'C', text: 'She seems cheerful at school, so she can’t really be that worried.', misconception: 'M03-C' },
          { id: 'D', text: 'I have a different interpretation.', clarify: true },
          { id: 'E', text: 'I’m not sure.', unsure: true }
        ],
        clarify: {
          prompt: 'Which of these statements are closest to your understanding?',
          statements: [
            { id: 's1', text: 'Feeling this worried before something big suggests an anxiety disorder.', misconception: 'M03-A' },
            { id: 's2', text: 'If someone seems cheerful, they’re probably not really worried.', misconception: 'M03-C' },
            { id: 's3', text: 'Worry is a common reaction to something important or uncertain.', correct: true, concept: 'C03-1' },
            { id: 's4', text: 'How long worry lasts and how much it gets in the way matter more than one worried week.', correct: true, concept: 'C03-1' },
            { id: 'none', text: 'None of these', none: true }
          ]
        }
      },
      {
        id: 'A-PRE-2',
        concept: 'C03-2',
        scenario: {
          compare: [
            {
              name: 'Carlos',
              text: 'Carlos’s team lost the last game of the season. He felt really down that evening and the next day. By the weekend, he was joking around with his teammates again.'
            },
            {
              name: 'Dana',
              text: 'For over a month, Dana has felt low and empty most days. She has stopped drawing, which she used to love, is sleeping badly and finds it hard to focus in class. She still goes to school every day.'
            }
          ],
          intro: 'Carlos and Dana have both been feeling down.'
        },
        prompt: 'What’s the most accurate way to understand these two experiences?',
        options: [
          { id: 'A', text: 'They’re both just sad. Dana could feel better if she tried harder to think positively.', misconception: 'M03-B' },
          {
            id: 'B',
            text: 'Carlos’s sadness fits a common reaction to a disappointment. Dana’s low mood has lasted longer and affects her daily life, so it would be reasonable for her to talk to a trusted adult. Only a professional could say whether it’s a condition.',
            correct: true
          },
          { id: 'C', text: 'Both of them have depression, because both of them feel down.', misconception: 'M03-B' },
          { id: 'D', text: 'Dana still goes to school every day, so she can’t be struggling much.', misconception: 'M03-C' },
          { id: 'E', text: 'I have a different interpretation.', clarify: true },
          { id: 'F', text: 'I’m not sure.', unsure: true }
        ],
        clarify: {
          prompt: 'Which of these statements are closest to your understanding?',
          statements: [
            { id: 's1', text: 'Depression is basically the same as feeling sad.', misconception: 'M03-B' },
            { id: 's2', text: 'Someone could get over depression by deciding to think positively.', misconception: 'M03-B' },
            {
              id: 's3',
              text: 'Depression involves more than sadness, like losing interest in things, and it lasts and affects daily life.',
              correct: true,
              concept: 'C03-2'
            },
            { id: 's4', text: 'People can be struggling even when they keep showing up and doing their usual things.', correct: true, concept: 'C03-3' },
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
        id: 'A-FU-1A',
        concept: 'C03-1',
        scenario: {
          characters: [{ name: 'Eli' }],
          text: 'Eli starts a summer job at a grocery store next week. He keeps wondering whether he’ll make mistakes, and his stomach feels uneasy when he pictures the first day. He’s still sleeping fine and hanging out with friends.'
        },
        prompt: 'What’s the most reasonable way to understand Eli’s worry?',
        options: [
          { id: 'a', text: 'Eli’s worry means he has an anxiety disorder.', misconception: 'M03-A' },
          {
            id: 'b',
            text: 'Worry about starting something new is common. It isn’t stopping him from sleeping or seeing friends, and one worry like this can’t tell us he has a condition.',
            correct: true
          },
          { id: 'c', text: 'Eli should get a diagnosis, because any worry is a warning sign.', misconception: 'M03-A' },
          { id: 'd', text: 'I see it differently.', clarify: true },
          { id: 'e', text: 'I’m not sure.', unsure: true }
        ]
      },
      {
        id: 'A-FU-1B',
        concept: 'C03-1',
        scenario: {
          compare: [
            { name: 'Fatima', text: 'Fatima feels worried before tests, but the worry eases afterwards and she still enjoys her weekends.' },
            {
              name: 'Gus',
              text: 'For several months, Gus has worried about lots of different things almost every day. The worry is so strong that he has started skipping basketball practice and turning down invitations.'
            }
          ]
        },
        prompt: 'Which statement is most accurate?',
        options: [
          { id: 'a', text: 'Both of them have anxiety disorders, because both of them worry.', misconception: 'M03-A' },
          { id: 'b', text: 'Neither of them needs any support, since everyone worries.', inaccurate: true },
          {
            id: 'c',
            text: 'Fatima’s worry looks like everyday worry. Gus’s worry has lasted months and is getting in the way of things he cares about, so it would make sense for him to talk to a trusted adult. Only a professional could say whether it’s a condition.',
            correct: true
          },
          { id: 'd', text: 'I see it differently.', clarify: true },
          { id: 'e', text: 'I’m not sure.', unsure: true }
        ]
      },
      {
        id: 'A-FU-2A',
        concept: 'C03-2',
        scenario: {
          characters: [{ name: 'Hailey' }],
          text: 'For the past few weeks, Hailey has lost interest in the band she used to love practicing with. She feels tired most days and has stopped replying to her friends’ messages. Her cousin tells her, “Just look on the bright side and you’ll snap out of it.”'
        },
        prompt: 'What’s the most accurate way to think about this?',
        options: [
          { id: 'a', text: 'Her cousin is right. Feeling low is really just sadness, and thinking positively always fixes it.', misconception: 'M03-B' },
          {
            id: 'b',
            text: 'What Hailey is going through has lasted weeks and involves more than sadness. It isn’t something she can just switch off, so talking to a trusted adult would be a reasonable step.',
            correct: true
          },
          { id: 'c', text: 'Hailey just needs to decide to be happier. Anyone can do that.', misconception: 'M03-B' },
          { id: 'd', text: 'I see it differently.', clarify: true },
          { id: 'e', text: 'I’m not sure.', unsure: true }
        ]
      },
      {
        id: 'A-FU-2B',
        concept: 'C03-2',
        scenario: {
          characters: [{ name: 'Ivan' }],
          text: 'Ivan’s best friend moved to another state last weekend. Ivan has felt sad for a few days and misses him, but he still enjoys soccer and is planning a video call with his friend.'
        },
        prompt: 'What’s the most reasonable way to understand Ivan’s sadness?',
        options: [
          { id: 'a', text: 'Ivan feels sad, so he has depression.', misconception: 'M03-B' },
          {
            id: 'b',
            text: 'Feeling sad for a few days after a friend moves away is a common reaction. Depression is more than sadness: it lasts and gets in the way of daily life, and Ivan is still enjoying things.',
            correct: true
          },
          { id: 'c', text: 'Ivan shouldn’t feel sad at all. He should only think about the positives.', misconception: 'M03-B' },
          { id: 'd', text: 'I see it differently.', clarify: true },
          { id: 'e', text: 'I’m not sure.', unsure: true }
        ]
      },
      {
        id: 'A-FU-3A',
        concept: 'C03-3',
        scenario: {
          characters: [{ name: 'Jas' }],
          text: 'Jas is known as the funny one in class and always has a joke ready. She has told a close friend that for weeks she has felt worried and low most days and has been sleeping badly. In class, she still seems her usual cheerful self.'
        },
        prompt: 'What does this situation suggest?',
        options: [
          { id: 'a', text: 'Jas can’t really be struggling, because she seems cheerful in class.', misconception: 'M03-C' },
          {
            id: 'b',
            text: 'People can be having a hard time even when they seem fine on the outside. Since this has lasted weeks, it would be reasonable for Jas to talk to a trusted adult, and her friend could encourage that.',
            correct: true
          },
          { id: 'c', text: 'If Jas were really struggling, she’d be crying or staying home.', misconception: 'M03-C' },
          { id: 'd', text: 'I see it differently.', clarify: true },
          { id: 'e', text: 'I’m not sure.', unsure: true }
        ]
      },
      {
        id: 'A-FU-3B',
        concept: 'C03-3',
        scenario: {
          characters: [{ name: 'Keiko' }],
          text: 'Keiko gets good grades, plays on the volleyball team and always says “I’m fine” when asked. Her older brother notices that for the last month she has been quieter at dinner, snapping at small things and spending most evenings alone in her room.'
        },
        prompt: 'What’s the most reasonable way to think about this?',
        options: [
          { id: 'a', text: 'Keiko is doing well at school and sports, so she must be fine.', misconception: 'M03-C' },
          {
            id: 'b',
            text: 'A hard time doesn’t always look like obvious sadness. Changes that last for weeks are worth noticing, and her brother could gently check in with her or talk to a trusted adult.',
            correct: true
          },
          { id: 'c', text: 'Her brother should tell her she has depression.', inaccurate: true },
          { id: 'd', text: 'I see it differently.', clarify: true },
          { id: 'e', text: 'I’m not sure.', unsure: true }
        ]
      }
    ],

    // Clarifying statements used when a student picks "I see it differently" on a follow-up.
    conceptClarify: {
      'C03-1': {
        prompt: 'Which of these statements are closest to what you think?',
        statements: [
          { id: 's1', text: 'Feeling anxious means something is wrong with a person’s mental health.', misconception: 'M03-A' },
          { id: 's2', text: 'Worry is a common response to things that feel important or uncertain.', correct: true, concept: 'C03-1' },
          { id: 's3', text: 'How long worry lasts, how strong it is and how much it gets in the way all matter.', correct: true, concept: 'C03-1' },
          { id: 's4', text: 'Only a qualified professional can say whether someone has an anxiety disorder.', correct: true, concept: 'C03-1' },
          { id: 'none', text: 'None of these', none: true }
        ]
      },
      'C03-2': {
        prompt: 'Which of these statements are closest to what you think?',
        statements: [
          { id: 's1', text: 'Depression is just another word for feeling sad.', misconception: 'M03-B' },
          { id: 's2', text: 'People with depression could feel better if they just thought more positively.', misconception: 'M03-B' },
          { id: 's3', text: 'Depression involves more than sadness and lasts longer than a bad day or two.', correct: true, concept: 'C03-2' },
          { id: 's4', text: 'Depression isn’t a choice, and it’s reasonable to reach out for support.', correct: true, concept: 'C03-2' },
          { id: 'none', text: 'None of these', none: true }
        ]
      },
      'C03-3': {
        prompt: 'Which of these statements are closest to what you think?',
        statements: [
          { id: 's1', text: 'If someone is struggling, you can usually tell by looking at them.', misconception: 'M03-C' },
          { id: 's2', text: 'People who seem cheerful or busy are probably doing fine.', misconception: 'M03-C' },
          { id: 's3', text: 'People can have a hard time even when they seem fine on the outside.', correct: true, concept: 'C03-3' },
          { id: 's4', text: 'A hard time can show in different ways, like being irritable, tired or quieter than usual.', correct: true, concept: 'C03-3' },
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
      'C03-1': {
        challenge: {
          id: 'A-CH-1',
          intro: 'Before we explain anything, compare these two experiences.',
          scenario: {
            compare: [
              {
                name: 'Liam',
                text: 'Liam feels jittery for a few days before auditioning for the school musical. After the audition, the jitters fade and he goes out with friends.'
              },
              {
                name: 'Malia',
                text: 'For most of the school year, Malia has worried almost every day about lots of things, like grades, her family and her friends. The worry is so strong that she has stopped raising her hand in class and often skips hanging out after school.'
              }
            ]
          },
          prompt: 'Both Liam and Malia have felt anxious. What’s the most important difference between their experiences?',
          options: [
            {
              id: 'a',
              text: 'Malia is just a worrier by nature.',
              bridge: 'Personality can play a part, but calling someone “a worrier” doesn’t explain much. Let’s look at features of the worry itself.'
            },
            {
              id: 'b',
              text: 'How long the worry lasts, how strong it is and how much it gets in the way of everyday life.',
              bridge: 'You picked out the three things professionals pay attention to. Let’s look at why they matter more than any single worried moment.'
            },
            {
              id: 'c',
              text: 'They both have an anxiety disorder, because they both feel anxious.',
              bridge: 'Anxiety can feel intense, so it’s understandable to think of it that way. Let’s look at why feeling anxious and having an anxiety disorder aren’t the same thing.'
            },
            { id: 'd', text: 'I’m not sure yet.', bridge: 'That’s a fair place to start. Let’s look at what sets these two experiences apart.' }
          ]
        },
        cards: [
          {
            id: 'anxiety-is-common',
            title: 'Anxiety is part of life',
            body: 'Anxiety is a feeling of worry, nervousness or unease, often about something coming up or something uncertain. Health organizations describe feeling anxious from time to time as a normal part of life.',
            points: [
              'It often shows up before tests, tryouts, new places or hard conversations.',
              'It can show in your body (a racing heart, an uneasy stomach), your thoughts (“What if…?”) and what you do (checking, double-checking).',
              'Everyday worry usually eases once the moment passes or the situation becomes familiar.'
            ],
            aside: 'Some worry can even be useful. It can push us to prepare or to be careful.'
          },
          {
            id: 'bigger-picture',
            core: true,
            kind: 'factors',
            title: 'Anxiety or an anxiety disorder?',
            body: 'Feeling anxious and having an anxiety disorder are not the same thing. An anxiety disorder is a mental health condition. Professionals look at the bigger picture, including questions like these:',
            factors: [
              { label: 'How long does it last?', text: 'Everyday worry tends to pass. With an anxiety disorder, the worry or fear doesn’t go away and can get worse over time.' },
              { label: 'How strong is it?', text: 'Does the worry fit the situation, or is it much stronger and very hard to control?' },
              { label: 'How much does it get in the way?', text: 'Is it stopping the person from going to school, seeing friends or doing things they want or need to do?' }
            ],
            aside: 'Only qualified professionals, like doctors or psychologists, can diagnose an anxiety disorder, after a careful assessment.'
          },
          {
            id: 'liam-malia',
            kind: 'compare-table',
            title: 'Liam and Malia, side by side',
            columns: ['Liam', 'Malia'],
            rows: [
              { label: 'How long?', values: ['A few days before one audition', 'Most of the school year'] },
              { label: 'How strong?', values: ['Jittery, but manageable', 'Strong, almost every day'] },
              { label: 'Effect on everyday life', values: ['Goes out with friends afterwards', 'Stopped raising her hand, skips time with friends'] }
            ],
            takeaway:
              'Liam’s jitters fit everyday anxiety. Malia’s worry has lasted a long time and gets in the way of her life, so it would make sense for her to talk to a trusted adult. That isn’t a diagnosis. It’s a reasonable next step.'
          },
          {
            id: 'reframe',
            core: true,
            kind: 'reframe',
            title: 'Rethinking a common idea',
            common: 'Experiencing anxiety means having an anxiety disorder.',
            better:
              'Anxiety is a common feeling, and it often passes. An anxiety disorder is a mental health condition where worry or fear lasts, is hard to control and gets in the way of everyday life. Only a qualified professional can identify one.',
            also: 'Labels need care. Saying “I have anxiety” after one nervous day can make a common feeling sound like a condition. The opposite matters too: if worry lasts or gets in the way, it’s worth reaching out, with or without a label.'
          },
          {
            id: 'summary',
            core: true,
            kind: 'summary',
            title: 'Key ideas',
            points: [
              'Feeling anxious sometimes is a normal part of life.',
              'How long it lasts, how strong it is and how much it gets in the way matter more than any single worried moment.',
              'Only professionals diagnose, but anyone can reach out for support.'
            ],
            extra: {
              title: 'When talking to someone could help',
              points: [
                'Worry hangs around for weeks instead of passing',
                'It feels much stronger than the situation calls for',
                'It stops someone from doing things they want or need to do'
              ],
              note: 'A trusted adult, school counselor or doctor is a good place to start. The Support and resources page lists more options.'
            }
          }
        ],
        support: [
          {
            id: 'C03-1-S1',
            kind: 'analogy',
            title: 'Think of a smoke alarm',
            intro: 'Here’s a different way to picture it.',
            body: 'A smoke alarm is meant to go off when there’s smoke. When it beeps during cooking and then goes quiet, it’s doing its job. Everyday anxiety is a bit like that: it switches on when something feels important or uncertain, then settles down. With an anxiety disorder, it’s more like an alarm that goes off very often or very loudly, even when there’s little or no smoke, and keeps getting in the way of daily life.',
            check: {
              question: 'What might an alarm that’s “doing its job” look like for a student?',
              answer: 'Feeling nervous on the morning of a big test, then calming down once it’s over.'
            }
          },
          {
            id: 'C03-1-S2',
            kind: 'timeline',
            title: 'A worry, or a pattern?',
            intro: 'Compare these two timelines.',
            timelines: [
              { label: 'Everyday worry', steps: ['A new class starts', 'Nervous for the first few days', 'Gets to know people', 'The worry fades'] },
              { label: 'A pattern worth talking about', steps: ['Worried most days', 'Still worried months later', 'Starts avoiding things', 'Worry gets in the way of school and friends'] }
            ],
            takeaway: 'Everyday worry comes and goes. Worry that lasts and gets in the way of life is a good reason to talk to a trusted adult.'
          }
        ]
      },

      'C03-2': {
        challenge: {
          id: 'A-CH-2',
          intro: 'Before we explain anything, look at these two students and think about what’s going on.',
          scenario: {
            compare: [
              {
                name: 'Nate',
                text: 'Nate didn’t make the basketball team. He felt sad and disappointed for a few days. By the next week, he had signed up for the climbing club with a friend.'
              },
              {
                name: 'Olivia',
                text: 'For about two months, Olivia has felt flat and empty most of the time. She has stopped playing piano, which she used to love, feels tired all day and can’t concentrate in class. A friend told her to “just think happy thoughts,” but it hasn’t helped.'
              }
            ]
          },
          prompt: 'Both Nate and Olivia have felt down. What’s the most accurate way to understand the difference?',
          options: [
            {
              id: 'a',
              text: 'Olivia isn’t trying hard enough to be positive.',
              bridge: 'Lots of people think low mood is mostly about attitude. Let’s look at why what Olivia is going through may be more than that.'
            },
            {
              id: 'b',
              text: 'Olivia’s experience has lasted much longer, involves more than sadness and affects her daily life.',
              bridge: 'You noticed several key differences. Let’s look at what depression can involve, and why it isn’t the same as sadness.'
            },
            {
              id: 'c',
              text: 'They’re both depressed, because they both felt sad.',
              bridge: 'Sadness can be part of depression, so it’s an understandable link. Let’s look at why sadness on its own doesn’t tell us much.'
            },
            { id: 'd', text: 'I’m not sure yet.', bridge: 'That’s a fair place to start. Let’s look at what’s different about Nate’s and Olivia’s experiences.' }
          ]
        },
        cards: [
          {
            id: 'sadness',
            title: 'Sadness is part of life',
            body: 'Sadness is a natural response to loss, disappointment or change, like a friend moving away, a pet dying or not getting picked for a team. It can hurt a lot.',
            points: [
              'It’s usually linked to something that happened.',
              'It tends to ease over days or weeks, even if it comes back now and then.',
              'People can usually still enjoy some things and get through their day.'
            ],
            aside: 'Feeling sad doesn’t mean something is wrong with a person. It’s one of the ways people respond to things that matter to them.'
          },
          {
            id: 'more-than-sadness',
            core: true,
            kind: 'factors',
            title: 'More than sadness',
            body: 'Depression is a mental health condition. Health organizations like the NIMH and the WHO describe it as different from everyday ups and downs. It can affect much more than mood, for example:',
            factors: [
              { label: 'Mood', text: 'Feeling low, empty or irritable much of the time, not only sad. In teens, it can show up as irritability or frustration.' },
              { label: 'Interest and enjoyment', text: 'Losing interest in things the person used to enjoy.' },
              { label: 'Energy and sleep', text: 'Feeling tired a lot, or changes in sleep or appetite.' },
              { label: 'Thinking and focus', text: 'Finding it hard to concentrate, or thinking very negatively about oneself.' }
            ],
            aside:
              'Depression looks different for different people. Professionals look at the whole picture over time: the NIMH notes that a diagnosis involves symptoms most of the day, nearly every day, for at least two weeks. That’s part of a careful assessment by a professional, not something to check yourself or a friend against.'
          },
          {
            id: 'nate-olivia',
            kind: 'compare-table',
            title: 'Nate and Olivia, side by side',
            columns: ['Nate', 'Olivia'],
            rows: [
              { label: 'How long?', values: ['A few days', 'About two months'] },
              { label: 'Only sadness?', values: ['Disappointed, then moved on', 'Flat, empty, tired, hard to focus'] },
              { label: 'Effect on everyday life', values: ['Joined a new club', 'Stopped piano, struggling in class'] }
            ],
            takeaway:
              'Nate’s sadness fits a common reaction to disappointment. Olivia’s experience has lasted longer, involves more than sadness and affects her daily life, so it would make sense for her to talk to a trusted adult. Only a professional could say whether it’s depression.'
          },
          {
            id: 'reframe',
            core: true,
            kind: 'reframe',
            title: 'Rethinking a common idea',
            common: 'Depression is just feeling sad, and thinking positively can always fix it.',
            better:
              'Depression is a mental health condition that involves more than sadness, and it lasts. According to the WHO, it comes from a mix of social, psychological and biological factors, not from a lack of effort or a bad attitude. So a person can’t simply think their way out of it. Reaching out for support is a reasonable step.',
            also: 'This doesn’t mean positive thoughts are useless, or that every sad day is depression. Everyday sadness is part of life, and it usually eases with time.'
          },
          {
            id: 'summary',
            core: true,
            kind: 'summary',
            title: 'Key ideas',
            points: [
              'Sadness is a natural response to loss and disappointment, and it usually eases.',
              'Depression is a mental health condition that involves more than sadness, lasts and affects everyday life.',
              'It isn’t a choice or a weakness, so “just think positive” doesn’t fit. Reaching out is a reasonable step.'
            ],
            extra: {
              title: 'If someone has felt low for a while',
              points: [
                'Telling a trusted adult, like a parent, teacher or school counselor, is a good first step',
                'A doctor or other professional can help work out what’s going on',
                'Nobody needs to know whether it’s depression before reaching out'
              ],
              note: 'The Support and resources page lists places to get support.'
            }
          }
        ],
        support: [
          {
            id: 'C03-2-S1',
            kind: 'walkthrough',
            title: 'Weeks, not days',
            intro: 'Let’s work through a new situation together, one question at a time.',
            scenario: {
              characters: [{ name: 'Paulo' }],
              text: 'Paulo used to love skateboarding with friends after school. For the last six weeks, he has mostly stayed home, sleeps badly and says everything feels “kind of gray.” His uncle tells him to cheer up and look on the bright side.'
            },
            steps: [
              { question: 'How long has this lasted?', answer: 'About six weeks, most of the time.' },
              { question: 'Is it only sadness?', answer: 'No. He has lost interest in skateboarding, is sleeping badly and feels flat.' },
              {
                question: 'Is “just cheer up” likely to be enough?',
                answer: 'Probably not. What he’s going through isn’t a matter of attitude. Talking to a trusted adult or a doctor would be a more helpful step.'
              }
            ],
            takeaway: 'Low mood that lasts and comes with other changes is more than sadness. It’s a reason to reach out, not a reason to try harder to be cheerful.'
          },
          {
            id: 'C03-2-S2',
            kind: 'analogy',
            title: 'Think of a sprained ankle',
            intro: 'Here’s a different way to picture it.',
            body: 'If someone sprains an ankle, telling them to “just walk it off” or “think positive” won’t fix it. Kind words can help them feel supported, but the ankle needs time, care and sometimes a doctor. Depression is different from an injury in many ways, but it’s similar in one: it isn’t something a person can simply decide to stop having. Support from others, and sometimes from professionals, makes more sense than “just cheer up.”',
            check: {
              question: 'What could be more helpful to say than “just cheer up”?',
              answer: 'Something like “That sounds really hard. Have you thought about talking to someone you trust?”'
            }
          }
        ]
      },

      'C03-3': {
        challenge: {
          id: 'A-CH-3',
          intro: 'Three classmates are eating lunch together. Select each one to hear what they’re thinking.',
          scenario: {
            characters: [
              { name: 'Rina', quote: true, detail: 'I’ve been worrying about my parents arguing for weeks. I just make jokes so nobody asks.' },
              { name: 'Sean', quote: true, detail: 'I’m good. A bit tired after practice, but I’m looking forward to the weekend.' },
              { name: 'Tessa', quote: true, detail: 'I keep up with everything, but I’ve felt really low for a while and don’t enjoy much anymore. I haven’t told anyone.' }
            ],
            text: 'On the outside, all three seem about the same: chatting, laughing and making plans.'
          },
          prompt: 'What does this suggest about how people’s difficulties show?',
          options: [
            {
              id: 'a',
              text: 'You can usually tell who’s struggling just by looking.',
              bridge: 'It can seem that way, since some difficulties do show. But Rina and Tessa look just like Sean from the outside. Let’s look at why.'
            },
            {
              id: 'b',
              text: 'People can be having a hard time even when they seem fine on the outside.',
              bridge: 'That’s the key idea here. Let’s look at why difficulties can be hidden, and what we can do about it.'
            },
            {
              id: 'c',
              text: 'Rina and Tessa can’t be struggling much if they’re joking and keeping up.',
              bridge: 'Joking and keeping up can make it look like everything is fine. Let’s look at why that’s not always the whole story.'
            },
            { id: 'd', text: 'I’m not sure yet.', bridge: 'That’s a fair place to start. Let’s look at how difficulties can show, or not show.' }
          ]
        },
        cards: [
          {
            id: 'hidden',
            title: 'Not always on the outside',
            body: 'Some people show it when they’re having a hard time. Many don’t. Someone can be living with worry or low mood and still smile, joke, get good grades or show up to practice.',
            points: [
              'Some people hide how they feel because they don’t want to worry others.',
              'Some don’t have the words for it yet, or think it isn’t “bad enough” to mention.',
              'Some keep busy, which can make everything look fine from the outside.'
            ],
            aside: 'The CDC notes that some children and teens keep their worries to themselves, and some with depression may not appear sad.'
          },
          {
            id: 'how-it-shows',
            core: true,
            kind: 'factors',
            title: 'A hard time can look different',
            body: 'When difficulties do show, they don’t always look like crying or obvious sadness. Changes over time often tell us more than how someone looks on one day. For example:',
            factors: [
              { label: 'Irritability', text: 'Snapping at people or getting frustrated more easily than usual.' },
              { label: 'Pulling away', text: 'Spending less time with friends, or going quiet in group chats.' },
              { label: 'Losing interest', text: 'Dropping hobbies or activities they used to enjoy.' },
              { label: 'Tiredness', text: 'Seeming worn out a lot, or mentioning that they can’t sleep.' }
            ],
            aside: 'Everyone has off days, so one of these on its own doesn’t mean much. Noticing isn’t diagnosing. Changes that last for weeks are worth a kind check-in, and the person themself is the best guide to how they feel.'
          },
          {
            id: 'what-we-see',
            kind: 'compare-table',
            title: 'What we see, and what might be going on',
            columns: ['What others see', 'What’s going on'],
            rows: [
              { label: 'Rina', values: ['Makes everyone laugh', 'Weeks of worry about home'] },
              { label: 'Sean', values: ['Seems fine', 'Is fine, just tired after practice'] },
              { label: 'Tessa', values: ['Keeps up with everything', 'Feeling low for a while, enjoying less'] }
            ],
            takeaway:
              'From the outside, all three look about the same. Asking kindly, and listening, tells us more than appearances. For Rina and Tessa, whose difficulties have lasted a while, talking to a trusted adult could help.'
          },
          {
            id: 'reframe',
            core: true,
            kind: 'reframe',
            title: 'Rethinking a common idea',
            common: 'Someone must look upset to be having a hard time.',
            better:
              'People can be having a hard time even when they seem fine. Difficulties can be hidden, or show in less obvious ways, like irritability, tiredness or pulling away. Asking kindly and listening tells us more than appearances.',
            also: 'The opposite mistake matters too: being quiet for a day doesn’t mean someone is struggling. Noticing changes is different from labelling someone.'
          },
          {
            id: 'summary',
            core: true,
            kind: 'summary',
            title: 'Key ideas',
            points: [
              'You can’t always tell how someone is doing by looking at them.',
              'Difficulties can be hidden, or show in less obvious ways. Changes that last matter more than one off day.',
              'Checking in kindly is reasonable. If a friend has been struggling for a while, encourage them to talk to a trusted adult.'
            ],
            extra: {
              title: 'Ways to check in',
              points: [
                '“You’ve seemed a bit quieter lately. How are you doing?”',
                'Listen without trying to fix everything',
                'If they’ve been struggling for a while, offer to go with them to talk to a trusted adult',
                'If you’re worried about a friend, you can talk to a trusted adult yourself'
              ],
              note: 'Nobody has to handle this alone. The Support and resources page lists places to get support.'
            }
          }
        ],
        support: [
          {
            id: 'C03-3-S1',
            kind: 'analogy',
            title: 'The duck on the pond',
            intro: 'Here’s a different way to picture it.',
            body: 'A duck gliding across a pond looks calm and relaxed. Under the water, its feet may be paddling hard to keep it going. People can be like that too: what we see on the surface doesn’t always show how hard someone is working just to get through the day.',
            check: {
              question: 'What’s one way to find out what’s going on “under the water” for a friend?',
              answer: 'Ask how they’re really doing, somewhere private, and listen to the answer.'
            }
          },
          {
            id: 'C03-3-S2',
            kind: 'walkthrough',
            title: 'Looking past the surface',
            intro: 'Let’s work through a new situation together, one question at a time.',
            scenario: {
              characters: [{ name: 'Umar' }],
              text: 'Umar is on the honor roll and always helps classmates with homework. Over the past month, he has stopped sitting with his friends at lunch, gets annoyed quickly and says he’s “just tired” when they ask.'
            },
            steps: [
              { question: 'What do others see on the surface?', answer: 'Good grades and someone who helps others.' },
              { question: 'What has changed over time?', answer: 'For a month, he has pulled away from friends and seems more irritable and tired.' },
              {
                question: 'What would be a reasonable thing for a friend to do?',
                answer: 'Check in kindly and listen. If things keep going like this, encourage him to talk to a trusted adult. A friend could also talk to a trusted adult themselves.'
              }
            ],
            takeaway: 'Good grades and helping others don’t rule out a hard time. Lasting changes are worth noticing, without jumping to labels.'
          }
        ]
      }
    },

    // ------------------------------------------------------------------ practice
    // level 1 = high support (explicit hints), 2 = moderate (one hint), 3 = low support
    // (complex situation, no hints). Hints are only shown up to the level's allowance.
    // Four items per level and four per concept: C03-1 at levels 1, 2, 2, 3;
    // C03-2 at 1, 1, 2, 3; C03-3 at 1, 2, 3, 3.
    practice: [
      // C03-1 Everyday worry or something more?
      {
        id: 'A-P1-1',
        concept: 'C03-1',
        level: 1,
        type: 'multi',
        scenario: {
          characters: [{ name: 'Vera' }],
          text: 'Vera is about to start at a new high school. All week, she keeps wondering if she’ll find her classes and make friends. On the first morning, her hands feel shaky. By the second week, she knows her way around and the worry has mostly faded.'
        },
        prompt: 'Which of these suggest that Vera’s worry fits everyday anxiety?',
        options: [
          { id: 'a', text: 'It was linked to a new situation', correct: true },
          { id: 'b', text: 'It faded once things became familiar', correct: true },
          { id: 'c', text: 'It didn’t stop her from going to school', correct: true },
          {
            id: 'd',
            text: 'None of them. Her hands were shaky, so it must be an anxiety disorder.',
            misconception: 'M03-A',
            feedback: 'Shaky hands are a common body reaction to something new and uncertain. One physical sign can’t tell us about a condition, and Vera’s worry faded within two weeks.'
          }
        ],
        hints: ['Look at how long Vera’s worry lasted.', 'Did the worry stop her from doing things?'],
        scaffold: 'Check Vera’s worry against the bigger-picture questions: how long did it last, how strong was it and did it get in the way of everyday life?',
        partialFeedback: 'You’re on the right track. More than one clue points to everyday worry.',
        explanation:
          'Vera’s worry was linked to a new situation, eased as things became familiar and didn’t stop her from going to school. That fits everyday anxiety. A shaky moment on its own tells us very little.'
      },
      {
        id: 'A-P1-2',
        concept: 'C03-1',
        level: 2,
        type: 'match',
        prompt: 'Match each example with the description that fits it best.',
        items: [
          { id: 'i1', text: 'Feeling jittery before a tryout, then settling down once it starts', answer: 'everyday', misconceptions: { lasting: 'M03-A' } },
          { id: 'i2', text: 'Worrying about many things almost every day for months, and skipping activities because of it', answer: 'lasting' },
          { id: 'i3', text: 'Saying “I have an anxiety disorder” after one nervous afternoon', answer: 'label' },
          { id: 'i4', text: 'Feeling uneasy on the first day at a new club, then relaxed by the end', answer: 'everyday', misconceptions: { lasting: 'M03-A' } }
        ],
        targets: [
          { id: 'everyday', label: 'Everyday anxiety that passes' },
          { id: 'lasting', label: 'Lasting worry that gets in the way, worth talking to a trusted adult about' },
          { id: 'label', label: 'A label used too quickly' }
        ],
        hints: ['For each example, ask how long it lasts and whether it gets in the way of everyday life.'],
        scaffold: 'Look for time clues like “once it starts”, “by the end” and “for months”. Then find the example where someone jumps to a label.',
        partialFeedback: 'Some of your matches fit. Check how long each experience lasts, and which example is about a label rather than an experience.',
        explanation:
          'Jitters before a tryout and unease on a first day are everyday anxiety that passes. Months of worry that lead someone to skip activities is a pattern worth talking to a trusted adult about. Calling one nervous afternoon a disorder uses a label too quickly.'
      },
      {
        id: 'A-P1-3',
        concept: 'C03-1',
        level: 2,
        scenario: {
          characters: [{ name: 'Will' }],
          text: 'In the week before his first job interview at a café, Will keeps practicing answers in his head and feels a knot in his stomach. After the interview, he feels relieved and sleeps well.'
        },
        prompt: 'What’s the most reasonable way to understand this?',
        options: [
          { id: 'a', text: 'Feeling anxious before something new and important is common. It passed afterwards and didn’t stop him from going.', correct: true },
          {
            id: 'b',
            text: 'The knot in his stomach shows he has an anxiety disorder.',
            misconception: 'M03-A',
            feedback: 'A knot in the stomach before an interview is a common body reaction. It passed once the interview was over, and one reaction like this can’t tell us about a condition.'
          },
          {
            id: 'c',
            text: 'Will should avoid interviews so he never feels anxious.',
            inaccurate: true,
            feedback: 'Feeling nervous before something new doesn’t mean it should be avoided. Will’s nerves passed once the interview was over, and they didn’t stop him from going.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        hints: ['What happened after the interview?'],
        scaffold: 'Think about how long Will’s nerves lasted, and whether they stopped him from doing what he wanted to do.',
        explanation: 'Will’s nerves were linked to one event, eased afterwards and didn’t stop him from going. That fits everyday anxiety, not a pattern that needs attention.'
      },
      {
        id: 'A-P1-4',
        concept: 'C03-1',
        level: 3,
        scenario: {
          characters: [{ name: 'Ximena' }],
          text: 'Ximena has been watching a lot of short videos about anxiety. “I get nervous before tests and I bite my nails,” she tells you. “I’m pretty sure I have an anxiety disorder.”'
        },
        prompt: 'What’s the most helpful and accurate response?',
        options: [
          {
            id: 'a',
            text: 'Lots of people get nervous before tests. One sign, or a video, can’t tell us whether someone has a condition. If the worry lasts or gets in the way of things, talking to a counselor or doctor could help, since only a professional can say.',
            correct: true
          },
          {
            id: 'b',
            text: 'Yes, test nerves and nail biting are clear signs of an anxiety disorder.',
            misconception: 'M03-A',
            feedback: 'Test nerves and nail biting are common. On their own, they can’t tell us whether someone has a condition, and online videos can’t diagnose anyone. Only a qualified professional can.'
          },
          {
            id: 'c',
            text: 'Everyone gets nervous, so worry never matters.',
            inaccurate: true,
            feedback: 'This brushes off Ximena’s worry. Nervousness is common, but if worry lasts or gets in the way of life, it does matter, and talking to someone could help.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        scaffold: 'Think about what one sign can and can’t tell us, and when talking to someone would make sense.',
        explanation:
          'This response is accurate and kind. It explains that common signs and online videos can’t identify a condition, without brushing off the worry, and points to support if things last or get in the way.'
      },

      // C03-2 More than sadness
      {
        id: 'A-P2-1',
        concept: 'C03-2',
        level: 1,
        type: 'multi',
        scenario: {
          characters: [{ name: 'Yusuf' }],
          text: 'Yusuf has felt down for about a month. He has stopped going to coding club, which he used to love, feels tired most of the day and finds it hard to focus on homework.'
        },
        prompt: 'Which details suggest that what Yusuf is going through may be more than everyday sadness?',
        options: [
          { id: 'a', text: 'It has lasted about a month, not just a few days', correct: true },
          { id: 'b', text: 'He has lost interest in something he used to love', correct: true },
          { id: 'c', text: 'It’s affecting his energy and his schoolwork', correct: true },
          {
            id: 'd',
            text: 'None of them. Feeling down is just sadness, and he could get over it by thinking positively.',
            misconception: 'M03-B',
            feedback: 'Yusuf’s experience involves more than sadness: it has lasted a month and affects his interests, energy and schoolwork. That isn’t something he can simply think his way out of.'
          }
        ],
        hints: ['Look at how long this has been going on.', 'Is Yusuf only sad, or have other things changed too?'],
        scaffold: 'Go through the details one at a time: how long it has lasted, what else has changed besides his mood, and how it affects his everyday life.',
        partialFeedback: 'You’re on the right track. Several details point to more than everyday sadness.',
        explanation:
          'It has lasted a month, he has lost interest in coding club and it affects his energy and schoolwork. Together, these suggest more than everyday sadness. Only a professional could say whether it’s depression, but talking to a trusted adult would be a reasonable step for Yusuf.'
      },
      {
        id: 'A-P2-2',
        concept: 'C03-2',
        level: 1,
        scenario: {
          characters: [{ name: 'Zara' }],
          text: 'Zara’s dog died last week. She has cried a few times and feels sad when she sees his leash, but she’s still meeting friends and doing her homework.'
        },
        prompt: 'What’s the most reasonable way to understand Zara’s sadness?',
        options: [
          { id: 'a', text: 'Sadness after a loss is a natural reaction. It hasn’t lasted long, and she is still getting on with her days.', correct: true },
          {
            id: 'b',
            text: 'Zara is sad, so she has depression.',
            misconception: 'M03-B',
            feedback: 'Depression is more than feeling sad. Sadness after losing a pet is a natural response, and Zara is still seeing friends and keeping up with homework.'
          },
          {
            id: 'c',
            text: 'Zara should stop feeling sad by focusing only on happy thoughts.',
            misconception: 'M03-B',
            feedback: 'Sadness after a loss is natural, and it doesn’t need to be pushed away. It tends to ease with time, especially with people around to talk to.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        hints: ['How long has Zara felt this way?', 'Is she still doing her usual things?'],
        scaffold: 'Think about what caused Zara’s sadness, how long it has lasted and whether it’s getting in the way of her days.',
        explanation: 'Zara’s sadness is linked to a loss, has lasted about a week and isn’t stopping her from seeing friends or doing homework. That fits natural sadness, not something more.'
      },
      {
        id: 'A-P2-3',
        concept: 'C03-2',
        level: 2,
        type: 'match',
        prompt: 'Match each example with the description that fits it best.',
        items: [
          { id: 'i1', text: 'Feeling down for a couple of days after a bad grade', answer: 'everyday', misconceptions: { more: 'M03-B' } },
          { id: 'i2', text: 'Feeling empty most days for over a month and no longer enjoying favorite things', answer: 'more', misconceptions: { everyday: 'M03-B' } },
          { id: 'i3', text: '“People with depression just need to look on the bright side.”', answer: 'myth' },
          { id: 'i4', text: 'Missing a friend who moved away, while still enjoying other things', answer: 'everyday', misconceptions: { more: 'M03-B' } }
        ],
        targets: [
          { id: 'everyday', label: 'Everyday sadness that eases' },
          { id: 'more', label: 'May be more than sadness, worth talking to a trusted adult about' },
          { id: 'myth', label: 'A common myth about depression' }
        ],
        hints: ['Look at how long each experience lasts, and find the one that’s an opinion rather than an experience.'],
        scaffold: 'For each experience, ask: is it linked to one event, does it ease, and is the person still enjoying things? Then find the statement that treats depression as a matter of attitude.',
        partialFeedback: 'Some of your matches fit. Check how long each experience lasts and whether it affects everyday life.',
        explanation:
          'Feeling down after a bad grade, or missing a friend while still enjoying other things, is everyday sadness. Feeling empty for over a month and no longer enjoying things may be more than sadness. “Just look on the bright side” is a myth, because depression isn’t a matter of attitude.'
      },
      {
        id: 'A-P2-4',
        concept: 'C03-2',
        level: 3,
        scenario: {
          text: 'In a class group chat, someone shares a post that says: “Depression is a choice. Just think positive and you’ll be fine.” A few people reply that they agree. Another adds, “Isn’t depression just being really sad?”'
        },
        prompt: 'What’s the most accurate response to these messages?',
        options: [
          {
            id: 'a',
            text: 'Depression is a mental health condition that involves more than sadness and comes from a mix of factors. It isn’t a choice, and messages like this can make it harder for people to reach out.',
            correct: true
          },
          {
            id: 'b',
            text: 'The post is right. If people with depression really tried, they could think their way out of it.',
            misconception: 'M03-B',
            feedback: 'Depression comes from a mix of social, psychological and biological factors. It isn’t a lack of effort, so people can’t simply think their way out of it.'
          },
          {
            id: 'c',
            text: 'The post is harmless, because depression is basically the same as having a bad day.',
            misconception: 'M03-B',
            feedback: 'Depression is more than a bad day. It lasts and can affect sleep, energy, interest and focus. Posts like this can make people who are struggling feel judged and less likely to ask for help.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        scaffold: 'Think about what depression involves beyond sadness, and how a message like this might feel to someone who has been struggling for a while.',
        explanation:
          'Depression is a mental health condition, not a choice or an attitude problem. Messages that say otherwise are common, but they can add to stigma, which can make it harder for people to reach out for support.'
      },

      // C03-3 Not always visible
      {
        id: 'A-P3-1',
        concept: 'C03-3',
        level: 1,
        type: 'multi',
        scenario: {
          characters: [{ name: 'Arjun' }],
          text: 'Over the last few weeks, Arjun has become snappy with his family, stopped replying in the team group chat and spends most evenings gaming alone. He hasn’t cried or said he’s sad.'
        },
        prompt: 'Which of these are reasonable ways to think about Arjun?',
        options: [
          { id: 'a', text: 'A hard time doesn’t always look like sadness. Irritability and pulling away can be ways it shows.', correct: true },
          { id: 'b', text: 'These changes have lasted a few weeks, so they’re worth noticing.', correct: true },
          { id: 'c', text: 'Someone close to him could check in kindly and listen.', correct: true },
          {
            id: 'd',
            text: 'He hasn’t cried or said he’s sad, so he must be fine.',
            misconception: 'M03-C',
            feedback: 'A hard time doesn’t always look like crying or sadness. Arjun’s irritability and pulling away have lasted weeks, which makes them worth noticing.'
          },
          {
            id: 'e',
            text: 'He definitely has depression.',
            inaccurate: true,
            feedback: 'Noticing changes is different from labelling. Only a professional could say what’s going on. The people around Arjun can check in and listen.'
          }
        ],
        hints: ['Does a hard time always look like crying or sadness?', 'How long have these changes been going on?'],
        scaffold: 'Think about how a hard time can show besides sadness, how long the changes have lasted, and what a caring first step would be, without labelling.',
        partialFeedback: 'You’re on the right track. More than one of these is a reasonable way to think about Arjun.',
        explanation:
          'Arjun hasn’t said he’s sad, but weeks of irritability and pulling away are worth noticing. A kind check-in makes sense. Labelling him doesn’t, since only a professional could say what’s going on.'
      },
      {
        id: 'A-P3-2',
        concept: 'C03-3',
        level: 2,
        scenario: {
          characters: [{ name: 'Your friend' }],
          text: 'Your friend always posts fun photos from parties and trips. One evening, she messages you: “Honestly, I’ve felt really down for weeks. I just post the good stuff.”'
        },
        prompt: 'What’s the most reasonable way to understand this?',
        options: [
          {
            id: 'a',
            text: 'Social media posts don’t always show how someone is really doing. Since she has felt down for weeks, listening and encouraging her to talk to a trusted adult would be reasonable.',
            correct: true
          },
          {
            id: 'b',
            text: 'Her posts look happy, so she can’t be feeling that bad.',
            misconception: 'M03-C',
            feedback: 'People often share only the good moments online. What your friend tells you about how she feels matters more than what her posts look like.'
          },
          {
            id: 'c',
            text: 'If she were really down, she would post sad things.',
            misconception: 'M03-C',
            feedback: 'Many people who are having a hard time don’t show it online, or anywhere. Not posting sad things doesn’t mean someone is fine.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        hints: ['Do people usually post about every part of their lives?'],
        scaffold: 'Compare what her posts show with what she tells you in private. Which tells you more about how she’s doing?',
        explanation: 'Posts show what people choose to share. Your friend has told you she has felt down for weeks, so listening, and encouraging her to talk to a trusted adult, makes sense.'
      },
      {
        id: 'A-P3-3',
        concept: 'C03-3',
        level: 3,
        scenario: {
          characters: [{ name: 'Your lab partner' }],
          text: 'Your lab partner is usually chatty and organized. For the past three weeks, they’ve been quiet, forgetting their part of the work and saying “I’m fine” when asked. Another group member says, “They’re just being lazy.”'
        },
        prompt: 'What’s the most reasonable way to think about this?',
        options: [
          {
            id: 'a',
            text: 'Changes like these can sometimes mean someone is having a hard time, even if they say they’re fine. Checking in privately and kindly makes more sense than assuming they’re lazy.',
            correct: true
          },
          {
            id: 'b',
            text: 'They said they’re fine and they don’t look upset, so nothing is going on.',
            misconception: 'M03-C',
            feedback: '“I’m fine” is what many people say, even when they’re having a hard time. Three weeks of change from someone who is usually chatty and organized is worth a kind check-in.'
          },
          {
            id: 'c',
            text: 'They’re just being lazy and should try harder.',
            inaccurate: true,
            feedback: 'Calling it laziness skips over the change: someone who is usually organized has been different for weeks. A hard time can sometimes be mistaken for not trying.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        scaffold: 'Compare how your lab partner usually is with how they’ve been for three weeks. What might explain the change, and what would be a fair first step?',
        explanation:
          'A lasting change from someone’s usual self is worth noticing, even when they say they’re fine. Checking in kindly, without labels or blame, is more accurate and more helpful than assuming laziness.'
      },
      {
        id: 'A-P3-4',
        concept: 'C03-3',
        level: 3,
        scenario: {
          characters: [{ name: 'Your older cousin' }],
          text: 'Your older cousin has just started college. On family video calls, he smiles and says everything is great. Privately, he tells you he has felt lonely and low for most of the semester and has stopped going to some classes.'
        },
        prompt: 'What’s the most helpful way to think about this?',
        options: [
          {
            id: 'a',
            text: 'People sometimes put on a cheerful face for others. Since this has lasted most of the semester and is affecting his classes, it would make sense to encourage him to talk to someone he trusts, like a counselor at his college.',
            correct: true
          },
          {
            id: 'b',
            text: 'He smiles on video calls, so he’s probably exaggerating.',
            misconception: 'M03-C',
            feedback: 'Smiling for the family doesn’t show how someone feels inside. He has told you it has lasted most of the semester and is affecting his classes.'
          },
          {
            id: 'c',
            text: 'If he were really struggling, the whole family would have noticed by now.',
            misconception: 'M03-C',
            feedback: 'Difficulties are often hidden, especially from people we only see on calls. Your cousin chose to tell you, which is worth taking seriously.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        scaffold: 'Compare what the family sees on calls with what your cousin told you in private. How long has it lasted, and how much is it affecting his life?',
        explanation:
          'A cheerful face on video calls doesn’t rule out a hard time. Your cousin’s low mood has lasted most of the semester and is affecting his classes, so encouraging him to talk to someone he trusts is a reasonable step.'
      }
    ],

    // ------------------------------------------------------------------ transfer test
    // New situations (driving lessons, an art club, a music camp, dance, class president,
    // a sports team) that the lessons and practice did not use. Two per concept: the
    // second is used only after extra support, and the two results are recorded separately.
    transfer: [
      {
        id: 'A-T1-1',
        concept: 'C03-1',
        scenario: {
          characters: [{ name: 'Aiden' }],
          text: 'Aiden is learning to drive. Before his first few lessons, his palms get sweaty and he worries about stalling the car. After a few weeks, the nerves get smaller, and he starts looking forward to driving.'
        },
        prompt: 'What’s the most reasonable way to understand Aiden’s nerves?',
        options: [
          {
            id: 'a',
            text: 'They’re a common reaction to learning something new. They eased as he got used to it and didn’t stop him from driving.',
            correct: true
          },
          {
            id: 'b',
            text: 'Sweaty palms and worry before driving mean he has an anxiety disorder.',
            misconception: 'M03-A',
            feedback: 'Sweaty palms and worry before doing something new are common. Aiden’s nerves eased with practice and didn’t stop him, which fits everyday anxiety.'
          },
          {
            id: 'c',
            text: 'He should stop taking lessons until he feels no nerves at all.',
            inaccurate: true,
            feedback: 'Nerves about something new don’t mean it should be avoided. Aiden’s nerves got smaller as he kept going.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        explanation: 'Aiden’s nerves were linked to something new, eased as it became familiar and didn’t stop him from driving. That fits everyday anxiety, not a sign of a disorder.'
      },
      {
        id: 'A-T1-2',
        concept: 'C03-1',
        scenario: {
          characters: [{ name: 'Brooke' }],
          text: 'Since the start of the school year, Brooke has worried almost every day about grades, friends and things that might go wrong. She has been turning down invitations and recently stopped going to art club because she can’t stop worrying. Her friend says, “Everyone worries. You’re fine.”'
        },
        prompt: 'What’s the most accurate way to think about this?',
        options: [
          {
            id: 'a',
            text: 'Brooke’s worry has lasted months and is stopping her from doing things she cares about, so it would make sense for her to talk to a trusted adult or a doctor. Only a professional could say whether it’s an anxiety disorder.',
            correct: true
          },
          {
            id: 'b',
            text: 'Her friend is right. Everyone worries, so it doesn’t matter how long it lasts.',
            inaccurate: true,
            feedback: 'Everyone does worry sometimes, but Brooke’s worry has lasted months and is getting in the way of her life. That’s a good reason to reach out.'
          },
          {
            id: 'c',
            text: 'Brooke has an anxiety disorder, because she worries.',
            misconception: 'M03-A',
            feedback: 'Worry by itself doesn’t mean someone has an anxiety disorder, and only a professional can say. What stands out here is how long Brooke’s worry has lasted and how much it gets in the way.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        explanation:
          'How long worry lasts and how much it gets in the way are what matter. Brooke’s worry has lasted months and stopped her from going to art club, so reaching out makes sense, without anyone needing to label it first.'
      },
      {
        id: 'A-T2-1',
        concept: 'C03-2',
        scenario: {
          characters: [{ name: 'Cyrus' }],
          text: 'Cyrus didn’t get into the summer music camp he’d been hoping for. He felt really sad for a few days and didn’t feel like practicing. By the end of the week, he was jamming with friends again and looking for other camps.'
        },
        prompt: 'What’s the most reasonable way to understand Cyrus’s experience?',
        options: [
          { id: 'a', text: 'His sadness was a common reaction to a disappointment. It eased within days and didn’t keep getting in the way of his life.', correct: true },
          {
            id: 'b',
            text: 'Feeling that sad means Cyrus has depression.',
            misconception: 'M03-B',
            feedback: 'Depression is more than sadness. Cyrus’s sadness was linked to one disappointment and eased within a week.'
          },
          {
            id: 'c',
            text: 'He should have just thought positively so he wouldn’t feel sad at all.',
            misconception: 'M03-B',
            feedback: 'Feeling sad after a disappointment is natural, and it doesn’t need to be pushed away. Cyrus’s sadness eased as the week went on.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        explanation: 'Cyrus’s sadness was linked to one disappointment, eased within days and didn’t stop him from enjoying music with friends. That fits everyday sadness.'
      },
      {
        id: 'A-T2-2',
        concept: 'C03-2',
        scenario: {
          characters: [{ name: 'Dina' }],
          text: 'For about two months, Dina has felt numb and tired most days. She has stopped going to dance, which she used to love, and her grades are slipping. Her aunt tells her, “You just need a better attitude. Think positive!”'
        },
        prompt: 'What’s the most accurate response to her aunt’s advice?',
        options: [
          {
            id: 'a',
            text: 'What Dina is going through has lasted months and involves more than sadness. It isn’t a matter of attitude, so talking to a trusted adult or a doctor would be a more helpful step.',
            correct: true
          },
          {
            id: 'b',
            text: 'Her aunt is right. With a better attitude, Dina could fix this herself.',
            misconception: 'M03-B',
            feedback: 'What Dina describes has lasted months and affects her interests, energy and schoolwork. It isn’t a matter of attitude, so it isn’t something she can simply think her way out of.'
          },
          {
            id: 'c',
            text: 'Dina seems tired rather than sad, so there isn’t really a problem.',
            misconception: 'M03-B',
            feedback: 'A hard time like this involves more than sadness. Feeling numb and tired and losing interest for months is worth taking seriously, even without obvious sadness.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        explanation:
          'Dina’s experience has lasted about two months and affects her interests, energy and grades. That’s more than sadness and not a matter of attitude, so reaching out for support makes more sense than trying to think positive.'
      },
      {
        id: 'A-T3-1',
        concept: 'C03-3',
        scenario: {
          characters: [{ name: 'Esme' }],
          text: 'Esme is class president and always seems upbeat at school events. In a private conversation, she tells a teacher she has been worrying constantly and sleeping badly for over a month, but didn’t want anyone to know.'
        },
        prompt: 'What does this situation show?',
        options: [
          { id: 'a', text: 'People can be having a hard time even when they seem upbeat. Telling a trusted adult was a reasonable step for Esme.', correct: true },
          {
            id: 'b',
            text: 'Esme seems upbeat, so the teacher shouldn’t take it too seriously.',
            misconception: 'M03-C',
            feedback: 'How someone seems at events doesn’t show how they feel inside. Esme has been worrying and sleeping badly for over a month, which is worth taking seriously.'
          },
          {
            id: 'c',
            text: 'If Esme were really struggling, she wouldn’t be able to run class events.',
            misconception: 'M03-C',
            feedback: 'Many people keep up with their responsibilities while having a hard time. Keeping busy can even hide it.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        explanation: 'Esme seemed upbeat, but she had been worrying and sleeping badly for over a month. Difficulties aren’t always visible, and telling a trusted adult was a reasonable step.'
      },
      {
        id: 'A-T3-2',
        concept: 'C03-3',
        scenario: {
          text: 'A soccer coach notices that one player, who used to stay after practice to chat, has spent the last few weeks leaving right away, getting frustrated over small mistakes and saying “whatever” a lot. The player still never misses a game.'
        },
        prompt: 'What’s the most reasonable way for the coach to think about this?',
        options: [
          {
            id: 'a',
            text: 'The changes have lasted weeks, and a hard time doesn’t always look like sadness. Checking in privately and kindly would be a reasonable step.',
            correct: true
          },
          {
            id: 'b',
            text: 'The player never misses a game, so everything must be fine.',
            misconception: 'M03-C',
            feedback: 'Showing up doesn’t rule out a hard time. Weeks of frustration and pulling away from teammates are changes worth noticing.'
          },
          {
            id: 'c',
            text: 'The player just has a bad attitude and should be told off.',
            inaccurate: true,
            feedback: 'Frustration and pulling away can sometimes be signs of a hard time. Checking in is more useful than assuming a bad attitude.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        explanation: 'The player still shows up, but has changed for weeks in ways that can be signs of a hard time. A private, kind check-in fits better than assuming everything is fine or blaming their attitude.'
      }
    ],

    completion: {
      rule: 'Every concept has an independent transfer attempt. A concept counts as mastered only with an accurate first attempt in a new situation (Demonstrated transfer).',
      masteredStatus: 'transfer'
    },

    references: [
      {
        type: 'educational',
        org: 'National Institute of Mental Health (NIMH)',
        title: 'Anxiety Disorders',
        url: 'https://www.nimh.nih.gov/health/topics/anxiety-disorders',
        usedFor: 'Feeling anxious is a normal part of life; anxiety disorders involve anxiety that doesn’t go away, can get worse over time and interferes with daily life (Everyday worry or something more?).'
      },
      {
        type: 'educational',
        org: 'World Health Organization (WHO)',
        title: 'Anxiety disorders (fact sheet)',
        url: 'https://www.who.int/news-room/fact-sheets/detail/anxiety-disorders',
        usedFor: 'How anxiety disorders differ from everyday anxiety: intense, excessive worry that causes significant distress and disrupts daily life.'
      },
      {
        type: 'educational',
        org: 'National Institute of Mental Health (NIMH)',
        title: 'Teen Depression: More Than Just Moodiness',
        url: 'https://www.nimh.nih.gov/health/publications/teen-depression',
        usedFor: 'How depression can show in teens, including irritability, losing interest and pulling away, and the advice to talk to a trusted adult (More than sadness; Not always visible).'
      },
      {
        type: 'educational',
        org: 'National Institute of Mental Health (NIMH)',
        title: 'Depression',
        url: 'https://www.nimh.nih.gov/health/publications/depression',
        usedFor: 'What professionals look at for a diagnosis of depression: symptoms most of the day, nearly every day, for at least two weeks.'
      },
      {
        type: 'educational',
        org: 'World Health Organization (WHO)',
        title: 'Depressive disorder (depression) (fact sheet)',
        url: 'https://www.who.int/news-room/fact-sheets/detail/depression',
        usedFor: 'Depression differs from regular mood changes, results from a mix of social, psychological and biological factors, and stigma can be a barrier to care.'
      },
      {
        type: 'educational',
        org: 'Centers for Disease Control and Prevention (CDC)',
        title: 'Anxiety and Depression in Children',
        url: 'https://www.cdc.gov/children-mental-health/about/about-anxiety-and-depression-in-children.html',
        usedFor: 'Worries and sadness are common; persistent forms may be anxiety or depression; some young people keep worries to themselves or may not appear sad (Not always visible).'
      },
      {
        type: 'educational',
        org: 'World Health Organization (WHO)',
        title: 'Mental health of adolescents (fact sheet)',
        url: 'https://www.who.int/news-room/fact-sheets/detail/adolescent-mental-health',
        usedFor: 'Anxiety and depression among adolescents, their effect on school and social life, and stigma as a barrier to seeking help.'
      }
    ]
  });
})((globalThis.ML = globalThis.ML || {}));
