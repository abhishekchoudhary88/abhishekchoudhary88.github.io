import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  Bot,
  Car,
  CreditCard,
  ExternalLink,
  Eye,
  Film,
  Github,
  HeartPulse,
  Landmark,
  Languages,
  Laptop,
  Newspaper,
  ScanFace,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { PROJECTS, ProjectCategory, ProjectItem } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';
import { SectionHeader } from './SectionHeader';
import { TiltCard } from './TiltCard';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Gen AI & LLMs',
  'Machine Learning',
  'Deep Learning & CV',
  'Data Analytics & BI',
];

const THEME_GRADIENTS: Record<ProjectItem['visualTheme'], string> = {
  cyan: 'from-cyan-500/25 via-blue-600/15 to-slate-900/40',
  purple: 'from-purple-500/25 via-indigo-600/15 to-slate-900/40',
  blue: 'from-blue-500/25 via-cyan-600/15 to-slate-900/40',
  emerald: 'from-emerald-500/25 via-cyan-600/15 to-slate-900/40',
  amber: 'from-amber-500/25 via-orange-600/15 to-slate-900/40',
  rose: 'from-rose-500/25 via-purple-600/15 to-slate-900/40',
};

const PROJECT_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'abhix-ai-studio': Bot,
  'news-summarizer-rag': Newspaper,
  'laptop-price-prediction': Laptop,
  'cars24-car-price-prediction': Car,
  'stock-market-lstm': TrendingUp,
  'movie-recommendation': Film,
  'face-recognition-attendance': ScanFace,
  'loan-approval-prediction': Landmark,
  'banking-fraud-detection': CreditCard,
  'heart-disease-prediction': HeartPulse,
  'language-detection-nlp': Languages,
  'powerbi-sales-dashboards': BarChart3,
  'netflix-zomato-analytics': Activity,
};

