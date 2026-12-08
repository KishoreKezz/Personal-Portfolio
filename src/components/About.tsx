const interests = [
  'Software Engineering',
  'Machine Learning',
  'Artificial Intelligence',
  'RAG Systems',
  'Embeddings',
  'Backend Engineering',
];

const learning = ['Rust', 'Python'];

export default function About() {
  return (
    <section id="about" className="py-12 md:py-16 border-b border-[var(--border)]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Section marker */}
        <div className="flex items-center gap-4 mb-8 reveal">
          <span className="font-mono text-xs text-[var(--signal)] tracking-[0.2em]">07</span>
          <span className="h-px w-8 bg-[var(--border)]" />
          <span className="font-mono text-xs tracking-[0.2em] uppercase text-[var(--muted-foreground)]">
            About & Education
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-0">
          {/* Left column — identity */}
          <div className="lg:col-span-5 lg:pr-12 xl:pr-20">
            <div className="reveal">
              <h2 className="font-serif italic text-5xl md:text-6xl leading-tight text-[var(--foreground)] mb-8">
                About me
              </h2>
              <div className="space-y-1 mb-10">
                <p className="font-mono text-xs tracking-[0.18em] uppercase text-[var(--muted-foreground)]">
                  B.Tech Information Technology
                </p>
                <p className="font-mono text-xs tracking-[0.18em] uppercase text-[var(--muted-foreground)]">
                  Easwari Engineering College, Ramapuram
                </p>
                <p className="font-mono text-xs tracking-[0.18em] uppercase text-[var(--muted-foreground)]">
                  2025 – 2029
                </p>
              </div>
              <div className="space-y-4 text-base leading-relaxed text-[var(--muted-foreground)] max-w-md">
                <p>
                  I'm an Information Technology student who likes to understand systems from the ground up. My work sits where software engineering meets machine learning: retrieval, embeddings and long-term memory for AI, built mainly with Python and Rust.
                </p>
                <p>
                  I question assumptions, learn by experimenting and measure what changes. My aim is to turn that understanding into software that is useful, reliable and open to new possibilities.
                </p>
              </div>
            </div>
          </div>

          {/* Vertical divider */}
          <div className="hidden lg:block lg:col-span-1">
            <div className="h-full w-px bg-[var(--border)] mx-auto" />
          </div>

          {/* Right column — interests & learning */}
          <div className="lg:col-span-6 lg:pl-12 xl:pl-20">
            {/* Interests */}
            <div className="reveal reveal-delay-1 mb-14">
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-[var(--muted-foreground)] mb-6">
                Areas of Interest
              </p>
              <div className="flex flex-wrap gap-2">
                {interests.map((item) => (
                  <span
                    key={item}
                    className="inline-block px-4 py-2 border border-[var(--border)] font-mono text-xs tracking-[0.12em] text-[var(--foreground)] hover:border-[var(--foreground)] hover:bg-[var(--foreground)] hover:text-[var(--background)] transition-all duration-300 cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Currently learning */}
            <div className="reveal reveal-delay-2">
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-[var(--muted-foreground)] mb-6">
                Currently Learning
              </p>
              <div className="space-y-3">
                {learning.map((lang) => (
                  <div key={lang} className="flex items-center gap-4">
                    <span className="w-2 h-px bg-[var(--foreground)]" />
                    <span className="font-serif italic text-2xl text-[var(--foreground)]">{lang}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
