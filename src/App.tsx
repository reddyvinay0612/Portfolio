import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';

export const App: React.FC = () => {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF9F6] text-[#141413] font-sans antialiased">
        <Navbar onOpenResumeModal={() => setIsResumeModalOpen(true)} />

        <main>
          <Hero onOpenResumeModal={() => setIsResumeModalOpen(true)} />
          <Projects />
          <About />
          <Experience />
          <Certifications />
          <Contact />
        </main>

        <Footer />

        <ResumeModal
          isOpen={isResumeModalOpen}
          onClose={() => setIsResumeModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
};

export default App;
