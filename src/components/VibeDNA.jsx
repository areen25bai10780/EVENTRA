import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const dnaConfig = [
  { key: 'energy', label: 'ENERGY', color: '#F97316' },
  { key: 'social', label: 'SOCIAL', color: '#EC4899' },
  { key: 'creative', label: 'CREATIVE', color: '#7C3AED' },
  { key: 'crowd', label: 'CROWD', color: '#06B6D4' },
  { key: 'chill', label: 'CHILL', color: '#10B981' },
];

export default function VibeDNA({ vibeDNA, className = '' }) {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimate(true), 200);
    return () => clearTimeout(timer);
  }, []);

  if (!vibeDNA) return null;

  return (
    <div className={`space-y-3 ${className}`}>
      {dnaConfig.map((bar, i) => (
        <div key={bar.key} className="flex items-center gap-3">
          <span className="text-[10px] font-semibold tracking-widest text-white/40 w-16 shrink-0">
            {bar.label}
          </span>
          <div className="flex-1 h-1.5 rounded-full bg-ev-border overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ backgroundColor: bar.color }}
              initial={{ width: 0 }}
              animate={{ width: animate ? `${vibeDNA[bar.key]}%` : 0 }}
              transition={{ duration: 1, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
          <span className="text-[10px] text-white/30 w-8 text-right shrink-0">
            {vibeDNA[bar.key]}
          </span>
        </div>
      ))}
    </div>
  );
}
