/*
 * Module 05: Relationships & Social Belonging
 *
 * Full learning content for the MindLens learning engine. Everything a student sees in
 * this module comes from this file; the engine supplies the logic.
 *
 * Answer mapping keys (one per option):
 *   correct: true          accurate understanding of the question's concept
 *   misconception: 'M05-A' evidence of a catalogued misconception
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
    id: 'relationships',
    version: '0.1.0',
    reviewStatus: 'draft',
    reviewNote:
      'Draft prototype content. It needs literature verification and review by qualified mental health educators before it is used with young people.',
    settings: { maxFollowUps: 3, maxSupportRounds: 2, exitLevel: 2 },

    objectives: [
      'Explain what belonging is, and why it doesn’t require agreeing with everyone in a group.',
      'Tell the difference between being alone, having few friends and feeling lonely.',
      'Describe what personal boundaries are, and how saying them clearly and kindly can support relationships.',
      'Recognize when it may help to involve a trusted adult, such as when someone is left out on purpose or loneliness doesn’t lift.',
      'Apply these ideas to situations you haven’t seen before.'
    ],

    // ------------------------------------------------------------------ concepts
    concepts: [
      {
        id: 'C05-1',
        title: 'Belonging without agreeing',
        misconception: 'M05-A',
        prerequisites: [],
        summary:
          'Belonging means feeling accepted, valued and cared about as you are. People in close groups often disagree, like different things and sometimes say no. In healthy groups, there’s room for those differences.'
      },
      {
        id: 'C05-2',
        title: 'Lonely in a crowd',
        misconception: 'M05-B',
        prerequisites: ['C05-1'],
        summary:
          'Loneliness is about how connected someone feels, not how many friends they have. Someone with lots of friends can feel lonely, and someone with a few close friends may not. Loneliness is common and often passes. If it lasts or gets in the way of daily life, talking to a trusted adult can help.'
      },
      {
        id: 'C05-3',
        title: 'Boundaries and closeness',
        misconception: 'M05-C',
        prerequisites: ['C05-1'],
        summary:
          'A boundary is a limit about what you’re okay with, like how your time, things or privacy are treated. Said clearly and kindly, boundaries often help relationships, because people know where they stand. Someone may feel surprised or disappointed at first, but that doesn’t mean the relationship is damaged.'
      }
    ],

    misconceptions: [
      {
        id: 'M05-A',
        concept: 'C05-1',
        statement: 'Belonging requires agreeing with everyone in a group.',
        note: 'Also covers the related ideas that disagreeing, having different interests or not joining in costs someone their place in a group. Peer pressure items sit here.'
      },
      {
        id: 'M05-B',
        concept: 'C05-2',
        statement: 'Having many friends guarantees that someone will not feel lonely.',
        note: 'Also covers the mirror idea that having few friends or spending time alone means someone must be lonely. Both treat loneliness as a matter of numbers rather than felt connection.'
      },
      {
        id: 'M05-C',
        concept: 'C05-3',
        statement: 'Setting personal boundaries necessarily damages relationships.',
        note: 'The opposite extreme, treating a boundary as cutting someone off, is handled as an inaccurate idea in feedback, not as this misconception.'
      }
    ],

    // ------------------------------------------------------------------ check-in
    preAssessment: [
      {
        id: 'R-PRE-1',
        concept: 'C05-1',
        scenario: {
          characters: [{ name: 'Gia' }],
          text: 'Gia’s friend group is planning a movie night. Everyone wants to watch a horror movie. Gia doesn’t like horror movies, and she isn’t sure whether to say so.'
        },
        prompt: 'What’s the most reasonable way to think about Gia’s situation?',
        options: [
          { id: 'A', text: 'If Gia doesn’t go along with the group, it shows she doesn’t really belong in it.', misconception: 'M05-A' },
          { id: 'B', text: 'Telling her friends she’d rather not watch horror would hurt the friendships, so she should keep quiet.', misconception: 'M05-C' },
          { id: 'C', text: 'Friends can like different things. Gia could say what she’d prefer, and that wouldn’t make her any less part of the group.', correct: true },
          { id: 'D', text: 'I have a different interpretation.', clarify: true },
          { id: 'E', text: 'I’m not sure.', unsure: true }
        ],
        clarify: {
          prompt: 'Which of these statements are closest to your understanding?',
          statements: [
            { id: 's1', text: 'To fit in with a group, you need to go along with what most of them want.', misconception: 'M05-A' },
            { id: 's2', text: 'Telling friends what you’re not comfortable with usually pushes them away.', misconception: 'M05-C' },
            { id: 's3', text: 'People can disagree with their friends and still belong.', correct: true, concept: 'C05-1' },
            { id: 's4', text: 'Saying kindly what you’d prefer is a normal part of friendship.', correct: true, concept: 'C05-3' },
            { id: 'none', text: 'None of these', none: true }
          ]
        }
      },
      {
        id: 'R-PRE-2',
        concept: 'C05-2',
        scenario: {
          compare: [
            {
              name: 'Darius',
              text: 'Darius has lots of friends at school and online, and he’s invited to almost everything. But he says nobody really knows what’s going on with him, and lately he feels lonely.'
            },
            {
              name: 'Iris',
              text: 'Iris has two close friends she can talk to about anything. She spends a lot of her free time drawing on her own, and she says she’s happy with her friendships.'
            }
          ],
          intro: 'Darius and Iris are in the same grade.'
        },
        prompt: 'How can we make sense of how each of them feels?',
        options: [
          { id: 'A', text: 'Darius can’t really be lonely. He has far too many friends for that.', misconception: 'M05-B' },
          { id: 'B', text: 'Loneliness depends on how connected someone feels, not just on how many friends they have.', correct: true },
          { id: 'C', text: 'Iris must be the lonely one, since she has fewer friends and spends lots of time alone.', misconception: 'M05-B' },
          { id: 'D', text: 'I have a different interpretation.', clarify: true },
          { id: 'E', text: 'I’m not sure.', unsure: true }
        ],
        clarify: {
          prompt: 'Which of these statements are closest to your understanding?',
          statements: [
            { id: 's1', text: 'The more friends someone has, the less lonely they’ll feel.', misconception: 'M05-B' },
            { id: 's2', text: 'Spending a lot of time alone means someone is lonely.', misconception: 'M05-B' },
            { id: 's3', text: 'Someone can feel lonely even when they’re surrounded by people.', correct: true, concept: 'C05-2' },
            { id: 's4', text: 'A few close friends can be enough for someone to feel connected.', correct: true, concept: 'C05-2' },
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
        id: 'R-FU-1A',
        concept: 'C05-1',
        scenario: {
          characters: [{ name: 'Reza' }],
          text: 'Reza’s soccer team is choosing new team shirts. Most players want bright orange. Reza says he likes the blue design better. A teammate grins and says, “Fair enough,” and they move on to the vote.'
        },
        prompt: 'Does Reza need to agree with his team to belong?',
        options: [
          { id: 'a', text: 'Yes. Disagreeing, even about shirts, shows he isn’t really part of the team.', misconception: 'M05-A' },
          { id: 'b', text: 'No. Teammates can have different opinions, and his team still treats him as one of them.', correct: true },
          { id: 'c', text: 'Yes. A real team member keeps his opinions to himself.', misconception: 'M05-A' },
          { id: 'd', text: 'I see it differently.', clarify: true },
          { id: 'e', text: 'I’m not sure.', unsure: true }
        ]
      },
      {
        id: 'R-FU-1B',
        concept: 'C05-1',
        scenario: {
          characters: [{ name: 'Tia' }],
          text: 'Tia’s friends have all started playing the same online game and talk about it at lunch. Tia tried it and didn’t enjoy it. She’d rather spend her free time practicing with the school band, but she worries she’ll be left out of the lunch conversations.'
        },
        prompt: 'What’s the most reasonable way to think about Tia’s choice?',
        options: [
          { id: 'a', text: 'She should keep playing the game anyway. You can’t belong to a group unless you share its interests.', misconception: 'M05-A' },
          { id: 'b', text: 'Friends don’t need to share every interest. Tia can still be part of the group, and they can still enjoy other things together.', correct: true },
          { id: 'c', text: 'If she doesn’t like the game, she doesn’t really fit with these friends and should find new ones.', misconception: 'M05-A' },
          { id: 'd', text: 'I see it differently.', clarify: true },
          { id: 'e', text: 'I’m not sure.', unsure: true }
        ]
      },
      {
        id: 'R-FU-2A',
        concept: 'C05-2',
        scenario: {
          characters: [{ name: 'Wes' }],
          text: 'Wes is on the basketball team, is in a big group chat and sits with a crowd at lunch. Lately he’s been feeling lonely, because the conversations are always jokes and nobody asks how he’s really doing.'
        },
        prompt: 'What’s the most reasonable way to understand how Wes feels?',
        options: [
          { id: 'a', text: 'Wes can’t be lonely. He’s around people all day.', misconception: 'M05-B' },
          { id: 'b', text: 'Loneliness is about how connected someone feels. Wes may want closer conversations than he’s getting, even with lots of people around.', correct: true },
          { id: 'c', text: 'Wes just needs to add more friends, and the loneliness will go away.', misconception: 'M05-B' },
          { id: 'd', text: 'I see it differently.', clarify: true },
          { id: 'e', text: 'I’m not sure.', unsure: true }
        ]
      },
      {
        id: 'R-FU-2B',
        concept: 'C05-2',
        scenario: {
          compare: [
            {
              name: 'Nora',
              text: 'Nora felt lonely for a few days after her best friend moved to a different class. She started eating lunch with some new people, and the feeling eased.'
            },
            {
              name: 'Hugo',
              text: 'Hugo moved to a new town months ago. He talks to classmates every day, but he still feels lonely most of the time, and it’s making it hard to enjoy things he used to like.'
            }
          ]
        },
        prompt: 'Which statement is most accurate?',
        options: [
          { id: 'a', text: 'Hugo talks to classmates every day, so he can’t really be lonely.', misconception: 'M05-B' },
          { id: 'b', text: 'Neither of them needs to do anything. Loneliness always goes away on its own.', inaccurate: true },
          {
            id: 'c',
            text: 'Loneliness is common and often passes, like Nora’s did. Hugo’s has lasted much longer and is affecting his daily life, so it could help him to talk to a trusted adult.',
            correct: true
          },
          { id: 'd', text: 'I see it differently.', clarify: true },
          { id: 'e', text: 'I’m not sure.', unsure: true }
        ]
      },
      {
        id: 'R-FU-3A',
        concept: 'C05-3',
        scenario: {
          characters: [{ name: 'Kat' }],
          text: 'Kat’s friend often borrows her class notes and returns them late. Kat tells him, “I’m happy to share, but I need them back the next day so I can study.” Her friend says sorry and starts bringing them back on time.'
        },
        prompt: 'What does this situation suggest about setting boundaries?',
        options: [
          { id: 'a', text: 'Kat took a big risk. Setting a limit like that usually damages a friendship.', misconception: 'M05-C' },
          { id: 'b', text: 'A clear, kind limit can help a friendship, because both people know what to expect.', correct: true },
          { id: 'c', text: 'Kat should have kept quiet. Good friends never need to ask each other for anything.', misconception: 'M05-C' },
          { id: 'd', text: 'I see it differently.', clarify: true },
          { id: 'e', text: 'I’m not sure.', unsure: true }
        ]
      },
      {
        id: 'R-FU-3B',
        concept: 'C05-3',
        scenario: {
          characters: [{ name: 'Ella' }],
          text: 'Ella’s older brother often walks into her room without knocking. Ella wants to ask him to knock first, but she worries he’ll be annoyed and they won’t get along anymore.'
        },
        prompt: 'What’s the most reasonable way to think about Ella’s worry?',
        options: [
          { id: 'a', text: 'She’s right to worry. Asking family for privacy will hurt their relationship.', misconception: 'M05-C' },
          {
            id: 'b',
            text: 'Her brother might be surprised at first, but asking calmly for something she needs is unlikely to ruin their relationship, and it may help them get along.',
            correct: true
          },
          { id: 'c', text: 'If she asks him to knock, she should stop talking to him until he gets it right.', inaccurate: true },
          { id: 'd', text: 'I see it differently.', clarify: true },
          { id: 'e', text: 'I’m not sure.', unsure: true }
        ]
      }
    ],

    // Clarifying statements used when a student picks "I see it differently" on a follow-up.
    conceptClarify: {
      'C05-1': {
        prompt: 'Which of these statements are closest to what you think?',
        statements: [
          { id: 's1', text: 'Being part of a group means going along with what most people in it want.', misconception: 'M05-A' },
          { id: 's2', text: 'Disagreeing with friends puts your place in the group at risk.', misconception: 'M05-A' },
          { id: 's3', text: 'People in a close group can have different opinions and interests.', correct: true, concept: 'C05-1' },
          { id: 's4', text: 'Belonging is about feeling accepted and valued as you are.', correct: true, concept: 'C05-1' },
          { id: 'none', text: 'None of these', none: true }
        ]
      },
      'C05-2': {
        prompt: 'Which of these statements are closest to what you think?',
        statements: [
          { id: 's1', text: 'If someone has lots of friends, they won’t feel lonely.', misconception: 'M05-B' },
          { id: 's2', text: 'People who spend a lot of time alone must be lonely.', misconception: 'M05-B' },
          { id: 's3', text: 'Loneliness is about how connected someone feels, not how many people are around.', correct: true, concept: 'C05-2' },
          { id: 's4', text: 'If loneliness lasts and gets in the way of daily life, talking to a trusted adult can help.', correct: true, concept: 'C05-2' },
          { id: 'none', text: 'None of these', none: true }
        ]
      },
      'C05-3': {
        prompt: 'Which of these statements are closest to what you think?',
        statements: [
          { id: 's1', text: 'Telling someone your limits usually harms the relationship.', misconception: 'M05-C' },
          { id: 's2', text: 'Good friends and family shouldn’t need boundaries with each other.', misconception: 'M05-C' },
          { id: 's3', text: 'A boundary said clearly and kindly can help people understand each other.', correct: true, concept: 'C05-3' },
          { id: 's4', text: 'Someone feeling disappointed at first doesn’t mean the relationship is damaged.', correct: true, concept: 'C05-3' },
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
      'C05-1': {
        challenge: {
          id: 'R-CH-1',
          intro: 'Before we explain anything, look at these two friend groups and think about what’s going on.',
          scenario: {
            compare: [
              {
                name: 'Paz',
                text: 'In Paz’s group, people often disagree about music, games and weekend plans. They joke around, then decide together. Paz feels comfortable being herself.'
              },
              {
                name: 'Ollie',
                text: 'In Ollie’s group, everyone goes along with whatever one friend wants. Ollie never says what he really thinks, because he worries he’ll be pushed out.'
              }
            ]
          },
          prompt: 'Which of them seems to have the stronger sense of belonging, and why?',
          options: [
            {
              id: 'a',
              text: 'Ollie, because his group always agrees, so it must be close.',
              bridge:
                'It’s easy to think a group that always agrees must be close. But Ollie hides what he thinks because he’s worried. Let’s look at what belonging really involves.'
            },
            {
              id: 'b',
              text: 'Paz, because she can disagree and still feel accepted.',
              bridge: 'You noticed something important: feeling safe to be yourself is a big part of belonging. Let’s look at what else is involved.'
            },
            {
              id: 'c',
              text: 'They belong equally. Being in a group is what counts.',
              bridge:
                'Both of them are in a group, that’s true. But being in a group and feeling you belong aren’t always the same thing. Let’s look at the difference.'
            },
            { id: 'd', text: 'I’m not sure yet.', bridge: 'That’s a fair place to start. Let’s look at what belonging means, and what it doesn’t need.' }
          ]
        },
        cards: [
          {
            id: 'what-is-belonging',
            title: 'What is belonging?',
            body: 'Belonging is the feeling of being accepted, valued and cared about by the people around you, like friends, family, a team or a class.',
            points: [
              'Others are glad you’re there.',
              'You can be yourself without hiding what you think or like.',
              'You know people will still care about you after a disagreement.'
            ],
            aside:
              'Psychologists describe the need to belong as one of the most basic human needs. Students who feel cared about at school also tend to do better in their health and their learning.'
          },
          {
            id: 'ingredients',
            core: true,
            kind: 'factors',
            title: 'What belonging does and doesn’t need',
            body: 'Belonging is built from a few things. Agreeing on everything isn’t one of them.',
            factors: [
              { label: 'Acceptance', text: 'People are welcomed as they are, including their opinions and interests.' },
              { label: 'Care', text: 'People notice how each other are doing, and they care.' },
              { label: 'Trust', text: 'People can disagree, make mistakes or say no, and the friendship carries on.' },
              { label: 'Time together', text: 'Spending time together and sharing some things, but not everything, builds connection.' },
              { label: 'Room for differences', text: 'Different tastes and opinions are normal in any group. Healthy groups make room for them.' }
            ]
          },
          {
            id: 'paz-ollie',
            kind: 'compare-table',
            title: 'Paz and Ollie, side by side',
            columns: ['Paz', 'Ollie'],
            rows: [
              { label: 'Can they disagree?', values: ['Yes, often', 'Not really'] },
              { label: 'Can they be themselves?', values: ['Yes', 'Hides what he thinks'] },
              { label: 'How they feel', values: ['Comfortable and accepted', 'Worried about being pushed out'] }
            ],
            takeaway: 'Ollie’s group agrees more, but Paz has the stronger sense of belonging. Being accepted as you are matters more than agreeing.'
          },
          {
            id: 'reframe',
            core: true,
            kind: 'reframe',
            title: 'Rethinking a common idea',
            common: 'Belonging requires agreeing with everyone in a group.',
            better:
              'Belonging means feeling accepted and cared about as you are. People in close groups often have different opinions and interests, and they can disagree respectfully without losing their place.',
            also:
              'Wanting to fit in is natural, and it can make it tempting to go along with things. If a group only accepts someone when they agree, or pushes them to do things they’re not okay with, that’s pressure, not belonging.'
          },
          {
            id: 'summary',
            core: true,
            kind: 'summary',
            title: 'Key ideas',
            points: [
              'Belonging is about being accepted and cared about as you are.',
              'Friends and groups can disagree and still be close.',
              'Going along with something just to fit in isn’t the same as belonging.'
            ],
            extra: {
              title: 'Ways people disagree and stay connected',
              points: [
                'Saying “I see it differently” instead of “You’re wrong”',
                'Listening to the other view before giving their own',
                'Taking turns choosing, or finding an option that works for more people',
                'Letting small disagreements go'
              ],
              note: 'If a group keeps leaving someone out on purpose or being unkind, it can help to talk to a trusted adult, like a parent, teacher or school counselor.'
            }
          }
        ],
        support: [
          {
            id: 'C05-1-S1',
            kind: 'analogy',
            title: 'Think of a band',
            intro: 'Here’s a different way to picture it.',
            body: 'In a band, the drummer, the guitarist and the singer all play different parts. If everyone played the exact same note, it wouldn’t sound like much. What makes it a band is that they play together and listen to each other. A friend group works in a similar way: people can bring different ideas and tastes and still belong.',
            check: {
              question: 'What might “listening to each other” look like in a friend group?',
              answer: 'Hearing out someone’s different opinion, taking turns choosing plans and not making fun of people for liking different things.'
            }
          },
          {
            id: 'C05-1-S2',
            kind: 'walkthrough',
            title: 'One group chat, one different opinion',
            intro: 'Let’s work through a new situation together, one question at a time.',
            scenario: {
              characters: [{ name: 'Jalen' }],
              text: 'In Jalen’s group chat, everyone says the new superhero movie was amazing. Jalen thought it was boring. He writes, “Honestly, not my favorite. The music was great though.” A few friends reply with jokes, and someone asks what he’d pick for next time.'
            },
            steps: [
              { question: 'Did Jalen agree with the group?', answer: 'No. He shared a different opinion.' },
              { question: 'How did his friends respond?', answer: 'They joked around and asked what he’d choose. Nobody pushed him out.' },
              { question: 'Does Jalen still belong?', answer: 'Yes. His friends still treat him as part of the group, and they want his ideas.' }
            ],
            takeaway: 'Jalen disagreed and still belonged. In healthy groups, different opinions are part of the conversation.'
          }
        ]
      },

      'C05-2': {
        challenge: {
          id: 'R-CH-2',
          intro: 'Before we explain anything, look at these two students and think about what’s going on.',
          scenario: {
            compare: [
              {
                name: 'Sky',
                text: 'Sky has hundreds of followers and is in lots of group chats. But she says, “I’m always talking to people, and I still feel like nobody really gets me.”'
              },
              {
                name: 'Bram',
                text: 'Bram has one close friend and a cousin he talks to every week. He spends many evenings on his own building models, and he says he feels connected and content.'
              }
            ]
          },
          prompt: 'Sky is almost never alone, and Bram often is. Why might Sky be the one who feels lonely?',
          options: [
            {
              id: 'a',
              text: 'Sky can’t really be lonely with so many people around. She must be mistaken.',
              bridge:
                'It’s a really common idea that lots of friends means no loneliness. But Sky’s feelings are real. Let’s look at what loneliness actually is.'
            },
            {
              id: 'b',
              text: 'Sky’s conversations may not feel close, and loneliness is about how connected someone feels, not how many people are around.',
              bridge: 'You looked past the numbers to how each person feels. That’s the key idea. Let’s look at it more closely.'
            },
            {
              id: 'c',
              text: 'Bram must be lonely too. He just hasn’t noticed yet.',
              bridge:
                'Lots of people link time alone with loneliness. But Bram says he feels connected and content. Let’s look at why being alone and feeling lonely are different.'
            },
            { id: 'd', text: 'I’m not sure yet.', bridge: 'That’s a fair place to start. Let’s look at what loneliness is, and what it isn’t.' }
          ]
        },
        cards: [
          {
            id: 'what-is-loneliness',
            title: 'What is loneliness?',
            body: 'Loneliness is the painful feeling that your relationships don’t match what you want or need. It’s about how connected you feel, not how many people are around you.',
            points: [
              'Being alone is about how much time you spend with other people.',
              'Feeling lonely is about how close and understood you feel.',
              'You can be alone without feeling lonely, and feel lonely without being alone.'
            ],
            aside: 'Loneliness is very common, and most people feel it at some point. Recent estimates suggest it’s most common among teens and young people.'
          },
          {
            id: 'connection',
            core: true,
            kind: 'factors',
            title: 'What shapes feeling connected',
            body: 'Whether someone feels lonely depends on more than the number of friends they have. Things like these matter too:',
            factors: [
              { label: 'Closeness', text: 'Having at least one person you can be yourself with and talk to about things that matter.' },
              { label: 'Feeling understood', text: 'Feeling that others know what’s really going on with you, not just the fun parts.' },
              {
                label: 'What someone wants',
                text: 'Some people feel connected with one or two close friends. Others want a bigger circle. Loneliness happens when what someone has doesn’t match what they want.'
              },
              { label: 'Changes', text: 'Moving, changing classes or a friend drifting away can bring on loneliness for a while, even for people with lots of friends.' },
              { label: 'Kind of contact', text: 'Busy schedules, or conversations that stay on the surface, can leave people feeling disconnected even when they’re around others.' }
            ]
          },
          {
            id: 'sky-bram',
            kind: 'compare-table',
            title: 'Sky and Bram, side by side',
            columns: ['Sky', 'Bram'],
            rows: [
              { label: 'How many friends?', values: ['Lots, online and at school', 'One close friend and a cousin'] },
              { label: 'Time alone', values: ['Not much', 'Many evenings'] },
              { label: 'Feels understood?', values: ['Not really', 'Yes'] },
              { label: 'How they feel', values: ['Lonely', 'Connected and content'] }
            ],
            takeaway: 'The number of friends and the time spent alone don’t tell us who feels lonely. How close and understood someone feels tells us much more.'
          },
          {
            id: 'reframe',
            core: true,
            kind: 'reframe',
            title: 'Rethinking a common idea',
            common: 'Having many friends guarantees that someone won’t feel lonely.',
            better:
              'Loneliness is about how connected someone feels, not how many friends they have. Someone with lots of friends can feel lonely, and someone with a few close friends may feel very connected.',
            also: 'The mirror idea isn’t accurate either: spending time alone or having a small group of friends doesn’t mean someone is lonely.'
          },
          {
            id: 'summary',
            core: true,
            kind: 'summary',
            title: 'Key ideas',
            points: [
              'Being alone and feeling lonely are different things.',
              'Loneliness is about how close and understood someone feels, not about numbers.',
              'Loneliness is common, and it often passes as people reconnect.'
            ],
            extra: {
              title: 'When talking to someone could help',
              points: [
                'Feeling lonely lasts for weeks rather than days',
                'It gets in the way of school, sleep or things someone usually enjoys',
                'It feels hard to reach out to anyone'
              ],
              note: 'A trusted adult, like a parent, teacher or school counselor, is a good place to start. The Support and resources page lists more options.'
            }
          }
        ],
        support: [
          {
            id: 'C05-2-S1',
            kind: 'analogy',
            title: 'Lots of contacts, weak signal',
            intro: 'Here’s a different way to picture it.',
            body: 'A phone can have hundreds of contacts saved and still have a weak signal, so calls keep cutting out. Friendships can be like that. Someone can know lots of people, but if none of the conversations feel close, the connection feels weak. One strong connection, like a friend who really listens, can matter more than many weak ones.',
            check: {
              question: 'What might a “strong signal” look like in a friendship?',
              answer: 'A conversation where someone asks how you’re really doing, and listens to the answer.'
            }
          },
          {
            id: 'C05-2-S2',
            kind: 'timeline',
            title: 'A feeling that passes, or one that stays?',
            intro: 'Compare these two timelines.',
            timelines: [
              {
                label: 'Loneliness that passes',
                steps: ['Best friend joins a different club', 'Feels lonely at lunch for a week', 'Starts chatting with someone new', 'Feels connected again']
              },
              {
                label: 'Loneliness that stays',
                steps: ['Moves to a new school', 'Feels lonely for weeks', 'Still feels lonely months later', 'Stops enjoying things they used to like']
              }
            ],
            takeaway: 'Loneliness often passes as people reconnect. When it lasts or gets in the way of daily life, that’s a good reason to talk to a trusted adult.'
          }
        ]
      },

      'C05-3': {
        challenge: {
          id: 'R-CH-3',
          intro: 'Before we explain anything, think about what each of these students plans to do.',
          scenario: {
            characters: [
              { name: 'Alma', quote: true, detail: 'If I tell her I need to sleep, she’ll think I don’t care about her. I’ll just keep answering.' },
              { name: 'Finn', quote: true, detail: 'I’m just going to block him. Problem solved.' },
              { name: 'Callie', quote: true, detail: 'I’ll tell her I love chatting, but my phone goes off at ten on school nights. We can catch up at lunch.' }
            ],
            text: 'Alma, Finn and Callie each have a friend who keeps messaging them late on school nights, and all three are losing sleep. Select each student to hear what they’re thinking.'
          },
          prompt: 'Whose plan is most likely to protect both their sleep and their friendship?',
          options: [
            {
              id: 'a',
              text: 'Alma’s. Saying nothing keeps the friendship safe.',
              bridge:
                'Staying quiet can feel safer. But Alma is still losing sleep, and frustration can build up over time. Let’s look at why saying something kindly often works better.'
            },
            {
              id: 'b',
              text: 'Callie’s. She says what she needs and still shows she cares.',
              bridge: 'You spotted the key idea: a boundary can protect what someone needs and the relationship too. Let’s look at how that works.'
            },
            {
              id: 'c',
              text: 'Finn’s. Cutting his friend off is the only way to fix it.',
              bridge:
                'Finn’s plan would stop the late messages, but as a first step with a friend, it would probably hurt the friendship more than it needs to. A boundary is different from a wall. Let’s look at the difference.'
            },
            { id: 'd', text: 'I’m not sure yet.', bridge: 'That’s a fair place to start. Let’s look at what boundaries are and how they work.' }
          ]
        },
        cards: [
          {
            id: 'what-is-a-boundary',
            title: 'What is a boundary?',
            body: 'A personal boundary is a limit about what you’re okay with. It lets other people know how you’d like to be treated.',
            points: [
              'Time: “I can’t talk after ten on school nights.”',
              'Belongings: “Please ask before you borrow my things.”',
              'Privacy: “Please don’t share my messages with other people.”',
              'Online: “Please ask me before you post photos of me.”'
            ],
            aside: 'Everyone has boundaries, and they can differ from person to person. Respecting other people’s boundaries matters too.'
          },
          {
            id: 'how-to',
            core: true,
            kind: 'factors',
            title: 'What helps a boundary work',
            body: 'How a boundary is said can make a big difference to how it’s heard.',
            factors: [
              { label: 'Be clear', text: 'Say what you need in simple words, so the other person doesn’t have to guess.' },
              { label: 'Be kind', text: 'You can show you care about the person while saying no to the thing.' },
              { label: 'Talk about yourself', text: '“I need some quiet time after school” is easier to hear than “You’re so annoying.”' },
              { label: 'Offer what you can', text: 'Sometimes there’s another option, like “Not tonight, but how about Saturday?”' },
              { label: 'Give it time', text: 'People may be surprised or disappointed at first. That’s normal, and it often settles.' }
            ]
          },
          {
            id: 'three-plans',
            kind: 'compare-table',
            title: 'Alma, Callie and Finn, side by side',
            columns: ['Alma', 'Callie', 'Finn'],
            rows: [
              { label: 'What they do', values: ['Says nothing and keeps answering', 'Says what she needs, kindly', 'Blocks his friend'] },
              { label: 'Their sleep', values: ['Still losing sleep', 'Protected', 'Protected'] },
              { label: 'The friendship', values: ['Frustration may build up', 'Likely to carry on', 'Likely to be hurt'] }
            ],
            takeaway: 'Only Callie’s plan protects both her sleep and the friendship. A boundary isn’t silence and it isn’t a wall: it says what you need and keeps the friendship open. Blocking someone can be the right step when they’re unkind or make you feel unsafe, and telling a trusted adult helps then too. Finn’s friend is just messaging late, so talking first fits better.'
          },
          {
            id: 'reframe',
            core: true,
            kind: 'reframe',
            title: 'Rethinking a common idea',
            common: 'Setting personal boundaries necessarily damages relationships.',
            better:
              'Boundaries said clearly and kindly often help relationships. People know where they stand, and frustration is less likely to build up. Someone might feel surprised or disappointed at first, but that doesn’t mean the relationship is damaged.',
            also:
              'Boundaries don’t guarantee that everything goes smoothly, and they aren’t the same as shutting people out. If someone keeps ignoring a boundary, especially about how they treat you, it can help to talk to a trusted adult.'
          },
          {
            id: 'summary',
            core: true,
            kind: 'summary',
            title: 'Key ideas',
            points: [
              'A boundary is a limit about what you’re okay with.',
              'Said clearly and kindly, boundaries often help relationships.',
              'Respecting other people’s boundaries matters as much as setting your own.'
            ],
            extra: {
              title: 'Words people use to set boundaries',
              points: [
                '“I’d rather not, but thanks for asking.”',
                '“I need some time to myself right now. Can we talk later?”',
                '“Please ask me before you post that.”',
                '“I’m not comfortable with that.”'
              ],
              note: 'What works best can be different with friends, with family and online.'
            }
          }
        ],
        support: [
          {
            id: 'C05-3-S1',
            kind: 'analogy',
            title: 'A fence with a gate',
            intro: 'Here’s a different way to picture it.',
            body: 'A fence around a garden doesn’t mean “stay away forever.” It shows where the garden is, and the gate lets people in when it works for everyone. Boundaries are similar: they show what you’re okay with, while keeping the way open to the people you care about. A wall with no gate is something different, and that’s not what a boundary is.',
            check: {
              question: 'What could a “gate” look like when someone sets a boundary?',
              answer: 'Offering another option, like “Not tonight, but I’d love to hang out on Saturday.”'
            }
          },
          {
            id: 'C05-3-S2',
            kind: 'walkthrough',
            title: 'Ask before you post',
            intro: 'Let’s work through a new situation together, one question at a time.',
            scenario: {
              characters: [{ name: 'Yasmin' }],
              text: 'Yasmin’s friend often posts photos of her online without asking. Yasmin tells her, “I love hanging out with you, but please ask me before you post photos of me.” Her friend looks a bit surprised, then says, “Oh, okay, sorry. I didn’t know it bothered you.”'
            },
            steps: [
              { question: 'What was Yasmin’s boundary?', answer: 'She asked her friend to check with her before posting photos of her.' },
              { question: 'How did she say it?', answer: 'Clearly and kindly. She also said she likes spending time with her friend.' },
              { question: 'How did her friend react?', answer: 'Surprised at first, then understanding.' },
              { question: 'What happened to the friendship?', answer: 'It carried on, and now her friend knows what Yasmin is comfortable with.' }
            ],
            takeaway: 'A moment of surprise isn’t damage. Yasmin’s boundary helped her friend understand her better.'
          }
        ]
      }
    },

    // ------------------------------------------------------------------ practice
    // level 1 = high support (explicit hints), 2 = moderate (one hint), 3 = low support
    // (complex situation, no hints). Hints are only shown up to the level's allowance.
    practice: [
      // C05-1 Belonging without agreeing
      {
        id: 'R-P1-1',
        concept: 'C05-1',
        level: 1,
        type: 'multi',
        scenario: {
          characters: [{ name: 'Val' }],
          text: 'The art club is choosing a theme for the school mural. Most members want an ocean scene. Val suggests a city skyline instead.'
        },
        prompt: 'Which of these are signs that Val still belongs in the club?',
        options: [
          { id: 'a', text: 'The club listens to Val’s idea before they vote.', correct: true },
          { id: 'b', text: 'After the vote goes to the ocean scene, Val still paints with everyone, and they keep asking for her ideas.', correct: true },
          { id: 'c', text: 'A friend tells her, “I like that you always come up with different ideas.”', correct: true },
          {
            id: 'd',
            text: 'Val will only belong once she agrees that the ocean scene is best.',
            misconception: 'M05-A',
            feedback: 'Val doesn’t have to agree to belong. Her idea was heard, she’s still part of the work and her friends value her ideas. That’s what belonging looks like.'
          }
        ],
        hints: ['Look for signs that Val is listened to, included and valued.', 'Does Val need to like the same theme to be part of the club?'],
        scaffold: 'For each option, ask: does this show Val being accepted and included, or does it say she has to agree first?',
        partialFeedback: 'You’re on the right track. There’s more than one sign that Val belongs.',
        explanation:
          'Val’s idea is heard, she’s still part of the work and her friends value her different ideas. Those are signs of belonging. Agreeing on the theme isn’t required.'
      },
      {
        id: 'R-P1-2',
        concept: 'C05-1',
        level: 2,
        type: 'match',
        prompt: 'Match each situation with the description that fits it best.',
        items: [
          { id: 'i1', text: 'Friends argue about which songs to add to a road-trip playlist, then each picks a few.', answer: 't1' },
          { id: 'i2', text: 'A group only talks to someone when they agree with everything the group says.', answer: 't2' },
          { id: 'i3', text: 'A teammate keeps a good idea to herself because she’s afraid of being left out.', answer: 't3' }
        ],
        targets: [
          { id: 't1', label: 'A disagreement where everyone still belongs' },
          { id: 't2', label: 'Pressure to agree in order to be accepted' },
          { id: 't3', label: 'Hiding a view to try to fit in' }
        ],
        hints: ['For each situation, think about whether people can be themselves in the group.'],
        scaffold: 'In each situation, ask: is the disagreement out in the open, is agreement being demanded, or is someone hiding what they think?',
        partialFeedback: 'Some of your matches fit. Look again at who is able to share what they think.',
        explanation:
          'Disagreeing openly and sorting it out is part of normal group life. Being accepted only when you agree is pressure, not belonging. Hiding a view to fit in often comes from worrying that disagreeing will cost someone their place.'
      },
      {
        id: 'R-P1-3',
        concept: 'C05-1',
        level: 2,
        scenario: {
          characters: [{ name: 'Zeke' }],
          text: 'Zeke’s friends are all trying out for the basketball team. Zeke would rather join the drama club, but he worries his friends will think he doesn’t fit with them anymore.'
        },
        prompt: 'What’s the most reasonable way to think about this?',
        options: [
          { id: 'a', text: 'Friends can have different interests. Zeke can join the drama club and still be part of the group.', correct: true },
          {
            id: 'b',
            text: 'To stay in the group, Zeke should try out for basketball too.',
            misconception: 'M05-A',
            feedback: 'Belonging doesn’t depend on doing the same activities. Close friends often have different hobbies and still spend time together and care about each other.'
          },
          {
            id: 'c',
            text: 'If Zeke picks drama, his friends are bound to drop him.',
            misconception: 'M05-A',
            feedback: 'There’s no sign of that here. Different interests are normal in a friend group, and they don’t have to cost someone their place.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        hints: ['Do friends need to do all the same things to stay close?'],
        scaffold: 'Think about what holds a friend group together: is it doing exactly the same activities, or caring about each other?',
        explanation:
          'Friendships are built on care, trust and time together, not on having identical interests. Zeke can follow his own interest and still belong with his friends.'
      },
      {
        id: 'R-P1-4',
        concept: 'C05-1',
        level: 3,
        scenario: {
          characters: [{ name: 'Uri' }],
          text: 'In a group chat, some of Uri’s friends start posting jokes about a classmate’s clothes. Others reply with laughing emojis. Uri thinks the jokes are unkind, but he worries that if he doesn’t join in, the group will turn on him.'
        },
        prompt: 'What’s the most accurate way to think about Uri’s situation?',
        options: [
          {
            id: 'a',
            text: 'Uri doesn’t have to join in to belong. He can stay out of it, and if the comments keep coming, telling a trusted adult, like a teacher or parent, is a good step.',
            correct: true
          },
          {
            id: 'b',
            text: 'To keep his place in the group, Uri needs to go along with the jokes.',
            misconception: 'M05-A',
            feedback: 'Belonging shouldn’t depend on joining in with something that feels wrong. Going along just to avoid being left out is peer pressure. Uri can stay out of it, and a trusted adult can help if it continues.'
          },
          {
            id: 'c',
            text: 'It’s up to Uri to stop the whole group by himself.',
            inaccurate: true,
            feedback: 'Uri doesn’t have to handle this alone. Not joining in matters, and when unkind comments keep going, adults like teachers or parents can help.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        scaffold: 'Think about two questions: does Uri have to go along with the group to belong, and who could help if the comments keep going?',
        explanation:
          'Belonging shouldn’t depend on joining in with unkind comments, so Uri can stay out of it. Unkind comments that keep coming are a reason to involve a trusted adult. It isn’t something Uri should have to fix alone.'
      },

      // C05-2 Lonely in a crowd
      {
        id: 'R-P2-1',
        concept: 'C05-2',
        level: 1,
        type: 'multi',
        prompt: 'Which of these could help explain why someone with lots of friends might still feel lonely?',
        options: [
          { id: 'a', text: 'Their conversations rarely go beyond jokes and small talk.', correct: true },
          { id: 'b', text: 'They don’t feel that anyone really understands them.', correct: true },
          { id: 'c', text: 'A close friend recently moved away.', correct: true },
          {
            id: 'd',
            text: 'Nothing. Someone with lots of friends can’t feel lonely.',
            misconception: 'M05-B',
            feedback: 'Loneliness is about how connected someone feels, not how many friends they have. Surface-level chats, not feeling understood or losing a close friend can all leave someone lonely in a crowd.'
          }
        ],
        hints: ['Think about what makes someone feel close to others.', 'Is loneliness about numbers, or about feeling connected?'],
        scaffold: 'For each option, ask: could this make someone feel less close or understood, even with lots of people around?',
        partialFeedback: 'You found some of them. There’s more than one reason someone might feel lonely in a crowd.',
        explanation:
          'Loneliness comes from a gap between the connection someone has and the connection they want. Surface-level chats, not feeling understood and losing a close friend can all open that gap, whatever the number of friends.'
      },
      {
        id: 'R-P2-2',
        concept: 'C05-2',
        level: 2,
        type: 'match',
        prompt: 'Sort each experience: is it about being alone, or about feeling lonely?',
        items: [
          { id: 'i1', text: 'Reading on your own on a Saturday afternoon, and enjoying it', answer: 'alone', misconceptions: { lonely: 'M05-B' } },
          { id: 'i2', text: 'Sitting with a big group at lunch, but feeling like nobody notices you', answer: 'lonely' },
          { id: 'i3', text: 'Going for a walk by yourself to clear your head', answer: 'alone', misconceptions: { lonely: 'M05-B' } },
          { id: 'i4', text: 'Having hundreds of online friends, but nobody to talk to about something that matters', answer: 'lonely' }
        ],
        targets: [
          { id: 'alone', label: 'Being alone: time on your own' },
          { id: 'lonely', label: 'Feeling lonely: feeling disconnected' }
        ],
        hints: ['Being alone is about time with others. Feeling lonely is about how connected someone feels.'],
        scaffold: 'For each one, ask: is this about how much time someone spends with people, or about how connected they feel?',
        partialFeedback: 'Some of these fit. Look again at whether each one is about time on your own or about feeling disconnected.',
        explanation:
          'Time on your own can be enjoyable, and it isn’t the same as loneliness. Loneliness is the feeling of being disconnected, and it can happen in a crowd or online.'
      },
      {
        id: 'R-P2-3',
        concept: 'C05-2',
        level: 2,
        scenario: {
          characters: [{ name: 'Luis' }],
          text: 'Luis spends most lunch breaks in the library, reading comics with his one close friend. A classmate says, “You must be so lonely. You should hang out with a bigger group.” Luis says he’s happy with how things are.'
        },
        prompt: 'What’s the most accurate way to think about this?',
        options: [
          { id: 'a', text: 'Luis can feel connected with one close friend. Having fewer friends doesn’t mean someone is lonely.', correct: true },
          {
            id: 'b',
            text: 'The classmate is right. With only one friend, Luis must be lonely, even if he doesn’t realize it.',
            misconception: 'M05-B',
            feedback: 'Loneliness is a feeling of being disconnected, and Luis says he’s happy with his friendship. One close friend can be enough for someone to feel connected.'
          },
          {
            id: 'c',
            text: 'Luis should make more friends, because more friends always means less loneliness.',
            misconception: 'M05-B',
            feedback: 'More friends doesn’t automatically mean less loneliness. What matters is whether someone’s connections feel close and match what they want.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        hints: ['What does Luis say about how he feels?'],
        scaffold: 'Think about the difference between how many friends someone has and how connected they feel. What does Luis say?',
        explanation:
          'Loneliness is about how connected someone feels. Luis has a close friend and is happy with that, so there’s no sign he’s lonely, even with a small circle.'
      },
      {
        id: 'R-P2-4',
        concept: 'C05-2',
        level: 3,
        scenario: {
          characters: [{ name: 'Your friend' }],
          text: 'Your friend is popular, plays on two sports teams and is always busy. One evening, they message you: “I know I’m around people all the time, but I’ve felt really lonely for a while now. It’s been hard to enjoy anything.”'
        },
        prompt: 'What’s the most helpful and accurate response?',
        options: [
          {
            id: 'a',
            text: '“Thanks for telling me. Being around lots of people doesn’t always mean feeling close to them. Since it’s been going on for a while, it could help to talk to a trusted adult too, like a parent or school counselor.”',
            correct: true
          },
          {
            id: 'b',
            text: '“You can’t be lonely, you have so many friends!”',
            misconception: 'M05-B',
            feedback: 'This is a common reaction, but loneliness isn’t about how many people are around. Your friend’s feelings are real, and brushing them off could leave them feeling more alone.'
          },
          {
            id: 'c',
            text: '“Just keep busy and it’ll go away.”',
            inaccurate: true,
            feedback: 'Keeping busy isn’t the same as feeling connected, and your friend is already busy. Because the feeling has lasted a while and it’s hard to enjoy things, talking to a trusted adult could help.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        scaffold: 'Think about two things: whether being around lots of people means feeling connected, and what can help when a difficult feeling lasts and gets in the way of enjoying things.',
        explanation:
          'This response takes the feeling seriously, explains that loneliness can happen in a crowd, and points to a trusted adult because it has lasted and is affecting daily life. Friends can listen, but they don’t have to handle it alone.'
      },

      // C05-3 Boundaries and closeness
      {
        id: 'R-P3-1',
        concept: 'C05-3',
        level: 1,
        type: 'multi',
        prompt: 'Which of these are examples of setting a boundary clearly and kindly?',
        options: [
          { id: 'a', text: '“I’d love to help with your project, but I can’t this weekend. Could we work on it Monday?”', correct: true },
          { id: 'b', text: '“Please knock before you come into my room.”', correct: true },
          { id: 'c', text: '“I’m not comfortable with you sharing my messages. Please keep them between us.”', correct: true },
          {
            id: 'd',
            text: '“Fine, do whatever you want. I don’t care,” while feeling upset inside',
            inaccurate: true,
            feedback: 'This hides what the person really needs. The other person can’t respect a boundary they don’t know about.'
          },
          {
            id: 'e',
            text: 'Saying yes to everything, so nobody ever gets upset',
            misconception: 'M05-C',
            feedback: 'Saying yes to everything can feel safer, but it often leads to frustration later. Clear, kind boundaries usually help people understand each other.'
          }
        ],
        hints: ['A boundary says what someone is or isn’t okay with.', 'Look for words that are clear about the limit and still respectful.'],
        scaffold: 'For each option, ask two questions: does it say what the person needs, and is it said with respect?',
        partialFeedback: 'You found some of them. There’s more than one clear, kind boundary here.',
        explanation:
          'The three accurate options each name a limit clearly and respectfully, and one even offers another option. Saying “Fine, whatever” hides what someone needs, and saying yes to everything means not setting a boundary at all.'
      },
      {
        id: 'R-P3-2',
        concept: 'C05-3',
        level: 2,
        scenario: {
          characters: [{ name: 'Paz' }],
          text: 'Every lunch break, a friend asks Paz to help with math homework. Paz likes helping, but she also wants some time to relax. She says, “I can help on Tuesdays and Thursdays, but I need the other days to chill.” Her friend says, “Oh, okay, that’s fair.”'
        },
        prompt: 'What’s the most reasonable conclusion?',
        options: [
          { id: 'a', text: 'Paz set a clear, kind boundary. It protects her time, and the friendship carries on.', correct: true },
          {
            id: 'b',
            text: 'Paz has probably damaged the friendship by limiting her help.',
            misconception: 'M05-C',
            feedback: 'Her friend called it fair. A clear limit, said kindly, lets both people know what to expect, which often helps a friendship.'
          },
          {
            id: 'c',
            text: 'Paz should have stopped helping altogether, so her friend doesn’t depend on her.',
            inaccurate: true,
            feedback: 'Paz doesn’t need to cut off help completely. A boundary is about finding what works, and she chose to keep helping on some days.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        hints: ['How did her friend react?'],
        scaffold: 'Look at what Paz asked for, how she said it and how her friend responded.',
        explanation:
          'Paz said clearly and kindly what she could do and what she needed. Her friend understood. Boundaries like this can protect someone’s time while keeping the relationship strong.'
      },
      {
        id: 'R-P3-3',
        concept: 'C05-3',
        level: 2,
        type: 'match',
        prompt: 'A friend keeps borrowing someone’s headphones without asking. Match each response to what it does.',
        items: [
          { id: 'i1', text: '“Please ask me before you borrow my headphones.”', answer: 'boundary', misconceptions: { wall: 'M05-C' } },
          { id: 'i2', text: 'Saying nothing, but getting more and more annoyed', answer: 'silent' },
          { id: 'i3', text: 'Ignoring the friend for a week without saying why', answer: 'wall' },
          { id: 'i4', text: '“I need them today, but you can borrow them this weekend if you ask first.”', answer: 'boundary', misconceptions: { wall: 'M05-C' } }
        ],
        targets: [
          { id: 'boundary', label: 'Sets a clear, kind boundary' },
          { id: 'silent', label: 'Stays silent, so frustration may build' },
          { id: 'wall', label: 'Shuts the friend out' }
        ],
        hints: ['A boundary says what someone needs without shutting the other person out.'],
        scaffold: 'For each response, ask: does the friend find out what’s wanted? Is the friendship kept open?',
        partialFeedback: 'Some of your matches fit. Look again at which responses say what’s needed while keeping the friendship open.',
        explanation:
          'The two clear requests are boundaries: they say what’s needed and leave the friendship open. Staying silent lets frustration build, and ignoring someone shuts them out. A boundary is neither silence nor a wall.'
      },
      {
        id: 'R-P3-4',
        concept: 'C05-3',
        level: 3,
        scenario: {
          characters: [{ name: 'Iris' }],
          text: 'Iris’s mom often shares photos of Iris and her drawings on social media. Iris feels uncomfortable about it, but she worries that asking her mom to stop would hurt her feelings and cause a fight.'
        },
        prompt: 'What would you suggest to Iris?',
        options: [
          {
            id: 'a',
            text: 'She could calmly tell her mom how she feels and ask to be checked with first. Her mom might be surprised, but a kind request is more likely to help their relationship than harm it.',
            correct: true
          },
          {
            id: 'b',
            text: 'She should say nothing. Asking a parent for a boundary will damage their relationship.',
            misconception: 'M05-C',
            feedback: 'Parents and teens often set boundaries with each other. A calm, kind request is unlikely to damage their relationship, and it helps her mom understand what Iris is comfortable with.'
          },
          {
            id: 'c',
            text: 'She should post something embarrassing about her mom, so her mom knows how it feels.',
            inaccurate: true,
            feedback: 'Getting back at someone usually makes a conflict worse. Saying directly what she needs is clearer and kinder.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        scaffold: 'Think about what Iris needs, how she could say it, and how her mom might feel after a moment of surprise.',
        explanation:
          'Iris’s worry is understandable, but a calm, clear request is a healthy boundary. Her mom may need a moment to adjust, and then both of them know what Iris is comfortable with.'
      }
    ],

    // ------------------------------------------------------------------ transfer test
    // New situations (robotics, sports fans, an online channel, a sibling leaving home,
    // homework, a grandparent) that the lessons and practice did not use, with characters
    // who appear nowhere else. Two per concept: the second is used only after extra
    // support, and the two results are recorded separately.
    transfer: [
      {
        id: 'R-T1-1',
        concept: 'C05-1',
        scenario: {
          characters: [{ name: 'Anika' }],
          text: 'Anika’s robotics team wants to build the fastest robot possible. Anika thinks a sturdier design would score more points, and she says so at the team meeting. The team talks it through and decides to combine both ideas.'
        },
        prompt: 'What does this suggest about belonging in a team?',
        options: [
          { id: 'a', text: 'People can disagree and still belong. Sharing a different idea is part of being on a team.', correct: true },
          {
            id: 'b',
            text: 'Anika risked her place on the team by not going along with everyone.',
            misconception: 'M05-A',
            feedback: 'Her team listened and used part of her idea. Disagreeing respectfully didn’t cost her place; it was part of working together.'
          },
          {
            id: 'c',
            text: 'A team only works when everyone agrees from the start.',
            misconception: 'M05-A',
            feedback: 'Teams often start with different ideas and work them out together, just as Anika’s team did.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        explanation:
          'Anika shared a different view and the team worked it through together. That’s normal in groups where people belong: differences are part of the conversation, not a threat to someone’s place.'
      },
      {
        id: 'R-T1-2',
        concept: 'C05-1',
        scenario: {
          characters: [{ name: 'Beau' }],
          text: 'Beau’s friends all support the same basketball team and like to joke about rival fans. Beau’s family has always cheered for a rival team, and he’s wondering whether to keep that quiet.'
        },
        prompt: 'What’s the most accurate way to think about this?',
        options: [
          { id: 'a', text: 'Friends can support different teams and still be close. Beau doesn’t have to change who he cheers for to belong.', correct: true },
          {
            id: 'b',
            text: 'To really belong, Beau should start supporting their team.',
            misconception: 'M05-A',
            feedback: 'Belonging doesn’t depend on liking the same things. Friends can cheer for different teams, joke about it and still be close.'
          },
          {
            id: 'c',
            text: 'Beau should stop hanging out with them, because they’ll never accept him.',
            inaccurate: true,
            feedback: 'There’s no sign of that here. Friendly rivalries are common, and a difference like this doesn’t have to end a friendship.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        explanation:
          'Belonging is about being accepted as you are. Beau can be open about his team, and friendly differences like this are a normal part of many friendships.'
      },
      {
        id: 'R-T2-1',
        concept: 'C05-2',
        scenario: {
          characters: [{ name: 'Cora' }],
          text: 'Cora has thousands of followers on her video channel and gets hundreds of comments a day. She tells her aunt that she feels lonely, because none of the comments feel like real conversations.'
        },
        prompt: 'What best explains how Cora feels?',
        options: [
          { id: 'a', text: 'Loneliness is about feeling connected, not about numbers. Lots of comments don’t replace close, two-way conversations.', correct: true },
          {
            id: 'b',
            text: 'With that many followers, Cora can’t really be lonely.',
            misconception: 'M05-B',
            feedback: 'Followers and comments aren’t the same as feeling known. Cora is missing the kind of close connection she wants.'
          },
          {
            id: 'c',
            text: 'Cora just needs more followers, and the loneliness will go away.',
            misconception: 'M05-B',
            feedback: 'More of the same kind of contact is unlikely to help. What Cora is missing is closeness, not numbers.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        explanation:
          'Cora has a huge audience but few close, two-way conversations. Loneliness is about the gap between the connection someone has and the connection they want, so numbers alone can’t prevent it.'
      },
      {
        id: 'R-T2-2',
        concept: 'C05-2',
        scenario: {
          characters: [{ name: 'Dario' }],
          text: 'Dario’s older sister has just moved away to college. The house feels quiet, and for a couple of weeks Dario feels lonely in the evenings, even though he has plenty of friends at school. He starts video-calling his sister on Sundays and begins to feel a bit better.'
        },
        prompt: 'What’s the most reasonable way to understand Dario’s experience?',
        options: [
          {
            id: 'a',
            text: 'Missing someone close can bring on loneliness, even with plenty of friends. It’s common, and for Dario it’s easing as he finds ways to stay connected.',
            correct: true
          },
          {
            id: 'b',
            text: 'Dario has plenty of friends, so what he’s feeling can’t be loneliness.',
            misconception: 'M05-B',
            feedback: 'Friends at school can’t always fill the gap left by someone close. Loneliness is about the connection someone wants, and Dario misses his sister.'
          },
          {
            id: 'c',
            text: 'Dario’s loneliness means something is seriously wrong.',
            inaccurate: true,
            feedback: 'Feeling lonely for a while after a big change is common, and Dario’s is easing. If it lasted and got in the way of daily life, talking to a trusted adult would be a good step.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        explanation:
          'Dario lost daily contact with someone close, so he felt lonely despite having friends. The feeling is common after a change like this, and it’s easing as he finds new ways to connect.'
      },
      {
        id: 'R-T3-1',
        concept: 'C05-3',
        scenario: {
          characters: [{ name: 'Enzo' }],
          text: 'Enzo’s friend keeps asking to copy his homework answers. Enzo tells him, “I’m happy to explain how I did it, but I’m not going to share my answers.” His friend is annoyed for a moment, then asks him to explain one of the problems.'
        },
        prompt: 'What does this suggest about setting boundaries?',
        options: [
          { id: 'a', text: 'A clear, kind boundary can protect what matters to someone without ending the friendship. The friend’s annoyance didn’t last.', correct: true },
          {
            id: 'b',
            text: 'Enzo damaged the friendship by saying no.',
            misconception: 'M05-C',
            feedback: 'His friend was annoyed for a moment, then asked for help. A short reaction isn’t the same as damage.'
          },
          {
            id: 'c',
            text: 'Good friends should always say yes to each other.',
            misconception: 'M05-C',
            feedback: 'Friends can say no and still care about each other. Enzo offered a different kind of help, which kept the friendship going.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        explanation:
          'Enzo said clearly what he would and wouldn’t do, and offered another way to help. His friend’s annoyance passed quickly, and the friendship carried on.'
      },
      {
        id: 'R-T3-2',
        concept: 'C05-3',
        scenario: {
          characters: [{ name: 'Freya' }],
          text: 'Freya’s grandma likes to video-call her every evening. Freya loves her grandma, but she has a lot of homework this term. She suggests one longer call every Sunday instead.'
        },
        prompt: 'What’s the most reasonable way to think about Freya’s request?',
        options: [
          {
            id: 'a',
            text: 'It’s a boundary that protects her time while keeping them connected. Her grandma may need a little time to adjust, but a kind, clear plan is more likely to help their relationship than hurt it.',
            correct: true
          },
          {
            id: 'b',
            text: 'Asking for fewer calls will damage their relationship.',
            misconception: 'M05-C',
            feedback: 'Freya isn’t pulling away. She’s suggesting a way to keep in touch that works for both of them, and kind boundaries like this often help relationships last.'
          },
          {
            id: 'c',
            text: 'Freya should stop calling her grandma altogether until her homework is done.',
            inaccurate: true,
            feedback: 'A boundary doesn’t have to cut someone off. Freya’s plan keeps the connection while protecting her time.'
          },
          { id: 'd', text: 'I’m not sure.', unsure: true }
        ],
        explanation:
          'Freya set a boundary about her time and offered another way to stay close. That kind of boundary often helps a relationship, even if it takes a little adjusting.'
      }
    ],

    completion: {
      rule: 'Every concept has an independent transfer attempt. A concept counts as mastered only with an accurate first attempt in a new situation (Demonstrated transfer).',
      masteredStatus: 'transfer'
    },

    references: [
      {
        type: 'educational',
        org: 'World Health Organization (WHO)',
        title: 'Social isolation and loneliness',
        url: 'https://www.who.int/teams/social-determinants-of-health/demographic-change-and-healthy-ageing/social-isolation-and-loneliness',
        usedFor: 'Definitions of loneliness (relationships that don’t match what someone wants or needs) and social isolation, and that loneliness is most common among adolescents and young people (Lonely in a crowd).'
      },
      {
        type: 'educational',
        org: 'Centers for Disease Control and Prevention (CDC)',
        title: 'School Connectedness Helps Students Thrive',
        url: 'https://www.cdc.gov/youth-behavior/school-connectedness/index.html',
        usedFor: 'Belonging as feeling cared for and valued by adults and peers, and its links to students’ health and learning (Belonging without agreeing).'
      },
      {
        type: 'educational',
        org: 'Nemours KidsHealth',
        title: 'Peer Pressure (for Teens)',
        url: 'https://kidshealth.org/en/teens/peer-pressure.html',
        usedFor: 'Why people go along with a group to fit in, that peer influence can also be positive, and getting help from a trusted adult (Belonging without agreeing).'
      },
      {
        type: 'educational',
        org: 'Nemours KidsHealth',
        title: 'Assertiveness (for Teens)',
        url: 'https://kidshealth.org/en/teens/assertive.html',
        usedFor: 'Speaking up for yourself honestly and respectfully, compared with passive and aggressive styles, and how this can support friendships (Boundaries and closeness).'
      },
      {
        type: 'academic',
        citation:
          'Baumeister, R. F., & Leary, M. R. (1995). The need to belong: Desire for interpersonal attachments as a fundamental human motivation. Psychological Bulletin, 117(3), 497–529.',
        url: 'https://doi.org/10.1037/0033-2909.117.3.497',
        usedFor: 'Belonging as a basic human need built on caring, stable relationships (Belonging without agreeing).'
      },
      {
        type: 'academic',
        citation:
          'Hawkley, L. C., & Cacioppo, J. T. (2010). Loneliness matters: A theoretical and empirical review of consequences and mechanisms. Annals of Behavioral Medicine, 40(2), 218–227.',
        url: 'https://doi.org/10.1007/s12160-010-9210-8',
        usedFor: 'Loneliness as perceived social isolation, which is not the same as being alone (Lonely in a crowd).'
      },
      {
        type: 'academic',
        citation:
          'Qualter, P., Vanhalst, J., Harris, R., Van Roekel, E., Lodder, G., Bangee, M., Maes, M., & Verhagen, M. (2015). Loneliness across the life span. Perspectives on Psychological Science, 10(2), 250–264.',
        url: 'https://doi.org/10.1177/1745691615568999',
        usedFor: 'Loneliness is common and often passes as people reconnect, but it can sometimes last (Lonely in a crowd).'
      }
    ]
  });
})((globalThis.ML = globalThis.ML || {}));
