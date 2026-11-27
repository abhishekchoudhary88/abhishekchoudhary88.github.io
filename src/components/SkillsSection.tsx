import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BarChart3,
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  Globe,
  Network,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';
import { TiltCard } from './TiltCard';

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'generative-ai': BrainCircuit,
  'machine-learning': Cpu,
  'deep-learning': Network,
  'data-science': Database,
  programming: Code2,
  development: Globe,
  visualization: BarChart3,
};

export const SkillsSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('all');

  const visibleCategories =
    selectedId === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedId);

  return (
    <section id="skills" className="cv-auto relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="03 // TECHNICAL SKILLS"
          title="Full-Stack AI, ML & Data Engineering Arsenal"
          description="Interactive breakdown across Programming, Data Science, Machine Learning, Deep Learning, Generative AI, Development, and BI Visualization."
        />

        {/* Interactive Category Tabs */}
        <div className="mb-10 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedId('all')}
            className={`rounded-xl px-4 py-2 font-mono text-xs font-medium transition ${
              selectedId === 'all'
                ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-[0_0_20px_rgba(34,211,238,0.35)]'
                : 'glass-panel text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            All Categories ({SKILL_CATEGORIES.length})
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedId(cat.id)}
              className={`rounded-xl px-4 py-2 font-mono text-xs font-medium transition ${
                selectedId === cat.id
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-[0_0_20px_rgba(34,211,238,0.35)]'
                  : 'glass-panel text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Animated Skill Bento Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category, idx) => {
              const Icon = CATEGORY_ICONS[category.id] || Cpu;
              const isGenAI = category.id === 'generative-ai';

              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: Math.min(idx * 0.03, 0.18), duration: 0.28 }}
                  className={
                    isGenAI && selectedId === 'all' ? 'md:col-span-2 lg:col-span-2' : ''
                  }
                >
                  <TiltCard
                    maxTilt={5}
                    className="glass-panel glow-border flex h-full flex-col justify-between rounded-3xl p-6 sm:p-7"
                  >
                    <div>
                      <div className="mb-5 flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
                        <div>
                          <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                            {category.title}
                          </h3>
                          <p className="mt-1 text-xs text-[var(--text-secondary)]">
                            {category.subtitle}
                          </p>
                        </div>
                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${category.accent} text-white shadow-lg`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2.5">
                        {category.skills.map((skill, sIdx) => (
                          <motion.div
                            key={skill.name}
                            initial={{ opacity: 0, y: 8 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: sIdx * 0.03 }}
                            whileHover={{ y: -2, scale: 1.03 }}
                            className="group relative flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-white/[0.04] px-3.5 py-2 transition-colors hover:border-cyan-400/50 hover:bg-cyan-500/10"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 transition-transform group-hover:scale-125" />
                            <span className="text-sm font-medium text-[var(--text-primary)]">
                              {skill.name}
                            </span>
                            <span className="hidden rounded bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)] sm:inline-block">
                              {skill.tag}
                            </span>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Subtle Category Progress Accent */}
                    <div className="mt-6 flex items-center justify-between pt-3 font-mono text-[11px] text-[var(--text-muted)]">
                      <span>{category.skills.length} Core Capabilities</span>
                      <span className="text-cyan-400">Production Ready</span>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
