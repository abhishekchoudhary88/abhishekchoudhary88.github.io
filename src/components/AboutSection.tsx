import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Database, Layers, Workflow } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { TiltCard } from './TiltCard';

const PILLARS = [
  {
    icon: Cpu,
    title: 'Generative AI & LLMs',
    text: 'Architecting grounded RAG systems, LangChain/LangGraph agents, and multimodal LLM workflows.',
    color: 'text-cyan-400',
  },
  {
    icon: Layers,
    title: 'Machine & Deep Learning',
    text: 'Training Scikit-learn ensembles, TensorFlow neural nets, LSTMs, and OpenCV vision pipelines.',
    color: 'text-blue-400',
  },
  {
    icon: Database,
    title: 'Data Science & BI',
    text: 'Transforming complex datasets via Python, SQL, PostgreSQL, EDA, and executive Power BI dashboards.',
    color: 'text-purple-400',
  },
  {
    icon: Workflow,
    title: 'Production Delivery',
    text: 'Shipping interactive FastAPI, Flask, and Streamlit applications backed by clean code and Docker.',
    color: 'text-emerald-400',
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="01 // ABOUT ME"
          title="Engineering Intelligence from Raw Data to Autonomous Agents"
          description="Grounded in statistical rigor and modern software engineering, I bridge classical Machine Learning with production Generative AI."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Narrative Panel */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <TiltCard
              maxTilt={4}
              className="glass-panel glow-border h-full rounded-3xl p-6 sm:p-9"
            >
              <div className="mb-4 inline-flex items-center gap-2 rounded-lg border border-blue-500/25 bg-blue-500/10 px-3 py-1 font-mono text-xs text-blue-300">
                <span>PROFILE.OVERVIEW</span>
              </div>
              <div className="space-y-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                <p>
                  I&apos;m <strong className="text-[var(--text-primary)]">Abhishek Choudhary</strong>,
                  an <strong className="text-cyan-400">AI Engineer and Generative AI Developer</strong>{' '}
                  based in Jaipur, Rajasthan, India, with a completed{' '}
                  <strong className="text-[var(--text-primary)]">
                    BCA from Manipal University Jaipur
                  </strong>{' '}
                  (April 2023 – June 2026), currently pursuing my{' '}
                  <strong className="text-[var(--text-primary)]">MCA</strong> (June 2026 – Present).
                </p>
                <p>
                  I work at <strong className="text-[var(--text-primary)]">Vaani AI</strong>{' '}
                  (a product of{' '}
                  <strong className="text-[var(--text-primary)]">
                    Tech Brain Bucks Infosoft Private Limited
                  </strong>
                  ), where I run live demos of AI voice agents for business clients and design
                  agent prompts, call flows, and knowledge bases—including order-taking and
                  hiring-screening agents.
                </p>
                <p>
                  My work also spans LLM applications with Retrieval-Augmented Generation (RAG),
                  chatbots, Machine Learning models, data analysis, and Power BI dashboards built
                  with Python, SQL, and modern AI APIs. I also teach and mentor students in Data
                  Science and AI.
                </p>
              </div>
            </TiltCard>
          </motion.div>

          {/* 4 Capability Bento Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
            {PILLARS.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ delay: index * 0.08, duration: 0.5 }}
                >
                  <TiltCard
                    maxTilt={6}
                    className="glass-panel glow-border flex h-full flex-col justify-between rounded-2xl p-5"
                  >
                    <div>
                      <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-white/5">
                        <Icon className={`h-5 w-5 ${pillar.color}`} />
                      </div>
                      <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {pillar.text}
                      </p>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
