import { useState, useEffect } from 'react';
import { resumePreviewUrl, resumeUrl } from '../constants';

interface NavbarProps {
  isDark: boolean;
  toggleTheme: () => void;
}

const navLinks = [
  { number: '01', label: 'Mirror Memory', href: '#mirror-memory' },
  { number: '02', label: 'Experience', href: '#experience' },
  { number: '03', label: 'ML Lab', href: '#mllab' },
  { number: '04', label: 'Projects', href: '#projects' },
  { number: '05', label: 'Skills', href: '#skills' },
  { number: '07', label: 'About', href: '#about' },
  { number: '08', label: 'Contact', href: '#contact' },
];

export default function Navbar({ isDark, toggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen && !resumeOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previousOverflow; };
  }, [menuOpen, resumeOpen]);

  useEffect(() => {
    if (!menuOpen && !resumeOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (resumeOpen) {
        setResumeOpen(false);
      } else {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen, resumeOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[var(--background)]/90 backdrop-blur-md border-b border-[var(--border)]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            className="navbar-brand font-mono text-sm tracking-[0.2em] uppercase text-[var(--foreground)] hover:text-[var(--muted-foreground)] transition-colors duration-300"
            data-navbar-brand
          >
            KISHORE V
          </a>

          {/* Desktop right */}
          <div className="navbar-actions flex items-center gap-6">
            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="nav-item-hover w-9 h-9 flex items-center justify-center text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
            >
              {isDark ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="12" cy="12" r="5"/>
                  <line x1="12" y1="1" x2="12" y2="3"/>
                  <line x1="12" y1="21" x2="12" y2="23"/>
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                  <line x1="1" y1="12" x2="3" y2="12"/>
                  <line x1="21" y1="12" x2="23" y2="12"/>
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                </svg>
              )}
            </button>

            {/* Resume link */}
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="hidden md:block font-mono text-xs tracking-[0.18em] uppercase text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors duration-300 cursor-pointer"
            >
              Resume
            </button>

            {/* Menu button */}
            <button
              onClick={() => setMenuOpen(true)}
              className="nav-item-hover font-mono text-xs tracking-[0.18em] uppercase text-[var(--foreground)] hover:text-[var(--muted-foreground)] flex items-center gap-2 px-2 py-1"
            >
              <span className="hidden md:block">Menu</span>
              <span className="w-5 flex flex-col gap-[5px]">
                <span className="block h-px bg-current w-full transition-all duration-300" />
                <span className="block h-px bg-current w-3/4 transition-all duration-300" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen menu overlay */}
      <div
        className={`menu-overlay fixed inset-0 z-[100] bg-[var(--foreground)] ${
          menuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}
      >
        <div className="h-full flex flex-col">
          {/* Menu header */}
          <div className="flex items-center justify-between px-6 md:px-12 h-16">
            <span className="font-mono text-sm tracking-[0.2em] uppercase text-[var(--background)]">
              KISHORE V
            </span>
            <button
              onClick={() => setMenuOpen(false)}
              className="font-mono text-xs tracking-[0.18em] uppercase text-[var(--background)] opacity-60 hover:opacity-100 transition-opacity duration-300 flex items-center gap-2"
            >
              Close
              <span className="w-5 flex flex-col gap-[5px]">
                <span className="block h-px bg-current w-full rotate-45 translate-y-[4px] transition-all duration-300" />
                <span className="block h-px bg-current w-full -rotate-45 -translate-y-[3.5px] transition-all duration-300" />
              </span>
            </button>
          </div>

          {/* Nav links */}
          <nav className="flex-1 min-h-0 overflow-y-auto flex flex-col [justify-content:safe_center] px-6 md:px-12">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="group flex items-baseline gap-6 py-[min(1rem,1.4vh)] border-b border-[var(--background)]/10 last:border-b-0"
              >
                <span className="font-mono text-xs text-[var(--background)]/60 w-6">
                  {link.number}
                </span>
                <span className="font-serif italic text-[length:min(2.25rem,5.5vh)] md:text-[length:min(3.75rem,6.5vh)] text-[var(--background)] group-hover:translate-x-3 transition-transform duration-400 leading-none">
                  {link.label}
                </span>
              </a>
            ))}
          </nav>

          {/* Menu footer */}
          <div className="px-6 md:px-12 pb-10 flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setResumeOpen(true);
              }}
              className="font-mono text-xs tracking-[0.18em] uppercase text-[var(--background)] opacity-50 hover:opacity-100 transition-opacity duration-300 cursor-pointer"
            >
              Resume
            </button>
            <span className="font-mono text-xs text-[var(--background)]/60 tracking-wider">
              Chennai, India
            </span>
          </div>
        </div>
      </div>

      {resumeOpen && (
        <div
          className="fixed inset-0 z-[120] overflow-y-auto bg-[var(--background)]"
          role="dialog"
          aria-modal="true"
          aria-label="Kishore V resume preview"
        >
          <div className="sticky top-0 z-10 border-b border-[var(--border)] bg-[var(--background)]/95 backdrop-blur-md">
            <div className="max-w-[1000px] mx-auto h-16 px-6 md:px-10 flex items-center justify-between">
              <span className="font-mono text-xs tracking-[0.18em] uppercase text-[var(--muted-foreground)]">
                Resume / Kishore V
              </span>
              <div className="flex items-center gap-5">
                <a
                  href={resumeUrl}
                  download="Kishore_V_Resume.pdf"
                  className="font-mono text-xs tracking-[0.16em] uppercase text-[var(--foreground)] hover:text-[var(--muted-foreground)] transition-colors"
                >
                  Download PDF
                </a>
                <button
                  type="button"
                  onClick={() => setResumeOpen(false)}
                  className="nav-item-hover font-mono text-xs tracking-[0.16em] uppercase text-[var(--foreground)] px-2 py-1 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>

          <div className="max-w-[900px] mx-auto px-4 md:px-10 py-8 md:py-12">
            <img
              src={resumePreviewUrl}
              alt="Kishore V resume"
              className="block w-full h-auto border border-[var(--border)] bg-white"
            />
          </div>
        </div>
      )}
    </>
  );
}
