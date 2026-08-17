import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Clock, Users, Heart } from 'lucide-react';
import { useAppContext } from '../App';

export default function EventCard({ event, index = 0, size = 'normal', showMatch = true }) {
  const { savedEvents, toggleSaved } = useAppContext();
  const isSaved = savedEvents.includes(event.id);

  const heights = {
    normal: 'h-[280px] md:h-[320px]',
    large: 'h-[380px] md:h-[440px]',
    wide: 'h-[260px]',
    compact: 'h-[220px]',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="group relative"
    >
      <Link to={`/event/${event.id}`}>
        <div
          className={`relative rounded-2xl overflow-hidden cursor-pointer ${heights[size]} card-lift`}
        >
          {/* Image */}
          <img
            src={event.image}
            alt={event.title}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
          />

          {/* Gradient overlays */}
          <div className={`absolute inset-0 bg-gradient-to-t ${event.gradient} opacity-40 mix-blend-multiply`} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />

          {/* Top badges */}
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {event.happeningNow && (
                <span className="flex items-center gap-1.5 bg-red-500/90 backdrop-blur-sm text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                  LIVE NOW
                </span>
              )}
              {event.hiddenGem && (
                <span className="flex items-center gap-1 bg-amber-500/20 backdrop-blur-sm border border-amber-500/40 text-amber-400 text-[10px] font-bold px-2.5 py-1 rounded-full">
                  💎 HIDDEN GEM
                </span>
              )}
            </div>

            {/* Match Score */}
            {showMatch && event.matchScore && (
              <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-full px-2.5 py-1 flex items-center gap-1">
                <div
                  className="w-5 h-5 rounded-full flex items-center justify-center"
                  style={{ background: `conic-gradient(#7C3AED ${event.matchScore}%, transparent 0)` }}
                >
                  <div className="w-3.5 h-3.5 bg-black/80 rounded-full" />
                </div>
                <span className="text-[10px] font-bold text-violet-400">{event.matchScore}%</span>
              </div>
            )}
          </div>

          {/* Category pill */}
          <div className="absolute top-3 right-3">
            {/* replaced by match score if shown */}
          </div>

          {/* Content */}
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <div className="flex items-end justify-between">
              <div className="flex-1 min-w-0">
                <span className="text-[10px] font-semibold tracking-widest text-white/50 uppercase">{event.category}</span>
                <h3 className={`font-heading font-bold text-white leading-tight group-hover:text-violet-300 transition-colors ${size === 'large' ? 'text-2xl' : 'text-base md:text-lg'}`}>
                  {event.title}
                </h3>
                {size !== 'compact' && event.subtitle && (
                  <p className="text-white/50 text-xs mt-0.5 truncate">{event.subtitle}</p>
                )}
                <div className="flex items-center gap-3 mt-2 text-white/50 text-xs">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />{event.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />{event.location}
                  </span>
                </div>
              </div>
              <div className="ml-3 text-right shrink-0">
                <span className="text-amber-400 font-bold text-base">₹{event.price.toLocaleString('en-IN')}</span>
                <div className="text-white/30 text-[10px] flex items-center gap-0.5 justify-end mt-0.5">
                  <Users className="w-2.5 h-2.5" />{(event.interested / 1000).toFixed(1)}k
                </div>
              </div>
            </div>
          </div>
        </div>
      </Link>

      {/* Save button */}
      <button
        onClick={(e) => { e.preventDefault(); toggleSaved(event.id); }}
        className="absolute top-12 right-3 w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm border border-white/10 flex items-center justify-center transition-all hover:border-rose-500/50"
      >
        <Heart
          className={`w-4 h-4 transition-colors ${isSaved ? 'fill-rose-500 text-rose-500' : 'text-white/60'}`}
        />
      </button>
    </motion.div>
  );
}
