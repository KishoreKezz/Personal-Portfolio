import { useState, useEffect, useCallback } from 'react';
import Cursor from './components/Cursor';
import Prelander, { shouldShowPrelander } from './components/Prelander';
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

function savedTheme() {
  try {
    return localStorage.getItem('theme') !== 'light';
  } catch {
    return true;
  }
}

export default function App() {
  const [isDark, setIsDark] = useState(savedTheme);
  const [showPrelander, setShowPrelander] = useState(shouldShowPrelander);
  const closePrelander = useCallback(() => setShowPrelander(false), []);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch {
      // Storage can be blocked; the toggle still works for this visit.
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark((prev) => !prev);
  useScrollReveal();

  return (
    <div className="min-h-full bg-[var(--background)] text-[var(--foreground)] transition-colors duration-500">
      {showPrelander && <Prelander onDone={closePrelander} />}
      {/* Hidden from keyboard and screen readers while the entrance is open */}
      <div inert={showPrelander || undefined}>
      <Navbar isDark={isDark} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <MirrorMemory />
        <MirrorMemoryDemo />
        <Experience />
        <MLLab />
        <Projects />
        <Skills />
        <Philosophy />
        <About />
      </main>
      <Footer />
      </div>
      <Cursor />
    </div>
  );
}
