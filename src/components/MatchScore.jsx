import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function MatchScore({ score, size = 'normal', reasons = [] }) {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAnimated(true), 300);
    return () => clearTimeout(t);
  }, []);

  const r = size === 'large' ? 52 : 36;
  const strokeWidth = size === 'large' ? 5 : 4;
  const circumference = 2 * Math.PI * r;
  const svgSize = (r + strokeWidth) * 2 + 8;
  const dashOffset = circumference - (animated ? (score / 100) * circumference : circumference);

  const textSize = size === 'large' ? 'text-3xl' : 'text-xl';
  const labelSize = size === 'large' ? 'text-xs' : 'text-[9px]';

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Ring */}
      <div className="relative" style={{ width: svgSize, height: svgSize }}>
        <svg width={svgSize} height={svgSize} className="-rotate-90">
          {/* Track */}
          <circle
            cx={svgSize / 2}
            cy={svgSize / 2}
            r={r}
            fill="none"
            stroke="#1E2D45"
            strokeWidth={strokeWidth}
          />
          {/* Progress */}
          <motion.circle
            cx={svgSize / 2}
            cy={svgSize / 2}
            r={r}
            fill="none"
            stroke="url(#matchGradient)"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: dashOffset }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          />
          <defs>
            <linearGradient id="matchGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7C3AED" />
              <stop offset="100%" stopColor="#06B6D4" />
            </linearGradient>
          </defs>
        </svg>

        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            className={`${textSize} font-heading font-black text-white leading-none`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            {score}%
          </motion.span>
          <span className={`${labelSize} text-white/40 font-semibold tracking-widest uppercase mt-0.5`}>
            Match
          </span>
        </div>
      </div>

      {/* Reasons */}
      {reasons.length > 0 && (
        <div className="space-y-1.5">
          {reasons.map((reason, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + i * 0.1 }}
              className="flex items-center gap-2 text-sm text-white/60"
            >
              <span className="text-emerald-400">✓</span>
              {reason}
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
