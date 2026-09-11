import { useState, useEffect } from 'react';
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

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark((prev) => !prev);

  useScrollReveal();

  return (
    <div className="min-h-full bg-[var(--background)] text-[var(--foreground)] transition-colors duration-500">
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
  );
}
