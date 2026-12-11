/*
 * Module 06: Mental Health Literacy & Help-Seeking
 *
 * Full learning content for the MindLens learning engine. Everything a student sees in
 * this module comes from this file; the engine supplies the logic.
 *
 * Answer mapping keys (one per option):
 *   correct: true          accurate understanding of the question's concept
 *   misconception: 'M06-A' evidence of a catalogued misconception
 *   inaccurate: true        inaccurate, but not one of the catalogued misconceptions
 *   unsure: true            "I'm not sure" (insufficient evidence)
 *   clarify: true           "I have a different interpretation" (opens clarifying statements)
 *
 * Specific helplines and phone numbers are deliberately not named here: they are
 * region-specific and live on the Support and resources page (content/resources.js).
 *
 * Status: DRAFT. Written for the prototype; needs literature verification and review by
 * qualified mental health educators before use with young people.
 */
(function (ML) {
  'use strict';

  ML.content.registerModule({
    id: 'help-seeking',
    version: '0.1.0',
    reviewStatus: 'draft',
    reviewNote:
      'Draft prototype content. It needs literature verification and review by qualified mental health educators before it is used with young people.',
    settings: { maxFollowUps: 3, maxSupportRounds: 2, exitLevel: 2 },

    objectives: [
      'Explain why nobody needs a diagnosis, or a problem that’s “bad enough”, to reach out for support.',
      'Name trusted sources of support, such as a parent or carer, a family member, a teacher, a coach, a school counselor, a doctor or a free, confidential helpline.',
      'Explain why asking for help is a sign of strength, and what to do if the first person you ask doesn’t help.',
      'Describe simple ways to start talking about a difficulty, even without the right words.',
      'Apply these ideas to situations you haven’t seen before.'
    ],

    // ------------------------------------------------------------------ concepts
    concepts: [
      {
        id: 'C06-1',
        title: 'You don’t need a diagnosis',
        misconception: 'M06-A',
        prerequisites: [],
        summary:
          'Anyone can reach out about something that’s bothering them, big or small. Support isn’t only for people with a diagnosis. A parent or carer, family member, teacher, coach, school counselor, doctor or helpline can all help, and only professionals can diagnose, usually after someone has reached out.'
      },
      {
        id: 'C06-2',
        title: 'Reaching out takes strength',
        misconception: 'M06-B',
        prerequisites: ['C06-1'],
        summary:
          'Asking for help is a skill and a sign of strength, not weakness. Worry about what others will think stops many young people from reaching out. Everyone needs support sometimes, and if the first person you ask doesn’t help, it’s worth trying someone else.'
      },
      {
        id: 'C06-3',
        title: 'You don’t need the right words',
        misconception: 'M06-C',
        prerequisites: ['C06-1', 'C06-2'],
        summary:
          'You don’t have to fully understand what’s going on before you talk to someone. Saying what you’ve noticed, or even “I don’t know what’s wrong”, is enough to start, and talking can help you make sense of it.'
      }
    ],

    misconceptions: [
      {
        id: 'M06-A',
        concept: 'C06-1',
        statement: 'Someone must have a diagnosed mental illness before seeking help.',
        note: 'Also covers the related idea that a problem has to be “serious” or “bad enough” before it’s worth telling anyone.'
      },
      {
        id: 'M06-B',
        concept: 'C06-2',
        statement: 'Seeking help is a sign of personal weakness.',
        note: 'Includes the idea that strong people handle everything alone. A preference for self-reliance is common and partly healthy; the misconception is that needing others shows weakness.'
      },
      {
        id: 'M06-C',
        concept: 'C06-3',
        statement: 'Someone must fully understand their own difficulties before talking to another person.',
        note: 'Includes needing the “right words” or a clear explanation before speaking up.'
      }
    ],

    // ------------------------------------------------------------------ check-in
    preAssessment: [
      {
        id: 'H-PRE-1',
        concept: 'C06-1',
        scenario: {
          characters: [{ name: 'Nia' }],
          text: 'For a few weeks, Nia has felt tired and flat, and band practice doesn’t feel fun anymore. She thinks about talking to the school counselor, but tells herself, “It’s not like I have a mental illness. Counselors are for people with real problems.”'
        },
        prompt: 'What’s the most accurate way to think about Nia’s idea?',
        options: [
          { id: 'A', text: 'She’s right. Counselors are only for people who have been diagnosed with a mental illness.', misconception: 'M06-A' },
          { id: 'B', text: 'Nia doesn’t need a diagnosis to talk to a counselor. Counselors help students with all kinds of things, big or small.', correct: true },
          { id: 'C', text: 'Talking to a counselor would show that Nia can’t cope on her own.', misconception: 'M06-B' },
          { id: 'D', text: 'She should wait until she can explain exactly what’s wrong.', misconception: 'M06-C' },
          { id: 'E', text: 'I have a different interpretation.', clarify: true },
          { id: 'F', text: 'I’m not sure.', unsure: true }
        ],
        clarify: {
          prompt: 'Which of these statements are closest to your understanding?',
          statements: [
            { id: 's1', text: 'Counselors and doctors are mainly for people who already have a diagnosis.', misconception: 'M06-A' },
            { id: 's2', text: 'Nia should handle this by herself, because asking for help would be a sign of weakness.', misconception: 'M06-B' },
            { id: 's3', text: 'Anyone can talk to a school counselor about something that’s bothering them.', correct: true, concept: 'C06-1' },
            { id: 's4', text: 'A few weeks of feeling flat and not enjoying things is a good reason to talk to someone.', correct: true, concept: 'C06-1' },
            { id: 'none', text: 'None of these', none: true }
          ]
        }
      },
      {
        id: 'H-PRE-2',
        concept: 'C06-3',
        scenario: {
          compare: [
            { name: 'Kenji', text: 'Kenji has been snapping at his friends and can’t figure out why. He tells his older sister, “I don’t really know what’s going on, but I’ve been in a bad mood all week.”' },
            { name: 'Lola', text: 'Lola has been feeling off too. She decides not to tell anyone until she can explain exactly what’s wrong.' }
          ],
          intro: 'Kenji and Lola have both been feeling unlike themselves lately.'
        },
        prompt: 'What do you think about how Kenji and Lola are handling it?',
        options: [
          { id: 'A', text: 'Lola has the right idea. It’s better to work out exactly what’s wrong before talking to anyone.', misconception: 'M06-C' },
          { id: 'B', text: 'Neither of them needs to understand it all first. Like Kenji, they can start by saying what they’ve noticed, and talking can help them make sense of it.', correct: true },
          { id: 'C', text: 'Kenji is showing weakness. He should be able to sort out his moods himself.', misconception: 'M06-B' },
          { id: 'D', text: 'I have a different interpretation.', clarify: true },
          { id: 'E', text: 'I’m not sure.', unsure: true }
        ],
        clarify: {
          prompt: 'Which of these statements are closest to your understanding?',
          statements: [
            { id: 's1', text: 'You should be able to explain a problem clearly before you bring it up with someone.', misconception: 'M06-C' },
            { id: 's2', text: 'Needing help with your moods means you’re not strong enough to handle them.', misconception: 'M06-B' },
            { id: 's3', text: 'It’s okay to start with “I don’t know what’s going on, but something feels off.”', correct: true, concept: 'C06-3' },
            { id: 's4', text: 'Talking with someone can help a person understand what they’re feeling.', correct: true, concept: 'C06-3' },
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
        id: 'H-FU-1A',
        concept: 'C06-1',
        scenario: {
          characters: [{ name: 'Milo' }],
          text: 'For a couple of weeks, Milo has had trouble sleeping because he keeps worrying about his family’s move to another city. He has a check-up with his doctor next week, but he’s never been diagnosed with anything, so he figures there’s no point mentioning it.'
        },
        prompt: 'Is Milo right that there’s no point mentioning it?',
        options: [
          { id: 'a', text: 'Yes. Doctors only need to hear about problems that have already been diagnosed.', misconception: 'M06-A' },
          { id: 'b', text: 'No. He can mention it. Doctors help with worries and sleep problems before anything has a name, and they can help work out what’s going on.', correct: true },
          { id: 'c', text: 'Yes. It’s only been a couple of weeks, so it isn’t serious enough to bring up.', misconception: 'M06-A' },
          { id: 'd', text: 'I see it differently.', clarify: true },
          { id: 'e', text: 'I’m not sure.', unsure: true }
        ]
      },
      {
        id: 'H-FU-1B',
        concept: 'C06-1',
        scenario: {
          characters: [{ name: 'Ozzie' }],
          text: 'Ozzie’s friend group has been leaving him out of plans for about a month, and he feels lonely most evenings. His coach notices he seems quiet and says, “You can always come and talk to me.” Ozzie thinks, “Unless something’s seriously wrong, I shouldn’t bother anyone.”'
        },
        prompt: 'What’s the most accurate way to think about this?',
        options: [
          { id: 'a', text: 'Ozzie is right. Support is for serious problems, like a diagnosed mental illness.', misconception: 'M06-A' },
          { id: 'b', text: 'Ozzie doesn’t need a serious problem to reach out. His coach has offered to listen, and feeling lonely for a month is a good reason to talk to someone he trusts.', correct: true },
          { id: 'c', text: 'Ozzie should say nothing, because talking about it would show he can’t handle things.', misconception: 'M06-B' },
          { id: 'd', text: 'I see it differently.', clarify: true },
          { id: 'e', text: 'I’m not sure.', unsure: true }
        ]
      },
      {
        id: 'H-FU-2A',
        concept: 'C06-2',
        scenario: {
          characters: [{ name: 'Pax' }],
          text: 'Pax has felt stressed and worn out for weeks, juggling soccer, schoolwork and looking after his younger brother. A friend suggests he talk to the school counselor. Pax says, “I don’t need help. Only weak people can’t handle their own stuff.”'
        },
        prompt: 'What’s the most accurate way to think about Pax’s view?',
        options: [
          { id: 'a', text: 'Pax is right. Strong people deal with things on their own.', misconception: 'M06-B' },
          { id: 'b', text: 'Asking for help is a sign of strength, not weakness. Talking to a counselor could help Pax find ways to manage everything.', correct: true },
          { id: 'c', text: 'Pax shouldn’t see a counselor, because counselors are for people with a diagnosis.', misconception: 'M06-A' },
          { id: 'd', text: 'I see it differently.', clarify: true },
          { id: 'e', text: 'I’m not sure.', unsure: true }
        ]
      },
      {
        id: 'H-FU-2B',
        concept: 'C06-2',
        scenario: {
          characters: [{ name: 'Rory' }],
          text: 'Rory told her aunt that she’s been feeling really stressed about friendships at school. Her aunt was busy, said “Oh, everyone goes through that,” and changed the subject. Rory thinks, “That was embarrassing. I should have kept it to myself.”'
        },
        prompt: 'What’s the most reasonable next step for Rory?',
        options: [
          { id: 'a', text: 'Keep it to herself from now on. Asking for help again would just make her look weak.', misconception: 'M06-B' },
          {
            id: 'b',
            text: 'Reaching out was a strong thing to do. Her aunt may not have been able to help right then, so Rory could try someone else, like a teacher, the school counselor or another family member.',
            correct: true
          },
          { id: 'c', text: 'Wait until things get serious enough that people have to take her seriously.', misconception: 'M06-A' },
          { id: 'd', text: 'I see it differently.', clarify: true },
          { id: 'e', text: 'I’m not sure.', unsure: true }
        ]
      },
      {
        id: 'H-FU-3A',
        concept: 'C06-3',
        scenario: {
          characters: [{ name: 'Suki' }],
          text: 'Suki has been feeling worried and on edge, but she can’t name what’s causing it. After class, her teacher asks if everything’s okay. Suki wants to say something, but thinks, “I can’t explain it, so there’s no point.”'
        },
        prompt: 'What could Suki do?',
        options: [
          { id: 'a', text: 'Say nothing until she has figured out exactly what’s wrong.', misconception: 'M06-C' },
          { id: 'b', text: 'Tell her teacher something simple, like “I’ve been feeling on edge, and I’m not sure why.” Her teacher can listen and help her think about it.', correct: true },
          { id: 'c', text: 'Say nothing, because a teacher only needs to know about diagnosed problems.', misconception: 'M06-A' },
          { id: 'd', text: 'I see it differently.', clarify: true },
          { id: 'e', text: 'I’m not sure.', unsure: true }
        ]
      },
      {
        id: 'H-FU-3B',
        concept: 'C06-3',
        scenario: {
          characters: [{ name: 'Tobi' }],
          text: 'Tobi has been feeling down and tired for a few weeks. He’d like to talk to his dad, but he worries he’ll get the words wrong and his dad won’t understand.'
        },
        prompt: 'Which statement fits best?',
        options: [
          { id: 'a', text: 'Tobi needs to understand his feelings completely before he talks to his dad, or the conversation won’t help.', misconception: 'M06-C' },
          { id: 'b', text: 'Tobi can start with what he’s noticed, like feeling tired and down. If talking face to face feels hard, he could write it in a message first.', correct: true },
          { id: 'c', text: 'If Tobi can’t find the right words, his dad won’t be able to help.', misconception: 'M06-C' },
          { id: 'd', text: 'I see it differently.', clarify: true },
          { id: 'e', text: 'I’m not sure.', unsure: true }
        ]
      }
    ],

    // Clarifying statements used when a student picks "I see it differently" on a follow-up.
    conceptClarify: {
      'C06-1': {
        prompt: 'Which of these statements are closest to what you think?',
        statements: [
          { id: 's1', text: 'Counselors and doctors are mainly for people who already have a diagnosis.', misconception: 'M06-A' },
          { id: 's2', text: 'A problem should be serious before it’s worth telling anyone.', misconception: 'M06-A' },
          { id: 's3', text: 'You can reach out about any worry, big or small.', correct: true, concept: 'C06-1' },
          { id: 's4', text: 'A trusted adult, counselor or doctor can help figure out what’s going on.', correct: true, concept: 'C06-1' },
          { id: 'none', text: 'None of these', none: true }
        ]
      },
      'C06-2': {
        prompt: 'Which of these statements are closest to what you think?',
        statements: [
          { id: 's1', text: 'Strong people handle their problems on their own.', misconception: 'M06-B' },
          { id: 's2', text: 'Asking for help with feelings shows that a person can’t cope.', misconception: 'M06-B' },
          { id: 's3', text: 'It takes courage to tell someone you’re struggling.', correct: true, concept: 'C06-2' },
          { id: 's4', text: 'If the first person you tell doesn’t help, it’s worth trying someone else.', correct: true, concept: 'C06-2' },
          { id: 'none', text: 'None of these', none: true }
        ]
      },
      'C06-3': {
        prompt: 'Which of these statements are closest to what you think?',
        statements: [
          { id: 's1', text: 'You need to know exactly what’s wrong before you talk to someone.', misconception: 'M06-C' },
          { id: 's2', text: 'If you can’t explain a problem clearly, the other person won’t be able to help.', misconception: 'M06-C' },
          { id: 's3', text: 'You can start by describing what you’ve noticed, like changes in sleep or mood.', correct: true, concept: 'C06-3' },
          { id: 's4', text: 'Talking can help you understand what’s going on.', correct: true, concept: 'C06-3' },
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
      'C06-1': {
        challenge: {
          id: 'H-CH-1',
          intro: 'Before we explain anything, look at these two students and think about what’s going on.',
          scenario: {
            compare: [
              { name: 'Ada', text: 'Ada has been worrying a lot since a falling-out with her best friend. She talks to the school counselor, who helps her think through what she might say to her friend.' },
              { name: 'Blake', text: 'Blake has been feeling down and sleeping badly for a few weeks. He thinks, “It’s not like I’ve been diagnosed with anything,” and keeps it to himself.' }
            ]
          },
          prompt: 'What do you think about Blake’s reason for keeping it to himself?',
          options: [
            {
              id: 'a',
              text: 'He has a point. Without a diagnosis, there isn’t really anything to get help for.',
              bridge:
                'That’s a really common idea: lots of people think support is only for diagnosed conditions. Ada’s story suggests otherwise. Let’s look at what support can look like before anything has a name.'
            },
            {
              id: 'b',
              text: 'He doesn’t need a diagnosis. Like Ada, he could talk to someone about how he’s feeling now.',
              bridge: 'You spotted that support doesn’t depend on a diagnosis. Let’s look at who people can go to, and why reaching out early can help.'
            },
            {
              id: 'c',
              text: 'Ada’s problem was small, so she shouldn’t have taken up the counselor’s time.',
              bridge:
                'It can feel like support is only for big problems. But counselors help with everyday worries all the time. Let’s look at why there’s no “bad enough” line.'
            },
            { id: 'd', text: 'I’m not sure yet.', bridge: 'That’s a fair place to start. Let’s look at what Ada and Blake each did, and what support can look like.' }
          ]
        },
        cards: [
          {
            id: 'what-is-help',
            title: 'What does “getting help” mean?',
            body: 'Getting help can be as simple as talking to someone you trust about what’s on your mind. It doesn’t have to mean treatment, and it doesn’t need a diagnosis.',
            points: [
              'Talking it through with a parent, carer or another family member.',
              'Asking a teacher or coach for a quiet word.',
              'Seeing a school counselor or a doctor.',
              'Contacting a free, confidential helpline.'
            ],
            aside: 'Plenty of people talk to a counselor or doctor about stress, worries or a hard time without ever having a diagnosis.'
          },
          {
            id: 'who-can-help',
            core: true,
            kind: 'factors',
            title: 'Who can you reach out to?',
            body: 'Lots of people can help, in different ways. It’s fine to start with whoever feels easiest.',
            factors: [
              { label: 'A parent or carer', text: 'They know you well and can help you find more support if you need it.' },
              { label: 'Another family member', text: 'An older sibling, aunt, uncle, cousin or grandparent can listen and help you think things through.' },
              { label: 'A teacher or coach', text: 'They see you often and may notice when something’s up. They can also help you get to the right person at school.' },
              { label: 'A school counselor', text: 'Talking with students about worries, stress, friendships and feelings is part of their job. They can explain what stays private.' },
              { label: 'A doctor', text: 'Doctors help with how people are feeling, not just with physical illness, and can help work out what’s going on.' },
              { label: 'A helpline', text: 'Free, confidential helplines are there for small worries as well as big ones. The Support and resources page lists services for your region.' }
            ],
            aside: 'If anyone is in immediate danger, contact emergency services right away. The Support and resources page shows the number for your region.'
          },
          {
            id: 'ada-blake',
            kind: 'compare-table',
            title: 'Ada and Blake, side by side',
            columns: ['Ada', 'Blake'],
            rows: [
              { label: 'What’s going on', values: ['Worrying after a falling-out', 'Feeling down and sleeping badly'] },
              { label: 'A diagnosis?', values: ['No', 'No'] },
              { label: 'What they did', values: ['Talked to the school counselor', 'Kept it to himself'] },
              { label: 'What could happen next', values: ['Has support and a plan', 'Can still reach out at any time'] }
            ],
            takeaway: 'Neither of them has a diagnosis, and neither of them needs one. Ada got support by asking. Blake can do the same, whenever he’s ready.'
          },
          {
            id: 'reframe',
            core: true,
            kind: 'reframe',
            title: 'Rethinking a common idea',
            common: 'You need a diagnosed mental illness before you can ask for help.',
            better:
              'Anyone can reach out about something that’s bothering them, big or small. Support isn’t saved for people with a diagnosis. Only a professional can diagnose, and that usually happens after someone has reached out, not before.',
            also: 'There’s no “bad enough” line either. Getting support early can make things easier to handle and keep a small problem from growing.'
          },
          {
            id: 'summary',
            core: true,
            kind: 'summary',
            title: 'Key ideas',
            points: [
              'Getting help can start with talking to someone you trust.',
              'You don’t need a diagnosis, or a problem that’s “bad enough”, to reach out.',
              'A parent or carer, family member, teacher, coach, school counselor, doctor or helpline can all help.'
            ],
            extra: {
              title: 'Good reasons to talk to someone',
              points: [
                'Something has been on your mind for a while',
                'Feelings are getting in the way of school, sleep or friendships',
                'You’re not sure what’s going on',
                'You just want someone to listen'
              ],
              note: 'The Support and resources page lists free, confidential services for your region.'
            }
          }
        ],
        support: [
          {
            id: 'C06-1-S1',
            kind: 'analogy',
            title: 'Think of a sore ankle',
            intro: 'Here’s a different way to picture it.',
            body: 'Imagine you twist your ankle at practice. You don’t wait for an X-ray before telling your coach it hurts. You mention it, and the coach helps you decide what to do next, like resting it or seeing a doctor. Working out exactly what’s wrong comes later. Talking about feelings works in a similar way: you tell someone first, and making sense of it comes after, with help.',
            check: {
              question: 'In this picture, what comes first: telling someone, or knowing exactly what’s wrong?',
              answer: 'Telling someone. Figuring out what’s going on, and whether it needs a name at all, can come later.'
            }
          },
          {
            id: 'C06-1-S2',
            kind: 'walkthrough',
            title: 'Who could help?',
            intro: 'Let’s work through a new situation together, one question at a time.',
            scenario: {
              characters: [{ name: 'Faisal' }],
              text: 'Faisal has felt stressed and irritable since his family moved to a new city two months ago. He hasn’t made many friends yet and misses home. He’s never had a diagnosis, and he isn’t sure who he could talk to.'
            },
            steps: [
              { question: 'Does Faisal need a diagnosis to reach out?', answer: 'No. Feeling stressed and lonely after a big move is a good enough reason to talk to someone.' },
              { question: 'Who at home could he talk to?', answer: 'A parent or carer, or another family member he trusts.' },
              { question: 'Who at school could help?', answer: 'A teacher he gets on with, a coach or the school counselor.' },
              { question: 'What if he’d rather not talk face to face?', answer: 'He could contact a free, confidential helpline by text or chat. The Support and resources page lists services for each region.' }
            ],
            takeaway: 'Faisal has lots of options, and none of them needs a diagnosis first.'
          }
        ]
      },

      'C06-2': {
        challenge: {
          id: 'H-CH-2',
          intro: 'Before we explain anything, think about this situation.',
          scenario: {
            characters: [{ name: 'Cam' }],
            text: 'Cam has been feeling overwhelmed for weeks. Cam’s older brother says, “Just tough it out. Talking about feelings is for people who can’t handle things.” Now Cam isn’t sure whether to talk to anyone.'
          },
          prompt: 'What do you think about the brother’s advice?',
          options: [
            {
              id: 'a',
              text: 'He’s right. Handling things alone shows strength.',
              bridge:
                'A lot of people grow up hearing that. It’s worth a closer look, because research on what stops young people from reaching out tells a different story.'
            },
            {
              id: 'b',
              text: 'Asking for help can take more courage than keeping quiet.',
              bridge: 'You noticed that reaching out can take courage. Let’s look at why, and at what gets in the way for so many people.'
            },
            {
              id: 'c',
              text: 'It depends on whether Cam has a diagnosis.',
              bridge:
                'Support doesn’t depend on a diagnosis, so Cam can reach out either way. Here, let’s focus on a different worry: that asking for help means you’re weak.'
            },
            { id: 'd', text: 'I’m not sure yet.', bridge: 'That’s a fair place to start. Let’s look at what reaching out really involves.' }
          ]
        },
        cards: [
          {
            id: 'why-hard',
            title: 'Why reaching out can feel hard',
            body: 'Researchers have reviewed many studies that asked young people what stops them from getting help. Some of the most common reasons were:',
            points: [
              'Worrying about what others will think, or feeling embarrassed.',
              'Not being sure whether what they feel is a “real” problem.',
              'Wanting to handle things on their own.'
            ],
            aside: 'These feelings are very common. Knowing about them can make them easier to push past.'
          },
          {
            id: 'strength',
            core: true,
            kind: 'factors',
            title: 'Why asking for help is a strength',
            body: 'Reaching out isn’t giving up. It’s a skill people use in every part of life.',
            factors: [
              { label: 'It takes courage', text: 'Telling someone you’re struggling means facing the worry about what they’ll think. That’s brave.' },
              { label: 'Everyone does it', text: 'Athletes have coaches, musicians have teachers, and adults ask for help at work. Needing support with feelings is no different.' },
              { label: 'It’s problem-solving', text: 'Getting another point of view, new ideas or practical help is a smart way to tackle something hard.' },
              { label: 'You’re still in charge', text: 'Wanting to handle things yourself is natural. Asking for support doesn’t take that away: you still choose what to share and what to try.' },
              { label: 'Keep going', text: 'If the first person you tell doesn’t listen or can’t help, that says more about the moment than about you. Try someone else.' }
            ]
          },
          {
            id: 'sport-feelings',
            kind: 'compare-table',
            title: 'Same idea, different place',
            columns: ['In sport', 'With feelings'],
            rows: [
              { label: 'Struggling with something', values: ['Can’t get a free kick right', 'Feeling stressed for weeks'] },
              { label: 'Who might help', values: ['A coach or teammate', 'A trusted adult, counselor or doctor'] },
              { label: 'Is asking weak?', values: ['No, it’s how people improve', 'No, it’s how people get through hard times'] }
            ],
            takeaway: 'Nobody thinks asking a coach for tips is weak. Asking for support with feelings works the same way.'
          },
          {
            id: 'reframe',
            core: true,
            kind: 'reframe',
            title: 'Rethinking a common idea',
            common: 'Seeking help is a sign of personal weakness.',
            better:
              'Asking for help is a skill, and it often takes courage. Everyone needs support sometimes. Reaching out is a way of taking action, not giving up.',
            also: 'Worry about what others will think is one of the most common reasons young people don’t reach out. Noticing that worry can make it easier to speak up anyway.'
          },
          {
            id: 'summary',
            core: true,
            kind: 'summary',
            title: 'Key ideas',
            points: [
              'Asking for help is a strength, not a weakness.',
              'Worry about what others think stops many people from reaching out, so it’s worth noticing that worry.',
              'If the first person you ask doesn’t help, try someone else.'
            ],
            extra: {
              title: 'If a friend reaches out to you',
              points: ['Listen without judging', 'Thank them for telling you', 'Encourage them to talk to a trusted adult too'],
              note: 'You don’t have to fix things for them. Helping them find support is enough.'
            }
          }
        ],
        support: [
          {
            id: 'C06-2-S1',
            kind: 'analogy',
            title: 'Think of a climbing team',
            intro: 'Here’s a different way to picture it.',
            body: 'Even skilled mountain climbers use ropes, guides and teammates. Nobody calls them weak for it: it’s how they get to the top safely. Reaching out for support works the same way. It’s part of how people get through hard stretches, not a sign that they can’t climb.',
            check: {
              question: 'Who could be part of a student’s “climbing team”?',
              answer: 'A parent or carer, a family member, a teacher, a coach, a school counselor, a doctor or a helpline.'
            }
          },
          {
            id: 'C06-2-S2',
            kind: 'timeline',
            title: 'When the first try doesn’t work',
            intro: 'Here are two ways the same story could go.',
            timelines: [
              {
                label: 'Giving up after one try',
                steps: ['Gemma tells her dad she’s been feeling stressed', 'He’s distracted and says she’ll be fine', 'Gemma decides asking was a mistake', 'She keeps it all to herself']
              },
              {
                label: 'Trying someone else',
                steps: ['Gemma tells her dad she’s been feeling stressed', 'He’s distracted and says she’ll be fine', 'Gemma talks to a teacher she trusts', 'The teacher listens and helps her make a plan']
              }
            ],
            takeaway: 'One person not helping doesn’t mean help isn’t out there. Trying someone else is a strong move.'
          }
        ]
      },

      'C06-3': {
        challenge: {
          id: 'H-CH-3',
          intro: 'Before we explain anything, compare these two students.',
          scenario: {
            compare: [
              { name: 'Dee', text: 'Dee has felt “off” for a while but can’t explain why. She tells the school counselor, “I don’t really know what’s wrong. I just don’t feel like myself.”' },
              { name: 'Eden', text: 'Eden feels much the same, but decides to wait until he can explain it properly before telling anyone.' }
            ]
          },
          prompt: 'Who is more likely to get support soon, and why?',
          options: [
            {
              id: 'a',
              text: 'Eden. You should understand a problem before you bring it up.',
              bridge:
                'It makes sense to want to explain things clearly. But waiting to understand everything can mean waiting a long time. Let’s look at where Dee’s simple start can lead.'
            },
            {
              id: 'b',
              text: 'Dee. She doesn’t need to understand it all, because the counselor can help her figure it out.',
              bridge: 'You noticed that talking can be part of figuring things out. Let’s look at ways to start a conversation without the right words.'
            },
            {
              id: 'c',
              text: 'Neither. People who can’t explain their feelings shouldn’t bother anyone.',
              bridge:
                'Lots of people worry about wasting someone’s time. But helping people put things into words is part of what counselors and trusted adults do. Let’s look at how.'
            },
            { id: 'd', text: 'I’m not sure yet.', bridge: 'That’s a fair place to start. Let’s look at what it takes to start talking.' }
          ]
        },
        cards: [
          {
            id: 'make-sense',
            title: 'Making sense of it together',
            body: 'It can be hard to tell what’s going on inside you, or to put feelings into words. Not being sure what’s going on is one of the most common reasons young people give for not reaching out.',
            points: ['You don’t need to know what’s wrong, or why.', 'You don’t need a name for it.', 'Talking often helps you understand it better.'],
            aside:
              'Trusted adults, counselors and doctors are used to hearing “I don’t know how to explain this.” Asking questions to help you figure it out is part of what they do.'
          },
          {
            id: 'ways-in',
            core: true,
            kind: 'factors',
            title: 'Ways to start',
            body: 'You can start a conversation with just a little information. Here are some ways in:',
            factors: [
              { label: 'Ask for time', text: '“Can I talk to you about something?” is enough to begin.' },
              { label: 'Say what you’ve noticed', text: 'Changes in sleep, mood, energy or the things you enjoy. For example: “I’ve been really tired, and nothing feels fun.”' },
              { label: 'Say how long', text: '“It’s been going on for a few weeks” helps the other person understand.' },
              { label: 'Say you’re unsure', text: '“I don’t know what’s wrong, but something feels off” is a fine way to start.' },
              { label: 'Write it down', text: 'If talking feels hard, a note or a message can be easier. You could even show someone what you’ve written.' }
            ]
          },
          {
            id: 'dee-eden',
            kind: 'compare-table',
            title: 'Dee and Eden, side by side',
            columns: ['Dee', 'Eden'],
            rows: [
              { label: 'Knows what’s wrong?', values: ['Not yet', 'Not yet'] },
              { label: 'What they did', values: ['Said what she noticed', 'Waiting until he can explain it'] },
              { label: 'What happens next', values: ['She and the counselor figure it out together', 'Still trying to work it out alone'] }
            ],
            takeaway: 'Dee and Eden started out knowing just as little. The difference is that Dee now has someone helping her make sense of it.'
          },
          {
            id: 'reframe',
            core: true,
            kind: 'reframe',
            title: 'Rethinking a common idea',
            common: 'You must fully understand your own difficulties before talking to someone.',
            better:
              'You don’t need the right words or a clear explanation. Saying what you’ve noticed is enough to start, and talking with someone you trust often helps you understand what’s going on.',
            also: 'If the first conversation feels clumsy, that’s normal. You can add more later, or try again with someone else.'
          },
          {
            id: 'summary',
            core: true,
            kind: 'summary',
            title: 'Key ideas',
            points: [
              'You don’t need to understand everything before you talk to someone.',
              'Start with what you’ve noticed, how long it’s lasted, or simply that something feels off.',
              'Talking, writing a note or sending a message can all be ways to start.'
            ],
            extra: {
              title: 'Conversation starters',
              points: [
                '“Can I talk to you about something?”',
                '“I’ve been feeling off lately, and I’m not sure why.”',
                '“Something’s been bothering me, but it’s hard to explain.”',
                '“Could you help me work out who to talk to about this?”'
              ]
            }
          }
        ],
        support: [
          {
            id: 'C06-3-S1',
            kind: 'walkthrough',
            title: 'Finding a way in',
            intro: 'Let’s work through a new situation together, one question at a time.',
            scenario: {
              characters: [{ name: 'Harper' }],
              text: 'Harper hasn’t felt like herself for a few weeks. She’s been sleeping badly, has skipped art club and gets annoyed at small things. She wants to tell her grandma, but she doesn’t know what to say.'
            },
            steps: [
              { question: 'What has Harper noticed?', answer: 'Poor sleep, skipping art club and getting annoyed at small things.' },
              { question: 'How long has it lasted?', answer: 'A few weeks.' },
              {
                question: 'What could she say to start?',
                answer: 'Something like: “Grandma, I haven’t felt like myself for a few weeks. I’m not sleeping well and I don’t want to go to art club. I don’t know why.”'
              }
            ],
            takeaway: 'Harper doesn’t know the cause yet, but she already has enough to start a conversation.'
          },
          {
            id: 'C06-3-S2',
            kind: 'analogy',
            title: 'Asking for directions',
            intro: 'Here’s a different way to picture it.',
            body: 'Imagine you’re lost in a new city. You don’t need to know exactly where you are before you ask for directions. You just say, “I’m not sure where I am. Can you help?” and the other person helps you work it out. Talking about feelings is similar: you don’t need the whole map before you ask.',
            check: {
              question: 'What could the “I’m lost, can you help?” version sound like when talking about feelings?',
              answer: 'Something like: “I’ve been feeling off, and I’m not sure why. Can I talk to you about it?”'
            }
          }
        ]
      }
    },

    // ------------------------------------------------------------------ practice
    // level 1 = high support (explicit hints), 2 = moderate (one hint), 3 = low support
    // (complex situation, no hints). Hints are only shown up to the level's allowance.
    practice: [
      // C06-1 You don't need a diagnosis
      {
        id: 'H-P1-1',
        concept: 'C06-1',
        level: 1,
        type: 'multi',
        scenario: {
          characters: [{ name: 'Ike' }],
          text: 'For a few weeks, Ike has felt worried most evenings about how things are going with his friends. He’s never been diagnosed with anything.'
        },
        prompt: 'Who could Ike talk to about this?',
        options: [
          { id: 'a', text: 'A parent or carer', correct: true },
          { id: 'b', text: 'The school counselor', correct: true },
          { id: 'c', text: 'A teacher or coach he trusts', correct: true },
          { id: 'd', text: 'A free, confidential helpline', correct: true },
          {
            id: 'e',
            text: 'Nobody yet. He needs a diagnosis first.',
            misconception: 'M06-A',
            feedback: 'Ike doesn’t need a diagnosis to talk to anyone on this list. Feeling worried for a few weeks is a good enough reason to reach out.'
          }
        ],
        hints: ['Think about the people in Ike’s life at home and at school.', 'Does Ike need a diagnosis before he can talk to any of them?'],
        scaffold: 'Go through each option and ask: could this person listen and help Ike work out what to do next? None of them needs a diagnosis first.',
        partialFeedback: 'You found some of them. There are more people Ike could reach out to.',
        explanation:
          'A parent or carer, the school counselor, a teacher or coach and a free helpline can all listen and help. None of them needs Ike to have a diagnosis first.'
      },
      {
        id: 'H-P1-2',
        concept: 'C06-1',
        level: 2,
        type: 'match',
        prompt: 'Match each source of support with one way it can help.',
        items: [
          { id: 'i1', text: 'A school counselor', answer: 't1' },
          { id: 'i2', text: 'A doctor', answer: 't2' },
          { id: 'i3', text: 'A free helpline', answer: 't3' },
          { id: 'i4', text: 'A parent or carer', answer: 't4' }
        ],
        targets: [
          { id: 't1', label: 'Talks with students about worries and stress at school, and can explain what stays private' },
          { id: 't2', label: 'Helps with how someone feels, not just physical illness, and can help work out what’s going on' },
          { id: 't3', label: 'Can be reached by phone, text or chat, and many are open at any hour' },
          { id: 't4', label: 'Knows the person well and can help them find more support' }
        ],
        hints: ['Think about where each person or service is, and what they do every day.'],
        scaffold: 'Look for clues in each description: “at school” points to one person, “physical illness” to another, and “phone, text or chat” to a service.',
        partialFeedback: 'Some of your matches fit. Look again at where each source of support is and how people reach it.',
        explanation:
          'Each source of support helps in its own way, and none of them needs a diagnosis first. It’s fine to start with whoever feels easiest, and one person can often help you find another.'
      },
      {
        id: 'H-P1-3',
        concept: 'C06-1',
        level: 2,
        scenario: {
          characters: [{ name: 'Jess' }],
          text: 'Jess’s best friend moved to another country last month. Since then, Jess has felt sad and distracted in class. Her teacher asks if she’d like to talk to the school counselor. Jess says, “I’m fine. I don’t have a mental illness or anything.”'
        },
        prompt: 'What’s the most accurate way to think about Jess’s answer?',
        options: [
          {
            id: 'a',
            text: 'Jess doesn’t need a mental illness to talk to a counselor. Feeling sad and distracted for a month after a big change is a good reason to get some support.',
            correct: true
          },
          {
            id: 'b',
            text: 'Jess is right. Counselors are for students with a diagnosis.',
            misconception: 'M06-A',
            feedback: 'School counselors talk with students about all kinds of things, like big changes, friendships and stress. Nobody needs a diagnosis to see one.'
          },
          {
            id: 'c',
            text: 'Jess should only get help if she’s still sad in a year.',
            misconception: 'M06-A',
            feedback: 'There’s no need to wait for things to get worse. Getting support early can make a hard time easier to handle.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        hints: ['Does a school counselor only help people with a diagnosis?'],
        scaffold: 'Think about what Jess is going through, and what a school counselor does. Is a diagnosis needed to talk to one?',
        explanation:
          'Missing a close friend after a move can be hard, and a month of feeling sad and distracted is a good reason to talk to someone. Counselors help with everyday difficulties like this, no diagnosis needed.'
      },
      {
        id: 'H-P1-4',
        concept: 'C06-1',
        level: 3,
        scenario: {
          characters: [{ name: 'Una' }],
          text: 'For three weeks, Una has felt tense before school most days and keeps getting headaches. She’s been worried about keeping up in a new, harder math class. At a check-up, her doctor asks how things are going. Una isn’t sure whether to mention it, because “it’s probably not a real medical problem.”'
        },
        prompt: 'What would be most helpful for Una to do?',
        options: [
          {
            id: 'a',
            text: 'Mention it. Doctors want to hear about how people are feeling, not just physical illness. They can help her understand what’s going on and what might help.',
            correct: true
          },
          {
            id: 'b',
            text: 'Keep it to herself unless she gets a diagnosis some other way first.',
            misconception: 'M06-A',
            feedback: 'Diagnoses come from professionals like doctors, often after someone mentions how they’ve been feeling. Waiting for a diagnosis before speaking up gets things the wrong way round.'
          },
          {
            id: 'c',
            text: 'Only mention it if it gets much worse, so she doesn’t waste the doctor’s time.',
            misconception: 'M06-A',
            feedback: 'Talking about how she’s been feeling isn’t wasting the doctor’s time. Mentioning it now gives the doctor a chance to help early.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        scaffold: 'Think about what a doctor can help with, and whether Una needs a diagnosis before she brings something up.',
        explanation:
          'Three weeks of tension and headaches is worth mentioning. A doctor can help with feelings as well as physical health, and can help work out what’s going on. Nobody needs a diagnosis to bring something up: that’s often how help starts.'
      },

      // C06-2 Reaching out takes strength
      {
        id: 'H-P2-1',
        concept: 'C06-2',
        level: 1,
        type: 'multi',
        scenario: {
          characters: [{ name: 'Vic' }],
          text: 'Vic has been feeling stressed for weeks and is thinking about talking to someone. A classmate says, “Asking for help would make you look weak.”'
        },
        prompt: 'Which of these are accurate ideas about asking for help?',
        options: [
          { id: 'a', text: 'It can take courage to tell someone you’re struggling.', correct: true },
          { id: 'b', text: 'Everyone needs support sometimes.', correct: true },
          { id: 'c', text: 'If the first person doesn’t help, it’s worth trying someone else.', correct: true },
          {
            id: 'd',
            text: 'Strong people should handle their feelings alone.',
            misconception: 'M06-B',
            feedback: 'Handling things alone isn’t what makes someone strong. Knowing when to bring someone in is a skill, and it often takes courage.'
          },
          {
            id: 'e',
            text: 'Asking for help means you’ve failed.',
            misconception: 'M06-B',
            feedback: 'Asking for help is a way of taking action. Athletes, musicians and adults at work ask for help all the time, and nobody calls that failing.'
          }
        ],
        hints: ['Think about athletes and their coaches.', 'Does asking for help mean giving up, or taking action?'],
        scaffold: 'For each option, ask: would we say the same thing about an athlete asking their coach for advice?',
        partialFeedback: 'You’re on the right track. More than one of these ideas is accurate.',
        explanation:
          'Telling someone you’re struggling takes courage, everyone needs support sometimes, and trying someone else is a smart move if the first person doesn’t help. Asking for help is a strength, not a failure.'
      },
      {
        id: 'H-P2-2',
        concept: 'C06-2',
        level: 2,
        scenario: {
          characters: [{ name: 'Wanda' }],
          text: 'Wanda is captain of the swim team. She has been feeling stressed and low for a few weeks, but thinks, “I’m the captain. If I ask for help, the team will think I’m weak.”'
        },
        prompt: 'What’s a more accurate way to think about this?',
        options: [
          { id: 'a', text: 'Reaching out would be a strong thing to do. Leaders need support too, and it can show others that asking is okay.', correct: true },
          {
            id: 'b',
            text: 'She’s right. A captain should be able to handle everything alone.',
            misconception: 'M06-B',
            feedback: 'Being a leader doesn’t mean never needing support. Captains, coaches and adults all ask for help sometimes. It’s part of handling things well.'
          },
          {
            id: 'c',
            text: 'She should quit as captain so there’s less pressure.',
            inaccurate: true,
            feedback: 'Quitting might not be what Wanda wants, and it isn’t her only option. Talking to someone she trusts could help her work out what would help.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        hints: ['Would Wanda think a teammate was weak for asking for help?'],
        scaffold: 'Imagine one of Wanda’s teammates told her they were struggling. Would Wanda think they were weak?',
        explanation:
          'Wanda would probably support a teammate who reached out, and the same applies to her. Asking for help is a strength, and a captain who does it can make it easier for others to speak up too.'
      },
      {
        id: 'H-P2-3',
        concept: 'C06-2',
        level: 2,
        type: 'match',
        prompt: 'Sort each thought: could it hold someone back from reaching out, or does it fit what we know about asking for help?',
        items: [
          { id: 'i1', text: '“If I tell someone, they’ll think I can’t cope.”', answer: 'holds', misconceptions: { fits: 'M06-B' } },
          { id: 'i2', text: '“Talking to someone is a way of taking action.”', answer: 'fits' },
          { id: 'i3', text: '“Even pro athletes have coaches.”', answer: 'fits' },
          { id: 'i4', text: '“I should be able to fix this all by myself.”', answer: 'holds', misconceptions: { fits: 'M06-B' } }
        ],
        targets: [
          { id: 'holds', label: 'Could hold someone back' },
          { id: 'fits', label: 'Fits what we know about asking for help' }
        ],
        hints: ['Which thoughts treat asking for help as a sign of weakness?'],
        scaffold: 'For each thought, ask: does it make reaching out sound weak, or like a normal, useful thing to do?',
        partialFeedback: 'Some of these fit. Look again at which thoughts make asking for help sound like a weakness.',
        explanation:
          'Worrying that others will think you can’t cope, or that you should fix everything alone, can hold people back. Seeing reaching out as taking action, like an athlete working with a coach, fits better with what we know.'
      },
      {
        id: 'H-P2-4',
        concept: 'C06-2',
        level: 3,
        scenario: {
          characters: [{ name: 'Yan' }],
          text: 'Yan finally told his coach that he’s been feeling down and stressed. The coach said, “Just focus on training and you’ll feel better,” and walked off. Yan feels embarrassed and thinks, “I knew asking was pointless. I won’t do that again.”'
        },
        prompt: 'What would you say to Yan?',
        options: [
          {
            id: 'a',
            text: 'Telling your coach took guts. He might not have known how to help, but other people could, like the school counselor, a family member or a helpline. It’s worth trying someone else.',
            correct: true
          },
          {
            id: 'b',
            text: 'Maybe the coach has a point. Asking didn’t work, so you’re better off staying strong on your own.',
            misconception: 'M06-B',
            feedback: 'One person not helping doesn’t make asking a mistake or a sign of weakness. Different people help in different ways, so trying someone else makes sense.'
          },
          {
            id: 'c',
            text: 'Just keep training hard and the feelings will go away.',
            inaccurate: true,
            feedback: 'Exercise can help some people feel better, but it isn’t a replacement for talking to someone. Yan reached out for a reason, and it’s worth finding someone who can listen.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        scaffold: 'Think about two things: what reaching out says about Yan, and what he could do when the first person doesn’t help.',
        explanation:
          'Reaching out was a strong step, even though the coach didn’t respond well. One unhelpful reaction doesn’t mean help isn’t available. Trying someone else, like a counselor, family member or helpline, gives Yan another chance to be heard.'
      },

      // C06-3 You don't need the right words
      {
        id: 'H-P3-1',
        concept: 'C06-3',
        level: 1,
        type: 'multi',
        prompt: 'Someone has been feeling off for a few weeks but doesn’t understand why. Which of these would be good ways for them to start talking to a trusted adult?',
        options: [
          { id: 'a', text: '“Can I talk to you about something?”', correct: true },
          { id: 'b', text: '“I’ve been sleeping badly and feeling down, and I don’t know why.”', correct: true },
          { id: 'c', text: '“Something’s been bothering me for a few weeks, but it’s hard to explain.”', correct: true },
          {
            id: 'd',
            text: 'Saying nothing until they can explain exactly what’s wrong',
            misconception: 'M06-C',
            feedback: 'Waiting to understand everything can mean waiting a long time. Saying what you’ve noticed is enough to start, and the other person can help make sense of it.'
          }
        ],
        hints: ['Do any of these need the person to know exactly what’s wrong?', 'Starting small is still starting.'],
        scaffold: 'For each option, ask: does this get a conversation going, even without a full explanation?',
        partialFeedback: 'You found some of them. There’s more than one good way to start.',
        explanation:
          'Asking for time, saying what you’ve noticed and admitting it’s hard to explain are all good ways in. None of them needs the person to understand everything first.'
      },
      {
        id: 'H-P3-2',
        concept: 'C06-3',
        level: 2,
        scenario: {
          characters: [{ name: 'Zuri' }],
          text: 'Zuri has felt tense and irritable for a few weeks. When her mom asks what’s wrong, Zuri says, “Nothing,” because she can’t explain it and doesn’t want to sound silly.'
        },
        prompt: 'What could Zuri say instead?',
        options: [
          { id: 'a', text: '“I’m not sure what’s wrong, but I’ve felt tense and grumpy for a few weeks. Can we talk?”', correct: true },
          {
            id: 'b',
            text: 'Nothing yet. She should work out the cause first, so she can explain it properly.',
            misconception: 'M06-C',
            feedback: 'Zuri doesn’t need to know the cause to start talking. What she’s noticed, and how long it’s lasted, is plenty to begin with.'
          },
          {
            id: 'c',
            text: '“I’ll tell you when I’ve figured it out.”',
            misconception: 'M06-C',
            feedback: 'Zuri doesn’t have to figure it out alone first. Her mom could help her think it through, and talking may help her understand it sooner.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        hints: ['Does Zuri need to know the cause to say what she’s noticed?'],
        scaffold: 'Think about what Zuri already knows: how she’s been feeling and for how long. Is that enough to start?',
        explanation:
          'Zuri already knows two useful things: she’s felt tense and grumpy, and it’s been a few weeks. Sharing that, and saying she’s not sure why, opens the door for her mom to help.'
      },
      {
        id: 'H-P3-3',
        concept: 'C06-3',
        level: 2,
        type: 'match',
        prompt: 'Match each worry with a way to get started anyway.',
        items: [
          { id: 'i1', text: '“I don’t know what’s wrong.”', answer: 't1' },
          { id: 'i2', text: '“Talking face to face feels too hard.”', answer: 't2' },
          { id: 'i3', text: '“I don’t know how to start.”', answer: 't3' },
          { id: 'i4', text: '“The first person I told didn’t get it.”', answer: 't4' }
        ],
        targets: [
          { id: 't1', label: 'Say what you’ve noticed, like changes in sleep or mood' },
          { id: 't2', label: 'Write a note or send a message first' },
          { id: 't3', label: 'Begin with “Can I talk to you about something?”' },
          { id: 't4', label: 'Try explaining again, or try someone else' }
        ],
        hints: ['Each worry has a way around it that doesn’t need the perfect words.'],
        scaffold: 'Take each worry one at a time and ask: what is the smallest step that would get past it?',
        partialFeedback: 'Some of your matches fit. Look again at which step answers each worry most directly.',
        explanation:
          'Not knowing what’s wrong, finding it hard to talk face to face, not knowing how to begin and a first try that didn’t go well can all be worked around. None of them means you have to stay quiet.'
      },
      {
        id: 'H-P3-4',
        concept: 'C06-3',
        level: 3,
        scenario: {
          characters: [{ name: 'Your friend' }],
          text: 'Your friend has seemed quiet for weeks. When you ask, they say: “Something’s off, but I can’t even explain it to myself. There’s no point talking to anyone until I can.”'
        },
        prompt: 'What’s the most helpful and accurate response?',
        options: [
          {
            id: 'a',
            text: '“You don’t have to explain it perfectly. You could tell the school counselor or someone you trust what you’ve noticed, and they can help you figure it out. I could come with you if you want.”',
            correct: true
          },
          {
            id: 'b',
            text: '“That makes sense. Wait until you understand it, then talk to someone.”',
            misconception: 'M06-C',
            feedback: 'Waiting to understand it first could leave your friend struggling alone for longer. They can start with what they’ve noticed, and talking can help them make sense of it.'
          },
          {
            id: 'c',
            text: '“Don’t worry about it. Everyone feels off sometimes.”',
            inaccurate: true,
            feedback: 'Feeling off now and then is common, but your friend has been quiet for weeks and seems to be struggling. Brushing it off could make it harder for them to reach out.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        scaffold: 'Think about whether your friend needs to understand it first, and how you could make reaching out feel easier for them.',
        explanation:
          'This response takes your friend seriously, explains that they don’t need the right words to start, and points them to someone who can help. Offering to go with them is a kind of support that can make reaching out easier.'
      }
    ],

    // ------------------------------------------------------------------ transfer test
    // New situations (part-time job, robotics, being the "strong one", email, drawing,
    // worrying at night) that the lessons and practice did not use. Two per concept:
    // the second is used only after extra support, and the two results are recorded
    // separately.
    transfer: [
      {
        id: 'H-T1-1',
        concept: 'C06-1',
        scenario: {
          characters: [{ name: 'Alba' }],
          text: 'Alba started a weekend job at a bakery, and for a month she has felt nervous and unsettled trying to juggle it with school. She sees a poster for a free, confidential helpline for young people, but thinks, “Helplines are only for people with serious mental illnesses.”'
        },
        prompt: 'What’s the most accurate way to think about this?',
        options: [
          { id: 'a', text: 'Helplines for young people are there for all kinds of worries, big or small. Alba doesn’t need a diagnosis or a serious problem to get in touch.', correct: true },
          {
            id: 'b',
            text: 'She’s right. Helplines are only for people who have been diagnosed.',
            misconception: 'M06-A',
            feedback: 'Youth helplines talk with people about all kinds of things, like stress, school and friendships. Nobody needs a diagnosis to use one.'
          },
          {
            id: 'c',
            text: 'She should wait until things get much worse, so she doesn’t take time from someone who needs it more.',
            misconception: 'M06-A',
            feedback: 'Helplines are there for small worries as well as big ones. Reaching out early can keep a problem from growing.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        explanation:
          'Feeling nervous and unsettled for a month is a good reason to talk to someone. Youth helplines, like trusted adults and school counselors, are there for everyday worries too, and no diagnosis is needed.'
      },
      {
        id: 'H-T1-2',
        concept: 'C06-1',
        scenario: {
          characters: [{ name: 'Bao' }],
          text: 'Bao’s robotics team lost a big competition, and for a few weeks since then he has felt flat and unmotivated. His uncle, who he’s close to, asks how he’s doing. Bao wonders whether it’s worth mentioning, since he doesn’t have “a real condition.”'
        },
        prompt: 'Which response fits best?',
        options: [
          { id: 'a', text: 'It’s worth mentioning. Bao doesn’t need a condition to talk to someone he trusts, and his uncle can listen and help him think about what might help.', correct: true },
          {
            id: 'b',
            text: 'It isn’t worth mentioning unless a doctor has diagnosed something.',
            misconception: 'M06-A',
            feedback: 'Bao doesn’t need a diagnosis to talk to someone. Feeling flat for a few weeks is reason enough, and his uncle has already asked.'
          },
          {
            id: 'c',
            text: 'Only a professional can help with feelings, so his uncle isn’t the right person.',
            inaccurate: true,
            feedback: 'Family members can be a great source of support. They can listen, help you think things through and help you find more support if it’s needed.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        explanation:
          'Bao doesn’t need a diagnosis, or a problem that’s “bad enough”, to share how he’s been feeling. His uncle is someone he trusts, and talking to him is a good first step.'
      },
      {
        id: 'H-T2-1',
        concept: 'C06-2',
        scenario: {
          characters: [{ name: 'Cass' }],
          text: 'Cass is the one friends always come to for advice. Lately Cass has felt overwhelmed by schoolwork and things at home, but thinks, “I’m the strong one. If I ask for help, everyone will see I can’t cope.”'
        },
        prompt: 'What’s the most accurate way to think about this?',
        options: [
          { id: 'a', text: 'Being the person others lean on doesn’t mean never needing support. Reaching out would take courage, and Cass deserves support too.', correct: true },
          {
            id: 'b',
            text: 'Cass is right. Strong people don’t need help, and asking would let everyone down.',
            misconception: 'M06-B',
            feedback: 'Everyone needs support sometimes, including the people others rely on. Asking for help is a sign of strength, not a sign of letting people down.'
          },
          {
            id: 'c',
            text: 'Cass should keep helping others and ignore these feelings. That’s what strength looks like.',
            misconception: 'M06-B',
            feedback: 'Ignoring your own feelings isn’t the same as being strong. Getting support can help Cass keep going, for others and for Cass.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        explanation:
          'Cass is used to supporting others, but everyone needs support sometimes. Reaching out takes courage, and it’s a strength, not a sign that Cass can’t cope.'
      },
      {
        id: 'H-T2-2',
        concept: 'C06-2',
        scenario: {
          characters: [{ name: 'Duc' }],
          text: 'Duc emailed his teacher to say he’s been feeling stressed and down. A week later, there’s no reply. Duc decides, “Asking was a mistake. I’ll just deal with it myself.”'
        },
        prompt: 'What would be the most helpful next step for Duc?',
        options: [
          {
            id: 'a',
            text: 'Try again, or try someone else, like the school counselor, a parent or a helpline. One missed reply doesn’t mean help isn’t available, and reaching out was the right call.',
            correct: true
          },
          {
            id: 'b',
            text: 'Stop asking. Needing help means he isn’t coping like he should.',
            misconception: 'M06-B',
            feedback: 'Needing help doesn’t mean Duc is failing. Reaching out was a strong step, and one missed reply is a reason to try again, not to give up.'
          },
          {
            id: 'c',
            text: 'Wait a few months and see if the teacher replies.',
            inaccurate: true,
            feedback: 'Waiting that long could leave Duc without support. The teacher may have missed the email, so trying again or reaching out to someone else makes sense.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        explanation:
          'Emails get missed, and one person not responding doesn’t mean asking was wrong. Trying again or reaching out to someone else is a strong, sensible next step.'
      },
      {
        id: 'H-T3-1',
        concept: 'C06-3',
        scenario: {
          characters: [{ name: 'Eun' }],
          text: 'Eun loves drawing, but for the past few weeks she hasn’t wanted to pick up a pencil, and she feels tired and flat. She’d like to tell her art teacher, who she trusts, but thinks, “I can’t explain why, so there’s nothing to say.”'
        },
        prompt: 'What’s the most accurate way to think about this?',
        options: [
          {
            id: 'a',
            text: 'Eun already has something to say: she doesn’t want to draw, and she feels tired and flat. She can share that, and her teacher can help her think about it.',
            correct: true
          },
          {
            id: 'b',
            text: 'Eun is right. Until she knows the reason, there’s nothing to talk about.',
            misconception: 'M06-C',
            feedback: 'Eun doesn’t need to know the reason. What she’s noticed, and how long it’s lasted, is enough to start a conversation.'
          },
          {
            id: 'c',
            text: 'She should search her feelings online until she can name what’s wrong, and then talk to someone.',
            misconception: 'M06-C',
            feedback: 'Searching online can turn up lots of labels that may not fit. Eun doesn’t need a name for what’s going on. Talking with someone she trusts is a better way to start making sense of it.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        explanation:
          'Eun has noticed real changes: she’s stopped wanting to draw and feels tired and flat. Sharing those, even without knowing why, is a good way to start, and her teacher can help her make sense of it.'
      },
      {
        id: 'H-T3-2',
        concept: 'C06-3',
        scenario: {
          characters: [{ name: 'Fern' }],
          text: 'Fern has been worrying a lot lately, especially at night, but gets tongue-tied whenever she tries to talk about it. She wants her dad to know, but doesn’t think she can say it out loud.'
        },
        prompt: 'What could help Fern?',
        options: [
          {
            id: 'a',
            text: 'She could write her dad a note or a message saying what she’s noticed, like “I’ve been worrying a lot at night, and I don’t know why. Can we talk?”',
            correct: true
          },
          {
            id: 'b',
            text: 'Waiting until she can explain her worries clearly out loud.',
            misconception: 'M06-C',
            feedback: 'Fern doesn’t need to explain things clearly, or out loud, to get started. A short note saying what she’s noticed is enough.'
          },
          {
            id: 'c',
            text: 'Keeping it to herself, because if she can’t find the right words, nobody will understand.',
            misconception: 'M06-C',
            feedback: 'Fern doesn’t need the right words. Her dad can ask questions and help her put things into words over time.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        explanation:
          'Fern doesn’t need the perfect words, or to say them out loud. Writing down what she’s noticed is a real way to start, and her dad can help with the rest.'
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
        title: 'My Mental Health: Do I Need Help?',
        url: 'https://www.nimh.nih.gov/health/publications/my-mental-health-do-i-need-help',
        usedFor: 'When it may help to talk to a health care provider, based on how long difficulties last and how much they affect daily life.'
      },
      {
        type: 'educational',
        org: 'World Health Organization (WHO)',
        title: 'Mental health of adolescents (fact sheet)',
        url: 'https://www.who.int/news-room/fact-sheets/detail/adolescent-mental-health',
        usedFor: 'Stigma as a barrier to young people’s readiness to seek help, and the value of early support.'
      },
      {
        type: 'educational',
        org: 'UNICEF',
        title: 'The State of the World’s Children 2021: On My Mind',
        url: 'https://www.unicef.org/reports/state-worlds-children-2021',
        usedFor: 'How stigma makes it harder for young people to talk about their feelings, and the call to break the silence around mental health.'
      },
      {
        type: 'academic',
        citation:
          'Gulliver, A., Griffiths, K. M., & Christensen, H. (2010). Perceived barriers and facilitators to mental health help-seeking in young people: A systematic review. BMC Psychiatry, 10, 113.',
        url: 'https://doi.org/10.1186/1471-244X-10-113',
        usedFor:
          'The barriers young people report most (stigma and embarrassment, difficulty recognizing problems, preferring self-reliance) and facilitators such as encouragement from others (Reaching out takes strength; You don’t need the right words).'
      },
      {
        type: 'academic',
        citation:
          'Radez, J., Reardon, T., Creswell, C., Lawrence, P. J., Evdoka-Burton, G., & Waite, P. (2021). Why do children and adolescents (not) seek and access professional help for their mental health problems? A systematic review of quantitative and qualitative studies. European Child & Adolescent Psychiatry, 30(2), 183–211.',
        url: 'https://doi.org/10.1007/s00787-019-01469-4',
        usedFor: 'Barriers such as limited knowledge about mental health and available support, stigma and embarrassment, and concerns about confidentiality and trust.'
      },
      {
        type: 'academic',
        citation: 'Jorm, A. F. (2012). Mental health literacy: Empowering the community to take action for better mental health. American Psychologist, 67(3), 231–243.',
        url: 'https://doi.org/10.1037/a0025957',
        usedFor: 'Mental health literacy, including recognizing when problems are developing and knowing the help-seeking options available.'
      },
      {
        type: 'academic',
        citation:
          'Rickwood, D., Deane, F. P., Wilson, C. J., & Ciarrochi, J. (2005). Young people’s help-seeking for mental health problems. Australian e-Journal for the Advancement of Mental Health, 4(3), 218–251.',
        url: 'https://doi.org/10.5172/jamh.4.3.218',
        usedFor: 'Help-seeking as a process that includes becoming aware of a problem and expressing it to others (You don’t need the right words).'
      }
    ]
  });
})((globalThis.ML = globalThis.ML || {}));
