import React from 'react';

export const AmbientBackground: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Lightweight Static Cyber Grid */}
      <div className="cyber-grid absolute inset-0 opacity-65" />

      {/* Zero-Cost Radial Gradient Mesh (no expensive GPU blur filters) */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(620px circle at 12% 18%, rgba(59, 130, 246, 0.14), transparent 65%),
            radial-gradient(640px circle at 88% 36%, rgba(139, 92, 246, 0.13), transparent 65%),
            radial-gradient(540px circle at 48% 82%, rgba(34, 211, 238, 0.09), transparent 65%),
            radial-gradient(ellipse 85% 60% at 50% 0%, transparent 0%, var(--bg-primary) 96%)
          `,
        }}
      />

      {/* Subtle Neural Network SVG Constellation */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full opacity-[0.1]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="neural-line" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="50%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
        <g stroke="url(#neural-line)" strokeWidth="0.12" fill="none">
          <path d="M 8 18 L 24 34 L 46 22 L 72 38 L 92 20" />
          <path d="M 14 72 L 35 58 L 58 76 L 84 62" />
          <path d="M 24 34 L 35 58" />
          <path d="M 72 38 L 58 76" />
        </g>
        <g fill="#22d3ee">
          <circle cx="8" cy="18" r="0.32" />
          <circle cx="24" cy="34" r="0.35" />
          <circle cx="46" cy="22" r="0.3" />
          <circle cx="72" cy="38" r="0.35" />
          <circle cx="92" cy="20" r="0.3" />
          <circle cx="14" cy="72" r="0.3" />
          <circle cx="35" cy="58" r="0.35" />
          <circle cx="58" cy="76" r="0.32" />
          <circle cx="84" cy="62" r="0.3" />
        </g>
      </svg>
    </div>
  );
};
