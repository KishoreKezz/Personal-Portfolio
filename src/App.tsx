import { useState, useEffect, useCallback } from 'react';
import IntroAnimation from './components/IntroAnimation';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Philosophy from './components/Philosophy';
import About from './components/About';
import Experience from './components/Experience';
import MirrorMemory from './components/MirrorMemory';
import MirrorMemoryDemo from './components/MirrorMemoryDemo';
import Projects from './components/Projects';
import MLLab from './components/MLLab';
import Skills from './components/Skills';
import Footer from './components/Footer';
import { useScrollReveal } from './hooks/useScrollReveal';

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [introState, setIntroState] = useState<'active' | 'revealing' | 'complete' | 'idle'>(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'idle' : 'active'
  );

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark((prev) => !prev);
  const revealPortfolio = useCallback(() => {
    setIntroState((current) => current === 'active' ? 'revealing' : current);
  }, []);
  const completeIntro = useCallback((skipped: boolean) => {
    setIntroState(skipped ? 'idle' : 'complete');
  }, []);

  useScrollReveal();

  const introVisible = introState === 'active' || introState === 'revealing';
  const introClass = `intro-${introState}`;

  return (
    <>
      <IntroAnimation
        active={introVisible}
        onReveal={revealPortfolio}
        onComplete={completeIntro}
      />
      <div
        className={`portfolio-shell ${introClass} min-h-full bg-[var(--background)] text-[var(--foreground)] transition-colors duration-500`}
        aria-hidden={introVisible || undefined}
        inert={introVisible || undefined}
      >
        <Navbar isDark={isDark} toggleTheme={toggleTheme} />
        <main>
          <Hero />
          <Philosophy />
          <About />

          <Experience />
          <MirrorMemory />
          <MirrorMemoryDemo />
          <Projects />
          <MLLab />
          <Skills />
        </main>
        <Footer />
      </div>
    </>
  );
}
