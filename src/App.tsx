import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Layout from '@/components/Layout';
import Faq from '@/components/Faq';
import Home from '@/pages/Home';

const About = lazy(() => import('@/pages/About'));
const Practices = lazy(() => import('@/pages/Practices'));
const Experiences = lazy(() => import('@/pages/Experiences'));
const Book = lazy(() => import('@/pages/Book'));
const Contact = lazy(() => import('@/pages/Contact'));
const JournalIndex = lazy(() =>
  import('@/pages/Journal').then((m) => ({ default: m.JournalIndex })),
);
const JournalArticlePage = lazy(() =>
  import('@/pages/Journal').then((m) => ({ default: m.JournalArticlePage })),
);

function RouteFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-ivory">
      <p className="eyebrow text-sage-deep">Loading</p>
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Layout>
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/practices" element={<Practices />} />
              <Route path="/experiences" element={<Experiences />} />
              <Route path="/book" element={<Book />} />
              <Route path="/journal" element={<JournalIndex />} />
              <Route path="/journal/:slug" element={<JournalArticlePage />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </Suspense>
          <Faq />
        </Layout>
      </BrowserRouter>
    </MotionConfig>
  );
}
