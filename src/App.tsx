import { MotionConfig } from 'framer-motion';
import { About } from './components/About';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Expertise } from './components/Expertise';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { AmbientBackground } from './components/ui/AmbientBackground';
import { BackToTop } from './components/ui/BackToTop';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip text-slate-100">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-obsidian-800 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-cyan-300 focus:ring-2 focus:ring-cyan-400"
        >
          Skip to main content
        </a>

        <AmbientBackground />
        <Navbar />

        <main id="main-content">
          <Hero />
          <About />
          <Expertise />
          <Skills />
          <Projects />
          <Education />
          <Achievements />
          <Contact />
        </main>

        <Footer />
        <BackToTop />
      </div>
    </MotionConfig>
  );
}
