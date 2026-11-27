import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';
import { TiltCard } from './TiltCard';

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="cv-auto relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="07 // EDUCATION"
          title="Academic Foundation & Specialized Training"
          description="Computer Applications degree paired with applied Data Science & AI engineering specialization."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {EDUCATION.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: index * 0.1, duration: 0.55 }}
            >
              <TiltCard
                maxTilt={5}
                className="glass-panel glow-border flex h-full flex-col justify-between rounded-3xl p-6 sm:p-8"
              >
                <div>
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/30 bg-gradient-to-br from-blue-600/25 to-purple-600/25 text-cyan-400">
                      <GraduationCap className="h-6 w-6" />
                    </div>
                    <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-semibold text-emerald-400">
                      {edu.status} • {edu.period}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                    {edu.degree}
                  </h3>
                  <p className="mt-1.5 text-base font-semibold text-cyan-400">
                    {edu.institution}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
                    <MapPin className="h-3.5 w-3.5" />
                    {edu.location}
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-[var(--border-subtle)] pt-5">
                    {edu.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-purple-400" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
