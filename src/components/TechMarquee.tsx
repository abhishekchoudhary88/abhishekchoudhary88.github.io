import React from 'react';
import { Sparkles } from 'lucide-react';

const STACK_ITEMS = [
  'Python',
  'Generative AI',
  'LangChain',
  'LangGraph',
  'RAG Pipelines',
  'FAISS Vector DB',
  'Transformers',
  'Hugging Face',
  'OpenAI & Gemini APIs',
  'Scikit-learn',
  'TensorFlow & LSTM',
  'FastAPI & Flask',
  'Streamlit',
  'PostgreSQL & SQL',
  'Power BI & Tableau',
  'Docker',
];

export const TechMarquee: React.FC = () => {
  return (
    <div
      aria-label="Core AI Engineering Technologies"
      className="relative overflow-hidden border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 py-4"
    >
      {/* Edge Fades */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[var(--bg-primary)] to-transparent sm:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[var(--bg-primary)] to-transparent sm:w-28"
      />

      <div className="marquee-track flex w-max items-center gap-6">
        {[...STACK_ITEMS, ...STACK_ITEMS].map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="flex items-center gap-2.5 whitespace-nowrap font-mono text-xs font-medium uppercase tracking-[0.18em] text-[var(--text-secondary)]"
          >
            <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
