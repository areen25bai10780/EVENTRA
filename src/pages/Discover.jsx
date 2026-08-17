import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import {
  Search, MapPin, ArrowRight, Clock, Sparkles, ChevronRight,
  Zap, Moon, Compass, Users, Gem, Globe, Coffee, X
} from 'lucide-react';
import { eventsData, vibeChips, getHiddenGems, getTonightEvents, getAfterDarkEvents, getWorthDetourEvents } from '../data/mockData';
import EventCard from '../components/EventCard';
import { useAppContext } from '../App';

// ─── Animated section wrapper ─────────────────────────────────────────────────

function Section({ children, className = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 36 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

// ─── Section Header ───────────────────────────────────────────────────────────

function SectionHeader({ icon: Icon, iconColor, label, badge, title, subtitle, viewAll }) {
  return (
    <div className="flex items-start justify-between mb-6 md:mb-8">
      <div>
        <div className="flex items-center gap-2 mb-2">
          {badge === 'live' && <span className="live-dot" />}
          {Icon && <Icon className="w-4 h-4" style={{ color: iconColor || '#7C3AED' }} />}
          <span className="section-label">{label}</span>
        </div>
        <h2 className="text-2xl md:text-3xl font-heading font-bold text-white">{title}</h2>
        {subtitle && <p className="text-white/40 text-sm mt-1">{subtitle}</p>}
      </div>
      {viewAll && (
        <Link to={viewAll} className="flex items-center gap-1 text-sm text-violet-400 hover:text-violet-300 transition-colors font-medium shrink-0 mt-1">
          View all <ChevronRight className="w-4 h-4" />
        </Link>
      )}
    </div>
  );
}

// ─── Surprise Me Modal ────────────────────────────────────────────────────────

function SurpriseModal({ event, onClose }) {
  const navigate = useNavigate();
  if (!event) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-lg" onClick={onClose} />
      <motion.div
        className="relative w-full max-w-md glass-card overflow-hidden"
        initial={{ scale: 0.85, y: 40 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.85, y: 40 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      >
        {/* Header image */}
        <div className="relative h-52 overflow-hidden">
          <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
          <div className={`absolute inset-0 bg-gradient-to-t ${event.gradient} opacity-50 mix-blend-multiply`} />
          <div className="absolute inset-0 bg-gradient-to-t from-ev-card to-transparent" />
          <button onClick={onClose} className="absolute top-3 right-3 w-8 h-8 bg-black/40 backdrop-blur-sm rounded-full flex items-center justify-center">
            <X className="w-4 h-4 text-white" />
          </button>
          <div className="absolute bottom-3 left-4">
            <span className="text-[10px] font-bold tracking-widest text-white/50 uppercase">{event.category}</span>
            <h3 className="text-xl font-heading font-bold text-white">{event.title}</h3>
          </div>
        </div>

        <div className="p-5">
          {/* AI Explanation */}
          <div className="flex items-start gap-3 mb-5">
            <div className="w-8 h-8 rounded-xl bg-violet-500/20 border border-violet-500/30 flex items-center justify-center shrink-0 mt-0.5">
              <Sparkles className="w-4 h-4 text-violet-400" />
            </div>
            <div>
              <p className="text-xs text-violet-400 font-semibold mb-1">EVENTRA RECOMMENDS</p>
              <p className="text-sm text-white/70 leading-relaxed">{event.aiReason}</p>
            </div>
          </div>

          {/* Quick details */}
          <div className="grid grid-cols-2 gap-2 mb-5">
            {[
              { label: 'Price', value: `₹${event.price.toLocaleString('en-IN')}`, color: 'text-amber-400' },
              { label: 'Distance', value: event.distance, color: 'text-cyan-400' },
              { label: 'Time', value: event.time, color: 'text-white' },
              { label: 'Match', value: `${event.matchScore}%`, color: 'text-violet-400' },
            ].map(({ label, value, color }) => (
              <div key={label} className="bg-ev-surface/50 rounded-xl p-3">
                <p className="text-[10px] text-white/40 uppercase tracking-wider">{label}</p>
                <p className={`font-bold text-sm mt-0.5 ${color}`}>{value}</p>
              </div>
            ))}
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => navigate(`/event/${event.id}`)}
              className="flex-1 bg-violet-600 hover:bg-violet-500 text-white font-bold py-3 rounded-xl text-sm transition-colors"
            >
              View Event
            </button>
            <button
              onClick={() => navigate(`/event/${event.id}/ticketing`)}
              className="flex-1 bg-amber-500 hover:bg-amber-400 text-black font-bold py-3 rounded-xl text-sm transition-colors"
            >
              Book Now
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Discover Page ────────────────────────────────────────────────────────────

export default function Discover() {
  const { activeVibe, setActiveVibe } = useAppContext();
  const [searchQuery, setSearchQuery] = useState('');
  const [surpriseEvent, setSurpriseEvent] = useState(null);
  const [showSearch, setShowSearch] = useState(false);
  const navigate = useNavigate();

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  // Filtered events by vibe
  const vibeFiltered = activeVibe
    ? eventsData.filter(vibeChips.find(v => v.id === activeVibe)?.filter || (() => false))
    : [];

  const tonight = getTonightEvents();
  const hiddenGems = getHiddenGems();
  const afterDark = getAfterDarkEvents();
  const worthDetour = getWorthDetourEvents();
  const trending = eventsData.filter(e => e.trending);
  const peopleLikeYou = eventsData.filter(e => e.vibeDNA?.social > 80).slice(0, 4);

  // Search
  const searchResults = searchQuery.length > 1
    ? eventsData.filter(e =>
        e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.tags?.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : [];

  // Surprise Me
  const handleSurprise = () => {
    const candidates = eventsData.filter(e => e.matchScore >= 85);
    const pick = candidates[Math.floor(Math.random() * candidates.length)];
    setSurpriseEvent(pick);
  };

  return (
    <div className="pt-20 min-h-screen">

      {/* ── HERO ──────────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[92vh] flex flex-col justify-center overflow-hidden px-5 md:px-8">
        {/* Ambient glow */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-indigo-600/8 rounded-full blur-3xl pointer-events-none" />

        {/* Floating particles */}
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full pointer-events-none"
            style={{
              width: Math.random() * 4 + 2,
              height: Math.random() * 4 + 2,
              left: `${10 + Math.random() * 80}%`,
              top: `${10 + Math.random() * 80}%`,
              background: i % 3 === 0 ? '#7C3AED' : i % 3 === 1 ? '#FF9933' : '#06B6D4',
            }}
            animate={{ y: [0, -20, 0], opacity: [0.2, 0.6, 0.2] }}
            transition={{ duration: 3 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 4 }}
          />
        ))}

        <div className="max-w-7xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Greeting */}
            <div className="flex items-center gap-2 mb-5">
              <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center">
                <Sparkles className="w-3 h-3 text-white" />
              </div>
              <span className="text-sm text-white/40 font-medium">{greeting}, Areen · Delhi</span>
            </div>

            {/* Main headline */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-black leading-[0.9] mb-6">
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-white/90 to-white/60">
                Find what your
              </span>
              <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-pink-400 to-amber-400">
                city feels like
              </span>
              <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-white/60 via-white/80 to-white">
                tonight.
              </span>
            </h1>

            <p className="text-white/40 text-lg md:text-xl max-w-xl mb-10 font-light">
              Discover experiences that match your mood, your people, and your moment.
            </p>
          </motion.div>

          {/* ── AI Command Bar ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="max-w-2xl relative mb-8"
          >
            <div
              className="flex items-center glass-dark rounded-2xl px-5 py-4 cursor-text"
              onClick={() => { setShowSearch(true); document.getElementById('hero-search')?.focus(); }}
            >
              <Search className="w-5 h-5 text-white/30 mr-3 shrink-0" />
              <input
                id="hero-search"
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                onFocus={() => setShowSearch(true)}
                onBlur={() => setTimeout(() => setShowSearch(false), 200)}
                placeholder="Try: 'live music tonight under ₹500' or 'something creative'"
                className="w-full bg-transparent focus:outline-none text-base text-white placeholder:text-white/25"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="text-white/40 hover:text-white ml-2 text-sm">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Search dropdown */}
            <AnimatePresence>
              {searchResults.length > 0 && showSearch && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  className="absolute top-full left-0 right-0 mt-2 glass-dark rounded-2xl overflow-hidden z-50 max-h-[320px] overflow-y-auto"
                >
                  {searchResults.map((event) => (
                    <Link
                      key={event.id}
                      to={`/event/${event.id}`}
                      className="flex items-center gap-4 p-4 hover:bg-white/5 transition-colors border-b border-ev-border last:border-0"
                    >
                      <img src={event.image} alt="" className="w-12 h-12 rounded-xl object-cover shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm text-white truncate">{event.title}</p>
                        <p className="text-xs text-white/40">{event.date} · {event.location}</p>
                      </div>
                      <span className="text-amber-400 font-bold text-sm shrink-0">₹{event.price.toLocaleString('en-IN')}</span>
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* ── Vibe Chips ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.6 }}
            className="flex flex-wrap gap-2 mb-6"
          >
            {vibeChips.map((chip) => (
              <button
                key={chip.id}
                onClick={() => setActiveVibe(activeVibe === chip.id ? null : chip.id)}
                className={`vibe-chip ${activeVibe === chip.id ? 'active' : ''}`}
              >
                <span className="mr-1">{chip.emoji}</span> {chip.label}
              </button>
            ))}
          </motion.div>

          {/* ── CTAs ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="flex flex-wrap items-center gap-3"
          >
            <button
              onClick={handleSurprise}
              className="flex items-center gap-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold px-6 py-3 rounded-2xl transition-all shadow-lg shadow-violet-500/30 hover:shadow-violet-500/50"
            >
              <Zap className="w-4 h-4" />
              SURPRISE ME
            </button>
            <Link to="/plan">
              <button className="flex items-center gap-2 glass border border-ev-border hover:border-violet-500/40 text-white/70 hover:text-white font-semibold px-6 py-3 rounded-2xl transition-all">
                <Clock className="w-4 h-4" />
                Plan My Evening
              </button>
            </Link>
            <Link to="/explore">
              <button className="flex items-center gap-2 text-white/40 hover:text-white font-medium px-4 py-3 transition-colors text-sm">
                Explore All <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── CITY PULSE ─────────────────────────────────────────────────────────── */}
      <div className="px-5 md:px-8 max-w-7xl mx-auto space-y-20 pb-20">

        {/* CITY PULSE header */}
        <Section className="pt-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex items-center gap-2">
              <motion.div
                className="w-2 h-2 rounded-full bg-emerald-400"
                animate={{ scale: [1, 1.4, 1], opacity: [1, 0.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span className="section-label">Live</span>
            </div>
          </div>
          <h2 className="text-4xl md:text-6xl font-heading font-black text-white mb-2">
            CITY{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400">
              PULSE
            </span>
          </h2>
          <p className="text-white/30 text-base">Delhi is alive. Here's what's happening.</p>
        </Section>

        {/* ── Vibe Filter Results ── */}
        <AnimatePresence>
          {activeVibe && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              <Section>
                <SectionHeader
                  icon={Sparkles}
                  iconColor="#7C3AED"
                  label="Your Vibe"
                  title="Matched For You"
                  subtitle={`Events matching "${vibeChips.find(v => v.id === activeVibe)?.label}"`}
                  viewAll="/explore"
                />
                {vibeFiltered.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {vibeFiltered.map((event, i) => <EventCard key={event.id} event={event} index={i} />)}
                  </div>
                ) : (
                  <div className="glass-card p-8 text-center">
                    <p className="text-white/40">No events match this vibe right now. Try another!</p>
                  </div>
                )}
              </Section>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── TONIGHT ── */}
        {tonight.length > 0 && (
          <Section>
            <SectionHeader
              icon={Moon}
              iconColor="#818CF8"
              label="Tonight"
              badge="live"
              title="Tonight"
              subtitle="Events happening tonight in Delhi"
              viewAll="/explore"
            />
            <div className="flex gap-5 overflow-x-auto hide-scrollbar pb-4 snap-x snap-mandatory">
              {tonight.map((event, i) => (
                <div key={event.id} className="shrink-0 w-72 md:w-80 snap-start">
                  <EventCard event={event} index={i} size="large" />
                </div>
              ))}
            </div>
          </Section>
        )}

        {/* ── TRENDING ── */}
        {trending.length > 0 && (
          <Section>
            <SectionHeader
              icon={Compass}
              iconColor="#F97316"
              label="City Pulse · Trending"
              title="What's On Fire"
              subtitle="High interest events right now"
              viewAll="/explore"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {trending.slice(0, 6).map((event, i) => <EventCard key={event.id} event={event} index={i} />)}
            </div>
          </Section>
        )}

        {/* ── HIDDEN GEMS ── */}
        {hiddenGems.length > 0 && (
          <Section>
            <SectionHeader
              icon={Gem}
              iconColor="#F59E0B"
              label="Hidden Energy"
              title="Hidden Gems"
              subtitle="Lesser-known events with extraordinary potential"
              viewAll="/explore"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {hiddenGems.map((event, i) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <Link to={`/event/${event.id}`}>
                    <div className="group glass-card p-4 flex gap-4 hover:border-amber-500/30 transition-all cursor-pointer">
                      <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0">
                        <img src={event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[9px] font-bold tracking-widest text-amber-400 uppercase">💎 Hidden Gem</span>
                        </div>
                        <h3 className="font-heading font-bold text-white text-base truncate group-hover:text-amber-400 transition-colors">{event.title}</h3>
                        <p className="text-xs text-white/40 mt-0.5 line-clamp-1">{event.hiddenGemReason}</p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-amber-400 font-bold text-sm">₹{event.price.toLocaleString('en-IN')}</span>
                          <span className="text-[10px] text-white/30 flex items-center gap-1">
                            <MapPin className="w-3 h-3" />{event.distance}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </Section>
        )}

        {/* ── AFTER DARK ── */}
        {afterDark.length > 0 && (
          <Section>
            <SectionHeader
              icon={Moon}
              iconColor="#7C3AED"
              label="After Dark"
              title="Night Experiences"
              subtitle="The city doesn't sleep. Neither should you."
            />
            <div className="flex gap-5 overflow-x-auto hide-scrollbar pb-4 snap-x snap-mandatory">
              {afterDark.slice(0, 5).map((event, i) => (
                <div key={event.id} className="shrink-0 w-64 md:w-72 snap-start">
                  <EventCard event={event} index={i} size="normal" />
                </div>
              ))}
            </div>
          </Section>
        )}

        {/* ── WORTH THE DETOUR ── */}
        {worthDetour.length > 0 && (
          <Section>
            <SectionHeader
              icon={Globe}
              iconColor="#06B6D4"
              label="Worth the Detour"
              title="Beyond Your Radius"
              subtitle="Slightly farther — but worth every kilometre"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {worthDetour.map((event, i) => (
                <EventCard key={event.id} event={event} index={i} />
              ))}
            </div>
          </Section>
        )}

        {/* ── PEOPLE LIKE YOU ── */}
        <Section>
          <SectionHeader
            icon={Users}
            iconColor="#EC4899"
            label="People Like You"
            title="Your Crowd's Picks"
            subtitle="Events popular with users who share your interests"
            viewAll="/explore"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {peopleLikeYou.map((event, i) => <EventCard key={event.id} event={event} index={i} size="compact" />)}
          </div>
        </Section>

        {/* ── CTA BANNER ── */}
        <Section>
          <div className="relative rounded-3xl overflow-hidden p-8 md:p-14 text-center"
            style={{ background: 'linear-gradient(135deg, #3730A3, #7C3AED, #4F46E5)' }}>
            <div className="absolute inset-0 opacity-10"
              style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/4 blur-3xl" />

            <motion.div
              className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-5"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            >
              <Sparkles className="w-6 h-6 text-white" />
            </motion.div>
            <h2 className="text-3xl md:text-5xl font-heading font-black text-white mb-3 relative z-10">
              Every event is a story.
            </h2>
            <p className="text-white/60 text-lg mb-8 max-w-md mx-auto relative z-10">
              Start yours tonight.
            </p>
            <div className="flex items-center justify-center gap-3 flex-wrap relative z-10">
              <Link to="/explore">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white text-violet-700 font-bold px-8 py-4 rounded-2xl text-base shadow-xl"
                >
                  Explore Tonight →
                </motion.button>
              </Link>
              <Link to="/plan">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white/10 border border-white/20 text-white font-semibold px-8 py-4 rounded-2xl text-base backdrop-blur-sm"
                >
                  Plan My Evening
                </motion.button>
              </Link>
            </div>
          </div>
        </Section>
      </div>

      {/* Surprise Me Modal */}
      <AnimatePresence>
        {surpriseEvent && (
          <SurpriseModal event={surpriseEvent} onClose={() => setSurpriseEvent(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}
