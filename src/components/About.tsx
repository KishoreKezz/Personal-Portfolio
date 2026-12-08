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
    <section id="about" className="py-24 md:py-36 border-b border-[var(--border)]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Section marker */}
        <div className="flex items-center gap-4 mb-16 reveal">
          <span className="font-mono text-xs text-[var(--muted-foreground)] tracking-[0.2em]">03</span>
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
                Kishore V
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
              <p className="text-base leading-relaxed text-[var(--muted-foreground)] max-w-sm">
                A second-year student drawn to the frontier of intelligent systems and scalable software. Curious about how systems think, scale, and fail — and then how to make them better.
              </p>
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

        {/* Education detail card */}
        <div className="mt-20 reveal reveal-delay-3">
          <div className="border border-[var(--border)] p-8 md:p-10 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0">
            <div className="md:border-r md:border-[var(--border)] md:pr-8">
              <span className="font-mono text-xs tracking-[0.2em] uppercase text-[var(--muted-foreground)] block mb-3">
                Institution
              </span>
              <span className="font-serif text-lg text-[var(--foreground)]">
                Easwari Engineering College, Ramapuram
              </span>
            </div>
            <div className="md:border-r md:border-[var(--border)] md:px-8">
              <span className="font-mono text-xs tracking-[0.2em] uppercase text-[var(--muted-foreground)] block mb-3">
                Programme
              </span>
              <span className="font-serif text-lg text-[var(--foreground)]">
                B.Tech Information Technology
              </span>
            </div>
            <div className="md:pl-8">
              <span className="font-mono text-xs tracking-[0.2em] uppercase text-[var(--muted-foreground)] block mb-3">
                Duration
              </span>
              <span className="font-serif text-lg text-[var(--foreground)]">
                2025 – 2029
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
