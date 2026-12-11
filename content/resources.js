/*
 * Support and learning resources shown on the Resources page.
 *
 * Services were checked against official sources in December 2026. Phone numbers and
 * hours change: check them again before every release, and add the services that fit
 * the region where MindLens is used.
 */
(function (ML) {
  'use strict';

  const call = (value, number) => ({ type: 'Call', value, href: 'tel:' + (number || value).replace(/[^\d+]/g, '') });
  const text = (value) => ({ type: 'Text', value });
  const chat = (value) => ({ type: 'Chat', value });
  const whatsapp = (value) => ({ type: 'WhatsApp', value });

  ML.content.registerResources({
    checked: 'December 2026',

    regions: [
      {
        id: 'anywhere',
        name: 'Anywhere in the world',
        emergency: 'your local emergency number',
        services: [
          {
            name: 'Find A Helpline',
            contact: [chat('Search by country and topic')],
            hours: 'Online directory',
            audience: 'Free, confidential helplines in more than 175 countries',
            url: 'https://findahelpline.com'
          }
        ]
      },
      {
        id: 'us',
        name: 'United States',
        emergency: '911',
        services: [
          { name: '988 Suicide & Crisis Lifeline', contact: [call('988'), text('988'), chat('988lifeline.org')], hours: '24/7', audience: 'Anyone who is struggling or in crisis', url: 'https://988lifeline.org' },
          { name: 'Crisis Text Line', contact: [text('HOME to 741741')], hours: '24/7', audience: 'Anyone, by text message', url: 'https://www.crisistextline.org' },
          { name: 'The Trevor Project', contact: [call('1-866-488-7386'), text('START to 678-678')], hours: '24/7', audience: 'LGBTQ+ young people', url: 'https://www.thetrevorproject.org/get-help/' }
        ]
      },
      {
        id: 'ca',
        name: 'Canada',
        emergency: '911',
        services: [
          { name: 'Kids Help Phone', contact: [call('1-800-668-6868'), text('CONNECT to 686868')], hours: '24/7', audience: 'Young people, in several languages', url: 'https://kidshelpphone.ca' },
          { name: '9-8-8 Suicide Crisis Helpline', contact: [call('9-8-8', '988'), text('9-8-8')], hours: '24/7', audience: 'Anyone, in English and French', url: 'https://988.ca' }
        ]
      },
      {
        id: 'uk',
        name: 'United Kingdom',
        emergency: '999',
        services: [
          { name: 'Childline', contact: [call('0800 1111'), chat('1-2-1 chat at childline.org.uk')], hours: '24/7, free', audience: 'Anyone under 19', url: 'https://www.childline.org.uk' },
          { name: 'Shout', contact: [text('SHOUT to 85258')], hours: '24/7, free', audience: 'Anyone, by text message', url: 'https://giveusashout.org' },
          { name: 'Samaritans', contact: [call('116 123')], hours: '24/7, free', audience: 'Anyone who needs to talk', url: 'https://www.samaritans.org' },
          { name: 'Papyrus HOPELINE247', contact: [call('0800 068 4141'), text('88247')], hours: '24/7', audience: 'Young people under 35 having thoughts of suicide', url: 'https://www.papyrus-uk.org' }
        ]
      },
      {
        id: 'au',
        name: 'Australia',
        emergency: '000',
        services: [
          { name: 'Kids Helpline', contact: [call('1800 55 1800'), chat('WebChat at kidshelpline.com.au')], hours: '24/7, free', audience: 'Young people aged 5 to 25', url: 'https://kidshelpline.com.au' },
          { name: 'Lifeline', contact: [call('13 11 14'), text('0477 13 11 14')], hours: '24/7', audience: 'Anyone in crisis', url: 'https://www.lifeline.org.au' }
        ]
      },
      {
        id: 'hk',
        name: 'Hong Kong',
        emergency: '999',
        services: [
          { name: 'Mental Health Support Hotline 18111', contact: [call('18111'), whatsapp('(852) 18111')], hours: '24 hours', audience: 'Anyone, in 12 languages', url: 'https://www.shallwetalk.hk/en/get-help/mental-health-support-hotline-18111/' },
          { name: 'Open Up', contact: [whatsapp('9101 2012 (or SMS)'), chat('openup.hk')], hours: '24/7, free', audience: 'Young people, by text', url: 'https://www.openup.hk' },
          { name: 'The Samaritans Hong Kong', contact: [call('2896 0000')], hours: '24 hours', audience: 'Anyone, multilingual including English', url: 'https://samaritans.org.hk' },
          { name: 'The Samaritan Befrienders Hong Kong', contact: [call('2389 2222')], hours: '24 hours, Cantonese and Putonghua', audience: 'Anyone in emotional distress', url: 'https://www.sbhk.org.hk' },
          { name: 'HKFYG Youthline', contact: [call('2777 8899')], hours: 'Monday to Saturday, 2 pm to 2 am', audience: 'Young people' }
        ]
      },
      {
        id: 'cn',
        name: 'Mainland China',
        emergency: '110 (police) or 120 (ambulance)',
        services: [
          { name: '12356 Psychological Assistance Hotline (心理援助热线)', contact: [call('12356')], hours: '24 hours, free', audience: 'Anyone, nationwide' },
          { name: '12355 Youth Service Line (青少年服务台)', contact: [call('12355')], hours: 'Hours vary by province', audience: 'Young people: counseling and advice' }
        ]
      },
      {
        id: 'tw',
        name: 'Taiwan',
        emergency: '110 (police) or 119 (fire and ambulance)',
        services: [
          { name: '1925 Hotline (安心專線)', contact: [call('1925')], hours: '24 hours, free', audience: 'Anyone', url: 'https://www.mohw.gov.tw/cp-4255-48244-1.html' },
          { name: 'Lifeline 1995 (生命線)', contact: [call('1995')], hours: '24 hours', audience: 'Anyone', url: 'https://www.life1995.org.tw' },
          {
            name: 'Teacher Chang 1980 (張老師)',
            contact: [call('1980')],
            hours: 'Mon to Sat 9:00–12:00, 14:00–17:00, 18:00–21:30; Sun 9:00–12:00, 14:00–17:00',
            audience: 'Anyone, including young people',
            url: 'https://www.1980.org.tw'
          }
        ]
      },
      {
        id: 'sg',
        name: 'Singapore',
        emergency: '995 (ambulance) or 999 (police)',
        services: [
          { name: 'National mindline 1771', contact: [call('1771'), whatsapp('6669 1771'), chat('mindline.sg')], hours: '24/7', audience: 'Anyone', url: 'https://www.mindline.sg' },
          { name: 'Samaritans of Singapore', contact: [call('1767'), whatsapp('CareText 9151 1767')], hours: '24 hours', audience: 'Anyone in crisis', url: 'https://www.sos.org.sg' }
        ]
      }
    ],

    learn: [
      {
        org: 'National Institute of Mental Health (NIMH)',
        title: 'I’m So Stressed Out! Fact Sheet',
        url: 'https://www.nimh.nih.gov/health/publications/so-stressed-out-fact-sheet',
        description: 'What stress is, how it differs from anxiety, and ways to cope.'
      },
      {
        org: 'National Institute of Mental Health (NIMH)',
        title: 'Child and Adolescent Mental Health',
        url: 'https://www.nimh.nih.gov/health/topics/child-and-adolescent-mental-health',
        description: 'Plain-language information about young people’s mental health.'
      },
      {
        org: 'World Health Organization (WHO)',
        title: 'Mental health of adolescents',
        url: 'https://www.who.int/news-room/fact-sheets/detail/adolescent-mental-health',
        description: 'Key facts about adolescent mental health around the world.'
      },
      {
        org: 'UNICEF',
        title: 'The State of the World’s Children 2021: On My Mind',
        url: 'https://www.unicef.org/reports/state-worlds-children-2021',
        description: 'A global report on promoting, protecting and caring for children’s mental health.'
      },
      {
        org: 'Centers for Disease Control and Prevention (CDC)',
        title: 'Youth mental health',
        url: 'https://www.cdc.gov/healthy-youth/mental-health/index.html',
        description: 'Information about mental health for young people, families and schools.'
      }
    ]
  });
})((globalThis.ML = globalThis.ML || {}));
