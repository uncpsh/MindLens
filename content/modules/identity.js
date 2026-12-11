/*
 * Module 04: Self-Identity & Self-Esteem
 *
 * Full learning content for the MindLens learning engine. Everything a student sees in
 * this module comes from this file; the engine supplies the logic.
 *
 * Answer mapping keys (one per option):
 *   correct: true          accurate understanding of the question's concept
 *   misconception: 'M04-A' evidence of a catalogued misconception
 *   inaccurate: true        inaccurate, but not one of the catalogued misconceptions
 *   unsure: true            "I'm not sure" (insufficient evidence)
 *   clarify: true           "I have a different interpretation" (opens clarifying statements)
 *
 * Body image is covered only through social comparison and edited or curated images.
 * There are no details about weight, food, dieting or body size anywhere in this module.
 *
 * Status: DRAFT. Written for the prototype; needs literature verification and review by
 * qualified mental health educators before use with young people.
 */
(function (ML) {
  'use strict';

  ML.content.registerModule({
    id: 'identity',
    version: '0.1.0',
    reviewStatus: 'draft',
    reviewNote:
      'Draft prototype content. It needs literature verification and review by qualified mental health educators before it is used with young people.',
    settings: { maxFollowUps: 3, maxSupportRounds: 2, exitLevel: 2 },

    objectives: [
      'Explain why grades, wins, likes and other people’s approval can affect how someone feels, but don’t decide what they’re worth.',
      'Describe the many parts that make up a person’s identity.',
      'Explain how posts are chosen, edited and filtered, and why comparing everyday life with other people’s highlights isn’t a fair comparison.',
      'Recognize that self-esteem goes up and down, and that feeling unsure at times is part of healthy self-esteem.',
      'Apply these ideas to situations you haven’t seen before.'
    ],

    // ------------------------------------------------------------------ concepts
    concepts: [
      {
        id: 'C04-1',
        title: 'Worth has many parts',
        misconception: 'M04-A',
        prerequisites: [],
        summary:
          'Achievements and approval can affect how we feel, but they don’t decide what a person is worth. Identity has many parts, like values, relationships, interests and how we treat others, so one setback doesn’t define someone.'
      },
      {
        id: 'C04-2',
        title: 'What feeds show',
        misconception: 'M04-B',
        prerequisites: ['C04-1'],
        summary:
          'Feeds show chosen, often edited moments, not everyday life. Comparing ourselves with others is natural, but comparing our ordinary days with other people’s highlights isn’t a fair comparison.'
      },
      {
        id: 'C04-3',
        title: 'Confident and still unsure',
        misconception: 'M04-C',
        prerequisites: ['C04-1', 'C04-2'],
        summary:
          'Self-esteem naturally goes up and down, and everyone feels insecure sometimes. Healthy self-esteem isn’t about never doubting yourself. It’s more about treating yourself kindly when you do, and bouncing back.'
      }
    ],

    misconceptions: [
      {
        id: 'M04-A',
        concept: 'C04-1',
        statement: 'Personal worth depends entirely on external achievements or approval.',
        note: 'Also covers judging other people’s worth by their results, likes or popularity.'
      },
      {
        id: 'M04-B',
        concept: 'C04-2',
        statement: 'Social media accurately reflects other people’s everyday lives.',
        note: 'Also covers treating edited or filtered images as how people really look.'
      },
      {
        id: 'M04-C',
        concept: 'C04-3',
        statement: 'Having healthy self-esteem means never feeling insecure.',
        note: 'Also covers the reverse idea, that anyone who feels insecure must have low self-esteem or fake confidence.'
      }
    ],

    // ------------------------------------------------------------------ check-in
    preAssessment: [
      {
        id: 'I-PRE-1',
        concept: 'C04-1',
        scenario: {
          characters: [{ name: 'Abby' }],
          text: 'Abby didn’t make the school soccer team this year. A few days later, a video she was proud of got only a handful of likes. She tells a friend, “I feel like a total failure this week.”'
        },
        prompt: 'What’s the most accurate way to think about Abby’s situation?',
        options: [
          { id: 'A', text: 'Not making the team and getting few likes show that Abby has less to offer than other people.', misconception: 'M04-A' },
          { id: 'B', text: 'Abby’s disappointment makes sense, but one team decision and a number of likes don’t decide what she’s worth.', correct: true },
          { id: 'C', text: 'If Abby had healthy self-esteem, she wouldn’t feel this bad.', misconception: 'M04-C' },
          { id: 'D', text: 'Abby can only feel good about herself again once she makes the team or her videos do better.', misconception: 'M04-A' },
          { id: 'E', text: 'I have a different interpretation.', clarify: true },
          { id: 'F', text: 'I’m not sure.', unsure: true }
        ],
        clarify: {
          prompt: 'Which of these statements are closest to your understanding?',
          statements: [
            { id: 's1', text: 'How much someone is worth depends on what they achieve and how others react.', misconception: 'M04-A' },
            { id: 's2', text: 'If Abby felt good about herself, she wouldn’t be this upset.', misconception: 'M04-C' },
            { id: 's3', text: 'Abby is also a friend, a family member and someone with her own interests and values, not just a player or a poster.', correct: true, concept: 'C04-1' },
            { id: 's4', text: 'Feeling let down after a setback is common, even for people with healthy self-esteem.', correct: true, concept: 'C04-3' },
            { id: 'none', text: 'None of these', none: true }
          ]
        }
      },
      {
        id: 'I-PRE-2',
        concept: 'C04-2',
        scenario: {
          characters: [{ name: 'Bilal' }, { name: 'Chloe' }],
          text: 'After a long day, Bilal scrolls through his feed. His classmate Chloe has posted photos from a concert, a selfie with a glowing filter and a picture of her art prize. Bilal thinks, “Her life is so much better than mine.”'
        },
        prompt: 'What’s the most reasonable way to understand what Bilal is seeing?',
        options: [
          { id: 'A', text: 'Chloe’s posts show what her life is like day to day.', misconception: 'M04-B' },
          { id: 'B', text: 'If Chloe’s life looks more exciting online, she’s worth more than Bilal.', misconception: 'M04-A' },
          { id: 'C', text: 'Bilal is seeing a few chosen, maybe edited moments. Comparing them with his whole ordinary life isn’t a fair comparison.', correct: true },
          { id: 'D', text: 'I have a different interpretation.', clarify: true },
          { id: 'E', text: 'I’m not sure.', unsure: true }
        ],
        clarify: {
          prompt: 'Which of these statements are closest to your understanding?',
          statements: [
            { id: 's1', text: 'What people post is a good picture of their everyday lives.', misconception: 'M04-B' },
            { id: 's2', text: 'Someone whose life looks better online is probably worth more.', misconception: 'M04-A' },
            { id: 's3', text: 'People usually choose their best moments to post, and photos are often edited or filtered.', correct: true, concept: 'C04-2' },
            { id: 's4', text: 'Comparing yourself with others is natural, but comparing with someone’s highlights isn’t fair to yourself.', correct: true, concept: 'C04-2' },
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
        id: 'I-FU-1A',
        concept: 'C04-1',
        scenario: {
          characters: [{ name: 'Dmitri' }],
          text: 'Dmitri worked hard on a history project and got a B. His older cousin got straight As last year. Dmitri wonders if his parents will be disappointed in him.'
        },
        prompt: 'What’s the most accurate way to think about this?',
        options: [
          { id: 'a', text: 'If Dmitri’s grade is lower than his cousin’s, he’s worth less than his cousin.', misconception: 'M04-A' },
          { id: 'b', text: 'A grade is feedback on one project. Dmitri can feel let down, but it doesn’t measure his worth as a person.', correct: true },
          { id: 'c', text: 'Dmitri’s worth depends on whether his family is pleased with his grades.', misconception: 'M04-A' },
          { id: 'd', text: 'I see it differently.', clarify: true },
          { id: 'e', text: 'I’m not sure.', unsure: true }
        ]
      },
      {
        id: 'I-FU-1B',
        concept: 'C04-1',
        scenario: {
          characters: [{ name: 'Erin' }],
          text: 'Erin sings in the school choir. When the director praises her solo, she feels great about herself. At the next rehearsal nobody mentions her singing, and she decides she must not matter to the group.'
        },
        prompt: 'What’s the most reasonable way to understand Erin’s reaction?',
        options: [
          { id: 'a', text: 'It’s natural to enjoy praise, but Erin’s value doesn’t rise and fall with each comment. She matters to the group whether or not someone says so.', correct: true },
          { id: 'b', text: 'Erin is right. If nobody praises you, you don’t matter to the group.', misconception: 'M04-A' },
          { id: 'c', text: 'Erin should stop caring about anything people say.', inaccurate: true },
          { id: 'd', text: 'I see it differently.', clarify: true },
          { id: 'e', text: 'I’m not sure.', unsure: true }
        ]
      },
      {
        id: 'I-FU-2A',
        concept: 'C04-2',
        scenario: {
          characters: [{ name: 'Farah' }],
          text: 'Farah follows an influencer whose videos show a spotless bedroom, perfect hair and a calm morning routine every day. Farah’s mornings are rushed and messy, and she starts to feel like she’s doing life wrong.'
        },
        prompt: 'What’s the most accurate way to think about the influencer’s videos?',
        options: [
          { id: 'a', text: 'The videos probably show what the influencer’s mornings are really like.', misconception: 'M04-B' },
          { id: 'b', text: 'Videos like these are often planned, filmed many times, lit well and edited, and some are paid ads. They show a polished version, not a typical morning.', correct: true },
          { id: 'c', text: 'Most people’s mornings look like the influencer’s, so Farah’s are unusual.', misconception: 'M04-B' },
          { id: 'd', text: 'I see it differently.', clarify: true },
          { id: 'e', text: 'I’m not sure.', unsure: true }
        ]
      },
      {
        id: 'I-FU-2B',
        concept: 'C04-2',
        scenario: {
          characters: [{ name: 'Gio' }],
          text: 'At a birthday party, Gio takes about 30 photos with his friends, picks one and brightens it in an app before posting. Later, scrolling through other people’s posts, he thinks everyone else just looks great in photos without trying.'
        },
        prompt: 'What’s the most reasonable conclusion?',
        options: [
          { id: 'a', text: 'Other people probably choose and edit their photos too, just like Gio does. What gets posted is usually the best of many tries.', correct: true },
          { id: 'b', text: 'Gio is the only one who edits. Other people’s photos show how they really look.', misconception: 'M04-B' },
          { id: 'c', text: 'Social media is all bad, so Gio should delete his apps.', inaccurate: true },
          { id: 'd', text: 'I see it differently.', clarify: true },
          { id: 'e', text: 'I’m not sure.', unsure: true }
        ]
      },
      {
        id: 'I-FU-3A',
        concept: 'C04-3',
        scenario: {
          characters: [{ name: 'Holly' }],
          text: 'Holly is known as confident. She leads her robotics team and speaks up in class. The night before her first day at a summer coding camp, she feels nervous and wonders if she’ll fit in.'
        },
        prompt: 'What does Holly’s nervousness tell us?',
        options: [
          { id: 'a', text: 'Holly must not really have healthy self-esteem, or she wouldn’t feel unsure.', misconception: 'M04-C' },
          { id: 'b', text: 'Feeling unsure in a new situation is common, even for confident people. It doesn’t mean her self-esteem is unhealthy.', correct: true },
          { id: 'c', text: 'Holly’s confidence at school must be fake.', misconception: 'M04-C' },
          { id: 'd', text: 'I see it differently.', clarify: true },
          { id: 'e', text: 'I’m not sure.', unsure: true }
        ]
      },
      {
        id: 'I-FU-3B',
        concept: 'C04-3',
        scenario: {
          compare: [
            { name: 'Idris', text: 'After a rough week, Idris feels down on himself for a couple of days. Then he talks to his brother, gets back to his drawing and feels more like himself.' },
            { name: 'June', text: 'June’s friends think she never doubts herself. June says she does sometimes. She just doesn’t always show it.' }
          ]
        },
        prompt: 'Which statement fits best?',
        options: [
          { id: 'a', text: 'Idris has low self-esteem, because he felt down on himself.', misconception: 'M04-C' },
          { id: 'b', text: 'June’s friends are right that people with healthy self-esteem don’t have doubts.', misconception: 'M04-C' },
          { id: 'c', text: 'Both can fit with healthy self-esteem. Everyone has doubts sometimes, and being able to bounce back is what helps.', correct: true },
          { id: 'd', text: 'I see it differently.', clarify: true },
          { id: 'e', text: 'I’m not sure.', unsure: true }
        ]
      }
    ],

    // Clarifying statements used when a student picks "I see it differently" on a follow-up.
    conceptClarify: {
      'C04-1': {
        prompt: 'Which of these statements are closest to what you think?',
        statements: [
          { id: 's1', text: 'Someone’s worth goes up and down with their grades, wins or likes.', misconception: 'M04-A' },
          { id: 's2', text: 'If people don’t approve of you, you’re worth less.', misconception: 'M04-A' },
          { id: 's3', text: 'Achievements and approval can affect how we feel, but they don’t decide what a person is worth.', correct: true, concept: 'C04-1' },
          { id: 's4', text: 'A person is made up of many parts, like their values, relationships, interests and how they treat others.', correct: true, concept: 'C04-1' },
          { id: 'none', text: 'None of these', none: true }
        ]
      },
      'C04-2': {
        prompt: 'Which of these statements are closest to what you think?',
        statements: [
          { id: 's1', text: 'What people post is a good picture of their real, everyday lives.', misconception: 'M04-B' },
          { id: 's2', text: 'Photos online usually show how people really look.', misconception: 'M04-B' },
          { id: 's3', text: 'People choose what to post, and many photos are edited, filtered or taken many times.', correct: true, concept: 'C04-2' },
          { id: 's4', text: 'Comparing ourselves with others is natural, but comparing with someone’s highlights isn’t a fair comparison.', correct: true, concept: 'C04-2' },
          { id: 'none', text: 'None of these', none: true }
        ]
      },
      'C04-3': {
        prompt: 'Which of these statements are closest to what you think?',
        statements: [
          { id: 's1', text: 'People with healthy self-esteem never feel insecure.', misconception: 'M04-C' },
          { id: 's2', text: 'If someone feels unsure of themselves, their self-esteem must be low.', misconception: 'M04-C' },
          { id: 's3', text: 'Self-esteem can go up and down from day to day.', correct: true, concept: 'C04-3' },
          { id: 's4', text: 'Healthy self-esteem includes being kind to yourself when you feel unsure.', correct: true, concept: 'C04-3' },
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
      'C04-1': {
        challenge: {
          id: 'I-CH-1',
          intro: 'Before we explain anything, look at these two players and think about what’s going on.',
          scenario: {
            compare: [
              { name: 'Kofi', text: 'Kofi’s whole week revolves around his basketball games. When he scores, he feels great about himself. When he plays badly, he feels like a failure as a person.' },
              { name: 'Lena', text: 'Lena loves basketball too. She also plays guitar, helps her grandma on weekends and is a loyal friend. After a bad game, she feels annoyed for a while, and then it passes.' }
            ]
          },
          prompt: 'Both Kofi and Lena care a lot about basketball. Why might a bad game hit them so differently?',
          options: [
            {
              id: 'a',
              text: 'Lena just doesn’t care as much as Kofi.',
              bridge: 'It might look that way, but Lena does care. The difference is how much of who she is rides on one thing. Let’s look at how that works.'
            },
            {
              id: 'b',
              text: 'Kofi’s sense of worth rests almost all on basketball, while Lena’s rests on many parts of her life.',
              bridge: 'You spotted the key difference. Let’s look at why resting your sense of self on many parts makes setbacks easier to handle.'
            },
            {
              id: 'c',
              text: 'Kofi is right to feel worse. If you play badly, you’re worth less.',
              bridge: 'Lots of people link how they’re doing with what they’re worth. It’s a common idea. Let’s look at why the two aren’t the same thing.'
            },
            { id: 'd', text: 'I’m not sure yet.', bridge: 'That’s a fair place to start. Let’s look at what’s different about Kofi and Lena.' }
          ]
        },
        cards: [
          {
            id: 'worth-esteem',
            title: 'Self-worth and self-esteem',
            body: 'Self-worth is the sense that you matter and deserve respect, just for being a person. Self-esteem is how you see and feel about yourself overall. Both can be affected by what happens to us, but they aren’t the same as our results.',
            points: [
              'Achievements are things you do, like a grade, a win or a prize.',
              'Approval is what other people think, like praise, likes or being picked.',
              'Your worth is about you as a whole person.'
            ],
            aside: 'Feeling proud after a win or let down after a loss is natural. The question is how much of who you are rides on it.'
          },
          {
            id: 'many-parts',
            core: true,
            kind: 'factors',
            title: 'Many parts make up who you are',
            body: 'Identity has many parts. When one part has a hard day, the others are still there.',
            factors: [
              { label: 'Values', text: 'What you care about, like fairness, honesty or kindness.' },
              { label: 'Relationships', text: 'The people you care about, and who care about you: family, friends, teammates.' },
              { label: 'Interests and skills', text: 'Things you enjoy or are learning, from music to coding to cooking.' },
              { label: 'How you treat others', text: 'Being a good friend, helping out, listening.' },
              { label: 'Effort and growth', text: 'Learning, trying again and getting better over time, whatever the result.' }
            ],
            aside: 'Research suggests that when people base their worth mostly on one area, like grades or other people’s approval, their self-esteem tends to rise and fall more with each success or setback in that area.'
          },
          {
            id: 'kofi-lena',
            kind: 'compare-table',
            title: 'Kofi and Lena, side by side',
            columns: ['Kofi', 'Lena'],
            rows: [
              { label: 'What their worth rests on', values: ['Mostly basketball', 'Many parts of her life'] },
              { label: 'After a bad game', values: ['Feels like a failure as a person', 'Annoyed for a while'] },
              { label: 'What else is there', values: ['Hard for him to see right now', 'Guitar, family and friends'] }
            ],
            takeaway: 'Both of them care about the game. When more of who you are rides on one thing, a setback in that one thing can feel much bigger.'
          },
          {
            id: 'reframe',
            core: true,
            kind: 'reframe',
            title: 'Rethinking a common idea',
            common: 'Personal worth depends entirely on achievements or other people’s approval.',
            better:
              'Achievements and approval can affect how we feel, and that’s natural. But they don’t decide what a person is worth. Worth comes with being a person, and identity has many parts, like values, relationships, interests and how you treat others.',
            also: 'This doesn’t mean goals or feedback don’t matter. They can help you grow. They just aren’t a measure of who you are.'
          },
          {
            id: 'summary',
            core: true,
            kind: 'summary',
            title: 'Key ideas',
            points: [
              'Achievements and approval can affect how we feel, but they don’t measure a person’s worth.',
              'Identity has many parts, so one setback doesn’t define someone.',
              'Resting your worth mostly on one thing can make the ups and downs feel bigger.'
            ],
            extra: {
              title: 'Ways people keep the bigger picture in view',
              points: [
                'Making time for more than one interest',
                'Noticing effort and growth, not only results',
                'Spending time with people who value them for who they are',
                'Remembering what they care about, not just how they’re doing'
              ],
              note: 'What helps differs from person to person.'
            }
          }
        ],
        support: [
          {
            id: 'C04-1-S1',
            kind: 'analogy',
            title: 'A stool with one leg',
            intro: 'Here’s a different way to picture it.',
            body: 'Picture a stool with just one leg. If that leg wobbles, the whole thing tips over. A chair with four legs stays steady, even when one leg is a little wobbly. When someone’s sense of worth rests on one thing, like grades or likes, a bad day there can tip everything. When it rests on many parts of life, one wobble is easier to handle.',
            check: {
              question: 'For a student whose worth rests mostly on grades, what could some other “legs” be?',
              answer: 'Things like friendships, a hobby, family, helping others, or values like kindness and honesty.'
            }
          },
          {
            id: 'C04-1-S2',
            kind: 'walkthrough',
            title: 'One audition, many parts',
            intro: 'Let’s work through a new situation together, one question at a time.',
            scenario: {
              characters: [{ name: 'Mateo' }],
              text: 'Mateo auditions for the lead in the school musical and gets a small part instead. On the way home he thinks, “I’m not good at anything.” That evening, he helps his little sister with her homework and laughs with his friends in a group call.'
            },
            steps: [
              { question: 'What did Mateo miss out on?', answer: 'The lead role. That’s a real disappointment.' },
              { question: 'Is “I’m not good at anything” accurate?', answer: 'No. The audition was about one thing on one day, not everything he is.' },
              { question: 'What other parts of Mateo show up the same day?', answer: 'Being a caring brother and a good friend. He also still has a part in the show.' }
            ],
            takeaway: 'A setback in one area is real, but it’s one part of a person, not the whole picture.'
          }
        ]
      },

      'C04-2': {
        challenge: {
          id: 'I-CH-2',
          intro: 'Before we explain anything, look at what’s going on behind this post.',
          scenario: {
            characters: [
              {
                name: 'Nell',
                quote: true,
                detail: 'That photo took about 20 tries. We waited ages for the sunset, and I brightened it in an app. Most of the day was windy, and my brother and I argued the whole drive.'
              },
              { name: 'Oscar', quote: true, detail: 'Nell’s life looks perfect. My weekend was just chores and homework.' }
            ],
            text: 'Nell posts a photo of herself laughing on the beach at sunset, with the caption “Best day ever.” Her classmate Oscar sees it that evening. Select each person to hear what they’re thinking.'
          },
          prompt: 'What is Oscar really seeing when he looks at Nell’s post?',
          options: [
            {
              id: 'a',
              text: 'What Nell’s day was really like.',
              bridge: 'It’s easy to take a photo at face value. Nell’s own thoughts tell a different story. Let’s look at what goes on behind a post.'
            },
            {
              id: 'b',
              text: 'One chosen, edited moment, which he’s comparing with his whole weekend.',
              bridge: 'You noticed both parts: the post is a highlight, and Oscar is comparing it with his everyday life. Let’s look at how posts get made.'
            },
            {
              id: 'c',
              text: 'Proof that social media is all fake, so Oscar should stop using it.',
              bridge: 'It’s understandable to feel that way, but social media isn’t simply good or bad, and not everything on it is fake. Let’s look at how to read what you see.'
            },
            { id: 'd', text: 'I’m not sure yet.', bridge: 'That’s a fair place to start. Let’s look at what a single post can and can’t show.' }
          ]
        },
        cards: [
          {
            id: 'why-compare',
            title: 'Why we compare',
            body: 'Comparing ourselves with others is something people have always done. It’s one way we figure out how we’re doing. Social media just gives us many more people to compare with, and mostly their best moments.',
            points: [
              'Sometimes comparing motivates, like seeing a friend land a skateboard trick and wanting to practice.',
              'Comparing with other people’s highlights can leave someone feeling like they don’t measure up.',
              'Online, it’s easy to forget how much choosing and work goes into a post.'
            ],
            aside: 'Research suggests that comparing ourselves with people who seem better off online can lower how we feel about ourselves, at least for a while.'
          },
          {
            id: 'reading-a-feed',
            core: true,
            kind: 'factors',
            title: 'Questions for reading a feed',
            body: 'Posts go through choices before anyone sees them. These questions help you notice those choices.',
            factors: [
              { label: 'What’s outside the frame?', text: 'A post shows one moment someone chose to share. The rest of their day, and their ordinary days, usually aren’t there.' },
              { label: 'How many tries did it take?', text: 'One great photo or video may be the best of dozens.' },
              { label: 'Could it be filtered or edited?', text: 'Filters and editing apps can smooth skin and change lighting and colors, often in ways that are hard to spot.' },
              { label: 'Who made it, and why?', text: 'Some posts are ads or sponsored, and some are made by professional teams. Apps also tend to show the posts most likely to keep people watching.' },
              { label: 'How does it leave people feeling?', text: 'Noticing which accounts leave you inspired and which leave you feeling worse can help you decide what to follow, mute or take a break from.' }
            ]
          },
          {
            id: 'nell-post',
            kind: 'compare-table',
            title: 'Nell’s post and the day around it',
            columns: ['What the post shows', 'What it leaves out'],
            rows: [
              { label: 'The moment', values: ['Laughing at sunset', 'Wind, waiting and an argument in the car'] },
              { label: 'The photo', values: ['One great shot', 'About 20 tries and an editing app'] },
              { label: 'The caption', values: ['“Best day ever”', 'A day with good and not-so-good parts'] }
            ],
            takeaway: 'Nell’s post isn’t a lie. It’s a highlight. Comparing someone’s highlight with your whole ordinary weekend isn’t a fair comparison.'
          },
          {
            id: 'reframe',
            core: true,
            kind: 'reframe',
            title: 'Rethinking a common idea',
            common: 'Social media accurately shows what other people’s everyday lives are like.',
            better:
              'Feeds are a selection. People mostly share highlights, many images are edited or filtered, and apps push the most eye-catching posts. Comparing yourself with others is natural, but comparing your everyday life with other people’s highlights isn’t a fair comparison.',
            also: 'Social media isn’t simply good or bad. It can help people stay connected, find communities and share what they make. Reading it carefully helps you get more of the good parts.'
          },
          {
            id: 'summary',
            core: true,
            kind: 'summary',
            title: 'Key ideas',
            points: [
              'A feed shows chosen, often edited moments, not everyday life.',
              'Comparing is natural, but highlights make for an unfair comparison.',
              'Asking what’s outside the frame, how many tries it took, whether it was edited and who made it can help.'
            ],
            extra: {
              title: 'Ways people make their feeds work for them',
              points: [
                'Following accounts that leave them inspired or connected',
                'Muting or unfollowing accounts that leave them feeling worse',
                'Taking breaks from scrolling',
                'Remembering that their own posts are highlights too'
              ],
              note: 'Different things work for different people.'
            }
          }
        ],
        support: [
          {
            id: 'C04-2-S1',
            kind: 'analogy',
            title: 'The movie trailer',
            intro: 'Here’s a different way to picture it.',
            body: 'A movie trailer shows the most exciting two minutes of a two-hour film: the best jokes and the biggest moments, set to great music. Nobody expects the whole movie to be like the trailer. A feed works a lot like a trailer for people’s lives. It’s the highlights, picked and polished, not the full film.',
            check: {
              question: 'What might the “full movie” of a friend’s vacation include that their posts don’t?',
              answer: 'Things like long car rides, boring afternoons, bad weather, arguments or being tired.'
            }
          },
          {
            id: 'C04-2-S2',
            kind: 'timeline',
            title: 'Behind one selfie',
            intro: 'Compare what happened with what a viewer sees.',
            timelines: [
              { label: 'What happened', steps: ['Takes 25 selfies', 'Picks the best one', 'Adds a filter and brightens it', 'Posts it with a happy caption'] },
              { label: 'What a viewer sees', steps: ['One great photo', 'No sign of the other 24', 'No sign of the filter', 'Looks like an ordinary moment'] }
            ],
            takeaway: 'Viewers only see the last step. That’s why comparing how you look day to day with someone’s best, edited photo isn’t a fair comparison.'
          }
        ]
      },

      'C04-3': {
        challenge: {
          id: 'I-CH-3',
          intro: 'Before we explain anything, think about what’s going on for Petra.',
          scenario: {
            characters: [{ name: 'Petra' }],
            text: 'Petra is captain of the debate team and usually feels good about herself. The night before a big tournament, she lies awake wondering if she’s good enough. After the tournament, she feels like herself again.'
          },
          prompt: 'What does Petra’s night of doubt say about her self-esteem?',
          options: [
            {
              id: 'a',
              text: 'Her self-esteem must be low, or she wouldn’t doubt herself.',
              bridge: 'Many people think that someone with healthy self-esteem never doubts themselves. It’s a common idea. Let’s look at what self-esteem is actually like from day to day.'
            },
            {
              id: 'b',
              text: 'Her self-esteem can be healthy even with a night of doubt. Feelings about yourself go up and down.',
              bridge: 'You noticed that self-esteem isn’t fixed. Let’s look at why ups and downs are normal, and what healthy self-esteem does involve.'
            },
            {
              id: 'c',
              text: 'Her confidence as captain must be an act.',
              bridge: 'It can seem that way when someone confident has doubts. Let’s look at why confidence and doubt often show up in the same person.'
            },
            { id: 'd', text: 'I’m not sure yet.', bridge: 'That’s a fair place to start. Let’s look at how self-esteem changes from day to day.' }
          ]
        },
        cards: [
          {
            id: 'ups-downs',
            title: 'Self-esteem has ups and downs',
            body: 'Self-esteem isn’t a fixed number. Researchers have found that how people feel about themselves can rise and dip from day to day, for example after a good grade, a falling-out with a friend or a new situation.',
            points: [
              'A dip after a setback is common.',
              'New situations often bring doubts, even for confident people.',
              'Feelings about yourself often settle back after a while.'
            ],
            aside: 'Feeling insecure sometimes is part of being human. On its own, it isn’t a sign that something is wrong.'
          },
          {
            id: 'healthy-looks-like',
            core: true,
            kind: 'factors',
            title: 'What healthy self-esteem can look like',
            body: 'Healthy self-esteem isn’t about feeling sure all the time. It’s more about how you treat yourself when you don’t.',
            factors: [
              { label: 'Doubts, and still trying', text: 'Feeling unsure and still giving it a go, asking for help or trying again.' },
              { label: 'Being kind to yourself', text: 'Talking to yourself the way you’d talk to a good friend who made a mistake.' },
              { label: 'Remembering you’re not alone', text: 'Everyone has doubts sometimes, even people who look very confident.' },
              { label: 'Bouncing back', text: 'Letting a hard moment be one moment, and coming back to the people and things you care about.' },
              { label: 'Seeing strengths and weak spots', text: 'Being able to admit what you find hard without deciding you’re worth less.' }
            ]
          },
          {
            id: 'petra',
            kind: 'compare-table',
            title: 'Petra, before and after',
            columns: ['The night before', 'After the tournament'],
            rows: [
              { label: 'How she feels about herself', values: ['Unsure, wondering if she’s good enough', 'Like herself again'] },
              { label: 'What’s going on', values: ['A big challenge is coming', 'The challenge has passed'] },
              { label: 'Her self-esteem overall', values: ['Still there, just shaken for a night', 'Steady'] }
            ],
            takeaway: 'A dip before a big moment doesn’t mean Petra’s self-esteem is unhealthy. It went down for a night and came back up, which is how self-esteem often works.'
          },
          {
            id: 'reframe',
            core: true,
            kind: 'reframe',
            title: 'Rethinking a common idea',
            common: 'Having healthy self-esteem means never feeling insecure.',
            better:
              'Everyone feels insecure sometimes, including people with healthy self-esteem. Self-esteem naturally goes up and down. Healthy self-esteem is more about treating yourself kindly when you feel unsure, and being able to bounce back.',
            also: 'If feeling bad about yourself lasts for weeks or gets in the way of school, friends or things you enjoy, it can help to talk to a trusted adult. You don’t have to work it out alone.'
          },
          {
            id: 'summary',
            core: true,
            kind: 'summary',
            title: 'Key ideas',
            points: [
              'Self-esteem goes up and down. A dip doesn’t mean it’s unhealthy.',
              'Even confident people feel unsure, especially in new situations.',
              'Healthy self-esteem includes being kind to yourself when doubts show up.'
            ],
            extra: {
              title: 'When talking to someone could help',
              points: [
                'Feeling bad about yourself lasts for weeks rather than days',
                'It gets in the way of school, friendships or things you enjoy',
                'It feels like too much to handle alone'
              ],
              note: 'A trusted adult, like a family member, teacher or school counselor, is a good place to start. The Support and resources page lists more options.'
            }
          }
        ],
        support: [
          {
            id: 'C04-3-S1',
            kind: 'analogy',
            title: 'Weather and climate',
            intro: 'Here’s a different way to picture it.',
            body: 'A place with a mild climate still has stormy days. One storm doesn’t change the climate. Self-esteem works in a similar way: how someone feels about themselves on one day is like the weather, and their overall self-esteem is more like the climate. A day of feeling insecure doesn’t mean someone’s self-esteem is unhealthy. The overall pattern matters more, and so does how they get through the stormy days.',
            check: {
              question: 'What might help someone get through a “stormy day” of self-doubt?',
              answer: 'Talking to a friend, being kind to themselves, doing something they enjoy, or remembering that the feeling usually passes.'
            }
          },
          {
            id: 'C04-3-S2',
            kind: 'walkthrough',
            title: 'A new team',
            intro: 'Let’s work through a new situation together, one question at a time.',
            scenario: {
              characters: [{ name: 'Theo' }],
              text: 'Theo moves up to the varsity swim team. At the first practice, everyone seems faster, and he thinks, “Maybe I don’t belong here.” He feels low that evening. The next day he tells his coach, who says most new swimmers feel that way. By the end of the month, he feels more settled.'
            },
            steps: [
              { question: 'Was Theo’s doubt unusual?', answer: 'No. Feeling unsure in a new, harder setting is very common.' },
              { question: 'Does it mean his self-esteem is unhealthy?', answer: 'No. His self-esteem dipped in a new situation, then recovered.' },
              { question: 'What helped him bounce back?', answer: 'Talking to his coach, hearing that others felt the same way, and giving it time.' }
            ],
            takeaway: 'Doubts are part of healthy self-esteem. What matters is how someone gets through them.'
          }
        ]
      }
    },

    // ------------------------------------------------------------------ practice
    // level 1 = high support (explicit hints), 2 = moderate (one hint), 3 = low support
    // (complex situation, no hints). Hints are only shown up to the level's allowance.
    practice: [
      // C04-1 Worth has many parts
      {
        id: 'I-P1-1',
        concept: 'C04-1',
        level: 1,
        type: 'multi',
        scenario: {
          characters: [{ name: 'Rafi' }],
          text: 'Rafi lost the school chess final. On the bus home, he thinks, “Without that trophy, I’m nobody.” Rafi also teaches his younger cousin chess on weekends, is the friend who always remembers birthdays and cares a lot about playing fair.'
        },
        prompt: 'Which of these are still part of who Rafi is after losing the final?',
        options: [
          { id: 'a', text: 'A patient teacher for his cousin', correct: true },
          { id: 'b', text: 'A thoughtful friend', correct: true },
          { id: 'c', text: 'Someone who cares about playing fair', correct: true },
          {
            id: 'd',
            text: 'Nothing. Without the trophy, there’s nothing about him to be proud of.',
            misconception: 'M04-A',
            feedback: 'A trophy is one result on one day. Rafi’s kindness, friendships and values are part of who he is, whether he wins or loses.'
          }
        ],
        hints: ['Read the last sentence of the story again.', 'Did losing one game change any of these things about Rafi?'],
        scaffold: 'Go through each option and ask: did this change when Rafi lost the final?',
        partialFeedback: 'You found some of them. Several parts of Rafi stay the same, whatever the result.',
        explanation:
          'Losing the final is a real disappointment, but Rafi is still a patient teacher, a thoughtful friend and someone who cares about fairness. A result is one part of a day, not the whole person.'
      },
      {
        id: 'I-P1-2',
        concept: 'C04-1',
        level: 2,
        type: 'match',
        prompt: 'Match each thought with the idea it shows.',
        items: [
          { id: 'i1', text: '“I got a C, so I’m a failure.”', answer: 't1' },
          { id: 'i2', text: '“I got a C. I’m disappointed, and I’ll ask my teacher what to work on.”', answer: 't2' },
          { id: 'i3', text: '“Nobody liked my video, so I don’t matter.”', answer: 't1' },
          { id: 'i4', text: '“My video didn’t get many views, but I had fun making it and learned a lot.”', answer: 't2' }
        ],
        targets: [
          { id: 't1', label: 'Treats one result or reaction as a measure of worth' },
          { id: 't2', label: 'Takes the result seriously without judging their worth' }
        ],
        hints: ['Look for words like “failure” or “don’t matter”. Are they about the result, or about the whole person?'],
        scaffold: 'For each thought, ask: is the person talking about how something went, or deciding what they’re worth because of it?',
        partialFeedback: 'Some of your matches fit. Check which thoughts jump from one result to a judgment about the whole person.',
        explanation:
          '“I’m a failure” and “I don’t matter” turn one grade or one video into a verdict on the whole person. The other two thoughts take the result seriously, and even learn from it, without deciding the person is worth less.'
      },
      {
        id: 'I-P1-3',
        concept: 'C04-1',
        level: 2,
        scenario: {
          characters: [{ name: 'Ula' }],
          text: 'Ula’s friends start a new group chat and forget to add her. Ula feels hurt and thinks, “Maybe I’m just not worth including.” The next day, one of them notices, apologizes and adds her right away.'
        },
        prompt: 'What’s the most reasonable way to understand Ula’s thought?',
        options: [
          { id: 'a', text: 'Feeling hurt makes sense. But being left out of one chat by mistake doesn’t decide Ula’s worth.', correct: true },
          {
            id: 'b',
            text: 'If people forget to include you, it shows you’re worth less than others.',
            misconception: 'M04-A',
            feedback: 'Being left out can really hurt, and that feeling makes sense. But people forget things for lots of reasons, and other people’s actions don’t set a person’s worth. Here, it was a mistake her friend quickly fixed.'
          },
          {
            id: 'c',
            text: 'Ula shouldn’t feel hurt at all. It was only a group chat.',
            inaccurate: true,
            feedback: 'Feeling hurt when you’re left out is natural. The point isn’t to stop feeling it, but to see that the feeling isn’t a measure of her worth.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        hints: ['What happened the next day?'],
        scaffold: 'Separate two things: how Ula feels, and what the situation says about her worth. Is the feeling understandable? Does the situation really prove she’s worth less?',
        explanation:
          'Ula’s hurt is understandable. But a forgotten invite, quickly fixed, says more about a busy group chat than about Ula. Approval, or a moment without it, doesn’t decide what a person is worth.'
      },
      {
        id: 'I-P1-4',
        concept: 'C04-1',
        level: 3,
        scenario: {
          characters: [{ name: 'Wren' }],
          text: 'Wren’s parents often praise her for top grades. Lately, she feels great when she gets an A and miserable for days when she doesn’t. She has stopped going to art club, which she loves, so she can spend every evening studying.'
        },
        prompt: 'What might be going on, and what could help?',
        options: [
          {
            id: 'a',
            text: 'Her sense of worth may be resting mostly on grades, so each result hits hard. Making room for other parts of her life, like art, and talking about the pressure with someone she trusts could help.',
            correct: true
          },
          {
            id: 'b',
            text: 'Wren is right to focus only on grades. Her worth depends on getting As.',
            misconception: 'M04-A',
            feedback: 'Grades matter, but they don’t measure Wren’s worth. When worth rests mostly on one thing, every result feels huge, which seems to be what’s happening to her.'
          },
          {
            id: 'c',
            text: 'The only fix is for Wren to get an A every time, so she never feels bad.',
            misconception: 'M04-A',
            feedback: 'Nobody gets top marks every time. Tying her worth to that would keep her on a roller coaster. Resting her sense of self on more parts of her life is more realistic.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        scaffold: 'Look at how Wren’s mood follows her grades, and at what she has given up. What might her sense of worth be resting on?',
        explanation:
          'When most of someone’s sense of worth rests on one area, every success and setback there can feel huge. Keeping other parts of life, like art club, and talking about the pressure with someone she trusts can help Wren see she’s more than her grades.'
      },

      // C04-2 What feeds show
      {
        id: 'I-P2-1',
        concept: 'C04-2',
        level: 1,
        type: 'multi',
        scenario: {
          characters: [{ name: 'Yuki' }],
          text: 'Yuki sees a classmate’s post: a sunny vacation photo with everyone smiling and the caption “Perfect week!” Yuki’s own week has been pretty ordinary.'
        },
        prompt: 'Which of these might the post not show?',
        options: [
          { id: 'a', text: 'The long, boring parts of the trip', correct: true },
          { id: 'b', text: 'How many photos were taken to get this one', correct: true },
          { id: 'c', text: 'Any filters or editing', correct: true },
          {
            id: 'd',
            text: 'Nothing. The post shows exactly what the whole week was like.',
            misconception: 'M04-B',
            feedback: 'A photo shows one moment that someone chose to share. The whole week almost certainly had ordinary moments too.'
          }
        ],
        hints: ['A photo captures one moment. What about the rest of the week?', 'Think about what usually happens before a photo gets posted.'],
        scaffold: 'Think about the steps before a post: picking a moment, taking photos, choosing one, maybe editing it, writing a caption. What could be left out at each step?',
        partialFeedback: 'You found some. A post can leave out several things.',
        explanation:
          'A single post is one chosen moment, often the best of several photos and sometimes filtered or edited. The ordinary parts of the trip, and the work behind the photo, usually aren’t shown.'
      },
      {
        id: 'I-P2-2',
        concept: 'C04-2',
        level: 2,
        scenario: {
          characters: [{ name: 'Zoya' }],
          text: 'Zoya follows a famous creator whose skin looks flawless in every video. After watching, Zoya looks in the mirror and starts to feel that her own skin looks bad.'
        },
        prompt: 'What’s the most accurate way to understand the creator’s videos?',
        options: [
          {
            id: 'a',
            text: 'If the creator looks like that on screen, that’s how they look in real life.',
            misconception: 'M04-B',
            feedback: 'Filters, lighting and editing can smooth skin so well that it’s hard to tell. What’s on screen is often not what someone looks like in person.'
          },
          { id: 'b', text: 'The videos may use filters, editing, makeup, special lighting and many takes. They show a polished image, not what anyone’s skin looks like up close every day.', correct: true },
          {
            id: 'c',
            text: 'Zoya’s skin is the unusual one, since everyone online looks flawless.',
            misconception: 'M04-B',
            feedback: 'Online images are selected and often edited, so they aren’t a fair picture of how people look. Real skin has texture and marks, for everyone.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        hints: ['What tools might a creator use before posting a video?'],
        scaffold: 'List what can happen to a video before it’s posted: lighting, filters, editing, choosing the best take. Then ask how fair it is to compare a mirror with that.',
        explanation:
          'Creators often use lighting, filters, editing and many takes. Comparing a quick look in the mirror with a polished, edited video isn’t a fair comparison, even though comparing is a natural thing to do.'
      },
      {
        id: 'I-P2-3',
        concept: 'C04-2',
        level: 2,
        type: 'match',
        prompt: 'Match each post with the question that would help most when reading it.',
        items: [
          { id: 'i1', text: 'A celebrity selfie where their skin looks perfectly smooth', answer: 'edit' },
          { id: 'i2', text: 'A friend’s “best night ever” party photo', answer: 'frame' },
          { id: 'i3', text: 'An influencer raving about new headphones, tagged #ad', answer: 'who' },
          { id: 'i4', text: 'A skateboarder’s video landing a hard trick on the first go', answer: 'tries' }
        ],
        targets: [
          { id: 'edit', label: 'Could it be filtered or edited?' },
          { id: 'frame', label: 'What happened outside the frame?' },
          { id: 'who', label: 'Who made it, and why?' },
          { id: 'tries', label: 'How many tries did it take?' }
        ],
        hints: ['Look for the clue in each post, like “#ad” or “first go”.'],
        scaffold: 'Each post has one clue. Ask: is the clue about money, about practice, about how the image looks, or about what was left out?',
        partialFeedback: 'Some of your matches fit. Look again at the clue in each post.',
        explanation:
          'An #ad tag means someone was paid, so ask who made it and why. A trick landed “on the first go” may be the one good take out of many. Perfectly smooth skin in a selfie is often filtered. A “best night ever” photo is one moment from a whole night. All four questions help you read a feed more accurately.'
      },
      {
        id: 'I-P2-4',
        concept: 'C04-2',
        level: 3,
        scenario: {
          text: 'A student scrolls through photos of classmates at a party. She tells her friend, “Everyone has a better life than me. They’re always out having fun, and I’m always at home.”'
        },
        prompt: 'What’s the most accurate and helpful thing her friend could say?',
        options: [
          {
            id: 'a',
            text: 'You’re right. If their posts look that fun, their lives must be like that all the time.',
            misconception: 'M04-B',
            feedback: 'Posts show chosen moments. Seeing people out on one night doesn’t tell us how they spend most of their time.'
          },
          {
            id: 'b',
            text: 'Social media is toxic. You should delete it forever.',
            inaccurate: true,
            feedback: 'Social media isn’t simply good or bad, and this skips past how she feels. Helping her see that posts are highlights is more useful. Taking a break is one option if scrolling keeps leaving her feeling worse.'
          },
          {
            id: 'c',
            text: 'It’s natural to compare, but you’re seeing highlights from one night. Their posts don’t show their ordinary nights at home, and they can’t see your good moments either.',
            correct: true
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        scaffold: 'Think about the word “always”. What does a set of party photos actually show, and what doesn’t it show?',
        explanation:
          'This response takes her feelings seriously and explains why the comparison isn’t fair: party photos are highlights from one night, not a picture of everyday life. It doesn’t blame her or social media.'
      },

      // C04-3 Confident and still unsure
      {
        id: 'I-P3-1',
        concept: 'C04-3',
        level: 1,
        type: 'multi',
        prompt: 'Which of these can fit with healthy self-esteem?',
        options: [
          { id: 'a', text: 'Feeling nervous on the first day at a new school', correct: true },
          { id: 'b', text: 'Doubting yourself after a bad game, then feeling better a few days later', correct: true },
          { id: 'c', text: 'Admitting there’s something you find hard', correct: true },
          {
            id: 'd',
            text: 'Never feeling unsure about anything',
            misconception: 'M04-C',
            feedback: 'Nobody feels sure all the time. Healthy self-esteem isn’t the absence of doubt. It’s more about how you treat yourself when doubts show up.'
          }
        ],
        hints: ['Think about whether confident people ever feel unsure.', 'Is never feeling unsure something anyone really manages?'],
        scaffold: 'For each option, ask: could someone with healthy self-esteem go through this?',
        partialFeedback: 'You found some of them. More than one of these can fit with healthy self-esteem.',
        explanation:
          'Nerves in a new place, a dip after a setback and admitting what you find hard are all common, and all fit with healthy self-esteem. Never feeling unsure isn’t realistic for anyone.'
      },
      {
        id: 'I-P3-2',
        concept: 'C04-3',
        level: 2,
        scenario: {
          text: 'A student who usually loves performing forgets a line in the school play. That night she thinks, “Maybe I’m not as good as I thought.” By the weekend, she’s laughing about it with the rest of the cast.'
        },
        prompt: 'What does this suggest about her self-esteem?',
        options: [
          { id: 'a', text: 'Her self-esteem dipped after a setback and then came back. That’s a common pattern, and it fits with healthy self-esteem.', correct: true },
          {
            id: 'b',
            text: 'Her self-esteem must be low, because she doubted herself.',
            misconception: 'M04-C',
            feedback: 'One night of doubt after a mistake is very common. It doesn’t show low self-esteem, especially since she was laughing about it by the weekend.'
          },
          {
            id: 'c',
            text: 'If her self-esteem were healthy, forgetting a line wouldn’t have bothered her at all.',
            misconception: 'M04-C',
            feedback: 'Healthy self-esteem doesn’t make people immune to mistakes stinging. It helps them bounce back, which is what she did.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        hints: ['What happened by the weekend?'],
        scaffold: 'Look at the whole story, not just the night after the play. How did her feelings change over the week?',
        explanation:
          'Feeling shaken after a mistake and then bouncing back is how self-esteem often works. The dip doesn’t mean her self-esteem is unhealthy. Recovering from it is part of healthy self-esteem.'
      },
      {
        id: 'I-P3-3',
        concept: 'C04-3',
        level: 2,
        type: 'match',
        prompt: 'Sort each thought: is it harsh self-criticism, or a kinder way to handle a doubt?',
        items: [
          { id: 'i1', text: '“I always mess everything up.”', answer: 'harsh' },
          { id: 'i2', text: '“That went badly. Lots of people find this hard. I’ll try again.”', answer: 'kind' },
          { id: 'i3', text: '“Everyone else is better than me at everything.”', answer: 'harsh' },
          { id: 'i4', text: '“I feel unsure right now, and that’s okay. It’s my first time.”', answer: 'kind' }
        ],
        targets: [
          { id: 'harsh', label: 'Harsh self-criticism' },
          { id: 'kind', label: 'A kinder way to handle a doubt' }
        ],
        hints: ['Would you say this to a good friend who was having a hard day?'],
        scaffold: 'Look for all-or-nothing words like “always”, “everything” and “everyone”. Harsh thoughts often use them. Kinder thoughts admit the hard part and leave room to try again.',
        partialFeedback: 'Some of your matches fit. Check which thoughts sound like something you’d say to a friend.',
        explanation:
          '“I always mess everything up” and “Everyone else is better than me” are harsh, all-or-nothing thoughts. The other two admit the doubt and treat it kindly, which is part of healthy self-esteem. Having the doubt isn’t the problem. How we talk to ourselves about it matters.'
      },
      {
        id: 'I-P3-4',
        concept: 'C04-3',
        level: 3,
        scenario: {
          text: 'For more than a month, a ninth grader has felt bad about himself almost every day. He has stopped drawing, which he used to love, and he tells a friend he feels like he isn’t good at anything.'
        },
        prompt: 'Which response fits best?',
        options: [
          {
            id: 'a',
            text: 'He just needs to stop feeling insecure. People with healthy self-esteem never feel like this.',
            misconception: 'M04-C',
            feedback: 'Everyone feels insecure at times, so that isn’t the issue. What stands out is how long this has lasted and how much it’s affecting his life, which is a good reason to talk to someone.'
          },
          {
            id: 'b',
            text: 'Everyone has doubts sometimes, but this has lasted a long time and is getting in the way of things he enjoys. Talking to a trusted adult, like a parent, teacher or school counselor, could really help.',
            correct: true
          },
          {
            id: 'c',
            text: 'It’s just a normal dip, so it doesn’t matter.',
            inaccurate: true,
            feedback: 'Short dips are normal, but this has lasted more than a month and is getting in the way of something he loves. That’s a good reason to reach out, not to wait.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        scaffold: 'Think about two things: how long this has lasted, and whether it’s getting in the way of daily life. How is that different from a dip that passes in a few days?',
        explanation:
          'Doubts are part of life, but feeling bad about yourself most days for over a month, and giving up things you love, is different from a short dip. Talking to a trusted adult can really help. The Support and resources page lists more places to reach out.'
      }
    ],

    // ------------------------------------------------------------------ transfer test
    // New situations (online gaming, volunteering, art videos, a school dance, a band
    // tryout, family weddings) that the lessons and practice did not use. Two per
    // concept: the second is used only after extra support, and the two results are
    // recorded separately.
    transfer: [
      {
        id: 'I-T1-1',
        concept: 'C04-1',
        scenario: {
          characters: [{ name: 'Carmen' }],
          text: 'Carmen has held the top score in an online game for months, and people in her gaming community call her a legend. When a new player beats her score, she logs off and tells herself she’s “nothing special” anymore.'
        },
        prompt: 'Which explanation fits best?',
        options: [
          { id: 'a', text: 'Losing the top spot is disappointing, but a ranking and other players’ praise don’t decide Carmen’s worth. She’s more than her score.', correct: true },
          {
            id: 'b',
            text: 'Carmen’s worth went down when she lost the top spot.',
            misconception: 'M04-A',
            feedback: 'A ranking can change overnight. If worth went up and down with it, nobody’s worth would ever be steady. Carmen’s skills, friendships and other parts of her life haven’t changed.'
          },
          {
            id: 'c',
            text: 'Carmen will only matter again once she wins the top spot back.',
            misconception: 'M04-A',
            feedback: 'Carmen matters as a person, with or without a ranking. Her disappointment is real, but getting the top spot back wouldn’t change her worth either way.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        explanation:
          'A ranking and praise from other players can affect how Carmen feels, but they don’t measure her worth. Her identity has many parts beyond one score.'
      },
      {
        id: 'I-T1-2',
        concept: 'C04-1',
        scenario: {
          characters: [{ name: 'Fynn' }],
          text: 'Fynn volunteers at an animal shelter every Saturday. He doesn’t post about it, and hardly anyone at school knows. His older brother teases him: “If nobody sees it, it doesn’t count.”'
        },
        prompt: 'What’s the most accurate way to think about this?',
        options: [
          {
            id: 'a',
            text: 'His brother is right. Things only count if other people notice and approve.',
            misconception: 'M04-A',
            feedback: 'Approval isn’t what makes something matter. Fynn’s care for animals is part of who he is, whether or not anyone sees it.'
          },
          {
            id: 'b',
            text: 'Fynn should start posting about it so it becomes worth something.',
            misconception: 'M04-A',
            feedback: 'Fynn can post if he wants to, but likes wouldn’t make his volunteering more valuable. It already reflects what he cares about.'
          },
          { id: 'c', text: 'What Fynn does and cares about is part of who he is, whether or not anyone praises it or even sees it.', correct: true },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        explanation:
          'Fynn’s values and the way he spends his time are part of his identity. Other people’s attention can feel nice, but it isn’t what makes those parts of him count.'
      },
      {
        id: 'I-T2-1',
        concept: 'C04-2',
        scenario: {
          characters: [{ name: 'Dylan' }],
          text: 'Dylan watches a teen artist’s time-lapse videos. Every drawing looks perfect and seems to be finished in about a minute. Dylan’s own drawings take hours and often go wrong, so he wonders why he even bothers.'
        },
        prompt: 'What’s the most accurate way to think about the artist’s videos?',
        options: [
          {
            id: 'a',
            text: 'The artist really does make perfect drawings in a minute, every time.',
            misconception: 'M04-B',
            feedback: 'Time-lapse videos speed up hours of work into a minute. And drawings that went wrong usually don’t get posted.'
          },
          { id: 'b', text: 'The videos are sped up and only show finished pieces that worked. The hours, the mistakes and the drawings that went wrong usually aren’t posted.', correct: true },
          {
            id: 'c',
            text: 'Most people draw like that, so Dylan must be unusually slow.',
            misconception: 'M04-B',
            feedback: 'What Dylan sees is a selection of sped-up successes, not how most people draw. It isn’t a fair picture to compare himself with.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        explanation:
          'Time-lapse videos compress hours into a minute, and creators usually post the pieces that worked. Dylan is comparing his whole process, mistakes included, with someone else’s edited highlights.'
      },
      {
        id: 'I-T2-2',
        concept: 'C04-2',
        scenario: {
          characters: [{ name: 'Eva' }, { name: 'Bo' }],
          text: 'At the school dance, Eva and her friend Bo take lots of photos. Bo picks one out of about 40, brightens it and adds a filter before posting. The next day, Eva compares her ordinary school photo with Bo’s post and feels like she looks dull in real life.'
        },
        prompt: 'What’s the most accurate way to understand Eva’s comparison?',
        options: [
          { id: 'a', text: 'Comparing is natural, but she’s comparing an ordinary photo with one chosen from 40 and edited. That isn’t a fair comparison.', correct: true },
          {
            id: 'b',
            text: 'Bo’s post shows how Bo really looks every day.',
            misconception: 'M04-B',
            feedback: 'Eva saw how the photo was made: picked from about 40, brightened and filtered. It shows Bo’s best edited shot, not an everyday look.'
          },
          {
            id: 'c',
            text: 'Eva should never look at anyone’s photos again.',
            inaccurate: true,
            feedback: 'Avoiding all photos isn’t realistic or necessary. Remembering how posts are made can help her compare more fairly.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        explanation:
          'Even when we know a photo was chosen and edited, it’s easy to forget it while comparing. Bo’s post is the best of many tries with a filter on top, so it isn’t a fair yardstick for anyone’s everyday look.'
      },
      {
        id: 'I-T3-1',
        concept: 'C04-3',
        scenario: {
          characters: [{ name: 'Adele' }],
          text: 'Adele’s friends see her as the confident one. Before trying out for a band, she admits she feels insecure about her singing. One friend says, “But you’re so confident! I thought you never felt like that.”'
        },
        prompt: 'What’s the most accurate response?',
        options: [
          {
            id: 'a',
            text: 'The friend is right. If Adele had healthy self-esteem, she wouldn’t feel insecure.',
            misconception: 'M04-C',
            feedback: 'Everyone feels insecure sometimes, including people with healthy self-esteem. A tryout is exactly the kind of moment that brings doubts.'
          },
          { id: 'b', text: 'Confident people still feel insecure sometimes. Adele’s doubt before a tryout doesn’t mean her self-esteem is low.', correct: true },
          {
            id: 'c',
            text: 'Adele’s confidence must have been fake all along.',
            misconception: 'M04-C',
            feedback: 'Confidence and doubt can be real in the same person. Feeling insecure before a tryout doesn’t cancel out her usual confidence.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        explanation:
          'Feeling insecure before a tryout is common, even for confident people. Healthy self-esteem doesn’t mean never doubting yourself, so Adele’s doubt and her usual confidence can both be real.'
      },
      {
        id: 'I-T3-2',
        concept: 'C04-3',
        scenario: {
          characters: [{ name: 'Vince' }],
          text: 'Vince is the friend everyone goes to for advice, and he usually feels good about himself. But whenever there’s dancing at family weddings, he feels awkward and self-conscious. He still joins in, and laughs at himself a little.'
        },
        prompt: 'Which statement fits best?',
        options: [
          {
            id: 'a',
            text: 'Vince’s self-conscious feeling means his self-esteem is low overall.',
            misconception: 'M04-C',
            feedback: 'Feeling unsure in one situation doesn’t tell us about someone’s self-esteem overall. Vince feels good about himself most of the time.'
          },
          {
            id: 'b',
            text: 'If Vince had healthy self-esteem, he wouldn’t feel self-conscious about anything.',
            misconception: 'M04-C',
            feedback: 'Nobody feels confident about everything. Feeling awkward about dancing and joining in anyway fits well with healthy self-esteem.'
          },
          { id: 'c', text: 'Vince can have healthy self-esteem and still feel insecure about one thing. Feeling unsure and joining in anyway is part of it.', correct: true },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        explanation:
          'Healthy self-esteem doesn’t mean feeling sure about everything. Vince feels awkward about dancing, joins in anyway and can laugh at himself, which shows a kind, steady way of handling a doubt.'
      }
    ],

    completion: {
      rule: 'Every concept has an independent transfer attempt. A concept counts as mastered only with an accurate first attempt in a new situation (Demonstrated transfer).',
      masteredStatus: 'transfer'
    },

    references: [
      {
        type: 'educational',
        org: 'American Psychological Association (APA)',
        title: 'Health advisory on social media use in adolescence (2023)',
        url: 'https://www.apa.org/topics/social-media-internet/health-advisory-adolescent-social-media-use',
        usedFor: 'Social media is not inherently good or bad for young people; comparison around appearance-related content online is linked with poorer body image (What feeds show).'
      },
      {
        type: 'educational',
        org: 'U.S. Surgeon General (U.S. Department of Health and Human Services)',
        title: 'Social Media and Youth Mental Health: The U.S. Surgeon General’s Advisory (2023)',
        url: 'https://www.hhs.gov/surgeongeneral/reports-and-publications/youth-mental-health/social-media/index.html',
        usedFor: 'Possible benefits and risks of social media for young people, including links with social comparison, body image and self-esteem.'
      },
      {
        type: 'academic',
        citation: 'Festinger, L. (1954). A theory of social comparison processes. Human Relations, 7(2), 117–140.',
        url: 'https://doi.org/10.1177/001872675400700202',
        usedFor: 'Comparing ourselves with others is a natural way people evaluate themselves (What feeds show).'
      },
      {
        type: 'academic',
        citation: 'Vogel, E. A., Rose, J. P., Roberts, L. R., & Eckles, K. (2014). Social comparison, social media, and self-esteem. Psychology of Popular Media Culture, 3(4), 206–222.',
        url: 'https://doi.org/10.1037/ppm0000047',
        usedFor: 'Upward comparisons on social media are linked with lower self-esteem, at least in the short term.'
      },
      {
        type: 'academic',
        citation: 'Crocker, J., & Wolfe, C. T. (2001). Contingencies of self-worth. Psychological Review, 108(3), 593–623.',
        url: 'https://doi.org/10.1037/0033-295X.108.3.593',
        usedFor: 'When self-worth is staked on one area, self-esteem rises and falls with successes and failures there (Worth has many parts).'
      },
      {
        type: 'academic',
        citation: 'Heatherton, T. F., & Polivy, J. (1991). Development and validation of a scale for measuring state self-esteem. Journal of Personality and Social Psychology, 60(6), 895–910.',
        url: 'https://doi.org/10.1037/0022-3514.60.6.895',
        usedFor: 'Self-esteem can change in the short term in response to events (Confident and still unsure).'
      },
      {
        type: 'academic',
        citation: 'Neff, K. D. (2003). Self-compassion: An alternative conceptualization of a healthy attitude toward oneself. Self and Identity, 2(2), 85–101.',
        url: 'https://doi.org/10.1080/15298860309032',
        usedFor: 'Self-kindness and remembering that everyone struggles as a healthy way to respond to doubts and setbacks.'
      }
    ]
  });
})((globalThis.ML = globalThis.ML || {}));
