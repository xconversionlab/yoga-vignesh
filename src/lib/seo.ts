import { content } from '@/content';

export const siteUrl = typeof window !== 'undefined' ? window.location.origin : content.site.url;

export interface PageMeta {
  title: string;
  description: string;
  type?: 'website' | 'article';
}

export const pageMeta: Record<string, PageMeta> = {
  '/': {
    title: 'Vignesh — Yoga & Wellness, Rishikesh',
    description:
      'Rooted in Rishikesh. Open to the world. 500-hour certified yoga, meditation and breathwork instruction in person and live online.',
  },
  '/about': {
    title: 'About — Vignesh, 500-Hour Certified Yoga Teacher',
    description:
      'Discover Vignesh’s 500-hour teacher training in Rishikesh, Himalayan lineage and grounded approach to contemporary yoga and meditation.',
  },
  '/practices': {
    title: 'Practices — Yoga Asana, Meditation, Breathwork & Wellness',
    description:
      'Explore classical hatha yoga, guided meditation, pranayama breathwork and personalized wellness mentorship with Vignesh.',
  },
  '/experiences': {
    title: 'Experiences — Private Sessions, Online Classes & Immersions',
    description:
      'Practice with Vignesh through private one-to-one teaching, live global online classes, focused workshops and Rishikesh immersions.',
  },
  '/book': {
    title: 'Book a Session — Vignesh Yoga & Wellness',
    description:
      'Begin a personal session enquiry for yoga, meditation or breathwork — live online across timezones or in person in Rishikesh.',
  },
  '/journal': {
    title: 'Journal — Notes on Practice from Rishikesh',
    description:
      'Quiet essays on classical hatha yoga, pranayama, meditation and sustainable daily practice written in Rishikesh, India.',
  },
  '/contact': {
    title: 'Contact — Vignesh Yoga & Wellness',
    description:
      'Write directly to Vignesh regarding private instruction, online schedules, workshops or practice questions.',
  },
};

function upsertMeta(selector: string, attr: 'name' | 'property', key: string, contentVal: string) {
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', contentVal);
}

export function setMeta(path: string, custom?: Partial<PageMeta>) {
  const base = pageMeta[path] ?? pageMeta['/'];
  const title = custom?.title ?? base.title;
  const description = custom?.description ?? base.description;
  const type = custom?.type ?? base.type ?? 'website';
  const canonicalUrl =
    typeof window !== 'undefined' ? `${window.location.origin}${path}` : `${siteUrl}${path}`;

  document.title = title;
  upsertMeta('meta[name="description"]', 'name', 'description', description);
  upsertMeta('meta[property="og:type"]', 'property', 'og:type', type);
  upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
  upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
  upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
  upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', canonicalUrl);
}

const ORG_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Vignesh Yoga & Wellness',
  description: content.site.description,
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
    jobTitle: '500-Hour Certified Yoga & Meditation Instructor',
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: '500-Hour Yoga Teacher Training',
      recognizedBy: {
        '@type': 'Place',
        name: 'Rishikesh, India',
      },
    },
  },
};

export function injectStructuredData(article?: {
  title: string;
  description: string;
  datePublished: string;
  url: string;
}) {
  let orgEl = document.getElementById('ld-org') as HTMLScriptElement | null;
  if (!orgEl) {
    orgEl = document.createElement('script');
    orgEl.type = 'application/ld+json';
    orgEl.id = 'ld-org';
    orgEl.textContent = JSON.stringify(ORG_SCHEMA);
    document.head.appendChild(orgEl);
  }

  let faqEl = document.getElementById('ld-faq') as HTMLScriptElement | null;
  if (!faqEl) {
    faqEl = document.createElement('script');
    faqEl.type = 'application/ld+json';
    faqEl.id = 'ld-faq';
    faqEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: content.faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.answer,
        },
      })),
    });
    document.head.appendChild(faqEl);
  }

  const existingArticle = document.getElementById('ld-article');
  if (article) {
    const el = (existingArticle as HTMLScriptElement | null) ?? document.createElement('script');
    el.type = 'application/ld+json';
    el.id = 'ld-article';
    el.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.title,
      description: article.description,
      datePublished: article.datePublished,
      author: {
        '@type': 'Person',
        name: 'Vignesh',
      },
      mainEntityOfPage: article.url,
    });
    if (!existingArticle) document.head.appendChild(el);
  } else if (existingArticle) {
    existingArticle.remove();
  }
}
