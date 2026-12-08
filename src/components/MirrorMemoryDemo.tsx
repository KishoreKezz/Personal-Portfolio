import { useEffect, useRef, useState, useCallback } from 'react';
import Disclosure from './Disclosure';

// ── deterministic local processing ──────────────────────────────────────────

function cleanText(raw: string): string {
  return raw.replace(/\s+/g, ' ').replace(/[^\x20-\x7E]/g, '').trim();
}

function chunkText(text: string, size = 160, overlap = 32): string[] {
  const chunks: string[] = [];
  let start = 0;
  while (start < text.length) {
    const end = Math.min(start + size, text.length);
    chunks.push(text.slice(start, end).trim());
    if (end === text.length) break;
    start += size - overlap;
  }
  return chunks.filter(c => c.length > 0);
}

function tokenize(text: string): string[] {
  return text.toLowerCase().replace(/[^a-z0-9\s]/g, '').split(/\s+/).filter(Boolean);
}

function scoreChunk(chunk: string, queryTokens: string[]): { score: number; matched: string[] } {
  const ct = tokenize(chunk);
  const matched = queryTokens.filter(q => ct.includes(q));
  return { score: matched.length, matched };
}

function highlightMatched(text: string, matched: string[]): Array<{ text: string; hit: boolean }> {
  if (!matched.length) return [{ text, hit: false }];
  const pattern = new RegExp(`(${matched.map(m => m.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi');
  const parts = text.split(pattern);
  return parts.map(p => ({ text: p, hit: matched.some(m => m.toLowerCase() === p.toLowerCase()) }));
}

// ── constants ────────────────────────────────────────────────────────────────

const INGEST_STAGES = ['INPUT', 'EXTRACT', 'CLEAN', 'CHUNK', 'EMBED', 'STORE'] as const;
type IngestStage = typeof INGEST_STAGES[number];

const STAGE_DELAY = 420; // ms per stage

const PLACEHOLDER_TEXT =
  'Mirror Memory is a Rust library for RAG and long-term agent memory. It extracts text from PDF, DOCX and TXT files, cleans and chunks the content, then runs it through a fine-tuned embedding model. The resulting vectors are stored in Qdrant and retrieved at query time.';

// ── sub-components ───────────────────────────────────────────────────────────

function Mono({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <span style={{ fontFamily: "'JetBrains Mono', monospace", ...style }}>
      {children}
    </span>
  );
}

function PipelineBar({ activeIndex }: { activeIndex: number }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 0, flexWrap: 'wrap', rowGap: '8px' }}>
      {INGEST_STAGES.map((s, i) => {
        const lit = i <= activeIndex;
        const active = i === activeIndex;
        return (
          <div key={s} style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{
              padding: '6px 12px',
              border: `1px solid ${lit ? 'var(--foreground)' : 'var(--border)'}`,
              background: active ? 'var(--foreground)' : lit ? 'var(--hover-bg)' : 'transparent',
              transition: 'all 0.35s cubic-bezier(0.4,0,0.2,1)',
            }}>
              <Mono style={{
                fontSize: '12px', letterSpacing: '0.16em',
                color: active ? 'var(--background)' : lit ? 'var(--foreground)' : 'var(--muted-foreground)',
                transition: 'color 0.35s ease',
              }}>
                {s}
              </Mono>
            </div>
            {i < INGEST_STAGES.length - 1 && (
              <div style={{
                width: '20px', height: '1px',
                background: i < activeIndex ? 'var(--foreground)' : 'var(--border)',
                transition: 'background 0.35s ease',
              }} />
            )}
          </div>
        );
      })}
    </div>
  );
}

interface Chunk { id: string; text: string; index: number }

function ChunkCard({ chunk, highlight, matched }: { chunk: Chunk; highlight: boolean; matched: string[] }) {
  const [hovered, setHovered] = useState(false);
  const parts = highlight && matched.length ? highlightMatched(chunk.text, matched) : null;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        border: `1px solid ${highlight ? 'var(--foreground)' : 'var(--border)'}`,
        padding: '14px 16px',
        background: highlight ? 'var(--hover-bg)' : hovered ? 'var(--hover-bg)' : 'transparent',
        transition: 'all 0.25s ease',
        cursor: 'default',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
        <Mono style={{ fontSize: '12px', letterSpacing: '0.18em', color: 'var(--muted-foreground)', textTransform: 'uppercase' }}>
          CHUNK {String(chunk.index + 1).padStart(2, '0')}
        </Mono>
        <Mono style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
          {chunk.text.length}c
        </Mono>
      </div>
      <p style={{ fontSize: '12px', lineHeight: 1.65, color: 'var(--foreground)', margin: 0 }}>
        {parts ? parts.map((p, i) => (
          <span key={i} style={{
            background: p.hit ? 'var(--foreground)' : 'transparent',
            color: p.hit ? 'var(--background)' : 'inherit',
            padding: p.hit ? '0 2px' : '0',
            borderRadius: '1px',
          }}>{p.text}</span>
        )) : chunk.text}
      </p>
      {highlight && matched.length > 0 && (
        <div style={{ marginTop: '8px', display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {matched.map(m => (
            <Mono key={m} style={{
              fontSize: '12px', letterSpacing: '0.1em',
              border: '1px solid var(--border)',
              padding: '2px 6px', color: 'var(--muted-foreground)',
            }}>
              {m}
            </Mono>
          ))}
        </div>
      )}
    </div>
  );
}

// ── main component ───────────────────────────────────────────────────────────

export default function MirrorMemoryDemo() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  // Ingest state
  const [inputText, setInputText] = useState('');
  const [ingestStage, setIngestStage] = useState<number>(-1); // -1 = idle
  const [isIngesting, setIsIngesting] = useState(false);
  const [chunks, setChunks] = useState<Chunk[]>([]);
  const [stageLogs, setStageLogs] = useState<string[]>([]);

  // Query state
  const [queryText, setQueryText] = useState('');
  const [isQuerying, setIsQuerying] = useState(false);
  const [results, setResults] = useState<Array<Chunk & { score: number; matched: string[] }>>([]);
  const [queryDone, setQueryDone] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.04 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const handleIngest = useCallback(() => {
    const raw = inputText.trim() || PLACEHOLDER_TEXT;
    setIsIngesting(true);
    setIngestStage(0);
    setStageLogs([]);
    setResults([]);
    setQueryDone(false);

    const log = (msg: string) => setStageLogs(prev => [...prev, msg]);

    setTimeout(() => {
      setIngestStage(1);
      log('› Detected plain text input');
      log('› Extracting content...');
    }, STAGE_DELAY);

    setTimeout(() => {
      setIngestStage(2);
      const cleaned = cleanText(raw);
      log(`› Cleaned: ${raw.length} → ${cleaned.length} chars`);
    }, STAGE_DELAY * 2);

    setTimeout(() => {
      setIngestStage(3);
      const cleaned = cleanText(raw);
      const ch = chunkText(cleaned);
      log(`› Produced ${ch.length} chunk${ch.length === 1 ? '' : 's'}`);
    }, STAGE_DELAY * 3);

    setTimeout(() => {
      setIngestStage(4);
      log('› Embedding: simulated in this preview');
      log('› No model runs in your browser');
    }, STAGE_DELAY * 4);

    setTimeout(() => {
      setIngestStage(5);
      const cleaned = cleanText(raw);
      const ch = chunkText(cleaned).map((text, i) => ({
        id: `${Date.now()}-${i}`,
        text,
        index: i,
      }));
      setChunks(prev => {
        const next = [...prev, ...ch].map((c, i) => ({ ...c, index: i }));
        return next;
      });
      log(`› Stored in this page's memory only.`);
      setIsIngesting(false);
      setIngestStage(-1);
      setInputText('');
    }, STAGE_DELAY * 5);
  }, [inputText]);

  const handleQuery = useCallback(() => {
    if (!queryText.trim() || !chunks.length) return;
    setIsQuerying(true);
    setResults([]);
    setQueryDone(false);

    setTimeout(() => {
      const qt = tokenize(queryText);
      const scored = chunks
        .map(c => ({ ...c, ...scoreChunk(c.text, qt) }))
        .filter(c => c.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 4);
      setResults(scored);
      setIsQuerying(false);
      setQueryDone(true);
    }, 800);
  }, [queryText, chunks]);

  const handleClear = () => {
    setChunks([]);
    setResults([]);
    setQueryDone(false);
    setStageLogs([]);
    setQueryText('');
    setInputText('');
  };

  const activeStageLabel = ingestStage >= 0 ? INGEST_STAGES[ingestStage] : null;

  return (
    <section style={{ borderBottom: '1px solid var(--border)' }}>
      <div
        ref={sectionRef}
        className="section-pad"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(20px)',
          transition: 'opacity 0.8s cubic-bezier(0.4,0,0.2,1), transform 0.8s cubic-bezier(0.4,0,0.2,1)',
        }}
      >
        {/* ── Header ── */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px', marginBottom: '20px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
              <div style={{
                border: '1px solid var(--border)', padding: '5px 12px',
                display: 'inline-flex', alignItems: 'center', gap: '8px',
              }}>
                <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: 'var(--muted-foreground)' }} />
                <Mono style={{ fontSize: '12px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted-foreground)' }}>
                  Interactive Preview
                </Mono>
              </div>
              <Mono style={{ fontSize: '12px', color: 'var(--muted-foreground)', letterSpacing: '0.1em' }}>
                · local · no backend · demo only
              </Mono>
            </div>
            <h3 style={{
              fontFamily: "'Instrument Serif', Georgia, serif",
              fontSize: 'clamp(1.6rem, 3vw, 2.4rem)',
              color: 'var(--foreground)', margin: 0, lineHeight: 1.1,
            }}>
              Try the pipeline
            </h3>
          </div>
          {chunks.length > 0 && (
            <button onClick={handleClear} style={{
              background: 'none', border: '1px solid var(--border)',
              padding: '8px 16px', cursor: 'pointer',
              fontFamily: "'JetBrains Mono', monospace", fontSize: '12px',
              letterSpacing: '0.16em', textTransform: 'uppercase',
              color: 'var(--muted-foreground)',
              transition: 'border-color 0.2s, color 0.2s',
            }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--foreground)';
                (e.currentTarget as HTMLElement).style.color = 'var(--foreground)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
                (e.currentTarget as HTMLElement).style.color = 'var(--muted-foreground)';
              }}
            >
              Clear memory
            </button>
          )}
        </div>

        <Disclosure title="Open the interactive demo" hint="Ingest, store and retrieve in your browser">
{/* ── Main grid ── */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))', gap: '1px', background: 'var(--border)' }}>

          {/* ── Panel 1: INGEST ── */}
          <div style={{ background: 'var(--background)', padding: '32px' }}>
            <Mono style={{ fontSize: '12px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted-foreground)', display: 'block', marginBottom: '20px' }}>
              01 · Ingest
            </Mono>

            <textarea
              value={inputText}
              onChange={e => setInputText(e.target.value)}
              placeholder={PLACEHOLDER_TEXT}
              disabled={isIngesting}
              style={{
                width: '100%', minHeight: '140px',
                background: 'var(--secondary)', border: '1px solid var(--border)',
                color: 'var(--foreground)', fontFamily: "'Inter', sans-serif",
                fontSize: '13px', lineHeight: 1.65, padding: '14px',
                resize: 'vertical', outline: 'none',
                boxSizing: 'border-box',
                opacity: isIngesting ? 0.5 : 1,
                transition: 'opacity 0.3s ease',
              }}
              onFocus={e => { e.currentTarget.style.borderColor = 'var(--foreground)'; }}
              onBlur={e => { e.currentTarget.style.borderColor = 'var(--border)'; }}
            />

            <div style={{ marginTop: '16px', display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <button
                onClick={handleIngest}
                disabled={isIngesting}
                style={{
                  background: isIngesting ? 'var(--muted)' : 'var(--foreground)',
                  color: isIngesting ? 'var(--muted-foreground)' : 'var(--background)',
                  border: 'none', padding: '10px 20px', cursor: isIngesting ? 'not-allowed' : 'pointer',
                  fontFamily: "'JetBrains Mono', monospace", fontSize: '12px',
                  letterSpacing: '0.18em', textTransform: 'uppercase',
                  transition: 'background 0.25s ease, color 0.25s ease',
                }}
              >
                {isIngesting ? `${activeStageLabel}...` : 'Add to Memory'}
              </button>
              {!inputText && !isIngesting && (
                <Mono style={{ fontSize: '12px', color: 'var(--muted-foreground)', letterSpacing: '0.1em' }}>
                  ← uses placeholder if empty
                </Mono>
              )}
            </div>

            {/* Pipeline bar */}
            {(isIngesting || stageLogs.length > 0) && (
              <div style={{ marginTop: '24px' }}>
                <PipelineBar activeIndex={ingestStage} />
              </div>
            )}

            {/* Stage log */}
            {stageLogs.length > 0 && (
              <div style={{
                marginTop: '16px',
                background: 'var(--secondary)', border: '1px solid var(--border)',
                padding: '12px', maxHeight: '100px', overflowY: 'auto',
              }}>
                {stageLogs.map((log, i) => (
                  <Mono key={i} style={{
                    fontSize: '12px', display: 'block', lineHeight: 1.8,
                    color: i === stageLogs.length - 1 ? 'var(--foreground)' : 'var(--muted-foreground)',
                  }}>
                    {log}
                  </Mono>
                ))}
              </div>
            )}
          </div>

          {/* ── Panel 2: MEMORY BANK ── */}
          <div style={{ background: 'var(--background)', padding: '32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '20px' }}>
              <Mono style={{ fontSize: '12px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted-foreground)' }}>
                02 · Memory Bank
              </Mono>
              {chunks.length > 0 && (
                <Mono style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                  {chunks.length} chunk{chunks.length === 1 ? '' : 's'}
                </Mono>
              )}
            </div>

            {chunks.length === 0 ? (
              <div style={{
                border: '1px dashed var(--border)', padding: '40px 24px',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px',
              }}>
                <Mono style={{ fontSize: '12px', color: 'var(--muted-foreground)', letterSpacing: '0.14em', textTransform: 'uppercase' }}>
                  Empty
                </Mono>
                <Mono style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                  Add text to populate memory
                </Mono>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '340px', overflowY: 'auto' }}>
                {chunks.map(c => {
                  const result = results.find(r => r.id === c.id);
                  return (
                    <ChunkCard
                      key={c.id}
                      chunk={c}
                      highlight={!!result}
                      matched={result?.matched ?? []}
                    />
                  );
                })}
              </div>
            )}
          </div>

          {/* ── Panel 3: QUERY ── */}
          <div style={{ background: 'var(--background)', padding: '32px' }}>
            <Mono style={{ fontSize: '12px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted-foreground)', display: 'block', marginBottom: '20px' }}>
              03 · Retrieve
            </Mono>

            <input
              type="text"
              value={queryText}
              onChange={e => setQueryText(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') handleQuery(); }}
              placeholder="e.g. What does Mirror Memory do?"
              disabled={!chunks.length || isQuerying}
              style={{
                width: '100%', height: '44px',
                background: 'var(--secondary)', border: '1px solid var(--border)',
                color: 'var(--foreground)', fontFamily: "'Inter', sans-serif",
                fontSize: '13px', padding: '0 14px', outline: 'none',
                boxSizing: 'border-box',
                opacity: !chunks.length ? 0.4 : 1,
                transition: 'opacity 0.3s ease',
              }}
              onFocus={e => { e.currentTarget.style.borderColor = 'var(--foreground)'; }}
              onBlur={e => { e.currentTarget.style.borderColor = 'var(--border)'; }}
            />

            <button
              onClick={handleQuery}
              disabled={!chunks.length || !queryText.trim() || isQuerying}
              style={{
                marginTop: '12px',
                background: (!chunks.length || !queryText.trim() || isQuerying) ? 'transparent' : 'var(--foreground)',
                color: (!chunks.length || !queryText.trim() || isQuerying) ? 'var(--muted-foreground)' : 'var(--background)',
                border: `1px solid ${(!chunks.length || !queryText.trim() || isQuerying) ? 'var(--border)' : 'var(--foreground)'}`,
                padding: '10px 20px', cursor: (!chunks.length || !queryText.trim() || isQuerying) ? 'not-allowed' : 'pointer',
                fontFamily: "'JetBrains Mono', monospace", fontSize: '12px',
                letterSpacing: '0.18em', textTransform: 'uppercase',
                transition: 'all 0.25s ease',
              }}
            >
              {isQuerying ? 'Scanning...' : 'Retrieve'}
            </button>

            {!chunks.length && (
              <Mono style={{ display: 'block', marginTop: '12px', fontSize: '12px', color: 'var(--muted-foreground)' }}>
                Add text to memory first
              </Mono>
            )}

            {/* Results */}
            {queryDone && (
              <div style={{ marginTop: '24px' }}>
                <Mono style={{ fontSize: '12px', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--muted-foreground)', display: 'block', marginBottom: '12px' }}>
                  {results.length > 0
                    ? `${results.length} matching chunk${results.length === 1 ? '' : 's'} — see memory bank`
                    : 'No keyword matches found'}
                </Mono>
                {results.length > 0 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {results.map(r => (
                      <div key={r.id} style={{ display: 'flex', alignItems: 'center', gap: '10px', border: '1px solid var(--border)', padding: '10px 14px' }}>
                        <Mono style={{ fontSize: '12px', color: 'var(--muted-foreground)', whiteSpace: 'nowrap' }}>
                          CHUNK {String(r.index + 1).padStart(2, '0')}
                        </Mono>
                        <div style={{ flex: 1, height: '2px', background: 'var(--border)', position: 'relative', overflow: 'hidden' }}>
                          <div style={{
                            position: 'absolute', left: 0, top: 0, height: '100%',
                            width: `${Math.min(100, (r.score / Math.max(...results.map(x => x.score))) * 100)}%`,
                            background: 'var(--foreground)',
                            transition: 'width 0.6s cubic-bezier(0.4,0,0.2,1)',
                          }} />
                        </div>
                        <Mono style={{ fontSize: '12px', color: 'var(--muted-foreground)', whiteSpace: 'nowrap' }}>
                          {r.score} match{r.score === 1 ? '' : 'es'}
                        </Mono>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* ── Footer note ── */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', maxWidth: '560px', marginTop: '32px' }}>
          <span style={{ width: '1px', minHeight: '40px', background: 'var(--border)', flexShrink: 0, marginTop: '3px' }} />
          <Mono style={{ fontSize: '12px', lineHeight: 1.7, color: 'var(--muted-foreground)' }}>
            This preview uses local keyword overlap, not vector similarity. Embedding inference, vector storage and semantic retrieval run in the Rust library, not in your browser.
          </Mono>
        </div>
</Disclosure>

      </div>
    </section>
  );
}
