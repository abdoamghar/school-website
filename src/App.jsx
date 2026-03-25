import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import News from './components/News';
import Calendar from './components/Calendar';
import Timetables from './components/Timetables';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { useData, useScrollReveal } from './hooks/useData';

const Home = () => {
  const { news, events, timetables } = useData();
  useScrollReveal();

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <div className="reveal">
          <Features />
        </div>
        <div className="reveal" style={{ background: 'var(--bg-light)', padding: '1rem 0' }}>
          <div className="container">
            <div className="glass-card" style={{ textAlign: 'center', padding: '2rem' }}>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Technology Driven <span style={{ color: 'var(--primary)' }}>Learning</span></h2>
              <p style={{ fontSize: '1.2rem', color: 'var(--text-light)', maxWidth: '800px', margin: '0 auto' }}>
                At Ecole Ennahda El Hassania, we believe in the power of technology to transform education.
                With interactive boards in every classroom and a digital-first approach, we prepare our students
                for the challenges of tomorrow.
              </p>
            </div>
          </div>
        </div>
        <div className="reveal">
          <News announcements={news} />
        </div>
        <div className="reveal">
          <Calendar events={events} />
        </div>
        <div className="reveal">
          <Timetables schedules={timetables} />
        </div>
        <div className="reveal">
          <Contact />
        </div>
      </main>
      <Footer />
    </>
  );
};

function App() {
  return (
    <LanguageProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/*" element={<Home />} />
          </Routes>
        </div>
      </Router>
    </LanguageProvider>
  );
}

export default App;
