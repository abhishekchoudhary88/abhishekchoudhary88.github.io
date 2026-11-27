import React, { Suspense, lazy, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  Download,
  ExternalLink,
  Github,
  Instagram,
  Linkedin,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { HERO_METRICS, PROFILE } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useCapabilities';
import { MagneticElement } from './MagneticElement';
import { TiltCard } from './TiltCard';

const HeroCanvas3D = lazy(() =>
  import('./HeroCanvas3D').then((m) => ({ default: m.HeroCanvas3D }))
);

export const HeroSection: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const [titleIdx, setTitleIdx] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter loop
  useEffect(() => {
    const current = PROFILE.titles[titleIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && typedText.length < current.length) {
      timeout = setTimeout(
        () => setTypedText(current.slice(0, typedText.length + 1)),
        52
      );
    } else if (!isDeleting && typedText.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1750);
    } else if (isDeleting && typedText.length > 0) {
      timeout = setTimeout(
        () => setTypedText(current.slice(0, typedText.length - 1)),
        26
      );
    } else {
      setIsDeleting(false);
      setTitleIdx((prev) => (prev + 1) % PROFILE.titles.length);
    }

    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, titleIdx]);

  const firstName = 'Abhishek';
  const lastName = 'Choudhary';

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-24"
    >
      {/* Interactive 3D Neural Core Canvas (Lazy Loaded) */}
      <div
        aria-hidden="true"
        className="pointer-events-auto absolute inset-0 z-0 opacity-75 lg:left-[28%] lg:opacity-90"
      >
        <Suspense fallback={null}>
          <HeroCanvas3D />
        </Suspense>
      </div>

      {/* Subtle Gradient Readability Veil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            'radial-gradient(circle at 25% 50%, var(--bg-primary) 0%, transparent 65%)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Typography & CTAs */}
          <div className="lg:col-span-7">
            {/* Live Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-4 py-1.5 backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-cyan-300">
                {PROFILE.availability}
              </span>
            </motion.div>

            {/* Letter-by-letter Name Reveal */}
            <h1 className="font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-6xl xl:text-7xl">
              <span className="block text-base font-mono font-medium uppercase tracking-[0.28em] text-[var(--text-secondary)] sm:text-lg mb-3">
                &gt; Hello, World — I&apos;m
              </span>
              <span className="inline-flex flex-wrap">
                {firstName.split('').map((char, i) => (
                  <motion.span
                    key={`f-${i}`}
                    initial={reducedMotion ? false : { opacity: 0, y: 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.08 + i * 0.035,
                      duration: 0.45,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block"
                  >
                    {char}
                  </motion.span>
                ))}
                <span className="w-3 sm:w-4" />
                <span className="text-gradient-ai inline-flex">
                  {lastName.split('').map((char, i) => (
                    <motion.span
                      key={`l-${i}`}
                      initial={reducedMotion ? false : { opacity: 0, y: 28 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 0.38 + i * 0.035,
                        duration: 0.45,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="inline-block"
                    >
                      {char}
                    </motion.span>
                  ))}
                </span>
              </span>
            </h1>

            {/* Typewriter Role */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.5 }}
              className="mt-5 flex min-h-[2.4rem] items-center gap-2 font-mono text-lg font-semibold text-cyan-400 sm:text-2xl"
            >
              <Sparkles className="h-5 w-5 shrink-0 text-purple-400" />
              <span>{typedText}</span>
              <span className="inline-block h-6 w-0.5 animate-pulse bg-cyan-400" />
            </motion.div>

            {/* Bio Headline */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.5 }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
            >
              {PROFILE.headline}
            </motion.p>

            {/* Location & Core Stack Badges */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75, duration: 0.5 }}
              className="mt-5 flex flex-wrap items-center gap-3 text-xs font-mono text-[var(--text-secondary)]"
            >
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5">
                <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                {PROFILE.location}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
                LLMs • RAG • LangGraph • Deep Learning
              </span>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85, duration: 0.5 }}
              className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4"
            >
              <MagneticElement
                href="#projects"
                className="btn-shimmer inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(59,130,246,0.4)] transition hover:brightness-110"
              >
                Explore Projects
                <ArrowDown className="h-4 w-4" />
              </MagneticElement>

              <MagneticElement
                href={PROFILE.resumeUrl}
                target="_blank"
                className="glass-panel inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-semibold text-[var(--text-primary)] transition hover:border-cyan-400/50 hover:text-cyan-400"
              >
                View Resume
                <ExternalLink className="h-4 w-4" />
              </MagneticElement>

              <MagneticElement
                href={PROFILE.resumeUrl}
                download="Abhishek_Choudhary_Resume.pdf"
                className="glass-panel inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-semibold text-[var(--text-primary)] transition hover:border-purple-400/50 hover:text-purple-400"
              >
                <Download className="h-4 w-4" />
                Download CV
              </MagneticElement>
            </motion.div>

            {/* Quick Telemetry Metrics */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.95, duration: 0.5 }}
              className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4"
            >
              {HERO_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="glass-panel rounded-2xl p-3.5 text-left"
                >
                  <p className="font-display text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                    {metric.value}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                    {metric.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Holographic Profile Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex justify-center lg:col-span-5 lg:justify-end"
          >
            {/* Floating GPU Tech Badges */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-2 top-8 z-20 hidden animate-float rounded-2xl border border-cyan-400/30 bg-slate-950/90 px-3.5 py-2 font-mono text-[11px] text-cyan-300 shadow-xl sm:block"
            >
              ⚡ RAG • LangGraph
            </div>
            <div
              aria-hidden="true"
              style={{ animationDelay: '1.8s' }}
              className="pointer-events-none absolute -bottom-3 left-4 z-20 hidden animate-float rounded-2xl border border-purple-400/30 bg-slate-950/90 px-3.5 py-2 font-mono text-[11px] text-purple-300 shadow-xl sm:block"
            >
              🧠 LLMs &amp; Deep Learning
            </div>

            <TiltCard
              maxTilt={8}
              className="glass-panel glow-border w-full max-w-sm rounded-3xl p-6 sm:p-8"
            >
              <div aria-hidden="true" className="holo-scanline" />
              {/* Top Telemetry Bar */}
              <div className="mb-6 flex items-center justify-between font-mono text-[11px] text-[var(--text-secondary)]">
                <span className="flex items-center gap-1.5 text-cyan-400">
                  <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
                  NEURAL.ID // AC-01
                </span>
                <span>{PROFILE.coordinates}</span>
              </div>

              {/* Avatar with Orbital Halo */}
              <div className="relative mx-auto mb-6 flex h-44 w-44 items-center justify-center sm:h-48 sm:w-48">
                <div className="absolute inset-0 animate-spin-slow rounded-full bg-[conic-gradient(from_0deg,#3b82f6,#22d3ee,#8b5cf6,#3b82f6)] p-[2px] opacity-80">
                  <div className="h-full w-full rounded-full bg-[var(--bg-primary)]" />
                </div>
                <img
                  src={PROFILE.photoUrl}
                  alt="Abhishek Choudhary — AI Engineer"
                  className="relative z-10 h-40 w-40 rounded-full object-cover object-[50%_24%] ring-2 ring-cyan-400/20 sm:h-44 sm:w-44"
                />
              </div>

              <div className="text-center">
                <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                  {PROFILE.name}
                </h2>
                <p className="mt-1 font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
                  AI Engineer &amp; Data Scientist
                </p>
                <p className="mt-2 text-xs text-[var(--text-secondary)]">
                  BCA • Manipal University Jaipur
                </p>
              </div>

              {/* Social Links */}
              <div className="mt-6 flex items-center justify-center gap-3">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Abhishek Choudhary GitHub"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-white/5 text-[var(--text-primary)] transition hover:-translate-y-1 hover:border-cyan-400/60 hover:text-cyan-400"
                >
                  <Github className="h-5 w-5" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Abhishek Choudhary LinkedIn"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-white/5 text-[var(--text-primary)] transition hover:-translate-y-1 hover:border-blue-400/60 hover:text-blue-400"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
                <a
                  href={PROFILE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Abhishek Choudhary Instagram"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-white/5 text-[var(--text-primary)] transition hover:-translate-y-1 hover:border-purple-400/60 hover:text-purple-400"
                >
                  <Instagram className="h-5 w-5" />
                </a>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        animate={reducedMotion ? undefined : { y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--text-muted)] transition hover:text-cyan-400 sm:flex"
      >
        <span>Scroll</span>
        <ArrowDown className="h-3.5 w-3.5" />
      </motion.a>
    </section>
  );
};
