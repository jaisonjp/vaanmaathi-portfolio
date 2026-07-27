import React, { useState } from 'react';
import { Preloader } from './components/Preloader/Preloader';
import { Cursor } from './components/Cursor/Cursor';
import { MouseGlow } from './components/Theme/MouseGlow';
import { Navbar } from './components/Navbar/Navbar';
import { Hero } from './components/Hero/Hero';
import { About } from './components/About/About';
import { Experience } from './components/Experience/Experience';
import { Projects } from './components/Projects/Projects';
import { Skills } from './components/Skills/Skills';
import { Certificates } from './components/Certificates/Certificates';
import { Education } from './components/Education/Education';
import { Achievements } from './components/Achievements/Achievements';
import { Gallery } from './components/Gallery/Gallery';
import { Contact } from './components/Contact/Contact';
import { Footer } from './components/Footer/Footer';
import { ResumeModal } from './components/ui/ResumeModal';

export function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <>
      {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}

      <div className="relative min-h-screen bg-white text-slate-900 selection:bg-blue-600 selection:text-white">
        {/* Special Effects: Custom Cursor & Mouse Glow Spotlight */}
        <Cursor />
        <MouseGlow />

        {/* Blur Floating Navigation */}
        <Navbar onOpenResume={() => setIsResumeOpen(true)} />

        {/* Portfolio Main Content Sections */}
        <main>
          <Hero onOpenResume={() => setIsResumeOpen(true)} />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Certificates />
          <Education />
          <Achievements />
          <Gallery />
          <Contact />
        </main>

        {/* Footer */}
        <Footer />

        {/* ATS Resume Viewer / Download Modal */}
        <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
      </div>
    </>
  );
}

export default App;
