import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { setMeta, injectStructuredData } from '@/lib/seo';

export default function usePageMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    setMeta(pathname);
    injectStructuredData();
    window.scrollTo(0, 0);
  }, [pathname]);
}
