import type { ContactConfig, JournalArticle, Offering, SiteContent } from './types';

/**
 * ─────────────────────────────────────────────────────────────
 *  EDITABLE SITE CONTENT
 *
 *  Everything on the website — text, offerings, schedule,
 *  articles, FAQs, contact details — is edited here.
 *  Fields set to null (or empty arrays) are hidden gracefully.
 * ─────────────────────────────────────────────────────────────
 */

export const content: SiteContent = {
  site: {
    name: 'Vignesh',
    title: 'Vignesh — Yoga & Wellness, Rishikesh',
    tagline: 'Authentic Himalayan wisdom, taught for the modern world.',
    url: 'https://vigneshyoga.in',
    description:
      'Vignesh is a 500-hour certified yoga instructor based in Rishikesh, India, offering yoga, meditation, breathwork and holistic wellness sessions to a global community.',
  },

  contact: {
    email: null, // e.g. 'hello@vigneshyoga.in'
    whatsapp: null, // e.g. '919876543210' (country code + number, digits only)
    phoneDisplay: null, // e.g. '+91 98765 43210'
    location: 'Rishikesh, Uttarakhand, India',
    locationNote: 'Sessions are held in person in Rishikesh and online worldwide.',
    social: {
      instagram: null, // full URL
      youtube: null,
      facebook: null,
      spotify: null, // e.g. guided practice audio
    },
  },

  hero: {
    eyebrow: 'Rishikesh · Himalayan Foothills',
    headline: 'Where the mountains teach\nwhat books cannot.',
    subline:
      'Yoga, meditation and holistic wellness — rooted in the lineage of the Himalayas, taught with clarity for contemporary life.',
    ctaPrimary: { label: 'Book a Session', href: '/book' },
    ctaSecondary: { label: 'Explore Practices', href: '/practices' },
    image:
      'https://images.pexels.com/photos/1051838/pexels-photo-1051838.jpeg?auto=compress&cs=tinysrgb&w=2000',
  },

  instructor: {
    name: 'Vignesh',
    role: 'Yoga & Meditation Teacher · 500-Hour RYT',
    shortBio:
      'I am a 500-hour certified yoga instructor, trained in Rishikesh, India — where the tradition I teach was formed. I currently teach in Rishikesh and work with students around the world through online practice.',
    credentials: [
      {
        title: '500-Hour Certification',
        detail:
          'Completed a 500-hour teacher training in Rishikesh, India — the traditional heartland of yoga on the banks of the Ganges.',
      },
      {
        title: 'Rooted in Rishikesh',
        detail:
          'I live and teach where I trained. My teaching is shaped daily by the place, the river, and the practice communities of the Himalayan foothills.',
      },
      {
        title: 'A Global Practice',
        detail:
          'Alongside in-person teaching, I guide students across timezones through live online sessions — keeping the instruction personal, never diluted.',
      },
    ],
    portrait:
      'https://images.pexels.com/photos/14252552/pexels-photo-14252552.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },

  philosophy: {
    quote:
      'The practice is not an escape from life. It is a return to it — with steadier breath and a quieter mind.',
    body: [
      'My teaching begins with the classics: breath, attention, and the patient discipline of asana as they were handed down in Rishikesh. From there, we adapt — to your body, your schedule, and the realities of modern life.',
      'I believe authentic yoga is not performance. It is a quiet, repeatable practice that fits into ordinary days and slowly changes them.',
    ],
    image:
      'https://images.pexels.com/photos/32585401/pexels-photo-32585401.jpeg?auto=compress&cs=tinysrgb&w=1400',
  },

  journey: {
    intro:
      'I came to Rishikesh the way many do — as a student with questions. I stayed the way few do: as a teacher, in the place where I learned.',
    milestones: [
      {
        year: 'The Beginning',
        title: 'A Student First',
        body: 'Like most teachers, I began on the mat — learning what a steady breath and an honest practice could do for a restless mind.',
      },
      {
        year: 'Rishikesh',
        title: 'Training in the Tradition',
        body: 'I completed my 500-hour teacher training in Rishikesh, India — studying asana, pranayama, meditation, anatomy and yoga philosophy in the tradition of the Himalayan foothills.',
      },
      {
        year: 'Today',
        title: 'Teaching Where I Learned',
        body: 'I now teach in Rishikesh and online, guiding private students, group classes and intensive practice — carrying the same instruction forward, at the pace each student needs.',
      },
    ],
    image:
      'https://images.pexels.com/photos/36123978/pexels-photo-36123978.jpeg?auto=compress&cs=tinysrgb&w=1400',
    portrait:
      'https://images.pexels.com/photos/9225402/pexels-photo-9225402.jpeg?auto=compress&cs=tinysrgb&w=900',
  },

  practices: [
    {
      id: 'yoga',
      name: 'Yoga Asana',
      short: 'Classical hatha-based practice, adapted with precision to your body.',
      description:
        'Grounded in classical hatha yoga as I trained in Rishikesh, these sessions build strength, mobility and steadiness of attention. Sequences are adapted to your level — from first posture to refined practice.',
      includes: [
        'Guided asana with careful, individual alignment',
        'Classical sequences adapted to your level',
        'Balance of strength, flexibility and rest',
      ],
      level: 'All levels',
      duration: '60–90 minutes',
      image:
        'https://images.pexels.com/photos/13849259/pexels-photo-13849259.jpeg?auto=compress&cs=tinysrgb&w=1200',
    },
    {
      id: 'meditation',
      name: 'Meditation',
      short: 'Attention training in the quiet tradition of the Himalayas.',
      description:
        'Guided meditation rooted in the contemplative traditions of the Himalayan foothills. You will learn to sit steadily, work with attention, and carry stillness off the cushion and into the day.',
      includes: [
        'Guided and silent sitting practice',
        'Breath-anchored attention training',
        'Practical methods for daily life',
      ],
      level: 'All levels',
      duration: '30–60 minutes',
      image:
        'https://images.pexels.com/photos/3820384/pexels-photo-3820384.jpeg?auto=compress&cs=tinysrgb&w=1200',
    },
    {
      id: 'breathwork',
      name: 'Breathwork · Pranayama',
      short: 'Classical pranayama — the oldest and most portable practice.',
      description:
        'Pranayama is the bridge between body and mind. Sessions teach classical breathing practices from the tradition I trained in — measured, safe and progressive, with nothing left to guesswork.',
      includes: [
        'Classical pranayama techniques, taught progressively',
        'Breath awareness and rhythm training',
        'Practices for energy, calm and sleep',
      ],
      level: 'All levels',
      duration: '30–45 minutes',
      image:
        'https://images.pexels.com/photos/8981298/pexels-photo-8981298.jpeg?auto=compress&cs=tinysrgb&w=1200',
    },
    {
      id: 'wellness',
      name: 'Personalized Wellness',
      short: 'A personal practice designed around your life, not a template.',
      description:
        'A one-to-one consultation and a complete personal practice — asana, breath and meditation designed around your body, schedule and aims, then refined as you progress.',
      includes: [
        'A personal consultation and practice design',
        'Integrated asana, breathwork and meditation',
        'Ongoing review and refinement',
      ],
      level: 'By consultation',
      duration: 'Ongoing',
      image:
        'https://images.pexels.com/photos/39031139/pexels-photo-39031139.jpeg?auto=compress&cs=tinysrgb&w=1200',
    },
  ] satisfies Offering[],

  experiences: [
    {
      id: 'private',
      name: 'Private Sessions',
      short: 'One-to-one teaching, in person in Rishikesh or live online.',
      description:
        'Individual instruction shaped entirely around you — your level, your questions, your pace. Private sessions are the fastest way to deepen a practice.',
      format: 'In person in Rishikesh · Online',
      image:
        'https://images.pexels.com/photos/4708392/pexels-photo-4708392.jpeg?auto=compress&cs=tinysrgb&w=1200',
    },
    {
      id: 'online',
      name: 'Online Classes',
      short: 'Live, personal online sessions for a global practice.',
      description:
        'Live video sessions with real-time guidance and correction — the same teaching, wherever you are. No recordings-only, no crowds.',
      format: 'Online · Live',
      image:
        'https://images.pexels.com/photos/32298479/pexels-photo-32298479.jpeg?auto=compress&cs=tinysrgb&w=1200',
    },
    {
      id: 'workshops',
      name: 'Workshops',
      short: 'Focused intensives on single aspects of practice.',
      description:
        'Half-day and full-day workshops on focused themes — alignment, pranayama, meditation foundations. Scheduled in Rishikesh and online.',
      format: 'In Rishikesh · Online',
      image:
        'https://images.pexels.com/photos/14203457/pexels-photo-14203457.jpeg?auto=compress&cs=tinysrgb&w=1200',
    },
    {
      id: 'retreats',
      name: 'Retreats',
      short: 'Immersive practice in the Himalayan foothills.',
      description:
        'Multi-day immersions in Rishikesh — morning practice beside the Ganges, philosophy, silence, and the rhythms of the place where I trained.',
      format: 'Rishikesh, India',
      image:
        'https://images.pexels.com/photos/41453957/pexels-photo-41453957.jpeg?auto=compress&cs=tinysrgb&w=1400',
    },
  ],

  // Upcoming retreats and workshops. Leave empty to hide the section.
  upcomingEvents: [],

  schedule: {
    timezoneLabel: 'IST (GMT+5:30)',
    // Times are in 24h local Rishikesh time (IST). Set 'active: false' to hide a class.
    classes: [
      { id: 'morning-hatha', day: 1, time: '07:00', name: 'Morning Hatha Yoga', level: 'All levels', active: true },
      { id: 'evening-hatha', day: 2, time: '17:30', name: 'Evening Hatha Yoga', level: 'All levels', active: true },
      { id: 'meditation', day: 3, time: '18:30', name: 'Guided Meditation', level: 'All levels', active: true },
      { id: 'pranayama', day: 5, time: '07:00', name: 'Pranayama & Breath', level: 'All levels', active: true },
    ],
  },

  quiz: [
    {
      id: 'aim',
      question: 'What is drawing you to practice right now?',
      options: [
        { label: 'Strength and mobility in my body', weight: { yoga: 2 } },
        { label: 'A quieter, steadier mind', weight: { meditation: 2 } },
        { label: 'Better breathing and energy', weight: { breathwork: 2 } },
        { label: 'Everything, thoughtfully arranged', weight: { wellness: 2 } },
      ],
    },
    {
      id: 'experience',
      question: 'How would you describe your experience?',
      options: [
        { label: 'Completely new', weight: { yoga: 1, wellness: 1 } },
        { label: 'Some yoga, occasionally', weight: { yoga: 1, breathwork: 1 } },
        { label: 'A regular practice, wanting depth', weight: { meditation: 1, wellness: 1 } },
      ],
    },
    {
      id: 'format',
      question: 'How would you prefer to learn?',
      options: [
        { label: 'One-to-one, tailored to me', weight: { wellness: 2 } },
        { label: 'A steady class rhythm', weight: { yoga: 1, meditation: 1 } },
        { label: 'A focused technique to master', weight: { breathwork: 2 } },
      ],
    },
  ],

  journal: [
    {
      slug: 'why-rishikesh',
      title: 'Why Rishikesh Still Matters',
      excerpt:
        'Every tradition needs a place. For yoga, it is a town on the Ganges where the practice was kept alive for centuries — and where I trained.',
      date: '2026-11-18',
      readingTime: '4 min',
      category: 'Tradition',
      image:
        'https://images.pexels.com/photos/15196909/pexels-photo-15196909.jpeg?auto=compress&cs=tinysrgb&w=1400',
      body: [
        'Rishikesh is not a metaphor. It is a real town on the banks of the Ganges, in the foothills of the Himalayas, where for centuries practitioners have come to study, argue, sit, and teach. When people ask why I trained here rather than anywhere else, the honest answer is that the place teaches alongside you.',
        'A practice learned in a city studio is the same practice — the postures do not change. But something about learning beside the river, in the town where the tradition was carried forward, gives you a different sense of scale. You are studying something older than you, and it shows.',
        'When I teach now — in person or online — I try to carry that sense of lineage forward. The instruction is contemporary; the roots are not. That combination is the whole point of what I do.',
      ],
    },
    {
      slug: 'breath-before-posture',
      title: 'Breath Before Posture',
      excerpt:
        'In the classical tradition, the breath is not an accessory to the pose. It is the practice — and the pose is what happens while you breathe.',
      date: '2026-10-02',
      readingTime: '3 min',
      category: 'Practice',
      image:
        'https://images.pexels.com/photos/8981298/pexels-photo-8981298.jpeg?auto=compress&cs=tinysrgb&w=1400',
      body: [
        'Most students arrive thinking yoga is about shapes. It is a reasonable assumption — from the outside, that is what is visible. But in the tradition I trained in, the breath comes first, and the posture is placed inside the breath like a stone set in water.',
        'This changes how you practice. A posture held with a strained breath is not yoga, however impressive it looks. A modest posture held with a long, even breath is.',
        'If you take one thing from a first session with me, it will be this: learn to breathe steadily before you learn anything else. Everything else is built on it.',
      ],
    },
    {
      slug: 'practice-in-ordinary-days',
      title: 'Practice for Ordinary Days',
      excerpt:
        'The most useful practice is not the dramatic one. It is the one you can repeat on a Tuesday, between obligations, without ceremony.',
      date: '2026-08-21',
      readingTime: '4 min',
      category: 'Wellness',
      image:
        'https://images.pexels.com/photos/14203457/pexels-photo-14203457.jpeg?auto=compress&cs=tinysrgb&w=1400',
      body: [
        'There is a version of wellness that requires your life to be different first — more time, more quiet, more retreat. I have rarely found that version useful. Most people I teach have jobs, families, commutes and noise.',
        'So we design practices for the life you actually have. Fifteen honest minutes repeated daily outperforms a heroic hour attempted twice. This is not a compromise of the tradition; in the classical texts, repetition — abhyasa — is the practice.',
        'Start smaller than feels impressive. Return to it tomorrow. That is the entire method.',
      ],
    },
  ] satisfies JournalArticle[],

  faqs: [
    {
      question: 'Do I need experience to begin?',
      answer:
        'None. Beginners are welcome in every practice I teach, and sessions are adapted carefully to where you actually are — not where a class average says you should be.',
    },
    {
      question: 'How do online sessions work?',
      answer:
        'Online sessions are live, one-to-one or small group, over video. You will need space for a mat, a stable connection, and a camera positioned so I can see your full practice area. Guidance and correction happen in real time.',
    },
    {
      question: 'What should I bring to an in-person session?',
      answer:
        'Comfortable clothing you can move in, and a mat if you have one. Everything else is provided. Come on an empty stomach or having eaten lightly two hours before practice.',
    },
    {
      question: 'Is a booking enquiry a confirmed reservation?',
      answer:
        'No. Submitting the booking form sends me an enquiry with your preferences. I will reply personally to confirm the time and share payment and joining details. Nothing is reserved until we have confirmed by message.',
    },
    {
      question: 'Can I practice if I have an injury or health condition?',
      answer:
        'In most cases, yes — with adaptations. Please mention any injury or condition in your enquiry so the session can be prepared properly, and consult your doctor where appropriate.',
    },
  ],
};

export const contactConfig: ContactConfig = content.contact;
