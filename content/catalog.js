/*
 * Module catalog: one entry per learning module, shown on the dashboard.
 * Full learning content for a module lives in content/modules/<id>.js and is registered
 * with ML.content.registerModule(); a module without it is listed as "being written".
 *
 * plannedMisconceptions record the brief's initial framework for modules still to be
 * written. They are authoring notes, not shown to students, and need literature
 * verification and expert review before use.
 */
(function (ML) {
  'use strict';

  ML.content.registerCatalog([
    {
      id: 'stress',
      code: 'M01',
      title: 'Stress & Academic Pressure',
      icon: 'stress',
      tone: 'peach',
      description: 'Why the same pressure can help one day and weigh you down the next, and why people react to it so differently.',
      estimatedMinutes: 25,
      topics: [
        'Understanding stress',
        'Academic pressure',
        'Short-term and prolonged stress',
        'Individual differences in stress responses',
        'Performance and stress',
        'Expectations and perfectionism',
        'Healthy coping strategies'
      ],
      goal: 'Understand that stress does not lead to a single outcome. Its effects depend on the situation, its duration and intensity, how a person interprets it and the support available.'
    },
    {
      id: 'emotions',
      code: 'M02',
      title: 'Emotional Awareness & Regulation',
      icon: 'emotions',
      tone: 'butter',
      description: 'Noticing and naming emotions, including mixed ones, and what managing emotions really involves.',
      estimatedMinutes: 25,
      topics: [
        'Identifying emotions',
        'Understanding emotional responses',
        'Emotional expression',
        'Mixed emotions',
        'Individual differences',
        'Emotion regulation',
        'Emotional acceptance'
      ],
      goal: 'Understand what emotions do, how complex they can be and how people differ, and that regulating emotions is not the same as getting rid of them.',
      plannedMisconceptions: [
        { id: 'M02-A', statement: 'Negative emotions should always be eliminated.' },
        { id: 'M02-B', statement: 'Emotion regulation means suppressing emotions.' },
        { id: 'M02-C', statement: 'People should feel the same emotions in similar situations.' }
      ]
    },
    {
      id: 'anxiety-depression',
      code: 'M03',
      title: 'Understanding Anxiety & Depression',
      icon: 'mind',
      tone: 'sky',
      description: 'How everyday worry and sadness differ from persistent distress, and why labels need care.',
      estimatedMinutes: 30,
      topics: [
        'Everyday anxiety and sadness',
        'Persistent psychological distress',
        'Duration and impact on everyday functioning',
        'Temporary experiences and mental health conditions',
        'Mental health stigma',
        'When support may be helpful'
      ],
      goal: 'Build an accurate basic understanding of anxiety and depression, and avoid labelling yourself or others from a single sign.',
      plannedMisconceptions: [
        { id: 'M03-A', statement: 'Experiencing anxiety automatically means someone has an anxiety disorder.' },
        { id: 'M03-B', statement: 'Depression is simply feeling sad and can always be overcome by thinking positively.' },
        { id: 'M03-C', statement: 'Someone must appear visibly distressed to be experiencing psychological difficulties.' }
      ]
    },
    {
      id: 'identity',
      code: 'M04',
      title: 'Self-Identity & Self-Esteem',
      icon: 'identity',
      tone: 'sand',
      description: 'Self-worth, social comparison, and what social media does and doesn’t show.',
      estimatedMinutes: 25,
      topics: [
        'Self-identity',
        'Self-worth',
        'Self-esteem',
        'Social comparison',
        'Social media and self-perception',
        'Body image',
        'Self-acceptance'
      ],
      goal: 'Understand that self-worth has many parts, and how outside opinions, social comparison and identity relate to each other.',
      plannedMisconceptions: [
        { id: 'M04-A', statement: 'Personal worth depends entirely on external achievements or approval.' },
        { id: 'M04-B', statement: "Social media accurately reflects other people's everyday lives." },
        { id: 'M04-C', statement: 'Having healthy self-esteem means never feeling insecure.' }
      ]
    },
    {
      id: 'relationships',
      code: 'M05',
      title: 'Relationships & Social Belonging',
      icon: 'relationships',
      tone: 'rose',
      description: 'Friendship, belonging, boundaries and loneliness, and why connection looks different for everyone.',
      estimatedMinutes: 25,
      topics: [
        'Friendship',
        'Social belonging',
        'Peer pressure',
        'Loneliness',
        'Interpersonal boundaries',
        'Bullying',
        'Family relationships',
        'Interpersonal conflict'
      ],
      goal: 'Understand healthy relationships, belonging and personal boundaries, and how social experiences differ from person to person.',
      plannedMisconceptions: [
        { id: 'M05-A', statement: 'Belonging requires agreeing with everyone in a group.' },
        { id: 'M05-B', statement: 'Having many friends guarantees that someone will not feel lonely.' },
        { id: 'M05-C', statement: 'Setting personal boundaries necessarily damages relationships.' }
      ]
    },
    {
      id: 'help-seeking',
      code: 'M06',
      title: 'Mental Health Literacy & Help-Seeking',
      icon: 'help',
      tone: 'mint',
      description: 'When and how to reach out, how to put needs into words, and where to find support.',
      estimatedMinutes: 25,
      topics: [
        'Recognizing psychological difficulties',
        'Understanding emotional needs',
        'Mental health stigma',
        'Expressing needs',
        'Communicating difficulties',
        'Trusted sources of support',
        'Seeking professional help when appropriate'
      ],
      goal: 'Understand when it may help to reach out, how to express what you need and how to find the right person to talk to.',
      plannedMisconceptions: [
        { id: 'M06-A', statement: 'Someone must have a diagnosed mental illness before seeking help.' },
        { id: 'M06-B', statement: 'Seeking help is a sign of personal weakness.' },
        { id: 'M06-C', statement: 'Someone must fully understand their own difficulties before talking to another person.' }
      ]
    }
  ]);
})((globalThis.ML = globalThis.ML || {}));
