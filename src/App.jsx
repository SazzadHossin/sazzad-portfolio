import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { ParticleBackground } from './components/common/ParticleBackground';
import { ScrollProgress } from './components/common/ScrollProgress';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Skills } from './components/sections/Skills';
import { Projects } from './components/sections/Projects';
import { Education } from './components/sections/Education';
import { Research } from './components/sections/Research';
import { Certifications } from './components/sections/Certifications';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/layout/Footer';
import { BackToTop } from './components/common/BackToTop';
import { ResumeModal } from './components/ui/ResumeModal';

export function App() {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  return (
    <ThemeProvider>
      <div className="relative min-h-screen selection:bg-brand-500 selection:text-white bg-grid-pattern overflow-x-hidden">
        {/* Top Viewport Scroll Progress Bar */}
        <ScrollProgress />

        {/* Ambient Canvas Particle Animation */}
        <ParticleBackground />

        {/* Header Navigation */}
        <Navbar onOpenResume={() => setIsResumeModalOpen(true)} />

        {/* Main Content Sections */}
        <main>
          {/* Section 1: Hero / Introduction */}
          <Hero onOpenResume={() => setIsResumeModalOpen(true)} />

          {/* Section 2: About Me */}
          <About />

          {/* Section 3: Technical Skills */}
          <Skills />

          {/* Section 4: Projects Showcase */}
          <Projects />

          {/* Section 5: Education */}
          <Education />

          {/* Section 6: AI & Machine Learning Research */}
          <Research />

          {/* Section 7: Certifications */}
          <Certifications />

          {/* Section 8: Contact Me */}
          <Contact />
        </main>

        {/* Section 9: Footer */}
        <Footer />

        {/* Floating Utilities */}
        <BackToTop />

        {/* Interactive CV Modal */}
        <AnimatePresence>
          {isResumeModalOpen && (
            <ResumeModal
              isOpen={isResumeModalOpen}
              onClose={() => setIsResumeModalOpen(false)}
            />
          )}
        </AnimatePresence>
      </div>
    </ThemeProvider>
  );
}

export default App;
