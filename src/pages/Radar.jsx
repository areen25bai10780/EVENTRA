import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Map, Filter, X, Music, Utensils, Palette, TreePine, Zap, ChevronRight, MapPin, Clock, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { eventsData } from '../data/mockData';

// EVENTRA RADAR — uses a cinematic SVG energy zone visualization
// (No Leaflet dependency issues; fully custom for hackathon demo)

const ZONES = [
  {
    id: 'music',
    label: 'Music District',
    emoji: '🎵',
    color: '#7C3AED',
    colorLight: 'rgba(124,58,237,0.15)',
    colorBorder: 'rgba(124,58,237,0.4)',
    cx: '25%', cy: '35%',
    r: 90,
    categories: ['Music'],
  },
  {
    id: 'food',
    label: 'Food Pulse',
    emoji: '🍜',
    color: '#F97316',
    colorLight: 'rgba(249,115,22,0.15)',
    colorBorder: 'rgba(249,115,22,0.4)',
    cx: '65%', cy: '60%',
    r: 75,
    categories: ['Food'],
  },
  {
    id: 'creative',
    label: 'Creative Zone',
    emoji: '🎨',
    color: '#EC4899',
    colorLight: 'rgba(236,72,153,0.15)',
    colorBorder: 'rgba(236,72,153,0.4)',
    cx: '70%', cy: '28%',
    r: 70,
    categories: ['Art', 'Culture'],
  },
  {
    id: 'outdoor',
    label: 'Outdoor Zone',
    emoji: '🌿',
    color: '#10B981',
    colorLight: 'rgba(16,185,129,0.12)',
    colorBorder: 'rgba(16,185,129,0.4)',
    cx: '30%', cy: '70%',
    r: 80,
    categories: ['Outdoor', 'Sports'],
  },
  {
    id: 'tech',
    label: 'Tech Hub',
    emoji: '⚡',
    color: '#06B6D4',
    colorLight: 'rgba(6,182,212,0.12)',
    colorBorder: 'rgba(6,182,212,0.4)',
    cx: '52%', cy: '45%',
    r: 60,
    categories: ['Technology', 'Gaming'],
  },
];

const FILTERS = [
  { label: 'Tonight', key: 'tonight' },
  { label: 'Under ₹500', key: 'budget' },
  { label: 'Music', key: 'music' },
  { label: 'Food', key: 'food' },
  { label: 'Art', key: 'art' },
  { label: 'Hidden Gems', key: 'hidden' },
];

function getZoneEvents(zone, filters) {
  return eventsData.filter(e => {
    const inZone = zone.categories.includes(e.category);
    if (!inZone) return false;
    if (filters.includes('tonight') && !e.tonight) return false;
    if (filters.includes('budget') && e.price > 500) return false;
    if (filters.includes('hidden') && !e.hiddenGem) return false;
    return true;
  });
}

