import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Cpu, ExternalLink, Github, Lock, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[9995] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel-strong glow-border relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-white/5 text-[var(--text-primary)] transition hover:border-cyan-400 hover:text-cyan-400"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="pr-12">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-cyan-400">
                  {project.category}
                </span>
                <span className="rounded-full border border-purple-400/30 bg-purple-500/10 px-3 py-1 font-mono text-[11px] text-purple-300">
                  {project.metricBadge}
                </span>
              </div>

              <h3 className="font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                {project.title}
              </h3>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {project.fullDescription}
            </p>

            {project.image && (
              <div className="mt-5 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-slate-950/60">
                <img
                  src={project.image}
                  alt={`${project.title} visual preview`}
                  className="aspect-video w-full object-cover"
                />
              </div>
            )}

            {/* Architecture Flow */}
            <div className="mt-6 rounded-2xl border border-[var(--border-subtle)] bg-white/[0.03] p-4">
              <p className="mb-1.5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-cyan-400">
                <Cpu className="h-3.5 w-3.5" />
                System Pipeline
              </p>
              <p className="font-mono text-xs text-[var(--text-primary)] sm:text-sm">
                {project.architectureNote}
              </p>
            </div>

            {/* Key Highlights */}
            <div className="mt-6">
              <h4 className="mb-3 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                Engineering Highlights
              </h4>
              <ul className="space-y-2.5">
                {project.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div className="mt-6">
              <h4 className="mb-3 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                Technology Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[var(--border-subtle)] bg-white/5 px-3 py-1 font-mono text-xs text-[var(--text-primary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="mt-8 flex flex-wrap gap-3 border-t border-[var(--border-subtle)] pt-5">
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_20px_rgba(34,211,238,0.3)] transition hover:brightness-110"
                >
                  <ExternalLink className="h-4 w-4" />
                  Launch Live Demo
                </a>
              )}
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-white/5 px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition hover:border-cyan-400/50 hover:text-cyan-400"
                >
                  <Github className="h-4 w-4" />
                  View Source on GitHub
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-white/5 px-4 py-2.5 font-mono text-xs text-[var(--text-muted)]">
                  <Lock className="h-3.5 w-3.5" />
                  Local / Applied Build (Repo Not Public)
                </span>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};
