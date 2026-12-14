import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { ParticleBackground } from './components/common/ParticleBackground';
import { ScrollProgress } from './components/common/ScrollProgress';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Experience } from './components/sections/Experience';
import { Skills } from './components/sections/Skills';
import { Projects } from './components/sections/Projects';
import { Education } from './components/sections/Education';
import { Research } from './components/sections/Research';
import { Certifications } from './components/sections/Certifications';
import { GithubLeetcodeStats } from './components/sections/GithubLeetcodeStats';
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

          {/* Section 3: Industry Experience */}
          <Experience />

          {/* Section 4: Technical & Security Skills */}
          <Skills />

          {/* Section 5: Projects Showcase */}
          <Projects />

          {/* Section 6: Education */}
          <Education />

          {/* Section 7: Research Experience */}
          <Research />

          {/* Section 8: Certifications */}
          <Certifications />

          {/* Section 9: GitHub & LeetCode Activity */}
          <GithubLeetcodeStats />

          {/* Section 10: Contact Me */}
          <Contact />
        </main>

        {/* Footer */}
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
