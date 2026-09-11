export default function Philosophy() {
  return (
    <section className="py-24 md:py-36 border-b border-[var(--border)] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Section marker */}
        <div className="flex items-center gap-4 mb-16 reveal">
          <span className="font-mono text-xs text-[var(--muted-foreground)] tracking-[0.2em]">02</span>
          <span className="h-px w-8 bg-[var(--border)]" />
          <span className="font-mono text-xs tracking-[0.2em] uppercase text-[var(--muted-foreground)]">
            Philosophy
          </span>
        </div>

        {/* Large statement */}
        <div className="reveal reveal-delay-1">
          <p className="font-serif italic text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-[1.05] text-[var(--foreground)] max-w-5xl">
            "I like understanding{' '}
            <span className="not-italic font-serif text-[var(--muted-foreground)]">how things work.</span>
          </p>
          <p className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-[1.05] text-[var(--foreground)] mt-2">
            Then I like building them."
          </p>
        </div>

        {/* Decorative rule */}
        <div className="mt-16 flex items-center gap-6 reveal reveal-delay-2">
          <span className="h-px flex-1 max-w-[120px] bg-[var(--border)]" />
          <span className="font-mono text-xs tracking-[0.2em] text-[var(--muted-foreground)] uppercase">
            est. 2025
          </span>
        </div>
      </div>
    </section>
  );
}
