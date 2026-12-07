export type CtaLink = { label: string; href: string };

export interface Credential {
  code: string;
  title: string;
  subtitle: string;
  detail: string;
}

export interface Milestone {
  year: string;
  title: string;
  body: string;
}

export interface Offering {
  id: string;
  name: string;
  sanskrit: string;
  short: string;
  description: string;
  focus: string;
  includes: string[];
  level: string;
  duration: string;
  formats: string[];
  image: string;
}

export interface Experience {
  id: string;
  name: string;
  short: string;
  description: string;
  format: string;
  category: 'Online' | 'Rishikesh' | 'Hybrid';
  rhythm: string;
  image: string;
}

export interface UpcomingEvent {
  id: string;
  kind: 'Retreat' | 'Workshop';
  name: string;
  dates: string;
  location: string;
  description: string;
}

export interface GuidedAudioTrack {
  id: string;
  title: string;
  duration: string;
  description: string;
  src: string;
}

export interface ScheduleClass {
  id: string;
  day: number; // 0 = Sunday … 6 = Saturday
  time: string; // 24h IST, e.g. '07:00'
  name: string;
  discipline: 'Hatha' | 'Meditation' | 'Breathwork';
  level: string;
  duration: string;
  active: boolean;
}

export interface QuizOption {
  label: string;
  note: string;
  weight: Record<string, number>;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: QuizOption[];
}

export interface JournalArticle {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readingTime: string;
  category: string;
  image: string;
  body: string[];
}

export interface Faq {
  question: string;
  answer: string;
}

export interface ContactConfig {
  email: string | null;
  whatsapp: string | null; // digits only with country code, e.g. '919876543210'
  phoneDisplay: string | null;
  location: string;
  locationNote: string;
  social: {
    instagram: string | null;
    youtube: string | null;
    facebook: string | null;
    spotify: string | null;
  };
}

export interface SiteContent {
  site: {
    name: string;
    title: string;
    tagline: string;
    url: string;
    description: string;
  };
  contact: ContactConfig;
  hero: {
    eyebrow: string;
    headline: string;
    subline: string;
    ctaPrimary: CtaLink;
    ctaSecondary: CtaLink;
    image: string;
  };
  instructor: {
    name: string;
    role: string;
    location: string;
    shortBio: string;
    credentials: Credential[];
    portrait: string;
  };
  philosophy: {
    quote: string;
    body: string[];
    image: string;
  };
  journey: {
    intro: string;
    milestones: Milestone[];
    image: string;
    portrait: string;
  };
  practices: Offering[];
  experiences: Experience[];
  upcomingEvents: UpcomingEvent[];
  guidedAudio: GuidedAudioTrack[];
  schedule: {
    timezoneLabel: string;
    classes: ScheduleClass[];
  };
  quiz: QuizQuestion[];
  journal: JournalArticle[];
  faqs: Faq[];
}
