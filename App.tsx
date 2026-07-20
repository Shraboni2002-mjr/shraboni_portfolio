/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Certificates from './components/Certificates';
import Extracurricular from './components/Extracurricular';
import Contact from './components/Contact';
import Footer from './components/Footer';
import InteractiveResume from './components/InteractiveResume';
import { AnimatePresence } from 'motion/react';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  // Dynamic Scroll Section Tracker
  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        'home',
        'about',
        'education',
        'skills',
        'projects',
        'achievements',
        'certificates',
        'extracurricular',
        'contact',
      ];

      const scrollPosition = window.scrollY + 120; // offset for sticky header

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Trigger on initial mount to capture active section
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleOpenResume = () => {
    setIsResumeOpen(true);
  };

  const handleCloseResume = () => {
    setIsResumeOpen(false);
  };

  const handleViewProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="min-h-screen bg-warm-bg text-primary-text selection:bg-accent-green/20 selection:text-accent-green" id="app-root-container">
      {/* Sticky Top Header */}
      <Header activeSection={activeSection} />

      {/* Main Portfolio Sections */}
      <main className="relative z-10" id="main-content-flow">
        {/* Hero Section */}
        <Hero onOpenResume={handleOpenResume} onViewProjects={handleViewProjects} />

        {/* Profile / About Section */}
        <About />

        {/* Academic Background / Education Section */}
        <Education />

        {/* Skills & Competencies Section */}
        <Skills />

        {/* Featured Projects Section */}
        <Projects />

        {/* Honors & Achievements Section */}
        <Achievements />

        {/* Verifiable Certifications Section */}
        <Certificates />

        {/* Extracurricular Engagement Section */}
        <Extracurricular />

        {/* Direct Contact Section */}
        <Contact onOpenResume={handleOpenResume} />
      </main>

      {/* Understated Editorial Footer */}
      <Footer />

      {/* LaTeX-Style CV Modal Panel */}
      <AnimatePresence>
        {isResumeOpen && (
          <InteractiveResume isOpen={isResumeOpen} onClose={handleCloseResume} />
        )}
      </AnimatePresence>
    </div>
  );
}
