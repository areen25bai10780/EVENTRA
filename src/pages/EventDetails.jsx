import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  MapPin, Clock, Calendar, Users, ArrowLeft, Share2, Heart,
  Navigation2, CalendarClock, Sparkles, ChevronRight, Star,
  Shield, Zap, Crown
} from 'lucide-react';
import { getEventById } from '../data/mockData';
import { useAppContext } from '../App';
import VibeDNA from '../components/VibeDNA';
import MatchScore from '../components/MatchScore';

export default function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { savedEvents, toggleSaved } = useAppContext();
  const event = getEventById(id);
  const { scrollY } = useScroll();
  const imageY = useTransform(scrollY, [0, 400], [0, 80]);
  const imageOpacity = useTransform(scrollY, [0, 350], [1, 0.4]);
  const isSaved = savedEvents.includes(id);

  if (!event) {
    return (
      <div className="pt-24 text-center min-h-screen">
        <p className="text-2xl mb-4 text-white/60">Event not found</p>
        <Link to="/" className="text-violet-400 hover:underline">Go back</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ev-base">
      {/* ── Cinematic Hero ── */}
      <div className="relative h-[65vh] md:h-[75vh] overflow-hidden">
        <motion.div style={{ y: imageY, opacity: imageOpacity }} className="absolute inset-0">
          <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
        </motion.div>
        <div className={`absolute inset-0 bg-gradient-to-t ${event.gradient} opacity-50 mix-blend-multiply`} />
        <div className="absolute inset-0 bg-gradient-to-t from-ev-base via-ev-base/20 to-black/40" />

        {/* Floating controls */}
        <div className="absolute top-20 left-4 right-4 flex items-center justify-between z-20">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-2xl glass border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex gap-2">
            <button className="w-10 h-10 rounded-2xl glass border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-all">
              <Share2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => toggleSaved(event.id)}
              className={`w-10 h-10 rounded-2xl glass border flex items-center justify-center transition-all ${
                isSaved ? 'border-rose-500/50 bg-rose-500/20' : 'border-white/10 text-white hover:bg-white/10'
              }`}
            >
              <Heart className={`w-4 h-4 ${isSaved ? 'fill-rose-400 text-rose-400' : ''}`} />
            </button>
          </div>
        </div>

        {/* Title overlay */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="absolute bottom-0 left-0 right-0 p-6 md:p-10"
        >
          <div className="max-w-4xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="inline-block glass backdrop-blur-md border border-white/15 text-white text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">
                {event.category}
              </span>
              {event.happeningNow && (
                <span className="flex items-center gap-1.5 bg-red-500/90 text-white text-[10px] font-bold px-3 py-1.5 rounded-full">
                  <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />LIVE NOW
                </span>
              )}
              {event.hiddenGem && (
                <span className="glass border border-amber-500/40 text-amber-400 text-[10px] font-bold px-3 py-1.5 rounded-full">
                  💎 HIDDEN GEM
                </span>
              )}
            </div>
            <h1 className="text-4xl md:text-6xl font-heading font-black text-white leading-tight mb-2">
              {event.title}
            </h1>
            {event.subtitle && (
              <p className="text-white/50 text-lg">{event.subtitle}</p>
            )}
          </div>
        </motion.div>
      </div>

      {/* ── Content ── */}
      <div className="max-w-4xl mx-auto px-5 md:px-8 pb-40">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          {/* ── Quick Info ── */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10 -mt-4 relative z-10">
            {[
              { icon: Calendar, label: 'Date', value: event.date },
              { icon: Clock, label: 'Time', value: event.time },
              { icon: MapPin, label: 'Venue', value: event.venue },
              { icon: Navigation2, label: 'Distance', value: event.distance },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.08 }}
                className="glass-card p-4"
              >
                <item.icon className="w-4 h-4 text-violet-400 mb-2" />
                <p className="text-[10px] text-white/40 uppercase tracking-wider">{item.label}</p>
                <p className="font-semibold text-sm text-white mt-0.5 truncate">{item.value}</p>
              </motion.div>
            ))}
          </div>

          {/* ── EVENTRA MATCH + VIBE DNA ── */}
          <div className="glass-card p-6 md:p-8 mb-8">
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="w-4 h-4 text-violet-400" />
              <span className="section-label">EVENTRA Analysis</span>
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-start">
              {/* Match Score */}
              <div className="flex flex-col items-center md:items-start">
                <p className="text-xs text-white/40 uppercase tracking-widest mb-4 font-semibold">EVENTRA MATCH</p>
                <MatchScore score={event.matchScore} size="large" reasons={event.matchReasons} />
              </div>

              {/* Divider */}
              <div className="hidden md:block w-px bg-ev-border self-stretch" />
              <div className="md:hidden h-px bg-ev-border w-full" />

              {/* Vibe DNA */}
              <div className="flex-1 w-full">
                <p className="text-xs text-white/40 uppercase tracking-widest mb-4 font-semibold">VIBE DNA</p>
                <VibeDNA vibeDNA={event.vibeDNA} />
                <div className="flex flex-wrap gap-2 mt-5">
                  {event.tags?.map(tag => (
                    <span key={tag} className="px-3 py-1 rounded-full border border-ev-border text-white/50 text-xs">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ── WHY EVENTRA RECOMMENDS THIS ── */}
          {event.aiReason && (
            <div className="glass-card p-6 mb-8 border-l-2 border-violet-500/60">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-violet-500/20 border border-violet-500/30 flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4 text-violet-400" />
                </div>
                <div>
                  <p className="text-xs text-violet-400 font-semibold uppercase tracking-wider mb-2">
                    Why EVENTRA recommends this
                  </p>
                  <p className="text-white/70 text-sm leading-relaxed">{event.aiReason}</p>
                </div>
              </div>
            </div>
          )}

          {/* ── About ── */}
          <div className="mb-10">
            <h2 className="text-xl font-heading font-bold text-white mb-4">About this experience</h2>
            <p className="text-white/60 leading-relaxed">{event.description}</p>
          </div>

          {/* ── Event Schedule ── */}
          {event.schedule && (
            <div className="mb-10">
              <h2 className="text-xl font-heading font-bold text-white mb-5">Schedule</h2>
              <div className="relative pl-8">
                <div className="absolute left-3 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500/60 to-transparent" />
                <div className="space-y-5">
                  {event.schedule.map((s, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="relative flex items-start gap-4"
                    >
                      <div className="absolute -left-5 w-3 h-3 rounded-full bg-ev-card border-2 border-violet-500 shrink-0 mt-1" />
                      <div className="flex items-start gap-3">
                        <span className="text-xs font-mono text-violet-400 shrink-0 mt-0.5">{s.time}</span>
                        <p className="text-sm text-white/70">{s.label}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ── Organizer + Interest ── */}
          <div className="glass-card p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10">
            <div>
              <p className="text-[10px] text-white/40 uppercase tracking-wider mb-1">Organized by</p>
              <p className="font-bold text-white">{event.organizer}</p>
            </div>
            <div className="flex items-center gap-2 text-white/50">
              <Users className="w-4 h-4 text-violet-400" />
              <span className="font-semibold text-white">{event.interested.toLocaleString('en-IN')}</span>
              <span className="text-sm">people interested</span>
            </div>
          </div>

          {/* ── Reviews ── */}
          {event.reviews && (
            <div className="mb-10">
              <h2 className="text-xl font-heading font-bold text-white mb-5">Reviews</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {event.reviews.map((review, i) => (
                  <div key={i} className="glass-card p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-xs font-bold text-white">
                        {review.name[0]}
                      </div>
                      <p className="font-semibold text-sm text-white">{review.name}</p>
                      <div className="flex ml-auto">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-white/60">{review.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>

      {/* ── Sticky Footer ── */}
      <div className="fixed bottom-20 md:bottom-4 left-0 right-0 z-30 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="glass-dark rounded-2xl p-4 flex items-center justify-between border border-ev-border">
            <div>
              <p className="text-[10px] text-white/40 uppercase tracking-wider">Starting from</p>
              <p className="text-2xl font-bold text-white">
                <span className="text-amber-400">₹</span>{event.price.toLocaleString('en-IN')}
              </p>
            </div>
            <div className="flex gap-3">
              <Link to="/plan">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 glass border border-ev-border text-white/70 font-semibold px-5 py-3 rounded-xl text-sm transition-all hover:border-violet-500/40"
                >
                  <CalendarClock className="w-4 h-4" />
                  Plan
                </motion.button>
              </Link>
              <Link to={`/event/${event.id}/ticketing`}>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold px-7 py-3 rounded-xl text-sm shadow-lg shadow-violet-500/30 hover:shadow-violet-500/50 transition-all"
                >
                  Book Now →
                </motion.button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
