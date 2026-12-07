import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { setMeta, injectStructuredData, type PageMeta } from '@/lib/seo';

interface UsePageMetaOptions {
  customMeta?: Partial<PageMeta>;
  articleSchema?: {
    title: string;
    description: string;
    datePublished: string;
  };
}

export default function usePageMeta(options?: UsePageMetaOptions) {
  const { pathname, hash } = useLocation();
  const customTitle = options?.customMeta?.title;
  const customDescription = options?.customMeta?.description;
  const customType = options?.customMeta?.type;
  const articleTitle = options?.articleSchema?.title;
  const articleDescription = options?.articleSchema?.description;
  const articleDate = options?.articleSchema?.datePublished;

  useEffect(() => {
    setMeta(
      pathname,
      customTitle || customDescription || customType
        ? { title: customTitle, description: customDescription, type: customType }
        : undefined,
    );
    injectStructuredData(
      articleTitle && articleDescription && articleDate
        ? {
            title: articleTitle,
            description: articleDescription,
            datePublished: articleDate,
            url: `${window.location.origin}${pathname}`,
          }
        : undefined,
    );

  }, [pathname, customTitle, customDescription, customType, articleTitle, articleDescription, articleDate]);

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    let id: string;
    try { id = decodeURIComponent(hash.slice(1)); } catch { return; }
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ block: 'start', behavior: 'instant' });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [pathname, hash]);
}
