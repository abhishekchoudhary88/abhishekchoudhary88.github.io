import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Expand, ExternalLink, FileText, ShieldCheck, X } from 'lucide-react';
import { CERTIFICATES, CertificateItem } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';
import { TiltCard } from './TiltCard';

const CERT_CATEGORIES = ['All', 'AI & ML', 'Data & Analytics', 'SQL & Python', 'Training'] as const;

export const CertificatesSection: React.FC = () => {
  const [filter, setFilter] = useState<(typeof CERT_CATEGORIES)[number]>('All');
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);

  const visible =
    filter === 'All'
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.category === filter);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    if (selectedCert) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedCert]);

  return (
    <section id="certificates" className="cv-auto relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="06 // CERTIFICATES"
          title="Verified Credentials & Technical Certifications"
          description="Industry certifications across DeepLearning.AI & Stanford, Meta, IBM, Google, British Airways, Deloitte, HackerRank, Tech Brain Bucks Infosoft Private Limited, and TIPS-G."
        />

        {/* Filter Pills */}
        <div className="mb-10 flex flex-wrap gap-2">
          {CERT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`rounded-xl px-4 py-2 font-mono text-xs font-medium transition ${
                filter === cat
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-[0_0_20px_rgba(34,211,238,0.3)]'
                  : 'glass-panel text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Certificates Grid */}
        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {visible.map((cert, idx) => {
              const isPdf = cert.image.toLowerCase().endsWith('.pdf');
              return (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: Math.min(idx * 0.02, 0.14), duration: 0.25 }}
                >
                  <TiltCard
                    maxTilt={6}
                    onClick={() => setSelectedCert(cert)}
                    className="glass-panel glow-border group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl p-4"
                  >
                    <div className="relative mb-4 aspect-[4/3] w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-slate-950/70">
                      {isPdf ? (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-blue-600/20 via-cyan-500/10 to-purple-600/20 p-4 text-center">
                          <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/35 bg-cyan-500/15 text-cyan-300 shadow-lg transition-transform duration-300 group-hover:scale-110">
                            <FileText className="h-6 w-6" />
                          </div>
                          <span className="font-mono text-[10px] uppercase tracking-widest text-cyan-300">
                            Verified Coursera PDF
                          </span>
                          <span className="mt-1 line-clamp-1 text-xs font-medium text-slate-300">
                            {cert.issuer}
                          </span>
                        </div>
                      ) : (
                        <img
                          src={cert.image}
                          alt={`${cert.title} — ${cert.issuer}`}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        />
                      )}

                      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-black/75 px-3 py-1.5 font-mono text-[11px] text-cyan-300">
                          <Expand className="h-3.5 w-3.5" />
                          Preview
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-cyan-400">
                          <Award className="h-3 w-3" />
                          {cert.issuer}
                        </span>
                        <h3 className="mt-1 font-display text-base font-bold text-[var(--text-primary)]">
                          {cert.title}
                        </h3>
                      </div>
                      <div className="mt-2 flex items-center justify-between gap-2">
                        {cert.date && (
                          <p className="font-mono text-[11px] text-[var(--text-muted)]">
                            Issued {cert.date}
                          </p>
                        )}
                        {cert.verifyUrl && (
                          <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-400">
                            <ShieldCheck className="h-3 w-3" />
                            Verified
                          </span>
                        )}
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Certificate Lightbox Modal (portaled to body so cv-auto containment never offsets fixed positioning) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedCert && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedCert(null)}
                className="fixed inset-0 z-[9996] flex items-center justify-center bg-black/85 p-4 backdrop-blur-lg"
                role="dialog"
                aria-modal="true"
                aria-label={selectedCert.title}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  onClick={(e) => e.stopPropagation()}
                  className="glass-panel-strong glow-border relative max-h-[92vh] w-full max-w-4xl overflow-hidden rounded-3xl p-4 sm:p-6"
                >
                  <div className="mb-4 flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-wider text-cyan-400">
                        {selectedCert.issuer}
                      </p>
                      <h3 className="font-display text-lg font-bold text-[var(--text-primary)] sm:text-2xl">
                        {selectedCert.title}
                      </h3>
                      {selectedCert.credentialNote && (
                        <p className="mt-1 text-xs text-[var(--text-secondary)] sm:text-sm">
                          {selectedCert.credentialNote}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedCert(null)}
                      aria-label="Close certificate preview"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-white/5 text-[var(--text-primary)] transition hover:border-cyan-400 hover:text-cyan-400"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  <div className="max-h-[68vh] overflow-auto rounded-2xl border border-[var(--border-subtle)] bg-black/50">
                    {selectedCert.image.toLowerCase().endsWith('.pdf') ? (
                      <iframe
                        src={selectedCert.image}
                        title={selectedCert.title}
                        className="h-[64vh] w-full bg-white"
                      />
                    ) : (
                      <img
                        src={selectedCert.image}
                        alt={selectedCert.title}
                        className="mx-auto max-h-[66vh] w-auto object-contain"
                      />
                    )}
                  </div>

                  {(selectedCert.verifyUrl ||
                    selectedCert.image.toLowerCase().endsWith('.pdf')) && (
                    <div className="mt-4 flex flex-wrap items-center justify-end gap-3">
                      {selectedCert.verifyUrl && (
                        <a
                          href={selectedCert.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110"
                        >
                          <ShieldCheck className="h-4 w-4" />
                          Verify Credential on Coursera
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                      <a
                        href={selectedCert.image}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-white/5 px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-cyan-400/50 hover:text-cyan-400"
                      >
                        Open Full File
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  )}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
};
