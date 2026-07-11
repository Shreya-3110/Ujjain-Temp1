import React from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import PlanVisit from './pages/PlanVisit';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import Tenders from './pages/Tenders';
import Tourism from './pages/Tourism';
import Downloads from './pages/Downloads';
import Investor from './pages/Investor';
import Team from './pages/Team';
import Incubation from './pages/Incubation';
import './index.css'; // Global CSS
import './new_pages.css'; // CSS for Tenders, Tourism, Downloads

function App() {
  return (
    <LanguageProvider>
      <Router>
        <div className="app">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/plan" element={<PlanVisit />} />
              <Route path="/about" element={<About />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/tenders" element={<Tenders />} />
              <Route path="/tourism" element={<Tourism />} />
              <Route path="/downloads" element={<Downloads />} />
              <Route path="/investor" element={<Investor />} />
              <Route path="/team" element={<Team />} />
              <Route path="/incubation" element={<Incubation />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </LanguageProvider>
  );
}

export default App;
