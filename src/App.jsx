import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Portfolio from './pages/Portfolio';
import Publications from './pages/Publications';
import CollectionDetail from './pages/CollectionDetail';
import BookDetail from './pages/BookDetail';
import BookReader from './pages/BookReader';
import ReaderPrototype from './pages/ReaderPrototype';
import Legal from './pages/Legal';
import Contact from './pages/Contact';
import Donate from './pages/Donate';
import NotFound from './pages/NotFound';

function App() {
  return (
    <Router>
      <Layout>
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
      </Layout>
    </Router>
  );
}

export default App;
