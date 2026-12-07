import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from '@/components/Layout';
import Faq from '@/components/Faq';
import Home from '@/pages/Home';
import About from '@/pages/About';
import Practices from '@/pages/Practices';
import Experiences from '@/pages/Experiences';
import Book from '@/pages/Book';
import { JournalIndex, JournalArticlePage } from '@/pages/Journal';
import Contact from '@/pages/Contact';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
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
        <Faq />
      </Layout>
    </BrowserRouter>
  );
}
