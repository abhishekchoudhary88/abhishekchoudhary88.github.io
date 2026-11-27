import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { MagneticElement } from './MagneticElement';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 py-12 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <div className="flex items-center justify-center gap-2.5 sm:justify-start">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/30 bg-gradient-to-br from-blue-600/30 to-purple-600/30 font-display text-xs font-bold text-white">
              {PROFILE.monogram}
            </span>
            <span className="font-display text-base font-bold text-[var(--text-primary)]">
              {PROFILE.name}
            </span>
          </div>
          <p className="mt-2 font-mono text-xs text-[var(--text-muted)]">
            © 2026 {PROFILE.name} • AI Engineer &amp; Data Scientist • {PROFILE.location}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <motion.a
            whileHover={{ y: -3 }}
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-white/5 text-[var(--text-secondary)] transition hover:border-cyan-400/50 hover:text-cyan-400"
          >
            <Github className="h-4 w-4" />
          </motion.a>
          <motion.a
            whileHover={{ y: -3 }}
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-white/5 text-[var(--text-secondary)] transition hover:border-blue-400/50 hover:text-blue-400"
          >
            <Linkedin className="h-4 w-4" />
          </motion.a>
          <motion.a
            whileHover={{ y: -3 }}
            href={PROFILE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-white/5 text-[var(--text-secondary)] transition hover:border-purple-400/50 hover:text-purple-400"
          >
            <Instagram className="h-4 w-4" />
          </motion.a>
          <motion.a
            whileHover={{ y: -3 }}
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-white/5 text-[var(--text-secondary)] transition hover:border-cyan-400/50 hover:text-cyan-400"
          >
            <Mail className="h-4 w-4" />
          </motion.a>

          <MagneticElement
            onClick={scrollToTop}
            ariaLabel="Back to top"
            className="ml-2 flex h-10 items-center gap-1.5 rounded-xl border border-cyan-400/30 bg-cyan-500/10 px-3.5 font-mono text-xs font-semibold text-cyan-300 transition hover:bg-cyan-500/20"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Top
          </MagneticElement>
        </div>
      </div>
    </footer>
  );
};
