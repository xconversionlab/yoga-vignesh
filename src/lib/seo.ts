export const siteUrl = 'https://vigneshyoga.in';

export interface PageMeta {
  title: string;
  description: string;
}

export const pageMeta: Record<string, PageMeta> = {
  '/': {
    title: 'Vignesh — Yoga & Wellness, Rishikesh',
    description:
      '500-hour certified yoga instructor in Rishikesh, India. Yoga, meditation, breathwork and holistic wellness — in person and online.',
  },
  '/about': {
    title: 'About — Vignesh, Yoga & Wellness',
    description:
      'The journey, training and teaching philosophy of Vignesh, a 500-hour certified yoga instructor trained in Rishikesh, India.',
  },
  '/practices': {
    title: 'Practices — Yoga, Meditation, Breathwork & Wellness',
    description:
      'Classical hatha yoga, guided meditation, pranayama and personalized wellness sessions — taught from Rishikesh to a global community.',
  },
  '/experiences': {
    title: 'Experiences — Private Sessions, Online Classes, Workshops & Retreats',
    description:
      'Private sessions, live online classes, focused workshops and Himalayan retreats with Vignesh in Rishikesh, India.',
  },
  '/book': {
    title: 'Book a Session — Vignesh Yoga & Wellness',
    description:
      'Enquire about a private or group yoga, meditation or wellness session — online or in person in Rishikesh.',
  },
  '/journal': {
    title: 'Journal — Notes on Practice',
    description: 'Editorial essays on yoga, meditation and holistic wellness from Rishikesh, India.',
  },
  '/contact': {
    title: 'Contact — Vignesh Yoga & Wellness',
    description: 'Get in touch with Vignesh — enquiries, questions and connections.',
  },
};

export function setMeta(path: string) {
  const meta = pageMeta[path] ?? pageMeta['/'];
  document.title = meta.title;
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute('content', meta.description);
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', meta.title);
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute('content', meta.description);
  const ogUrl = document.querySelector('meta[property="og:url"]');
  if (ogUrl) ogUrl.setAttribute('content', `${siteUrl}${path}`);
}

const ORG = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Vignesh Yoga & Wellness',
  description:
    'Yoga, meditation and holistic wellness instruction by Vignesh, a 500-hour certified yoga teacher based in Rishikesh, India.',
  url: siteUrl,
  areaServed: 'Worldwide',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Rishikesh',
    addressRegion: 'Uttarakhand',
    addressCountry: 'IN',
  },
  founder: {
    '@type': 'Person',
    name: 'Vignesh',
    jobTitle: 'Yoga & Meditation Teacher',
  },
};

export function injectStructuredData() {
  if (document.getElementById('ld-org')) return;
  const el = document.createElement('script');
  el.type = 'application/ld+json';
  el.id = 'ld-org';
  el.textContent = JSON.stringify(ORG);
  document.head.appendChild(el);
}
