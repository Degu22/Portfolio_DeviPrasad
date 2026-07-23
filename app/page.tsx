'use client';

import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Experience from '../components/Experience';
import Projects from '../components/Projects';
import EducationCertifications from '../components/EducationCertifications';
import GithubSection from '../components/GithubSection';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import ResumeModal from '../components/ResumeModal';

export default function Home() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const handleOpenResume = () => setIsResumeOpen(true);
  const handleCloseResume = () => setIsResumeOpen(false);

  return (
    <main className="min-h-screen bg-[#050816] text-white selection:bg-sky-500/30 selection:text-sky-200">
      {/* Navigation Bar */}
      <Navbar onOpenResume={handleOpenResume} />

      {/* Main Sections */}
      <Hero onOpenResume={handleOpenResume} />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <EducationCertifications />
      <GithubSection />
      <Contact />

      {/* Footer */}
      <Footer />

      {/* Interactive Resume View/Download Modal */}
      <ResumeModal isOpen={isResumeOpen} onClose={handleCloseResume} />
    </main>
  );
}
