import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Bot, Cpu, ExternalLink, Github, Sparkles, Terminal } from 'lucide-react';
import { GENAI_ARCHITECTURES } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';
import { TiltCard } from './TiltCard';

export const GenAISection: React.FC = () => {
  const [activeArchId, setActiveArchId] = useState(GENAI_ARCHITECTURES[0].id);
  const current =
    GENAI_ARCHITECTURES.find((a) => a.id === activeArchId) ||
    GENAI_ARCHITECTURES[0];

  return (
    <section id="genai" className="cv-auto relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="05 // GENERATIVE AI & LLM EXPERTISE"
          title="Production RAG, Multimodal & Agentic Architectures"
          description="Explore how I design grounded LLM systems with FAISS vector indexing, LangChain/LangGraph state graphs, and multimodal inference."
        />

        <div className="glass-panel-strong glow-border rounded-3xl p-5 sm:p-8 lg:p-10">
          {/* Interactive Pipeline Selector */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-6">
            <div className="flex flex-wrap gap-2.5">
              {GENAI_ARCHITECTURES.map((arch) => {
                const active = arch.id === activeArchId;
                return (
                  <button
                    key={arch.id}
                    type="button"
                    onClick={() => setActiveArchId(arch.id)}
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition sm:text-sm ${
                      active
                        ? 'bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 text-white shadow-[0_0_24px_rgba(34,211,238,0.35)]'
                        : 'border border-[var(--border-subtle)] bg-white/5 text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    {arch.title}
                  </button>
                );
              })}
            </div>

            <span className="inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/10 px-3.5 py-1.5 font-mono text-[11px] text-purple-300">
              <Terminal className="h-3.5 w-3.5" />
              {current.badge}
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
            >
              <p className="mb-6 max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {current.description}
              </p>

              {(current.demoUrl || current.githubUrl) && (
                <div className="mb-8 flex flex-wrap items-center gap-3">
                  {current.demoUrl && (
                    <a
                      href={current.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 px-4 py-2 text-xs font-semibold text-white shadow-[0_0_20px_rgba(34,211,238,0.3)] transition hover:brightness-110 sm:text-sm"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Try Live Demo
                    </a>
                  )}
                  {current.githubUrl && (
                    <a
                      href={current.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-white/5 px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-cyan-400/50 hover:text-cyan-400 sm:text-sm"
                    >
                      <Github className="h-4 w-4" />
                      View Source
                    </a>
                  )}
                </div>
              )}

              {/* Animated Pipeline Nodes */}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {current.nodes.map((node, index) => (
                  <div key={node.step} className="relative flex items-stretch">
                    <TiltCard
                      maxTilt={6}
                      className="glass-panel flex w-full flex-col justify-between rounded-2xl border border-[var(--border-subtle)] p-5 transition hover:border-cyan-400/50"
                    >
                      <div>
                        <div className="mb-4 flex items-center justify-between">
                          <span className="font-mono text-xs font-bold text-cyan-400">
                            STAGE // {node.step}
                          </span>
                          {index === 0 ? (
                            <Cpu className="h-4 w-4 text-blue-400" />
                          ) : index === current.nodes.length - 1 ? (
                            <Bot className="h-4 w-4 text-purple-400" />
                          ) : (
                            <Sparkles className="h-4 w-4 text-cyan-400" />
                          )}
                        </div>
                        <h4 className="font-display text-lg font-bold text-[var(--text-primary)]">
                          {node.title}
                        </h4>
                        <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                          {node.detail}
                        </p>
                      </div>

                      <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-white/10">
                        <div
                          className="pipeline-pulse h-full bg-gradient-to-r from-transparent via-cyan-400 to-purple-400"
                          style={{ animationDelay: `${index * 0.45}s` }}
                        />
                      </div>
                    </TiltCard>

                    {index < current.nodes.length - 1 && (
                      <ArrowRight
                        aria-hidden="true"
                        className="absolute -right-3 top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 text-cyan-400 lg:block"
                      />
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
