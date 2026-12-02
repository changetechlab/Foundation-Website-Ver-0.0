import React, { Suspense, lazy } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';

const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Portfolio = lazy(() => import('./pages/Portfolio'));
const Publications = lazy(() => import('./pages/Publications'));
const CollectionDetail = lazy(() => import('./pages/CollectionDetail'));
const BookDetail = lazy(() => import('./pages/BookDetail'));
const BookReader = lazy(() => import('./pages/BookReader'));
const ReaderPrototype = lazy(() => import('./pages/ReaderPrototype'));
const Legal = lazy(() => import('./pages/Legal'));
const Contact = lazy(() => import('./pages/Contact'));
const Donate = lazy(() => import('./pages/Donate'));
const NotFound = lazy(() => import('./pages/NotFound'));

const PageLoader = () => (
  <div
    className="min-h-[60vh] flex flex-col items-center justify-center px-4 py-16 text-center"
    role="status"
    aria-live="polite"
  >
    <div className="w-9 h-9 rounded-full border-3 border-primary-200 border-t-primary-600 animate-spin mb-3" />
    <p className="text-sm font-medium text-gray-600">Loading CHANGE Foundation…</p>
  </div>
);

function App() {
  return (
    <Router>
      <Layout>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/publications" element={<Publications />} />
            <Route path="/publications/:collectionId" element={<CollectionDetail />} />
            <Route path="/publications/:collectionId/:bookId" element={<BookDetail />} />
            <Route path="/publications/:collectionId/:bookId/read" element={<BookReader />} />
            <Route path="/publications/ved-uvach/ved-uvach-bhag-1/reader-prototype" element={<ReaderPrototype />} />
            <Route path="/legal" element={<Legal />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/donate" element={<Donate />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </Layout>
    </Router>
  );
}

export default App;
