import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Achievements from './components/Achievements';
import SoftSkills from './components/SoftSkills';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [ready, setReady] = useState(false);

  const handleReady = useCallback(() => {
    setReady(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#070204] text-[#f8f3f4]">
        {/* Persistent cinematic film grain */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[70] film-grain"
        />

        {/* Ambient base burgundy vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,#2a0812_0%,#0c0306_45%,#050102_100%)]"
        />

        <Preloader onComplete={handleReady} />
        <CustomCursor />
        <Navbar />

        <main>
          <Hero ready={ready} />
          <About />
          <Skills />
          <Projects />
          <Education />
          <Achievements />
          <SoftSkills />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