export const ProjectsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const featuredDemos = PROJECTS.filter(
    (p) =>
      (p.id === 'abhix-ai-studio' || p.id === 'news-summarizer-rag') &&
      Boolean(p.demoUrl)
  );

  return (
    <section id="projects" className="cv-auto relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="04 // FEATURED PROJECTS"
          title="AI Systems, Predictive Models & Analytics Builds"
          description="Filter by domain or click any project card to inspect its architecture pipeline, engineering highlights, and verified repositories."
        />

        {/* Featured Live Demo Spotlight for Recruiters */}
        {featuredDemos.length > 0 && (
          <div className="mb-10 grid gap-6 lg:grid-cols-2">
            {featuredDemos.map((featuredDemo) => (
              <motion.div
                key={featuredDemo.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35 }}
                className="glass-panel-strong glow-border relative flex flex-col justify-between overflow-hidden rounded-3xl p-6"
              >
                <div className="cyber-grid pointer-events-none absolute inset-0 opacity-30" />
                <div className="relative z-10 flex flex-1 flex-col justify-between gap-5">
                  <div>
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                        <span className="relative flex h-2 w-2">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                        </span>
                        Live Deployed Demo
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-400/30 bg-purple-500/10 px-3 py-1 font-mono text-[11px] text-purple-300">
                        <Sparkles className="h-3 w-3" />
                        {featuredDemo.metricBadge}
                      </span>
                    </div>

                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                      <div className="flex-1">
                        <h3 className="font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                          {featuredDemo.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {featuredDemo.shortDescription}
                        </p>
                      </div>

                      {featuredDemo.image && (
                        <div
                          onClick={() => setSelectedProject(featuredDemo)}
                          className="group relative aspect-video w-full shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-white/15 bg-slate-950 shadow-lg sm:w-44"
                        >
                          <img
                            src={featuredDemo.image}
                            alt={featuredDemo.title}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        </div>
                      )}
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-1.5">
                      {featuredDemo.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[var(--border-subtle)] bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 border-t border-[var(--border-subtle)] pt-4">
                    <a
                      href={featuredDemo.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 px-4 py-2.5 text-xs font-semibold text-white shadow-[0_0_24px_rgba(34,211,238,0.35)] transition hover:brightness-110 sm:text-sm"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Launch Live Demo
                    </a>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(featuredDemo)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-2.5 text-xs font-semibold text-cyan-300 transition hover:bg-cyan-500/20"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Architecture
                    </button>
                    {featuredDemo.githubUrl && (
                      <a
                        href={featuredDemo.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-white/5 px-3.5 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-cyan-400/50 hover:text-cyan-400"
                      >
                        <Github className="h-3.5 w-3.5" />
                        Code
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Category Filters */}
        <div className="mb-10 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const count =
              cat === 'All'
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.category === cat).length;
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`relative rounded-xl px-4 py-2 font-mono text-xs font-medium transition ${
                  active
                    ? 'bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 text-white shadow-[0_0_22px_rgba(34,211,238,0.35)]'
                    : 'glass-panel text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {cat} <span className="ml-1 opacity-75">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => {
              const Icon = PROJECT_ICONS[project.id] || Bot;
              const gradient = THEME_GRADIENTS[project.visualTheme];

              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: Math.min(idx * 0.025, 0.16), duration: 0.25 }}
                >
                  <TiltCard
                    maxTilt={6}
                    className="glass-panel glow-border group flex h-full flex-col overflow-hidden rounded-3xl"
                  >
                    {/* Visual Preview Header with Project Photo & Hover Zoom */}
                    <div
                      onClick={() => setSelectedProject(project)}
                      className={`relative h-48 cursor-pointer overflow-hidden border-b border-[var(--border-subtle)] bg-gradient-to-br ${gradient} p-4`}
                    >
                      {project.image ? (
                        <>
                          <img
                            src={project.image}
                            alt={`${project.title} preview`}
                            loading="lazy"
                            decoding="async"
                            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-slate-950/55" />
                        </>
                      ) : (
                        <div className="cyber-grid absolute inset-0 opacity-45 transition-transform duration-500 group-hover:scale-110" />
                      )}
                      <div className="relative z-10 flex h-full flex-col justify-between">
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-full border border-white/20 bg-black/55 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-cyan-300 backdrop-blur-md">
                            {project.metricBadge}
                          </span>
                          <span className="rounded-full border border-white/15 bg-black/50 px-2.5 py-1 font-mono text-[10px] text-slate-200 backdrop-blur-md">
                            {project.category}
                          </span>
                        </div>

                        <div className="flex items-end justify-between">
                          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-black/55 text-cyan-300 shadow-lg backdrop-blur-md transition-transform duration-500 group-hover:scale-110">
                            <Icon className="h-5 w-5" />
                          </div>
                          <span className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-black/60 px-2.5 py-1 font-mono text-[10px] text-white/90 opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                            <Eye className="h-3 w-3 text-cyan-400" />
                            Inspect Architecture
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <h3 className="font-display text-xl font-bold text-[var(--text-primary)] transition-colors group-hover:text-cyan-400">
                          {project.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {project.shortDescription}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {project.techStack.slice(0, 4).map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-[var(--border-subtle)] bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)] transition-colors group-hover:border-cyan-400/30"
                            >
                              {tech}
                            </span>
                          ))}
                          {project.techStack.length > 4 && (
                            <span className="rounded-md border border-[var(--border-subtle)] bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-cyan-400">
                              +{project.techStack.length - 4}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Card Actions */}
                      <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-4">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-cyan-400/30 bg-cyan-500/10 px-3 py-2 text-xs font-semibold text-cyan-300 transition hover:bg-cyan-500/20"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          Details
                        </button>

                        {project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} GitHub repository`}
                            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-white/5 px-3 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-cyan-400/50 hover:text-cyan-400"
                          >
                            <Github className="h-3.5 w-3.5" />
                            Code
                          </a>
                        ) : (
                          !project.demoUrl && (
                            <span className="inline-flex items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-white/[0.03] px-3 py-2 font-mono text-[11px] text-[var(--text-muted)]">
                              Code available on request
                            </span>
                          )
                        )}

                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} live demo`}
                            className="inline-flex items-center justify-center gap-1 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-3 py-2 text-xs font-semibold text-white transition hover:brightness-110"
                          >
                            Demo
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </TiltCard>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
