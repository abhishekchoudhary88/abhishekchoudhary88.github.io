import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useCapabilities';
import { SectionHeader } from './SectionHeader';
import { TiltCard } from './TiltCard';

gsap.registerPlugin(ScrollTrigger);

export const ExperienceSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const spineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      if (spineRef.current) {
        gsap.fromTo(
          spineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 75%',
              end: 'bottom 70%',
              scrub: 0.6,
            },
          }
        );
      }

      gsap.from('.exp-card', {
        opacity: 0,
        y: 36,
        duration: 0.7,
        stagger: 0.16,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="experience" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="02 // EXPERIENCE TIMELINE"
          title="1.5 Years Experience + 3-Month Internship"
          description="From applied Data Science & AI engineering at Tech Brain Bucks Infosoft Private Limited to running live AI voice-agent demos and designing prompts at Vaani AI."
        />

        <div ref={containerRef} className="relative pl-6 sm:pl-10">
          {/* Background Track Spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2 top-2 w-0.5 rounded-full bg-[var(--border-subtle)] sm:left-3.5"
          />
          {/* GSAP Animated Glowing Spine */}
          <div
            ref={spineRef}
            aria-hidden="true"
            className="absolute bottom-2 left-2 top-2 w-0.5 origin-top rounded-full bg-gradient-to-b from-blue-500 via-cyan-400 to-purple-500 shadow-[0_0_14px_rgba(34,211,238,0.6)] sm:left-3.5"
          />

          <div className="space-y-8">
            {EXPERIENCES.map((exp) => (
              <div key={exp.id} className="exp-card relative">
                {/* Node Marker */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[22px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 border-cyan-400 bg-[var(--bg-primary)] shadow-[0_0_12px_rgba(34,211,238,0.8)] sm:-left-[32px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                </span>

                <TiltCard
                  maxTilt={3}
                  className="glass-panel glow-border rounded-3xl p-6 sm:p-8"
                >
                  <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-5 md:flex-row md:items-center">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-cyan-400">
                        <Briefcase className="h-3 w-3" />
                        {exp.type}
                      </span>
                      <h3 className="mt-3 font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                        {exp.role}
                      </h3>
                      <p className="mt-1 text-sm font-semibold text-blue-400 sm:text-base">
                        {exp.organization}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-3 font-mono text-xs text-[var(--text-secondary)]">
                      <span className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-white/5 px-3 py-1.5">
                        <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                        {exp.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-white/5 px-3 py-1.5">
                        <MapPin className="h-3.5 w-3.5 text-purple-400" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                    {exp.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {exp.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-lg border border-[var(--border-subtle)] bg-white/5 px-2.5 py-1 font-mono text-xs text-[var(--text-primary)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </TiltCard>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
