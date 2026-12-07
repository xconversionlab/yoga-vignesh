import type { ContactConfig, JournalArticle, Offering, SiteContent } from './types';

import heroRishikeshDawn from '@/assets/images/hero_rishikesh_dawn_1796639348070.webp';
import vigneshPortrait from '@/assets/images/vignesh_editorial_portrait_1796639350102.webp';
import shalaStonePhilosophy from '@/assets/images/shala_stone_philosophy_1796639350796.webp';
import hathaAsanaPractice from '@/assets/images/hatha_asana_practice_1796639351481.webp';
import pranayamaBreathStudy from '@/assets/images/pranayama_breath_study_1796639351438.webp';
import himalayanGangesDusk from '@/assets/images/himalayan_ganges_dusk_1796639351665.webp';

/**
 * ─────────────────────────────────────────────────────────────
 *  CENTRALIZED SITE CONTENT & CONFIGURATION
 *
 *  All instructor details, programmes, schedules, editorial
 *  copy, images, and contact channels live in this module.
 *  Fields set to null (or empty arrays) are handled gracefully.
 * ─────────────────────────────────────────────────────────────
 */

export const content: SiteContent = {
  site: {
    name: 'Vignesh',
    title: 'Vignesh — Yoga & Wellness, Rishikesh',
    tagline: 'Rooted in Rishikesh. Open to the world.',
    url: 'https://vigneshyoga.in',
    description:
      'Vignesh is a 500-hour certified yoga instructor in Rishikesh, India, offering classical hatha yoga, meditation, breathwork and personalized wellness worldwide.',
  },

  contact: {
    email: null, // Add verified email address, e.g. 'hello@vigneshyoga.in'
    whatsapp: null, // Add digits-only country code + number, e.g. '919876543210'
    phoneDisplay: null, // Add formatted display number, e.g. '+91 98765 43210'
    location: 'Rishikesh, Uttarakhand, India',
    locationNote: 'Teaching in person on the banks of the Ganges and live online across timezones.',
    social: {
      instagram: null, // Add verified full URL when available
      youtube: null,
      facebook: null,
      spotify: null,
    },
  },

  hero: {
    eyebrow: 'Rishikesh · Himalayan Foothills · 500-Hour Certified',
    headline: 'The art of returning\nto yourself.',
    subline:
      'Rooted in Rishikesh. Open to the world. Classical hatha yoga, breathwork and meditation taught with quiet clarity for contemporary life.',
    ctaPrimary: { label: 'Book a Session', href: '/book' },
    ctaSecondary: { label: 'Explore Practices', href: '/practices' },
    image: heroRishikeshDawn,
  },

  instructor: {
    name: 'Vignesh',
    role: '500-Hour Certified Yoga Instructor',
    location: 'Rishikesh, Uttarakhand, India',
    shortBio:
      'Trained and living in Rishikesh — the traditional Himalayan home of yoga on the banks of the Ganges — Vignesh teaches classical asana, pranayama and contemplative stillness to students both beside the river and across global timezones.',
    credentials: [
      {
        code: '01',
        title: '500-Hour Certification',
        subtitle: 'Rishikesh, India',
        detail:
          'Completed 500 hours of classical yoga teacher training in Rishikesh, encompassing hatha asana, pranayama, meditation, anatomy and yogic philosophy.',
      },
      {
        code: '02',
        title: 'Rooted in the Source',
        subtitle: 'Living Lineage',
        detail:
          'Remaining in Rishikesh after training, Vignesh teaches in the same river valley where the practice took shape — keeping instruction grounded, patient and unhurried.',
      },
      {
        code: '03',
        title: 'Personal Global Teaching',
        subtitle: 'In Person & Live Online',
        detail:
          'From private sanctuaries in Rishikesh to live one-to-one video sessions worldwide, every class adapts thoughtfully to the student in front of him.',
      },
    ],
    portrait: vigneshPortrait,
  },

  philosophy: {
    quote:
      'Practice is not an escape from life. It is the quiet discipline of returning to it with steadier breath.',
    body: [
      'Authentic yoga begins long before flexibility or posture. It starts with attention: how you inhabit a breath, how you meet resistance, and how you carry steadiness off the mat into ordinary mornings.',
      'My work bridges classical Himalayan instruction with the rhythms of modern living — unhurried, precise, and free of theatrical performance.',
    ],
    image: shalaStonePhilosophy,
  },

  journey: {
    intro:
      'I arrived in Rishikesh as a student with questions, and chose to stay where the answers unfold slowly — through daily practice beside the river.',
    milestones: [
      {
        year: 'Foundation',
        title: 'Beginning as a Student',
        body: 'Like every lasting practice, mine began simply on the mat — discovering how deliberate breath and physical discipline quiet a restless mind.',
      },
      {
        year: 'Rishikesh',
        title: '500 Hours in the Himalayan Foothills',
        body: 'In Rishikesh, I completed 500 hours of intensive teacher training in classical hatha yoga, pranayama, meditation, functional anatomy and traditional philosophy.',
      },
      {
        year: 'Present Day',
        title: 'Teaching Where I Learned',
        body: 'I continue to live and teach in Rishikesh while guiding private students and small groups around the world — carrying forward the patience of the tradition.',
      },
    ],
    image: himalayanGangesDusk,
    portrait: shalaStonePhilosophy,
  },

  practices: [
    {
      id: 'yoga',
      name: 'Yoga Asana',
      sanskrit: 'Hatha · Alignment',
      short: 'Classical posture practice shaped with anatomical precision around your body.',
      description:
        'Grounded in the classical hatha tradition of Rishikesh, sessions develop functional strength, joint mobility and quiet concentration. Sequences evolve progressively around your structure rather than forcing your body into an abstract ideal.',
      focus: 'Strength, spinal space & mindful alignment',
      includes: [
        'Guided classical hatha sequences tailored to your structure',
        'Measured breath-to-movement pacing without rush',
        'Individual posture adjustments and restorative closing',
      ],
      level: 'All levels',
      duration: '60–90 minutes',
      formats: ['Private', 'Live Online', 'Rishikesh'],
      image: hathaAsanaPractice,
    },
    {
      id: 'meditation',
      name: 'Meditation',
      sanskrit: 'Dhyana · Stillness',
      short: 'Contemplative attention training rooted in Himalayan stillness.',
      description:
        'Unforced meditation methods drawn from traditional yogic contemplation. Rather than fighting thought, you learn comfortable seated posture, breath-anchored focus, and practical ways to bring steadiness into daily hours.',
      focus: 'Mental clarity, presence & nervous-system rest',
      includes: [
        'Foundational seated posture and ergonomic support',
        'Breath-anchored concentration and silent observation',
        'Sustainable habits for a consistent daily sit',
      ],
      level: 'All levels',
      duration: '30–60 minutes',
      formats: ['Private', 'Small Group', 'Live Online'],
      image: vigneshPortrait,
    },
    {
      id: 'breathwork',
      name: 'Breathwork · Pranayama',
      sanskrit: 'Pranayama · Vitality',
      short: 'Classical breath regulation — measured, progressive and deeply restorative.',
      description:
        'In yogic tradition, pranayama bridges physical posture and mental quiet. Sessions introduce foundational breath awareness, balanced ratios and classical techniques taught safely, step by step.',
      focus: 'Breath capacity, calm focus & autonomic balance',
      includes: [
        'Diaphragmatic mechanics and subtle breath awareness',
        'Progressive classical pranayama ratios tailored to you',
        'Evening practices for rest and morning practices for clarity',
      ],
      level: 'All levels',
      duration: '30–45 minutes',
      formats: ['Private', 'Workshop', 'Live Online'],
      image: pranayamaBreathStudy,
    },
    {
      id: 'wellness',
      name: 'Personalized Wellness',
      sanskrit: 'Sadhana · Integration',
      short: 'A bespoke practice architecture designed around your real schedule and aims.',
      description:
        'Beginning with an unhurried one-to-one consultation, we build a cohesive personal practice combining posture, breathwork and meditation — calibrated to your energy, travel, work demands and evolving progress.',
      focus: 'Custom sequence design & ongoing mentorship',
      includes: [
        'Comprehensive one-to-one intake and movement assessment',
        'Integrated sequence across asana, pranayama and stillness',
        'Periodic refinements as your life and seasons shift',
      ],
      level: 'By consultation',
      duration: 'Ongoing',
      formats: ['One-to-One', 'Online & Rishikesh'],
      image: shalaStonePhilosophy,
    },
  ] satisfies Offering[],

  experiences: [
    {
      id: 'private',
      name: 'Private Sessions',
      short: 'Unhurried one-to-one instruction calibrated entirely to you.',
      description:
        'Individual sessions held in person in Rishikesh or live over video. Every posture, breath ratio and rest period responds directly to how you arrive that day.',
      format: 'Rishikesh · Live Online',
      category: 'Hybrid',
      rhythm: 'Single sessions or weekly cadence',
      image: hathaAsanaPractice,
    },
    {
      id: 'online',
      name: 'Live Online Classes',
      short: 'Real-time guidance across timezones — intimate, never pre-recorded.',
      description:
        'Join live from your own home with direct verbal cueing, visual posture feedback and genuine conversation before and after practice.',
      format: 'Online · Global Timezones',
      category: 'Online',
      rhythm: 'Scheduled weekly in IST',
      image: pranayamaBreathStudy,
    },
    {
      id: 'workshops',
      name: 'Focused Workshops',
      short: 'Extended study into single pillars of practice.',
      description:
        'Half-day or multi-session thematic intensives exploring pranayama foundations, spinal mobility or contemplative sitting without haste.',
      format: 'Rishikesh · Online',
      category: 'Hybrid',
      rhythm: 'Seasonal & private group requests',
      image: shalaStonePhilosophy,
    },
    {
      id: 'retreats',
      name: 'Himalayan Immersions',
      short: 'Quiet multi-day practice beside the Ganges in Rishikesh.',
      description:
        'Small-scale immersions shaped by morning river air, disciplined practice, stillness and unhurried dialogue in the foothills where Vignesh trained.',
      format: 'Rishikesh, India',
      category: 'Rishikesh',
      rhythm: 'By seasonal enquiry',
      image: himalayanGangesDusk,
    },
  ],

  // Add verified upcoming retreats or workshops here when dates are confirmed.
  upcomingEvents: [],

  // Add verified audio recording URLs here when recordings are published.
  guidedAudio: [],

  schedule: {
    timezoneLabel: 'IST (GMT+5:30)',
    classes: [
      {
        id: 'morning-hatha',
        day: 1,
        time: '07:00',
        name: 'Morning Hatha Yoga',
        discipline: 'Hatha',
        level: 'All levels',
        duration: '75 min',
        active: true,
      },
      {
        id: 'evening-hatha',
        day: 2,
        time: '17:30',
        name: 'Evening Hatha & Unwind',
        discipline: 'Hatha',
        level: 'All levels',
        duration: '60 min',
        active: true,
      },
      {
        id: 'meditation',
        day: 3,
        time: '18:30',
        name: 'Guided Meditation',
        discipline: 'Meditation',
        level: 'All levels',
        duration: '45 min',
        active: true,
      },
      {
        id: 'pranayama',
        day: 5,
        time: '07:00',
        name: 'Pranayama & Breath',
        discipline: 'Breathwork',
        level: 'All levels',
        duration: '45 min',
        active: true,
      },
      {
        id: 'saturday-sadhana',
        day: 6,
        time: '08:00',
        name: 'Classical Hatha & Stillness',
        discipline: 'Hatha',
        level: 'All levels',
        duration: '90 min',
        active: true,
      },
    ],
  },

  quiz: [
    {
      id: 'aim',
      question: 'What is drawing you to practice right now?',
      options: [
        {
          label: 'Strength, posture and physical ease',
          note: 'Rebuilding mobility and steady body awareness',
          weight: { yoga: 2 },
        },
        {
          label: 'A quieter, more focused mind',
          note: 'Stepping out of constant mental noise',
          weight: { meditation: 2 },
        },
        {
          label: 'Deeper breathing and calm energy',
          note: 'Learning to regulate breath and rest',
          weight: { breathwork: 2 },
        },
        {
          label: 'A complete personal routine',
          note: 'Combining posture, breath and stillness coherently',
          weight: { wellness: 2 },
        },
      ],
    },
    {
      id: 'experience',
      question: 'How would you describe your current rhythm?',
      options: [
        {
          label: 'Completely new to yoga',
          note: 'Looking for clear, unintimidating foundations',
          weight: { yoga: 1, wellness: 1 },
        },
        {
          label: 'Occasional classes or self-practice',
          note: 'Ready for more intentional technique',
          weight: { yoga: 1, breathwork: 1 },
        },
        {
          label: 'Regular practitioner seeking depth',
          note: 'Moving beyond physical choreography',
          weight: { meditation: 1, wellness: 1 },
        },
      ],
    },
    {
      id: 'format',
      question: 'How do you learn best?',
      options: [
        {
          label: 'One-to-one guidance shaped to my schedule',
          note: 'Direct personal adaptation and feedback',
          weight: { wellness: 2 },
        },
        {
          label: 'A steady weekly class rhythm',
          note: 'Consistent shared structure across weeks',
          weight: { yoga: 1, meditation: 1 },
        },
        {
          label: 'Mastering one quiet, portable skill',
          note: 'Something you can practice anywhere in minutes',
          weight: { breathwork: 2 },
        },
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
      readingTime: '4 min read',
      category: 'Tradition',
      image: himalayanGangesDusk,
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
      readingTime: '3 min read',
      category: 'Practice',
      image: pranayamaBreathStudy,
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
      readingTime: '4 min read',
      category: 'Wellness',
      image: shalaStonePhilosophy,
      body: [
        'There is a version of wellness that requires your life to be different first — more time, more quiet, more retreat. I have rarely found that version useful. Most people I teach have jobs, families, commutes and noise.',
        'So we design practices for the life you actually have. Fifteen honest minutes repeated daily outperforms a heroic hour attempted twice. This is not a compromise of the tradition; in the classical texts, repetition — abhyasa — is the practice.',
        'Start smaller than feels impressive. Return to it tomorrow. That is the entire method.',
      ],
    },
  ] satisfies JournalArticle[],

  faqs: [
    {
      question: 'Do I need prior yoga or meditation experience to begin?',
      answer:
        'None. Beginners are welcome in every practice I teach, and sessions are adapted carefully to where your body and attention are today — never to an arbitrary class standard.',
    },
    {
      question: 'How do live online sessions work across timezones?',
      answer:
        'Online sessions are conducted live over video, one-to-one or in small groups. You only need space for a mat, a steady connection, and a camera angled so I can see your full posture for real-time guidance.',
    },
    {
      question: 'What should I prepare for an in-person session in Rishikesh?',
      answer:
        'Wear comfortable clothing that lets you breathe and move freely, and bring a mat if you have one. Practice on an empty stomach or at least two hours after a light meal.',
    },
    {
      question: 'Does submitting a booking enquiry confirm my session immediately?',
      answer:
        'No. Sending an enquiry shares your preferred practice, format and schedule window directly with Vignesh. Nothing is reserved or charged until he replies personally to confirm a time.',
    },
    {
      question: 'Can sessions be adapted for injuries or stiffness?',
      answer:
        'Yes, in most situations with thoughtful modification. Please note any injuries, surgeries or medical considerations in your enquiry and consult your physician when appropriate.',
    },
  ],
};

export const contactConfig: ContactConfig = content.contact;
