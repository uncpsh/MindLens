/*
 * Module 01: Stress & Academic Pressure
 *
 * Full learning content for the MindLens learning engine. Everything a student sees in
 * this module comes from this file; the engine supplies the logic.
 *
 * Answer mapping keys (one per option):
 *   correct: true          accurate understanding of the question's concept
 *   misconception: 'M01-A' evidence of a catalogued misconception
 *   inaccurate: true        inaccurate, but not one of the catalogued misconceptions
 *   unsure: true            "I'm not sure" (insufficient evidence)
 *   clarify: true           "I have a different interpretation" (opens clarifying statements)
 *
 * Status: DRAFT. Written for the prototype; needs literature verification and review by
 * qualified mental health educators before use with young people.
 */
(function (ML) {
  'use strict';

  ML.content.registerModule({
    id: 'stress',
    version: '0.1.0',
    reviewStatus: 'draft',
    reviewNote:
      'Draft prototype content. It needs literature verification and review by qualified mental health educators before it is used with young people.',
    settings: { maxFollowUps: 3, maxSupportRounds: 2, exitLevel: 2 },

    objectives: [
      'Explain why stress can help in some situations and get in the way in others.',
      'Name factors that shape the effects of stress: intensity, duration, interpretation, circumstances and support.',
      'Tell common stress responses apart from difficulties that may need support, without diagnosing anyone.',
      'Recognize that people can react differently to the same situation, and why.',
      'Apply these ideas to situations you haven’t seen before.'
    ],

    // ------------------------------------------------------------------ concepts
    concepts: [
      {
        id: 'C01-1',
        title: 'How stress affects us',
        misconception: 'M01-A',
        prerequisites: [],
        summary:
          'Stress isn’t automatically good or bad. Its effects depend on how intense it is, how long it lasts, how a person interprets it, their circumstances and the support they have.'
      },
      {
        id: 'C01-2',
        title: 'Everyday stress or something more?',
        misconception: 'M01-B',
        prerequisites: ['C01-1', 'C01-3'],
        summary:
          'Common stress responses, like a racing heart before a test, don’t on their own indicate a mental health condition. How long difficulties last, how intense they are and how much they affect daily life matter, and only qualified professionals can diagnose.'
      },
      {
        id: 'C01-3',
        title: 'Same situation, different reactions',
        misconception: 'M01-C',
        prerequisites: ['C01-1'],
        summary:
          'People can react differently to the same situation because of their perspectives, past experiences, circumstances, skills and support. A different reaction isn’t a wrong one.'
      }
    ],

    misconceptions: [
      {
        id: 'M01-A',
        concept: 'C01-1',
        statement: 'All stress is harmful.',
        note: 'Also covers the opposite absolute view, that stress always improves performance. Both treat the effect of stress as fixed.'
      },
      { id: 'M01-B', concept: 'C01-2', statement: 'Feeling nervous necessarily indicates a mental health disorder.' },
      { id: 'M01-C', concept: 'C01-3', statement: 'Everyone responds to the same stressful situation in the same way.' }
    ],

    // ------------------------------------------------------------------ check-in
    preAssessment: [
      {
        id: 'S-PRE-1',
        concept: 'C01-1',
        scenario: {
          characters: [{ name: 'Maya', mood: 'tense', hair: 'long', skin: 2, hairColor: 0, shirt: '#8E84C7' }],
          text: 'Maya has an important exam tomorrow. She feels nervous, her heart is beating faster than usual, and she has been thinking about the exam throughout the day.'
        },
        prompt: 'What can we reasonably conclude about Maya’s experience?',
        options: [
          { id: 'A', text: 'Her stress will necessarily make her perform worse.', misconception: 'M01-A' },
          { id: 'B', text: 'Her nervousness means that she has a mental health disorder.', misconception: 'M01-B' },
          { id: 'C', text: 'Her stress will definitely improve her performance.', misconception: 'M01-A' },
          { id: 'D', text: 'We need more information to understand how this stress may affect her.', correct: true },
          { id: 'E', text: 'I have a different interpretation.', clarify: true },
          { id: 'F', text: 'I’m not sure.', unsure: true }
        ],
        clarify: {
          prompt: 'Which of these statements are closest to your understanding?',
          statements: [
            { id: 's1', text: 'Stress usually makes things go worse for people.', misconception: 'M01-A' },
            { id: 's2', text: 'Feeling this nervous suggests something may be wrong with Maya’s mental health.', misconception: 'M01-B' },
            { id: 's3', text: 'Whether stress helps or gets in the way depends on things like how strong it is and how long it lasts.', correct: true, concept: 'C01-1' },
            { id: 's4', text: 'Feeling nervous before something important is a common reaction.', correct: true, concept: 'C01-2' },
            { id: 'none', text: 'None of these', none: true }
          ]
        }
      },
      {
        id: 'S-PRE-2',
        concept: 'C01-3',
        scenario: {
          compare: [
            { name: 'Alex', mood: 'happy', hair: 'short', skin: 0, hairColor: 2, shirt: '#C9A85A', text: 'Alex feels excited and motivated about the class presentation.' },
            { name: 'Jordan', mood: 'worried', hair: 'curly', skin: 3, hairColor: 0, shirt: '#7D9CBF', text: 'Jordan feels overwhelmed and has difficulty concentrating.' }
          ],
          intro: 'Alex and Jordan are preparing for the same class presentation.'
        },
        prompt: 'How might we explain their different reactions?',
        options: [
          { id: 'A', text: 'People facing the same situation should experience similar levels of stress.', misconception: 'M01-C' },
          { id: 'B', text: 'Their experiences may differ because of their perspectives, circumstances and available support.', correct: true },
          { id: 'C', text: 'Jordan’s reaction necessarily indicates a mental health disorder.', misconception: 'M01-B' },
          { id: 'D', text: 'I have a different interpretation.', clarify: true },
          { id: 'E', text: 'I’m not sure.', unsure: true }
        ],
        clarify: {
          prompt: 'Which of these statements are closest to your understanding?',
          statements: [
            { id: 's1', text: 'If two people face the same task, they should feel about the same.', misconception: 'M01-C' },
            { id: 's2', text: 'Feeling overwhelmed like Jordan suggests a mental health condition.', misconception: 'M01-B' },
            { id: 's3', text: 'Alex and Jordan might see the presentation differently, for example as a chance to shine or as a threat.', correct: true, concept: 'C01-3' },
            { id: 's4', text: 'Things like past experiences, sleep or other pressures could shape how each of them reacts.', correct: true, concept: 'C01-3' },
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
        id: 'S-FU-1A',
        concept: 'C01-1',
        scenario: {
          characters: [{ name: 'Chris', mood: 'tense', hair: 'buzz', skin: 4, hairColor: 0, shirt: '#294E42' }],
          text: 'Before a basketball game, Chris feels nervous. The nervousness motivates Chris to prepare carefully and focus on the upcoming game.'
        },
        prompt: 'Does this situation suggest that stress must always have negative effects?',
        options: [
          { id: 'a', text: 'Yes. The nervousness is still harming Chris, even if it doesn’t show yet.', misconception: 'M01-A' },
          { id: 'b', text: 'No. Here, stress seems to help Chris prepare and focus, so its effects can depend on the situation.', correct: true },
          { id: 'c', text: 'No. It shows that stress always improves performance.', misconception: 'M01-A' },
          { id: 'd', text: 'I see it differently.', clarify: true },
          { id: 'e', text: 'I’m not sure.', unsure: true }
        ]
      },
      {
        id: 'S-FU-1B',
        concept: 'C01-1',
        scenario: {
          characters: [{ name: 'Sam', mood: 'neutral', hair: 'side', skin: 1, hairColor: 3, shirt: '#6FAAAB' }],
          text: 'Sam’s family is moving to a new city next month. Sam feels stressed about leaving friends, but has started making plans to stay in touch and has looked up clubs at the new school.'
        },
        prompt: 'What’s the most reasonable way to think about Sam’s stress?',
        options: [
          { id: 'a', text: 'Since Sam is stressed, the move is bound to go badly.', misconception: 'M01-A' },
          { id: 'b', text: 'Sam’s stress may be helping Sam prepare. How it affects Sam could depend on how strong it gets, how long it lasts and the support Sam has.', correct: true },
          { id: 'c', text: 'Sam should try to get rid of every bit of stress, because any stress is unhealthy.', misconception: 'M01-A' },
          { id: 'd', text: 'I see it differently.', clarify: true },
          { id: 'e', text: 'I’m not sure.', unsure: true }
        ]
      },
      {
        id: 'S-FU-2A',
        concept: 'C01-2',
        scenario: {
          characters: [{ name: 'Leo', mood: 'tense', hair: 'short', skin: 1, hairColor: 1, shirt: '#C98AA2' }],
          text: 'In the week before the science fair, Leo’s hands get sweaty and his stomach feels tight whenever he thinks about presenting his project. After the fair, these feelings fade.'
        },
        prompt: 'What’s the most reasonable way to understand Leo’s experience?',
        options: [
          { id: 'a', text: 'These are common stress responses to a challenge. On their own, they don’t show that Leo has a mental health condition.', correct: true },
          { id: 'b', text: 'Sweaty hands and a tight stomach mean Leo has an anxiety disorder.', misconception: 'M01-B' },
          { id: 'c', text: 'Any physical sign of nervousness means something is wrong and should be diagnosed.', misconception: 'M01-B' },
          { id: 'd', text: 'I see it differently.', clarify: true },
          { id: 'e', text: 'I’m not sure.', unsure: true }
        ]
      },
      {
        id: 'S-FU-2B',
        concept: 'C01-2',
        scenario: {
          compare: [
            { name: 'Mina', mood: 'neutral', hair: 'bun', skin: 0, hairColor: 4, shirt: '#72988A', text: 'Mina feels tense before tests, but it passes, and she still enjoys her days.' },
            { name: 'Ravi', mood: 'worried', hair: 'short', skin: 3, hairColor: 0, shirt: '#8E84C7', text: 'Ravi has felt worried and on edge almost every day for months. It’s making it hard for him to sleep, focus and spend time with friends.' }
          ]
        },
        prompt: 'Which statement is most accurate?',
        options: [
          { id: 'a', text: 'Both of them have a mental health disorder, because both feel stressed.', misconception: 'M01-B' },
          { id: 'b', text: 'Neither of them needs any support, because stress is normal for everyone.', inaccurate: true },
          { id: 'c', text: 'How long difficulties last and how much they affect daily life matter. It may help Ravi to talk with someone he trusts, and only a professional could say whether it’s a condition.', correct: true },
          { id: 'd', text: 'I see it differently.', clarify: true },
          { id: 'e', text: 'I’m not sure.', unsure: true }
        ]
      },
      {
        id: 'S-FU-3A',
        concept: 'C01-3',
        scenario: {
          characters: [
            { name: 'Zoe', mood: 'happy', hair: 'long', skin: 0, hairColor: 3, shirt: '#C9A85A' },
            { name: 'Ben', mood: 'calm', hair: 'short', skin: 2, hairColor: 1, shirt: '#72988A' },
            { name: 'Ana', mood: 'worried', hair: 'bun', skin: 1, hairColor: 0, shirt: '#7D9CBF' }
          ],
          text: 'At a swim meet, three teammates wait for the same race. Zoe feels excited, Ben feels calm, and Ana feels so nervous that she keeps checking her goggles.'
        },
        prompt: 'What best explains their different reactions?',
        options: [
          { id: 'a', text: 'Ben is the only one reacting the right way.', misconception: 'M01-C' },
          { id: 'b', text: 'People can react differently to the same situation because of their experiences, how they see the race and what else is going on in their lives.', correct: true },
          { id: 'c', text: 'Ana’s nervousness means something is wrong with her mental health.', misconception: 'M01-B' },
          { id: 'd', text: 'I see it differently.', clarify: true },
          { id: 'e', text: 'I’m not sure.', unsure: true }
        ]
      },
      {
        id: 'S-FU-3B',
        concept: 'C01-3',
        scenario: {
          compare: [
            { name: 'Kai', mood: 'calm', hair: 'side', skin: 2, hairColor: 0, shirt: '#6FAAAB', text: 'Kai got a lower grade than he hoped for on a test, and shrugs it off by the evening.' },
            { name: 'Lin', mood: 'worried', hair: 'long', skin: 1, hairColor: 0, shirt: '#C98AA2', text: 'Lin got a similar grade on the same test and feels upset for a few days.' }
          ]
        },
        prompt: 'Which statement fits best?',
        options: [
          { id: 'a', text: 'Lin is overreacting. Everyone should feel about the same as Kai.', misconception: 'M01-C' },
          { id: 'b', text: 'Different reactions can make sense. Lin may care about different things or face different pressures, like expectations at home.', correct: true },
          { id: 'c', text: 'Kai’s reaction is the right one, so Lin should copy it.', misconception: 'M01-C' },
          { id: 'd', text: 'I see it differently.', clarify: true },
          { id: 'e', text: 'I’m not sure.', unsure: true }
        ]
      }
    ],

    // Clarifying statements used when a student picks "I see it differently" on a follow-up.
    conceptClarify: {
      'C01-1': {
        prompt: 'Which of these statements are closest to what you think?',
        statements: [
          { id: 's1', text: 'Stress is mostly harmful, even when it seems to help.', misconception: 'M01-A' },
          { id: 's2', text: 'Stress always helps people perform better.', misconception: 'M01-A' },
          { id: 's3', text: 'Stress can help or get in the way, depending on the situation.', correct: true, concept: 'C01-1' },
          { id: 's4', text: 'How long stress lasts and how intense it is can change its effects.', correct: true, concept: 'C01-1' },
          { id: 'none', text: 'None of these', none: true }
        ]
      },
      'C01-2': {
        prompt: 'Which of these statements are closest to what you think?',
        statements: [
          { id: 's1', text: 'Physical signs like a racing heart mean something is wrong.', misconception: 'M01-B' },
          { id: 's2', text: 'Feeling nervous is a common response to challenges.', correct: true, concept: 'C01-2' },
          { id: 's3', text: 'What matters is how long difficulties last and how much they affect daily life.', correct: true, concept: 'C01-2' },
          { id: 's4', text: 'Only a trained professional can say whether someone has a mental health condition.', correct: true, concept: 'C01-2' },
          { id: 'none', text: 'None of these', none: true }
        ]
      },
      'C01-3': {
        prompt: 'Which of these statements are closest to what you think?',
        statements: [
          { id: 's1', text: 'Most people would feel the same in the same situation.', misconception: 'M01-C' },
          { id: 's2', text: 'There’s a right way to react to stress, and some people react wrongly.', misconception: 'M01-C' },
          { id: 's3', text: 'How people see a situation can change how stressful it feels.', correct: true, concept: 'C01-3' },
          { id: 's4', text: 'Past experiences and current pressures can shape someone’s reaction.', correct: true, concept: 'C01-3' },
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
      'C01-1': {
        challenge: {
          id: 'S-CH-1',
          intro: 'Before we explain anything, look at these two students and think about what’s going on.',
          scenario: {
            compare: [
              { name: 'Emma', mood: 'tense', hair: 'long', skin: 0, hairColor: 2, shirt: '#72988A', text: 'Emma feels some nervousness before an exam. It pushes her to plan her revision and prepare carefully.' },
              { name: 'Daniel', mood: 'worried', hair: 'short', skin: 2, hairColor: 0, shirt: '#7D9CBF', text: 'Daniel has been under academic stress for several weeks. He’s having difficulty sleeping and concentrating.' }
            ]
          },
          prompt: 'Both Emma and Daniel are experiencing stress. Why might their experiences lead to different outcomes?',
          options: [
            {
              id: 'a',
              text: 'Daniel just isn’t as good at handling stress as Emma.',
              bridge:
                'You focused on Daniel as a person. Personal factors can matter, but there’s more going on here: the stress itself is different for each of them. Let’s look at how.'
            },
            {
              id: 'b',
              text: 'Their stress is different in how long it has lasted and how intense it is, and that can change its effects.',
              bridge: 'You noticed duration and intensity, two of the biggest factors. Let’s add a few more and see how they fit together.'
            },
            {
              id: 'c',
              text: 'Stress is harmful in both cases. Emma just hasn’t noticed it yet.',
              bridge:
                'Lots of people think of stress as something that is always harmful. Emma’s story suggests it can sometimes help. Let’s look at when that happens, and when it doesn’t.'
            },
            { id: 'd', text: 'I’m not sure yet.', bridge: 'That’s a fair place to start. Let’s look at what’s different about Emma’s and Daniel’s situations.' }
          ]
        },
        cards: [
          {
            id: 'what-is-stress',
            title: 'What is stress?',
            body: 'Stress is how your body and mind respond when something feels important or demanding, like an exam, a deadline or a disagreement.',
            points: [
              'In your body: a faster heartbeat, quicker breathing, tense muscles.',
              'In your thoughts: focusing hard on the challenge, or worrying about it.',
              'In your feelings: alert, excited, tense or on edge.'
            ],
            aside: 'These responses help us get ready to meet a challenge. That’s one reason stress isn’t automatically a bad sign.'
          },
          {
            id: 'factors',
            core: true,
            kind: 'factors',
            title: 'What shapes the effects of stress?',
            body: 'The same kind of stress can help in one situation and get in the way in another. A few factors make a big difference.',
            factors: [
              { label: 'Intensity', text: 'Manageable pressure can sharpen focus. Overwhelming pressure makes it harder to think clearly.' },
              { label: 'Duration', text: 'Short bursts of stress usually pass. Stress that continues for weeks without a break is more likely to affect sleep, mood and health.' },
              { label: 'Interpretation', text: 'Seeing a challenge as something you can work through can change how stress feels, and even how your body responds to it.' },
              { label: 'Circumstances', text: 'Other things going on, like family responsibilities, illness or lack of sleep, add to the load.' },
              { label: 'Support and recovery', text: 'Time to rest and people to talk to can soften the effects of stress.' }
            ]
          },
          {
            id: 'emma-daniel',
            kind: 'compare-table',
            title: 'Emma and Daniel, side by side',
            columns: ['Emma', 'Daniel'],
            rows: [
              { label: 'How intense?', values: ['Some nervousness', 'Heavy pressure'] },
              { label: 'How long?', values: ['The days before one exam', 'Several weeks'] },
              { label: 'Effect so far', values: ['Helps her plan and prepare', 'Hard to sleep and concentrate'] }
            ],
            takeaway: 'Both are stressed, but the intensity and duration of their stress are different, so the effects are different too.'
          },
          {
            id: 'reframe',
            core: true,
            kind: 'reframe',
            title: 'Rethinking a common idea',
            common: 'All stress is harmful.',
            better:
              'Stress isn’t automatically good or bad. Short-term, manageable stress can help us prepare and focus. Stress that is very intense or lasts a long time, especially without support, is more likely to cause problems.',
            also: 'The opposite idea isn’t accurate either: stress doesn’t always improve performance.'
          },
          {
            id: 'summary',
            core: true,
            kind: 'summary',
            title: 'Key ideas',
            points: [
              'Stress is a response to demands. It can help or get in the way.',
              'Its effects depend on intensity, duration, interpretation, circumstances and support.',
              'Noticing these factors helps you understand a situation instead of judging it.'
            ],
            extra: {
              title: 'Healthy ways people respond to stress',
              points: ['Breaking a big task into smaller steps', 'Keeping sleep, meals and movement regular', 'Taking real breaks', 'Talking to someone they trust'],
              note: 'What helps differs from person to person.'
            }
          }
        ],
        support: [
          {
            id: 'C01-1-S1',
            kind: 'analogy',
            title: 'Think of a guitar string',
            intro: 'Here’s a different way to picture it.',
            body: 'A guitar string with no tension makes no sound. With the right amount of tension, it plays clearly. Pulled too tight for too long, it gets strained and stops sounding right. Stress works in a similar way: how strong it is and how long it lasts make a big difference.',
            check: { question: 'What might “too tight for too long” look like for a student?', answer: 'Weeks of pressure with little sleep, no breaks and nobody to talk to.' }
          },
          {
            id: 'C01-1-S2',
            kind: 'walkthrough',
            title: 'One student, four weeks',
            intro: 'Let’s work through a new situation together, one question at a time.',
            scenario: {
              characters: [{ name: 'Jun', mood: 'tense', hair: 'short', skin: 1, hairColor: 0, shirt: '#C9A85A' }],
              text: 'Jun is preparing for a debate competition. In the first week, the pressure helps him research and practice. By the fourth week, he’s staying up late every night, skipping meals and feeling irritable.'
            },
            steps: [
              { question: 'How intense is the pressure?', answer: 'It grows from manageable to heavy.' },
              { question: 'How long has it lasted?', answer: 'Four weeks, with very little time to recover.' },
              { question: 'What has changed about its effects?', answer: 'At first it helped him prepare. Now it’s affecting his sleep, eating and mood.' }
            ],
            takeaway: 'The same source of stress had different effects as its intensity and duration changed.'
          }
        ]
      },

      'C01-2': {
        challenge: {
          id: 'S-CH-2',
          intro: 'Before we explain anything, compare these two experiences.',
          scenario: {
            compare: [
              { name: 'Sofia', mood: 'tense', hair: 'curly', skin: 4, hairColor: 0, shirt: '#C98AA2', text: 'Before her class presentation, Sofia’s hands shake and she gets butterflies in her stomach. Once it’s over, she feels relieved and goes out with friends.' },
              { name: 'Marcus', mood: 'worried', hair: 'buzz', skin: 1, hairColor: 1, shirt: '#7D9CBF', text: 'For the past two months, Marcus has felt worried almost every day. He’s sleeping badly, has stopped hanging out with friends and is finding it hard to go to school.' }
            ]
          },
          prompt: 'What’s the most important difference between Sofia’s and Marcus’s experiences?',
          options: [
            {
              id: 'a',
              text: 'Sofia’s feelings are normal, and Marcus is just weaker.',
              bridge: 'It’s natural to compare people, but calling someone “weak” doesn’t explain much. Let’s look at features of the experiences themselves.'
            },
            {
              id: 'b',
              text: 'How long the difficulties last and how much they affect daily life.',
              bridge: 'That’s exactly the kind of thing professionals pay attention to. Let’s look at why these features matter more than any single feeling.'
            },
            {
              id: 'c',
              text: 'They both have a mental health disorder, because they both have symptoms.',
              bridge: 'Shaky hands and butterflies can feel intense, so it’s understandable to wonder. Let’s look at why a single reaction isn’t enough to tell.'
            },
            { id: 'd', text: 'I’m not sure yet.', bridge: 'That’s a fair place to start. Let’s look at what sets these two experiences apart.' }
          ]
        },
        cards: [
          {
            id: 'alarm',
            title: 'Your body’s alarm system',
            body: 'When something feels important or risky, your body gets ready to respond: your heart beats faster, your breathing speeds up and your stomach may feel tight. This is often called the stress response.',
            points: [
              'It’s common before tests, presentations, auditions or difficult conversations.',
              'It usually fades once the moment has passed.',
              'Feeling it doesn’t mean something is wrong with you.'
            ]
          },
          {
            id: 'bigger-picture',
            core: true,
            kind: 'factors',
            title: 'Looking at the bigger picture',
            body: 'A single feeling or body reaction can’t tell us whether someone has a mental health condition. Professionals look at the bigger picture, including questions like these:',
            factors: [
              { label: 'How long has it lasted?', text: 'Weeks or months of difficulties tell a different story from one stressful afternoon.' },
              { label: 'How intense is it?', text: 'Is it manageable, or does it feel overwhelming much of the time?' },
              { label: 'How much does it affect everyday life?', text: 'Is it getting in the way of school, sleep, friendships or things the person used to enjoy?' }
            ],
            aside: 'Only qualified professionals can diagnose a mental health condition, after a careful assessment.'
          },
          {
            id: 'sofia-marcus',
            kind: 'compare-table',
            title: 'Sofia and Marcus, side by side',
            columns: ['Sofia', 'Marcus'],
            rows: [
              { label: 'How long?', values: ['Around one presentation', 'About two months'] },
              { label: 'How intense?', values: ['Strong, but it passes', 'Worried almost every day'] },
              { label: 'Effect on daily life', values: ['Goes out with friends afterwards', 'Sleep, friendships and school affected'] }
            ],
            takeaway: 'Sofia’s experience fits a common stress response. Marcus’s difficulties have lasted longer and affect his daily life, so it could really help him to talk to someone he trusts.'
          },
          {
            id: 'reframe',
            core: true,
            kind: 'reframe',
            title: 'Rethinking a common idea',
            common: 'Feeling nervous means having a mental health disorder.',
            better:
              'Nervousness is a common response to challenges. A mental health condition involves a pattern of difficulties, usually lasting longer and affecting daily life, and it can only be identified by a qualified professional.',
            also: 'The opposite mistake matters too. If difficulties last and get in the way of life, it is worth reaching out. You don’t need a diagnosis to ask for support.'
          },
          {
            id: 'summary',
            core: true,
            kind: 'summary',
            title: 'Key ideas',
            points: [
              'Stress responses like a racing heart or butterflies are common and often pass.',
              'Duration, intensity and effect on daily life matter more than any single reaction.',
              'Diagnosis is for qualified professionals, but anyone can reach out for support.'
            ],
            extra: {
              title: 'When talking to someone could help',
              points: [
                'Difficult feelings last for weeks rather than days',
                'They get in the way of school, sleep or friendships',
                'Things you used to enjoy stop feeling enjoyable',
                'It feels like too much to handle alone'
              ],
              note: 'A trusted adult, school counselor or doctor is a good place to start. The Resources page lists support options.'
            }
          }
        ],
        support: [
          {
            id: 'C01-2-S1',
            kind: 'walkthrough',
            title: 'A big change',
            intro: 'Let’s look at a new situation using the three bigger-picture questions.',
            scenario: {
              characters: [{ name: 'Hamid', mood: 'tense', hair: 'curly', skin: 3, hairColor: 0, shirt: '#72988A' }],
              text: 'On his first day at a new school, Hamid’s stomach is in knots and he can’t eat breakfast. By the end of the first week, he has found people to sit with and feels more settled.'
            },
            steps: [
              { question: 'How long did it last?', answer: 'A few days, while everything was new.' },
              { question: 'How intense was it?', answer: 'Strong at first, then it eased.' },
              { question: 'Did it keep getting in the way of daily life?', answer: 'No. He settled in.' }
            ],
            takeaway: 'This looks like a common stress response to a big change, not a sign of a disorder.'
          },
          {
            id: 'C01-2-S2',
            kind: 'timeline',
            title: 'One moment, or a pattern?',
            intro: 'Compare these two timelines.',
            timelines: [
              { label: 'A stressful moment', steps: ['A big test is announced', 'Nervous for two days', 'Test day', 'Back to normal'] },
              { label: 'A longer pattern', steps: ['Worried most days', 'Still worried weeks later', 'Sleep and schoolwork affected', 'Stops seeing friends'] }
            ],
            takeaway: 'One stressful moment is part of life. A pattern that lasts and affects daily life is a good reason to talk to someone.'
          }
        ]
      },

      'C01-3': {
        challenge: {
          id: 'S-CH-3',
          intro: 'The teacher has just announced a big test next Friday. Select each student to hear what they’re thinking.',
          scenario: {
            characters: [
              { name: 'Rosa', mood: 'happy', hair: 'long', skin: 2, hairColor: 1, shirt: '#C9A85A', quote: true, detail: 'Good, I like having a clear goal. I’ll make a plan tonight.' },
              { name: 'Tom', mood: 'worried', hair: 'short', skin: 0, hairColor: 3, shirt: '#7D9CBF', quote: true, detail: 'The last test went badly, and I’m looking after my little brother most evenings. When am I going to study?' },
              { name: 'Wei', mood: 'calm', hair: 'side', skin: 1, hairColor: 0, shirt: '#72988A', quote: true, detail: 'My friends and I study together every week. We’ll be fine.' }
            ],
            text: 'Same news, three students.'
          },
          prompt: 'Why might Rosa, Tom and Wei react so differently to the same news?',
          options: [
            {
              id: 'a',
              text: 'Some of them are reacting the wrong way.',
              bridge: 'It can seem like there’s one right way to react. Let’s look at why different reactions often make sense.'
            },
            {
              id: 'b',
              text: 'Their past experiences, how they see the test and what else is going on in their lives are different.',
              bridge: 'You picked up on several factors at once. Let’s name them and see how they work.'
            },
            {
              id: 'c',
              text: 'Only Tom is really affected by stress.',
              bridge: 'Tom does seem the most stressed, but stress can show up differently for everyone. Let’s look closer.'
            },
            { id: 'd', text: 'I’m not sure yet.', bridge: 'That’s a fair place to start. Let’s look at what each student brings to the same situation.' }
          ]
        },
        cards: [
          {
            id: 'appraisal',
            title: 'It depends on how we see it',
            body: 'How stressful something feels depends partly on how a person sees it. Psychologists describe two quick judgments people make, often without noticing:',
            points: ['What does this mean for me? Is it a chance, a threat or no big deal?', 'Do I have what I need to handle it, like time, skills and help?'],
            aside: 'Two people can answer these questions differently about the same test, so they can feel very differently about it.'
          },
          {
            id: 'shapers',
            core: true,
            kind: 'factors',
            title: 'What shapes a person’s reaction',
            body: 'Many things can shape how someone reacts to the same situation:',
            factors: [
              { label: 'Past experiences', text: 'A test that went badly before can make the next one feel riskier.' },
              { label: 'Current circumstances', text: 'Sleep, health, family responsibilities and other deadlines all add to the load.' },
              { label: 'What it means to them', text: 'Expectations from family, personal goals or values can raise the stakes.' },
              { label: 'Skills and strategies', text: 'Knowing how to plan or calm down can make a challenge feel more manageable.' },
              { label: 'Support', text: 'Friends, family or teachers to lean on can change how heavy something feels.' }
            ]
          },
          {
            id: 'alex-jordan',
            kind: 'compare-table',
            title: 'Back to Alex and Jordan',
            columns: ['Alex', 'Jordan'],
            rows: [
              { label: 'How they might see it', values: ['A chance to show what they know', 'A risk of embarrassment'] },
              { label: 'What else is going on', values: ['A quiet week', 'Two other deadlines and little sleep'] },
              { label: 'Support', values: ['Practiced with a friend', 'Preparing alone'] }
            ],
            takeaway: 'These are only possible reasons. We can’t know for sure without asking, but they show how many things can shape a reaction.'
          },
          {
            id: 'reframe',
            core: true,
            kind: 'reframe',
            title: 'Rethinking a common idea',
            common: 'Everyone responds to the same stressful situation in the same way.',
            better:
              'People often react differently to the same situation because of how they see it, their past experiences, their circumstances and the support they have. A different reaction isn’t a wrong reaction.',
            also: 'It also means comparing your reaction to someone else’s isn’t always fair, to you or to them.'
          },
          {
            id: 'summary',
            core: true,
            kind: 'summary',
            title: 'Key ideas',
            points: [
              'The same situation can feel very different to different people.',
              'Perspective, experience, circumstances, skills and support all play a part.',
              'What helps one person cope may not help another, and that’s okay.'
            ],
            extra: {
              title: 'Try this',
              points: ['When someone reacts differently from you, get curious instead of judging: “What might this mean to them? What else might they be dealing with?”']
            }
          }
        ],
        support: [
          {
            id: 'C01-3-S1',
            kind: 'analogy',
            title: 'Same weather, different journeys',
            intro: 'Here’s a different way to picture it.',
            body: 'Imagine two people caught in the same rainstorm. One has an umbrella and a five-minute walk home. The other has no coat and a long walk ahead. The weather is the same, but their experience is very different. Stressful situations work the same way: what people bring with them, and the help they have, changes how it feels.',
            check: { question: 'In a stressful week, what could count as someone’s “umbrella”?', answer: 'Things like a good night’s sleep, a plan, a friend to talk to or a teacher who understands.' }
          },
          {
            id: 'C01-3-S2',
            kind: 'walkthrough',
            title: 'One quiz, three meanings',
            intro: 'Three students hear “Pop quiz tomorrow.” Think about what it might mean to each of them.',
            scenario: {
              characters: [
                { name: 'Ines', mood: 'tense', hair: 'bun', skin: 2, hairColor: 1, shirt: '#8E84C7' },
                { name: 'Oli', mood: 'happy', hair: 'short', skin: 0, hairColor: 2, shirt: '#6FAAAB' },
                { name: 'Sami', mood: 'worried', hair: 'curly', skin: 4, hairColor: 0, shirt: '#C98AA2' }
              ],
              text: 'Ines has been sick all week and is behind. Oli loves quizzes. Sami’s older sister always gets top marks, and Sami feels compared to her.'
            },
            steps: [
              { question: 'What might the quiz mean to Ines?', answer: 'Extra pressure while she’s already catching up.' },
              { question: 'And to Oli?', answer: 'A fun challenge.' },
              { question: 'And to Sami?', answer: 'Another chance to be compared, which raises the stakes.' }
            ],
            takeaway: 'Same quiz, three different meanings, so three different reactions.'
          }
        ]
      }
    },

    // ------------------------------------------------------------------ practice
    // level 1 = high support (explicit hints), 2 = moderate (one hint), 3 = low support
    // (complex situation, no hints). Hints are only shown up to the level's allowance.
    practice: [
      // C01-1 How stress affects us
      {
        id: 'S-P1-1',
        concept: 'C01-1',
        level: 1,
        type: 'multi',
        scenario: {
          compare: [
            { name: 'Noah', mood: 'calm', hair: 'short', skin: 3, hairColor: 0, shirt: '#72988A', text: 'Noah feels a little nervous the night before a quiz, so he reviews his notes one more time and goes to bed.' },
            { name: 'Hana', mood: 'worried', hair: 'long', skin: 1, hairColor: 0, shirt: '#8E84C7', text: 'Hana has felt intense pressure about her grades all term. She has stopped doing things she enjoys and often studies past midnight.' }
          ]
        },
        prompt: 'Which factors help explain why stress may be affecting Noah and Hana differently?',
        options: [
          { id: 'a', text: 'How long the stress has lasted', correct: true },
          { id: 'b', text: 'How intense the stress is', correct: true },
          { id: 'c', text: 'How much rest and recovery they’re getting', correct: true },
          {
            id: 'd',
            text: 'Nothing. Stress harms everyone in the same way.',
            misconception: 'M01-A',
            feedback: 'Stress doesn’t affect every person, or every situation, in the same way. Noah’s short burst of nerves seems to help him prepare, while Hana’s long, intense pressure is taking a toll.'
          }
        ],
        hints: ['Compare how long each of them has felt this way.', 'Look at what happens after the stress: one rests, one doesn’t.'],
        scaffold: 'Compare Noah and Hana one factor at a time: how long the stress has lasted, how strong it is and how much rest each of them gets.',
        partialFeedback: 'You’re on the right track. More than one factor is different for Noah and Hana.',
        explanation:
          'Noah’s stress is mild, short and followed by rest. Hana’s is intense, has lasted all term and leaves little time to recover. Those differences in intensity, duration and recovery shape the effects.'
      },
      {
        id: 'S-P1-2',
        concept: 'C01-1',
        level: 2,
        type: 'match',
        prompt: 'Match each situation with the description that fits it best.',
        items: [
          { id: 'i1', text: 'A burst of energy right before giving a class presentation', answer: 't1' },
          { id: 'i2', text: 'Weeks of non-stop pressure with very little sleep', answer: 't2' },
          { id: 'i3', text: 'A tough week, but with time to rest and a friend to talk to', answer: 't3' }
        ],
        targets: [
          { id: 't1', label: 'Short-term stress that may help focus' },
          { id: 't2', label: 'Long, intense stress that is more likely to cause problems' },
          { id: 't3', label: 'Stress softened by recovery and support' }
        ],
        hints: ['For each situation, think about how long it lasts and what support is around.'],
        scaffold: 'Look for the clues in each situation: “right before” suggests something short, “weeks” suggests something long, and “time to rest” and “a friend” point to support.',
        partialFeedback: 'Some of your matches fit. Check the ones about how long the stress lasts and what support is around.',
        explanation:
          'A short burst before a presentation can help focus. Weeks of pressure without sleep are more likely to cause problems. Rest and a friend can soften a tough week. The effect of stress depends on these factors.'
      },
      {
        id: 'S-P1-3',
        concept: 'C01-1',
        level: 2,
        scenario: {
          characters: [{ name: 'Lucas', mood: 'tense', hair: 'side', skin: 0, hairColor: 1, shirt: '#6FAAAB' }],
          text: 'Lucas has a group project due on Friday. He feels stressed, but he splits the work with his team and takes short breaks.'
        },
        prompt: 'What’s the most reasonable conclusion?',
        options: [
          { id: 'a', text: 'His stress may stay manageable, partly because of how he’s handling it and the support of his team.', correct: true },
          {
            id: 'b',
            text: 'Any stress is bad for him, so he should avoid group projects.',
            misconception: 'M01-A',
            feedback: 'Avoiding every source of stress isn’t possible, and it isn’t needed. Lucas is managing his stress by sharing work and taking breaks, which can keep it at a level that helps rather than harms.'
          },
          {
            id: 'c',
            text: 'His stress guarantees a great result.',
            misconception: 'M01-A',
            feedback: 'Stress doesn’t guarantee a good result any more than a bad one. Its effect depends on factors like intensity, duration and support.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        hints: ['What is Lucas doing that might change how the stress affects him?'],
        scaffold: 'Look at two things Lucas does: he shares the work and he takes breaks. How might those change the effect of his stress?',
        explanation: 'Sharing the workload and taking breaks are forms of support and recovery. They can keep stress at a manageable level, so it’s more likely to help him focus than to wear him down.'
      },
      {
        id: 'S-P1-4',
        concept: 'C01-1',
        level: 3,
        scenario: {
          characters: [{ name: 'Aisha', mood: 'worried', hair: 'bun', skin: 3, hairColor: 0, shirt: '#C98AA2' }],
          text: 'Aisha is preparing for exams while also helping at her family’s shop. In the first week, the pressure helps her plan her time. By the fourth week, she’s sleeping about five hours a night and getting headaches.'
        },
        prompt: 'What has changed, and what might help?',
        options: [
          {
            id: 'a',
            text: 'Her stress has become more intense and longer-lasting, with little recovery. Adjusting her workload, protecting her sleep and asking for support could help.',
            correct: true
          },
          {
            id: 'b',
            text: 'Nothing has changed. Her stress was harmful from the very start.',
            misconception: 'M01-A',
            feedback: 'In week one, the pressure actually helped Aisha plan. What changed is how intense and long-lasting it became, and how little she could recover.'
          },
          {
            id: 'c',
            text: 'She should push through, because stress improves performance.',
            misconception: 'M01-A',
            feedback: 'Stress that keeps building without rest is more likely to harm performance and health than improve it. Her sleep and headaches are signs she needs recovery and support.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        scaffold: 'Compare week one with week four. What is different about the pressure, and about Aisha’s rest?',
        explanation:
          'At first the pressure was manageable and helped her plan. Over four weeks it became more intense, with little sleep or recovery, and started to affect her health. Changing the load, resting and getting support target exactly those factors.'
      },

      // C01-2 Everyday stress or something more?
      {
        id: 'S-P2-1',
        concept: 'C01-2',
        level: 1,
        type: 'multi',
        prompt: 'Which of these would professionals pay attention to when thinking about whether someone’s difficulties might be more than everyday stress?',
        options: [
          { id: 'a', text: 'How long the difficulties have lasted', correct: true },
          { id: 'b', text: 'How much they affect school, sleep or friendships', correct: true },
          { id: 'c', text: 'How intense the difficulties feel most of the time', correct: true },
          {
            id: 'd',
            text: 'Whether the person’s heart ever beats fast before a test',
            misconception: 'M01-B',
            feedback: 'A fast heartbeat before a test is a common stress response. On its own it tells us very little.'
          },
          {
            id: 'e',
            text: 'Whether the person has ever felt nervous',
            misconception: 'M01-B',
            feedback: 'Almost everyone feels nervous sometimes. Having felt nervous isn’t a sign of a mental health condition.'
          }
        ],
        hints: ['Think back to the three bigger-picture questions.', 'A reaction that most people have before a test can’t tell us much on its own.'],
        scaffold: 'Ask of each option: would this be true for almost everyone at some point? If so, it can’t tell us much on its own.',
        partialFeedback: 'You found some of them. There are three bigger-picture questions in total.',
        explanation: 'Duration, intensity and impact on daily life are what help professionals see a pattern. Common reactions like nervousness or a fast heartbeat before a test happen to almost everyone.'
      },
      {
        id: 'S-P2-2',
        concept: 'C01-2',
        level: 2,
        scenario: {
          characters: [{ name: 'Grace', mood: 'tense', hair: 'long', skin: 4, hairColor: 0, shirt: '#C9A85A' }],
          text: 'The night before a big exam, Grace can’t fall asleep and her mind keeps racing. After the exam, she sleeps well again.'
        },
        prompt: 'What’s the most reasonable way to understand this?',
        options: [
          { id: 'a', text: 'It’s a common short-term stress response. It passed once the exam was over.', correct: true },
          {
            id: 'b',
            text: 'Grace has a sleep disorder.',
            misconception: 'M01-B',
            feedback: 'One restless night before a big event is very common. Sleep problems are more of a concern when they continue over time and affect daily life.'
          },
          {
            id: 'c',
            text: 'Her racing mind means she has an anxiety disorder.',
            misconception: 'M01-B',
            feedback: 'A racing mind before an exam is a common stress response. A single night can’t tell us about a disorder, and only a professional could diagnose one.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        hints: ['What happened after the exam?'],
        scaffold: 'Think about how long Grace’s sleeplessness lasted, and whether it continued after the exam.',
        explanation: 'Grace’s sleeplessness was linked to one event and passed when it was over. That fits a common short-term stress response rather than a pattern that needs attention.'
      },
      {
        id: 'S-P2-3',
        concept: 'C01-2',
        level: 2,
        type: 'match',
        prompt: 'Sort each experience: is it more like a common short-term stress response, or a sign that talking to someone could help?',
        items: [
          { id: 'i1', text: 'Butterflies before giving a speech', answer: 'common', misconceptions: { talk: 'M01-B' } },
          { id: 'i2', text: 'Feeling down and losing interest in most things for several weeks', answer: 'talk' },
          { id: 'i3', text: 'Feeling tense during a hard test, then relieved afterwards', answer: 'common', misconceptions: { talk: 'M01-B' } },
          { id: 'i4', text: 'Worrying so much, every day for months, that going to school feels impossible', answer: 'talk' }
        ],
        targets: [
          { id: 'common', label: 'Common short-term stress response' },
          { id: 'talk', label: 'Worth talking to someone about' }
        ],
        hints: ['Look at how long each experience lasts and whether it affects daily life.'],
        scaffold: 'Find the time clues in each one, like “before”, “afterwards”, “several weeks” and “for months”.',
        partialFeedback: 'Some of these fit. Look again at how long each experience lasts and whether it affects daily life.',
        explanation:
          'Butterflies before a speech and tension during a hard test are common and pass. Weeks of feeling down, or months of worry that make school feel impossible, are patterns where talking to someone could really help.'
      },
      {
        id: 'S-P2-4',
        concept: 'C01-2',
        level: 3,
        scenario: {
          characters: [{ name: 'Your friend', mood: 'worried', hair: 'side', skin: 2, hairColor: 0, shirt: '#7D9CBF' }],
          text: 'After presenting in class, your friend says: “My voice was shaking so much. I think I have social anxiety disorder.”'
        },
        prompt: 'What’s the most helpful and accurate response?',
        options: [
          {
            id: 'a',
            text: 'Lots of people get shaky when presenting. One moment can’t tell us about a disorder. If it keeps happening and gets in the way of things, talking to a counselor could help.',
            correct: true
          },
          {
            id: 'b',
            text: 'Yes, a shaking voice is a clear sign of an anxiety disorder.',
            misconception: 'M01-B',
            feedback: 'A shaking voice while presenting is a very common stress response. One moment isn’t enough to suggest a disorder, and only a professional can diagnose one.'
          },
          {
            id: 'c',
            text: 'Don’t worry, nervous feelings never matter.',
            inaccurate: true,
            feedback: 'This dismisses your friend’s worry. Nervousness is common, but if it keeps happening and gets in the way of life, it does matter, and talking to someone could help.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        scaffold: 'Think about what one moment can and can’t tell us, and what would make reaching out worthwhile.',
        explanation:
          'This response is accurate and kind. It explains that one shaky moment is common and isn’t enough to suggest a disorder, while still taking the worry seriously and pointing to support if it continues.'
      },

      // C01-3 Same situation, different reactions
      {
        id: 'S-P3-1',
        concept: 'C01-3',
        level: 1,
        type: 'multi',
        scenario: {
          characters: [
            { name: 'Nadia', mood: 'happy', feels: 'Feels thrilled', hair: 'curly', skin: 3, hairColor: 0, shirt: '#C9A85A', detail: 'Has presented at school assemblies before and enjoys being on stage.' },
            { name: 'Owen', mood: 'worried', feels: 'Feels dread', hair: 'short', skin: 0, hairColor: 2, shirt: '#7D9CBF', detail: 'Lost his place during his last presentation and some people laughed.' },
            { name: 'Priya', mood: 'tense', feels: 'Feels stressed', hair: 'long', skin: 2, hairColor: 0, shirt: '#C98AA2', detail: 'Has a big exam the same week and has been short on sleep.' }
          ],
          text: 'The class will present their projects to the whole year group next week. Select each student to learn a little more about them.'
        },
        prompt: 'Which of these could help explain why their reactions differ?',
        options: [
          { id: 'a', text: 'Their past experiences with presenting', correct: true },
          { id: 'b', text: 'Other pressures happening that same week', correct: true },
          { id: 'c', text: 'How enjoyable or risky presenting feels to each of them', correct: true },
          {
            id: 'd',
            text: 'Some of them are reacting the wrong way',
            misconception: 'M01-C',
            feedback: 'There isn’t one right way to feel about presenting. Each reaction makes sense given what each student brings to the situation.'
          }
        ],
        hints: ['Select each student to learn more about them.', 'Is there one “right” way to feel about presenting?'],
        scaffold: 'Look at what each student brings to the situation: what happened before, what else is going on, and what presenting means to them.',
        partialFeedback: 'You’re on the right track. Several different things shape each student’s reaction.',
        explanation: 'Nadia’s good experiences, Owen’s difficult last presentation and Priya’s busy week all shape how the same event feels. Different reactions make sense.'
      },
      {
        id: 'S-P3-2',
        concept: 'C01-3',
        level: 2,
        scenario: {
          characters: [{ name: 'Ethan', mood: 'calm', hair: 'buzz', skin: 1, hairColor: 2, shirt: '#72988A' }],
          text: 'In the class group chat, Ethan writes: “Why is everyone panicking about the history test? It’s easy.”'
        },
        prompt: 'What’s a more accurate way to think about this?',
        options: [
          { id: 'a', text: 'The test might feel different to others because of their experiences, workload or what grades mean to them.', correct: true },
          {
            id: 'b',
            text: 'Ethan is right. If it’s easy for him, others shouldn’t feel stressed.',
            misconception: 'M01-C',
            feedback: 'How hard something feels isn’t the same for everyone. Ethan’s experience of the test is real for him, but others may have different pressures, experiences or stakes.'
          },
          {
            id: 'c',
            text: 'The others are just anxious people, and nothing else matters.',
            inaccurate: true,
            feedback: 'Personality can play a part, but it’s rarely the whole story. Experiences, workload and what the test means to someone matter too.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        hints: ['What might the test mean to someone other than Ethan?'],
        scaffold: 'Imagine a classmate who has three deadlines this week, or whose parents expect top grades. Would the test feel the same to them as it does to Ethan?',
        explanation: 'The same test can feel very different depending on someone’s experiences, workload and what grades mean to them. Ethan’s view is real for him, but it isn’t everyone’s.'
      },
      {
        id: 'S-P3-3',
        concept: 'C01-3',
        level: 2,
        type: 'multi',
        prompt: 'Two students are taking the same maths exam. One feels calm and the other feels very stressed. Which of these could explain the difference?',
        options: [
          { id: 'a', text: 'How much sleep each of them has had', correct: true },
          { id: 'b', text: 'Pressures at home', correct: true },
          { id: 'c', text: 'How their last maths exam went', correct: true },
          { id: 'd', text: 'Whether they see the exam as a challenge or a threat', correct: true },
          {
            id: 'e',
            text: 'The stressed student is reacting incorrectly',
            misconception: 'M01-C',
            feedback: 'Feeling stressed isn’t an incorrect reaction. Different circumstances and experiences can lead to different, understandable responses.'
          }
        ],
        hints: ['More than one answer can be right here.'],
        scaffold: 'Go through each option and ask: could this make the same exam feel different to two people?',
        partialFeedback: 'Some of your choices fit, and there are more. Several factors could be at work at once.',
        explanation: 'Sleep, pressures at home, past experiences and how someone sees the exam can all change how stressful it feels. Reactions are shaped by many factors at once.'
      },
      {
        id: 'S-P3-4',
        concept: 'C01-3',
        level: 3,
        scenario: {
          characters: [{ name: 'Mira', mood: 'happy', hair: 'bun', skin: 4, hairColor: 0, shirt: '#294E42' }],
          text: 'Mira is captain of the class debate team. She thrives under pressure and assumes her teammates do too, so she schedules extra practice every night. Two teammates seem exhausted and have gone quiet.'
        },
        prompt: 'What would you suggest to Mira?',
        options: [
          { id: 'a', text: 'People respond to pressure differently. She could check in with her teammates and adjust the plan so it works for the group.', correct: true },
          {
            id: 'b',
            text: 'If nightly practice works for Mira, it should work for everyone.',
            misconception: 'M01-C',
            feedback: 'What helps one person under pressure can overwhelm another. Mira’s teammates may have different energy, commitments or ways of coping.'
          },
          {
            id: 'c',
            text: 'The quiet teammates must not care about the debate.',
            inaccurate: true,
            feedback: 'Going quiet can be a sign of being overwhelmed or tired, not of not caring. Checking in is more useful than assuming.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        scaffold: 'Think about whether Mira’s way of handling pressure fits everyone on her team.',
        explanation: 'Mira copes well with pressure, but her teammates may not respond the same way. Checking in and adjusting the plan respects those differences and helps the whole team.'
      }
    ],

    // ------------------------------------------------------------------ transfer test
    // New situations (music, work, sport, family change, gaming, theater) that the
    // lessons and practice did not use. Two per concept: the second is used only after
    // extra support, and the two results are recorded separately.
    transfer: [
      {
        id: 'S-T1-1',
        concept: 'C01-1',
        scenario: {
          compare: [
            { name: 'Taylor', mood: 'tense', hair: 'side', skin: 0, hairColor: 3, shirt: '#8E84C7', text: 'Taylor is preparing for an important music performance. Feeling nervous encourages Taylor to practice more.' },
            { name: 'Another performer', mood: 'worried', hair: 'long', skin: 3, hairColor: 0, shirt: '#7D9CBF', text: 'Another performer experiences prolonged pressure and begins having difficulty sleeping.' }
          ]
        },
        prompt: 'What does this situation suggest about the relationship between stress and everyday functioning?',
        options: [
          { id: 'a', text: 'Stress can affect people differently: short-term pressure may motivate, while prolonged pressure is more likely to disrupt things like sleep.', correct: true },
          { id: 'b', text: 'Both performers are being harmed by stress. Taylor just hasn’t noticed yet.', misconception: 'M01-A', feedback: 'Taylor’s nerves are leading to more practice, which suggests a helpful effect, at least for now.' },
          { id: 'c', text: 'Stress improves performance, so the other performer should simply practice more.', misconception: 'M01-A', feedback: 'Prolonged pressure that is already disrupting sleep is unlikely to be fixed by adding more. Rest and support matter.' },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        explanation: 'The effects of stress depend on factors like duration and intensity. Short-term nerves motivated Taylor, while prolonged pressure started to affect the other performer’s sleep.'
      },
      {
        id: 'S-T1-2',
        concept: 'C01-1',
        scenario: {
          characters: [{ name: 'Diego', mood: 'tense', hair: 'short', skin: 2, hairColor: 0, shirt: '#294E42' }],
          text: 'Diego works weekends at a café. On a busy Saturday, the rush makes him feel alert and he works quickly. During exam season, he takes extra shifts for a month and starts feeling exhausted and forgetful.'
        },
        prompt: 'Which explanation fits best?',
        options: [
          { id: 'a', text: 'The same kind of pressure can affect Diego differently depending on how long it lasts and how much time he has to recover.', correct: true },
          { id: 'b', text: 'Work stress is harmful to him, even on the busy Saturday.', misconception: 'M01-A', feedback: 'On the busy Saturday, the pressure made Diego alert and quick, which looks helpful rather than harmful.' },
          { id: 'c', text: 'Because the rush helped before, more shifts will keep helping.', misconception: 'M01-A', feedback: 'A short rush is different from a month of extra shifts with little recovery. Duration and recovery change the effect.' },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        explanation: 'A short rush gave Diego energy, but a month of extra shifts with little rest wore him down. Duration and recovery changed the effect of similar pressure.'
      },
      {
        id: 'S-T2-1',
        concept: 'C01-2',
        scenario: {
          characters: [{ name: 'Amara', mood: 'tense', hair: 'bun', skin: 4, hairColor: 0, shirt: '#C9A85A' }],
          text: 'Before a championship match, goalkeeper Amara’s hands shake and she feels sick to her stomach. Once the match starts, she settles in. Afterwards, a teammate says, “Maybe you have an anxiety disorder.”'
        },
        prompt: 'What’s the most accurate response?',
        options: [
          { id: 'a', text: 'Strong nerves before a big moment are a common stress response. One episode isn’t enough to suggest a disorder, and only a professional can diagnose one.', correct: true },
          { id: 'b', text: 'The teammate is right. Shaking hands and nausea mean she has a disorder.', misconception: 'M01-B', feedback: 'Shaking and nausea before a big match are common stress responses, and they eased once the match began.' },
          { id: 'c', text: 'She should quit playing so she never feels like this again.', inaccurate: true, feedback: 'Avoiding everything that causes nerves isn’t necessary. Her nerves passed once the match started.' },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        explanation: 'Amara’s reaction was linked to one big moment and faded once she was playing. That fits a common stress response, not a sign of a disorder.'
      },
      {
        id: 'S-T2-2',
        concept: 'C01-2',
        scenario: {
          compare: [
            { name: 'Felix', mood: 'neutral', hair: 'buzz', skin: 1, hairColor: 2, shirt: '#72988A', text: 'After his grandparents moved in, Felix felt irritable and tired for about a week. Then he got used to the new routine.' },
            { name: 'Jade', mood: 'worried', hair: 'long', skin: 0, hairColor: 4, shirt: '#8E84C7', text: 'Months after moving to a new country, Jade still feels down most days, has stopped playing guitar and struggles to get out of bed.' }
          ]
        },
        prompt: 'What’s the most reasonable way to understand these experiences?',
        options: [
          {
            id: 'a',
            text: 'Felix’s reaction looks like a common adjustment to change. Jade’s difficulties have lasted longer and affect her daily life, so it could help her to talk with a trusted adult or a professional.',
            correct: true
          },
          { id: 'b', text: 'Both have mental health disorders, because both felt bad after a change.', misconception: 'M01-B', feedback: 'Feeling unsettled after a change is common. Felix’s reaction passed within a week.' },
          { id: 'c', text: 'Neither needs support. Everyone feels bad after changes.', inaccurate: true, feedback: 'Jade’s difficulties have lasted months and affect her daily life. That’s a good reason to reach out for support.' },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        explanation: 'Felix’s reaction was brief and passed. Jade’s has lasted months and affects her daily life, which is a reason to talk with someone, without anyone needing to label it.'
      },
      {
        id: 'S-T3-1',
        concept: 'C01-3',
        scenario: {
          text: 'Four friends enter an online gaming tournament. Before the final round, Jay feels pumped, Sana feels sick with nerves, Leo feels nothing much, and Mei is worried because her parents think gaming is a waste of time.'
        },
        prompt: 'What best explains their different reactions?',
        options: [
          { id: 'a', text: 'Each of them brings different experiences, meanings and pressures to the same event, so different reactions make sense.', correct: true },
          { id: 'b', text: 'It’s the same tournament, so they should all feel the same. Sana and Mei are overreacting.', misconception: 'M01-C', feedback: 'The same event can mean very different things. Mei, for example, is also dealing with her parents’ views.' },
          { id: 'c', text: 'Only Jay is responding in a healthy way.', misconception: 'M01-C', feedback: 'There isn’t one healthy reaction. Each friend’s response reflects what they bring to the event.' },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        explanation: 'The tournament is the same, but each friend’s experience, what it means to them and other pressures, like Mei’s parents’ views, differ. So their reactions differ too.'
      },
      {
        id: 'S-T3-2',
        concept: 'C01-3',
        scenario: {
          compare: [
            { name: 'Ama', mood: 'happy', hair: 'curly', skin: 4, hairColor: 0, shirt: '#C98AA2', text: 'Ama has acted for years and sees the community theater audition as a fun chance.' },
            { name: 'Kwame', mood: 'tense', hair: 'buzz', skin: 4, hairColor: 0, shirt: '#6FAAAB', text: 'Kwame, Ama’s brother, has never auditioned before and is also starting at a new school this month.' }
          ],
          intro: 'Two siblings are auditioning for the same show.'
        },
        prompt: 'What’s the most reasonable expectation?',
        options: [
          { id: 'a', text: 'They may experience the audition quite differently, because of their experience and what else is happening in their lives.', correct: true },
          { id: 'b', text: 'They grew up together, so they’ll react to the audition in the same way.', misconception: 'M01-C', feedback: 'Even siblings bring different experiences and circumstances to the same situation.' },
          { id: 'c', text: 'Kwame is bound to do badly, because he’s stressed.', misconception: 'M01-A', feedback: 'Stress doesn’t decide the outcome. The question here is why the siblings might feel differently, and their experience and circumstances explain that.' },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        explanation: 'Ama’s years of acting and Kwame’s first audition, during a busy month, mean the same audition can feel very different to each of them.'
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
        title: 'I’m So Stressed Out! Fact Sheet',
        url: 'https://www.nimh.nih.gov/health/publications/so-stressed-out-fact-sheet',
        usedFor: 'What stress is, how it differs from anxiety, and when to seek help.'
      },
      {
        type: 'educational',
        org: 'World Health Organization (WHO)',
        title: 'Mental health of adolescents (fact sheet)',
        url: 'https://www.who.int/news-room/fact-sheets/detail/adolescent-mental-health',
        usedFor: 'Context on adolescent mental health and the value of prevention and support.'
      },
      {
        type: 'academic',
        citation: 'Lazarus, R. S., & Folkman, S. (1984). Stress, appraisal, and coping. Springer Publishing Company.',
        usedFor: 'Appraisal: how people judge a situation and their resources (Same situation, different reactions).'
      },
      {
        type: 'academic',
        citation: 'McEwen, B. S. (1998). Protective and damaging effects of stress mediators. New England Journal of Medicine, 338(3), 171–179.',
        url: 'https://doi.org/10.1056/NEJM199801153380307',
        usedFor: 'Short-term stress responses can be protective, while prolonged activation can be damaging.'
      },
      {
        type: 'academic',
        citation:
          'Jamieson, J. P., Nock, M. K., & Mendes, W. B. (2012). Mind over matter: Reappraising arousal improves cardiovascular and cognitive responses to stress. Journal of Experimental Psychology: General, 141(3), 417–422.',
        url: 'https://doi.org/10.1037/a0025719',
        usedFor: 'Interpretation can change how the body responds to stress.'
      },
      {
        type: 'academic',
        citation: 'Crum, A. J., Salovey, P., & Achor, S. (2013). Rethinking stress: The role of mindsets in determining the stress response. Journal of Personality and Social Psychology, 104(4), 716–733.',
        url: 'https://doi.org/10.1037/a0031201',
        usedFor: 'Beliefs about stress relate to how people respond to it.'
      },
      {
        type: 'academic',
        citation:
          'Yeager, D. S., Bryan, C. J., Gross, J. J., Murray, J. S., Krettek Cobb, D., Santos, P. H. F., Gravelding, H., Johnson, M., & Jamieson, J. P. (2022). A synergistic mindsets intervention protects adolescents from stress. Nature, 607(7919), 512–520.',
        url: 'https://doi.org/10.1038/s41586-022-04907-7',
        usedFor: 'Research on adolescents’ appraisals of stress.'
      }
    ]
  });
})((globalThis.ML = globalThis.ML || {}));
