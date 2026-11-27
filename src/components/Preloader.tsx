import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROFILE } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useCapabilities';

interface PreloaderProps {
  onComplete: () => void;
}

const BOOT_STEPS = [
  'Initializing Neural Architecture...',
  'Loading LLM & RAG Pipelines...',
  'Calibrating 3D Spatial Canvas...',
  'System Ready • Abhishek Choudhary',
];

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const reducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setProgress(100);
      setStepIdx(BOOT_STEPS.length - 1);
      const t = setTimeout(() => {
        setExiting(true);
        setTimeout(onComplete, 200);
      }, 250);
      return () => clearTimeout(t);
    }

    const start = performance.now();
    const duration = 1550;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      setStepIdx(
        pct < 30 ? 0 : pct < 65 ? 1 : pct < 95 ? 2 : 3
      );

      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setExiting(true);
          setTimeout(onComplete, 550);
        }, 180);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete, reducedMotion]);

  const handleSkip = () => {
    setExiting(true);
    setTimeout(onComplete, 300);
  };

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04, filter: 'blur(8px)' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#03040a] px-6 text-white"
          role="status"
          aria-label="Loading portfolio"
        >
          {/* Ambient Glow */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/15 blur-[110px]" />
            <div className="cyber-grid absolute inset-0 opacity-35" />
          </div>

          <div className="relative z-10 flex w-full max-w-md flex-col items-center text-center">
            {/* Orbital AC Monogram */}
            <div className="relative mb-8 flex h-28 w-28 items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full border border-cyan-400/30 border-t-cyan-400"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-2.5 rounded-full border border-purple-500/30 border-b-purple-400"
              />
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-gradient-to-br from-blue-500/20 via-cyan-500/15 to-purple-500/20 font-display text-2xl font-bold tracking-wider shadow-[0_0_30px_rgba(34,211,238,0.28)]"
              >
                {PROFILE.monogram}
              </motion.div>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-display text-xl font-bold tracking-tight sm:text-2xl"
            >
              {PROFILE.name}
            </motion.p>
            <p className="mt-1 font-mono text-xs uppercase tracking-[0.26em] text-cyan-400">
              AI Engineer • Gen AI • Data Science
            </p>

            {/* Progress Bar */}
            <div className="mt-8 w-full">
              <div className="mb-2 flex items-center justify-between font-mono text-xs text-slate-400">
                <span className="truncate pr-3">{BOOT_STEPS[stepIdx]}</span>
                <span className="tabular-nums text-cyan-300">{progress}%</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 shadow-[0_0_16px_rgba(34,211,238,0.6)]"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={handleSkip}
              className="mt-6 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 font-mono text-[11px] uppercase tracking-widest text-slate-400 transition hover:border-cyan-400/50 hover:text-white"
            >
              Skip Intro →
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