export default function Radar() {
  const [selectedZone, setSelectedZone] = useState(null);
  const [activeFilters, setActiveFilters] = useState([]);
  const [pulseKey, setPulseKey] = useState(0);
  const svgRef = useRef(null);

  useEffect(() => {
    const t = setInterval(() => setPulseKey(k => k + 1), 3000);
    return () => clearInterval(t);
  }, []);

  const toggleFilter = (key) => {
    setActiveFilters(prev => prev.includes(key) ? prev.filter(f => f !== key) : [...prev, key]);
  };

  const zone = selectedZone ? ZONES.find(z => z.id === selectedZone) : null;
  const zoneEvents = zone ? getZoneEvents(zone, activeFilters) : [];

  return (
    <div className="pt-20 min-h-screen">
      {/* Header */}
      <div className="px-5 md:px-8 max-w-7xl mx-auto pt-4 pb-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
              <Map className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="section-label">EVENTRA RADAR</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-heading font-black text-white mb-1">Energy Map</h1>
          <p className="text-white/40 text-sm">Click a zone to explore what's happening there</p>
        </motion.div>

        {/* Filters */}
        <div className="flex gap-2 flex-wrap mt-4">
          {FILTERS.map(f => (
            <button
              key={f.key}
              onClick={() => toggleFilter(f.key)}
              className={`px-3 py-1.5 rounded-full border text-xs font-medium transition-all ${
                activeFilters.includes(f.key)
                  ? 'bg-violet-600/20 border-violet-500/50 text-violet-300'
                  : 'glass border-ev-border text-white/50 hover:text-white hover:border-ev-border2'
              }`}
            >
              {f.label}
            </button>
          ))}
          {activeFilters.length > 0 && (
            <button onClick={() => setActiveFilters([])} className="px-3 py-1.5 rounded-full text-xs text-rose-400 border border-rose-500/30 flex items-center gap-1">
              <X className="w-3 h-3" /> Clear
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-0 max-w-7xl mx-auto px-5 md:px-8 pb-24">
        {/* ── SVG Radar Map ── */}
        <div className="flex-1 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative rounded-3xl overflow-hidden"
            style={{ height: '520px', background: '#07090F', border: '1px solid #1E2D45' }}
          >
            {/* Grid lines */}
            <svg className="absolute inset-0 w-full h-full opacity-[0.08]">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#7C3AED" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>

            {/* Radar sweep animation */}
            <svg className="absolute inset-0 w-full h-full opacity-20" style={{ animation: 'spin 8s linear infinite' }}>
              <defs>
                <radialGradient id="radarGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
                </radialGradient>
              </defs>
              <path d="M 50% 50% L 50% 0 A 50% 50% 0 0 1 100% 50% Z" fill="url(#radarGrad)" />
            </svg>

            {/* Center crosshair */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-1 h-32 bg-gradient-to-b from-transparent via-violet-500/20 to-transparent" />
              <div className="absolute w-32 h-1 bg-gradient-to-r from-transparent via-violet-500/20 to-transparent" />
            </div>

            {/* Zone circles */}
            <svg className="absolute inset-0 w-full h-full">
              {ZONES.map((z) => {
                const events = getZoneEvents(z, activeFilters);
                const active = selectedZone === z.id;

                return (
                  <g key={z.id}>
                    {/* Pulse ring */}
                    <motion.circle
                      key={`${z.id}-${pulseKey}`}
                      cx={z.cx}
                      cy={z.cy}
                      r={z.r}
                      fill="none"
                      stroke={z.color}
                      strokeWidth="1"
                      initial={{ r: z.r, opacity: 0.5 }}
                      animate={{ r: z.r + 30, opacity: 0 }}
                      transition={{ duration: 2, ease: 'easeOut' }}
                    />
                    {/* Zone fill */}
                    <circle
                      cx={z.cx}
                      cy={z.cy}
                      r={active ? z.r + 8 : z.r}
                      fill={z.colorLight}
                      stroke={z.colorBorder}
                      strokeWidth={active ? 2 : 1}
                      style={{ cursor: 'pointer', transition: 'all 0.3s ease' }}
                      onClick={() => setSelectedZone(active ? null : z.id)}
                    />
                  </g>
                );
              })}
            </svg>

            {/* Zone labels (HTML overlay for better fonts) */}
            {ZONES.map((z) => {
              const events = getZoneEvents(z, activeFilters);
              const active = selectedZone === z.id;

              return (
                <button
                  key={`label-${z.id}`}
                  onClick={() => setSelectedZone(active ? null : z.id)}
                  className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1 pointer-events-auto"
                  style={{ left: z.cx, top: z.cy }}
                >
                  <span className="text-2xl">{z.emoji}</span>
                  <span className="text-[10px] font-bold tracking-wider text-white/70 uppercase">
                    {z.label}
                  </span>
                  <span
                    className="text-[9px] font-bold px-2 py-0.5 rounded-full"
                    style={{ background: `${z.color}33`, color: z.color, border: `1px solid ${z.color}55` }}
                  >
                    {events.length} events
                  </span>
                </button>
              );
            })}

            {/* HUD overlay */}
            <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
              <div className="flex items-center gap-2">
                <motion.div
                  className="w-2 h-2 rounded-full bg-emerald-400"
                  animate={{ opacity: [1, 0.4, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
                <span className="text-[10px] text-white/40 font-mono">RADAR ACTIVE · DELHI</span>
              </div>
              <span className="text-[10px] text-white/30 font-mono">
                {eventsData.length} EVENTS TRACKED
              </span>
            </div>

            {/* Bottom instruction */}
            {!selectedZone && (
              <div className="absolute bottom-4 left-0 right-0 text-center pointer-events-none">
                <p className="text-[10px] text-white/30">Tap a zone to explore events</p>
              </div>
            )}
          </motion.div>
        </div>

        {/* ── Zone Event Panel ── */}
        <AnimatePresence>
          {zone && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="lg:w-80 lg:ml-5 mt-5 lg:mt-0"
            >
              <div className="glass-card p-5 h-full" style={{ maxHeight: '520px', overflowY: 'auto' }}>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{zone.emoji}</span>
                    <div>
                      <h3 className="font-heading font-bold text-white text-sm">{zone.label}</h3>
                      <p className="text-[10px] text-white/40">{zoneEvents.length} experiences</p>
                    </div>
                  </div>
                  <button onClick={() => setSelectedZone(null)} className="w-7 h-7 rounded-xl bg-ev-surface flex items-center justify-center">
                    <X className="w-3.5 h-3.5 text-white/40" />
                  </button>
                </div>

                <div className="space-y-3">
                  {zoneEvents.length > 0 ? zoneEvents.map(event => (
                    <Link key={event.id} to={`/event/${event.id}`}>
                      <div className="group flex gap-3 p-3 rounded-xl hover:bg-ev-surface/50 transition-colors cursor-pointer border border-transparent hover:border-ev-border">
                        <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0">
                          <img src={event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-xs text-white truncate group-hover:text-violet-300 transition-colors">{event.title}</h4>
                          <p className="text-[10px] text-white/40 mt-0.5 flex items-center gap-1">
                            <Clock className="w-2.5 h-2.5" />{event.date}
                          </p>
                          <p className="text-amber-400 font-bold text-[10px] mt-0.5">₹{event.price.toLocaleString('en-IN')}</p>
                        </div>
                        <ChevronRight className="w-3.5 h-3.5 text-white/20 group-hover:text-white/60 transition-colors shrink-0 self-center" />
                      </div>
                    </Link>
                  )) : (
                    <p className="text-center text-white/30 text-sm py-8">No events match current filters</p>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
