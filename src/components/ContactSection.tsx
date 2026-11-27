import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Github,
  Instagram,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { MagneticElement } from './MagneticElement';
import { SectionHeader } from './SectionHeader';
import { TiltCard } from './TiltCard';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: PROFILE.web3formsKey,
          subject: `Portfolio Inquiry from ${name}`,
          name,
          email,
          message,
        }),
      });

      const data = await response.json();
      if (data.success) {
        setStatus('success');
        setFeedback('Message transmitted successfully! I will respond shortly.');
        setName('');
        setEmail('');
        setMessage('');
      } else {
        setStatus('error');
        setFeedback(data.message || 'Unable to send message right now. Please email directly.');
      }
    } catch {
      setStatus('error');
      setFeedback('Network error while sending. You can email me directly at ' + PROFILE.email);
    }
  };

  return (
    <section id="contact" className="cv-auto relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="08 // CONTACT"
          title="Let’s Build Intelligent Systems Together"
          description="Open to AI Engineer, Data Scientist, Generative AI Developer roles, freelance consulting, and research collaborations."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <TiltCard
              maxTilt={4}
              className="glass-panel glow-border flex h-full flex-col justify-between rounded-3xl p-6 sm:p-8"
            >
              <div>
                <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                  Direct Channels
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  Whether you are hiring for AI/ML engineering, building an LLM/RAG product,
                  or exploring analytics mentorship—drop a message.
                </p>

                <div className="mt-7 space-y-4">
                  <div className="flex items-center gap-3.5 rounded-2xl border border-[var(--border-subtle)] bg-white/[0.03] p-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-400">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                        Location
                      </p>
                      <p className="text-sm font-medium text-[var(--text-primary)]">
                        {PROFILE.location}
                      </p>
                    </div>
                  </div>

                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex items-center gap-3.5 rounded-2xl border border-[var(--border-subtle)] bg-white/[0.03] p-3.5 transition hover:border-cyan-400/50"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                        Email
                      </p>
                      <p className="truncate text-sm font-medium text-[var(--text-primary)]">
                        {PROFILE.email}
                      </p>
                    </div>
                  </a>

                  {PROFILE.phone && (
                    <a
                      href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                      className="flex items-center gap-3.5 rounded-2xl border border-[var(--border-subtle)] bg-white/[0.03] p-3.5 transition hover:border-purple-400/50"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-500/15 text-purple-400">
                        <span className="font-mono text-xs font-bold">+91</span>
                      </div>
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                          Phone
                        </p>
                        <p className="truncate text-sm font-medium text-[var(--text-primary)]">
                          {PROFILE.phone}
                        </p>
                      </div>
                    </a>
                  )}
                </div>
              </div>

              <div className="mt-8 border-t border-[var(--border-subtle)] pt-6">
                <p className="mb-3 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  Verified Social Profiles
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-white/5 px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-cyan-400/50 hover:text-cyan-400"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-white/5 px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-blue-400/50 hover:text-blue-400"
                  >
                    <Linkedin className="h-4 w-4" />
                    LinkedIn
                  </a>
                  <a
                    href={PROFILE.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-white/5 px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-purple-400/50 hover:text-purple-400"
                  >
                    <Instagram className="h-4 w-4" />
                    Instagram
                  </a>
                </div>
              </div>
            </TiltCard>
          </motion.div>

          {/* Right: Interactive Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ delay: 0.1, duration: 0.55 }}
            className="lg:col-span-7"
          >
            <div className="glass-panel-strong glow-border rounded-3xl p-6 sm:p-8">
              <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                Send a Transmission
              </h3>
              <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                Powered by encrypted Web3Forms delivery
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ada Lovelace"
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-white/[0.04] px-4 py-3 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-white/[0.04] px-4 py-3 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about the AI role, project, or collaboration..."
                    className="w-full resize-none rounded-xl border border-[var(--border-subtle)] bg-white/[0.04] px-4 py-3 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                  />
                </div>

                {feedback && (
                  <div
                    role="status"
                    className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm ${
                      status === 'success'
                        ? 'border-emerald-400/40 bg-emerald-500/10 text-emerald-300'
                        : 'border-rose-400/40 bg-rose-500/10 text-rose-300'
                    }`}
                  >
                    {status === 'success' && <CheckCircle2 className="h-4 w-4 shrink-0" />}
                    <span>{feedback}</span>
                  </div>
                )}

                <MagneticElement
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 px-6 py-4 text-sm font-semibold text-white shadow-[0_0_25px_rgba(34,211,238,0.35)] transition hover:brightness-110 disabled:opacity-60 sm:w-auto"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Transmitting...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Message
                    </>
                  )}
                </MagneticElement>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
