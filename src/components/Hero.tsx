import { useState } from 'react';
import portrait from '../imports/Kish_Portfolio.webp';
import { resumeUrl } from '../constants';
import PointField from './PointField';

// Each entry is one searchable "document" and one cluster in the point field.
const documents = [
  {
    name: 'Mirror Memory',
    href: '#mirror-memory',
    keywords: 'building build mirror memory rag rust library flagship agent agents retrieval vector qdrant chunking chunks documents ingestion llm demo pipeline',
    answer: 'Mirror Memory: a Rust library for RAG and long-term AI agent memory, currently in development.',
  },
  {
    name: 'ML Lab',
    href: '#mllab',
    keywords: 'ml lab embedding embeddings results model models fine tuned tuning finetuning recall ndcg mrr beir benchmark evaluation accuracy bge gooaq candle safetensors inference training machine learning',
    answer: 'Fine-tuned BAAI/bge-small-en-v1.5 on GooAQ: 82.37% Recall@1 and 90.75% NDCG@10.',
  },
  {
    name: 'About',
    href: '#about',
    keywords: 'about education where study studying college easwari degree btech information technology student university chennai interests learning who',
    answer: 'B.Tech Information Technology at Easwari Engineering College, 2025–2029.',
  },
  {
    name: 'Experience',
    href: '#experience',
    keywords: 'experience intern internship work working job company solved deepsearch remote role career',
    answer: 'Deepsearch Intern at Solved Mirror, working on retrieval and memory.',
  },
  {
    name: 'Skills',
    href: '#skills',
    keywords: 'skills skill languages python rust pytorch tensorflow scikit transformers qdrant candle flask fastapi rest restapi api html css stack tools technology technologies web',
    answer: 'Python, Rust, PyTorch, Sentence Transformers, Candle and Qdrant.',
  },
  {
    name: 'Projects',
    href: '#projects',
    keywords: 'projects project featured portfolio agro agriculture farm complaint nlp classification attendance face recognition opencv insightface mediapipe mnist digit handwritten cnn',
    answer: 'Agro Smart Monitor, a complaint management system, smart attendance and handwritten digit classification.',
  },
  {
    name: 'Philosophy',
    href: '#philosophy',
    keywords: 'philosophy approach mindset values believe motivation deconstruct obvious reimagine possible curious curiosity',
    answer: 'Deconstruct the obvious. Reimagine the possible.',
  },
  {
    name: 'Contact',
    href: '#contact',
    keywords: 'contact email mail reach hire hiring talk connect github linkedin message collaborate opportunities resume',
    answer: 'Email me, or find me on GitHub and LinkedIn.',
  },
];

// One button per section; each label is also a keyword for that section.
const suggestions = documents.map((doc) => doc.name);

const stopWords = new Set('a an the are you your is do does what of in at me my can how to for on'.split(' '));

const metrics = [
  { value: '82.37%', label: 'Recall@1' },
  { value: '90.75%', label: 'NDCG@10' },
  { value: '88.37%', label: 'MRR@10' },
];

function queryWords(query: string) {
  return (query.toLowerCase().match(/[a-z0-9]+/g) ?? []).filter((w) => w.length > 1 && !stopWords.has(w));
}

function findDocument(words: string[]) {
  const scores = documents.map((doc) => {
    const keywords = doc.keywords.split(' ');
    return words.filter((w) => keywords.some((k) => k === w || (w.length > 3 && k.startsWith(w)))).length;
  });
  const best = Math.max(...scores);
  return best > 0 ? scores.indexOf(best) : -1;
}

export default function Hero() {
  const [query, setQuery] = useState('');
  const words = queryWords(query);
  const hit = findDocument(words);
  const match = documents[hit];

  return (
    <section className="cover">
      <PointField labels={documents.map((doc) => doc.name)} active={hit} />

      <div className="cover-inner">
        <div className="cover-status font-mono">
          <span className="flex items-center gap-2.5">
            <span className="pulse-dot w-2 h-2 shrink-0 rounded-full bg-[var(--signal)]" />
            Open to ML & software engineering internships
          </span>
          <span>Chennai, India</span>
        </div>

        <div className="cover-main">
          <img className="cover-portrait" src={portrait} width={920} height={1380} alt="Portrait of Kishore V" />

          <h1 className="cover-name font-serif" aria-label="Kishore V">
            <span aria-hidden="true">
              <i>Kishore <span className="not-italic">V</span></i>
            </span>
          </h1>

          <p className="cover-role">I build retrieval and memory systems for AI, in Rust and Python.</p>

          <div className="cover-search">
            <label className="cover-input font-mono">
              <span aria-hidden="true">›</span>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Ask about my work…"
                aria-label="Search this portfolio"
                autoComplete="off"
              />
            </label>

            <div className="cover-chips">
              {suggestions.map((text) => (
                <button key={text} type="button" className="font-mono" onClick={() => setQuery(text)}>
                  {text}
                </button>
              ))}
            </div>

            <div className="cover-answer" aria-live="polite">
              <span className="cover-source font-mono">
                {match ? `Source · ${match.name}` : words.length ? 'No keyword match' : 'Keyword search · runs in your browser'}
              </span>
              {match ? (
                <>
                  {match.answer}{' '}
                  <a href={match.href} className="underline underline-offset-4">Go to section</a>
                </>
              ) : words.length ? (
                'Try asking about projects, skills or education.'
              ) : (
                'Type a question or pick one above.'
              )}
            </div>
          </div>

          <div className="cover-actions">
            <a
              href="#mirror-memory"
              className="btn-lift inline-flex items-center justify-center h-12 px-8 bg-[var(--foreground)] text-[var(--background)] font-mono text-xs tracking-[0.2em] uppercase"
            >
              View Projects
            </a>
            <a
              href={resumeUrl}
              download="Kishore_V_Resume.pdf"
              className="btn-lift inline-flex items-center justify-center h-12 px-8 border border-[var(--border)] text-[var(--foreground)] font-mono text-xs tracking-[0.2em] uppercase hover:border-[var(--foreground)]"
            >
              Download Resume
            </a>
          </div>
        </div>

        <div className="cover-footer font-mono">
          <dl className="cover-metrics">
            {metrics.map((metric) => (
              <div key={metric.label}>
                <dt>{metric.label}</dt>
                <dd className="font-serif">{metric.value}</dd>
              </div>
            ))}
          </dl>
          <span>Fine-tuned embedding model · BEIR</span>
        </div>
      </div>
    </section>
  );
}
