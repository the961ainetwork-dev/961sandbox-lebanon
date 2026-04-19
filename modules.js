import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Nav from './components/Nav.jsx';
import Footer from './components/Footer.jsx';

import Home from './pages/Home.jsx';
import Command from './pages/Command.jsx';
import Financial from './pages/Financial.jsx';
import Professional from './pages/Professional.jsx';
import Alwarraq from './pages/Alwarraq.jsx';
import Governance from './pages/Governance.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Routes>
          <Route path="/"              element={<Home />} />
          <Route path="/command"       element={<Command />} />
          <Route path="/financial"     element={<Financial />} />
          <Route path="/professional"  element={<Professional />} />
          <Route path="/alwarraq"      element={<Alwarraq />} />
          <Route path="/governance"    element={<Governance />} />
          <Route path="*"              element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
