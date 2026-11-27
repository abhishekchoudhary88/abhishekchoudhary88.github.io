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
                  an <strong className="text-cyan-400">AI Engineer, Data Scientist, and Generative AI Developer</strong>{' '}
                  based in Jaipur, Rajasthan, India, with a completed{' '}
                  <strong className="text-[var(--text-primary)]">
                    Bachelor of Computer Applications (BCA)
                  </strong>{' '}
                  from Manipal University Jaipur.
                </p>
                <p>
                  My work spans the full AI lifecycle: exploratory data analysis, statistical
                  modeling, deep neural networks (CNNs, RNNs, LSTMs), and shipping real-world{' '}
                  <strong className="text-[var(--text-primary)]">
                    Large Language Model (LLM)
                  </strong>{' '}
                  applications powered by Retrieval-Augmented Generation (RAG), FAISS vector search,
                  LangChain, and LangGraph.
                </p>
                <p>
                  Through my Data Science &amp; AI training at{' '}
                  <strong className="text-[var(--text-primary)]">RNS IT Solutions</strong> and my
                  role as a <strong className="text-[var(--text-primary)]">Data Science Trainer at TIPS-G Institute</strong>,
                  I combine hands-on engineering with clear technical mentorship—turning complex
                  algorithms into measurable business impact.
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
