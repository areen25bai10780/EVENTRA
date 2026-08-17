import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarClock, MapPin, Clock, Users, ChevronRight, Sparkles, Plus, Loader2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { eveningPlans, eventsData } from '../data/mockData';

const vibeOptions = [
  { id: 'music', label: 'Music', emoji: '🎵' },
  { id: 'art', label: 'Art & Culture', emoji: '🎨' },
  { id: 'food', label: 'Food', emoji: '🍜' },
  { id: 'social', label: 'Social', emoji: '✨' },
  { id: 'chill', label: 'Chill', emoji: '🌙' },
  { id: 'adventure', label: 'Adventure', emoji: '⚡' },
];

const whoOptions = [
  { id: 'solo', label: 'Just me', emoji: '🙋' },
  { id: 'partner', label: 'With partner', emoji: '💑' },
  { id: 'friends', label: 'With friends', emoji: '👥' },
  { id: 'crew', label: 'With crew', emoji: '🔥' },
];

export default function Plan() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    time: '19:00',
    budget: 1000,
    vibe: '',
    who: '',
  });
  const [plan, setPlan] = useState(null);
  const [generating, setGenerating] = useState(false);

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => {
      const planKey = form.vibe === 'music' || form.vibe === 'chill' ? 'music-budget' :
                      form.vibe === 'art' ? 'art-evening' : 'social-night';
      setPlan(eveningPlans[planKey]);
      setGenerating(false);
    }, 2200);
  };

  return (
    <div className="pt-24 min-h-screen px-5 md:px-8 max-w-2xl mx-auto pb-24">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-2 mb-2">
          <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center">
            <CalendarClock className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="section-label">AI Planning</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-heading font-black text-white mb-2">Plan My Evening</h1>
        <p className="text-white/40 mb-10">Tell EVENTRA what you're looking for. Get a perfectly curated evening.</p>
      </motion.div>

      {/* Form */}
      <AnimatePresence mode="wait">
        {!plan ? (
          <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="space-y-8">
              {/* Time */}
              <div>
                <label className="text-xs text-white/40 uppercase tracking-wider font-semibold block mb-3">When do you start?</label>
                <div className="flex gap-2 flex-wrap">
                  {['17:00', '18:00', '19:00', '20:00', '21:00'].map(t => (
                    <button
                      key={t}
                      onClick={() => setForm(f => ({ ...f, time: t }))}
                      className={`px-4 py-2.5 rounded-xl border text-sm font-medium transition-all ${
                        form.time === t
                          ? 'bg-violet-600/20 border-violet-500/50 text-violet-300'
                          : 'glass border-ev-border text-white/50 hover:text-white hover:border-ev-border2'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Budget */}
              <div>
                <label className="text-xs text-white/40 uppercase tracking-wider font-semibold block mb-3">
                  Budget: <span className="text-violet-400">₹{form.budget.toLocaleString('en-IN')}</span>
                </label>
                <div className="relative">
                  <input
                    type="range"
                    min={200}
                    max={5000}
                    step={100}
                    value={form.budget}
                    onChange={e => setForm(f => ({ ...f, budget: +e.target.value }))}
                    className="w-full h-1.5 appearance-none rounded-full outline-none cursor-pointer"
                    style={{ background: `linear-gradient(to right, #7C3AED ${((form.budget - 200) / 4800) * 100}%, #1E2D45 0%)` }}
                  />
                </div>
                <div className="flex justify-between text-[10px] text-white/30 mt-1">
                  <span>₹200</span><span>₹5,000</span>
                </div>
              </div>

              {/* Vibe */}
              <div>
                <label className="text-xs text-white/40 uppercase tracking-wider font-semibold block mb-3">What's your vibe?</label>
                <div className="grid grid-cols-3 gap-2">
                  {vibeOptions.map(v => (
                    <button
                      key={v.id}
                      onClick={() => setForm(f => ({ ...f, vibe: f.vibe === v.id ? '' : v.id }))}
                      className={`py-3 rounded-xl border text-sm font-medium transition-all flex flex-col items-center gap-1 ${
                        form.vibe === v.id
                          ? 'bg-violet-600/20 border-violet-500/50 text-violet-300'
                          : 'glass border-ev-border text-white/50 hover:text-white hover:border-ev-border2'
                      }`}
                    >
                      <span className="text-xl">{v.emoji}</span>
                      <span className="text-xs">{v.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Who */}
              <div>
                <label className="text-xs text-white/40 uppercase tracking-wider font-semibold block mb-3">Who are you going with?</label>
                <div className="grid grid-cols-2 gap-2">
                  {whoOptions.map(w => (
                    <button
                      key={w.id}
                      onClick={() => setForm(f => ({ ...f, who: f.who === w.id ? '' : w.id }))}
                      className={`py-3 px-4 rounded-xl border text-sm font-medium transition-all flex items-center gap-2 ${
                        form.who === w.id
                          ? 'bg-violet-600/20 border-violet-500/50 text-violet-300'
                          : 'glass border-ev-border text-white/50 hover:text-white hover:border-ev-border2'
                      }`}
                    >
                      <span>{w.emoji}</span> {w.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Generate */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleGenerate}
                disabled={generating}
                className="w-full py-4 rounded-2xl font-bold text-base bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/30 flex items-center justify-center gap-2 transition-all"
              >
                {generating ? (
                  <>
                    <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}>
                      <Loader2 className="w-5 h-5" />
                    </motion.div>
                    Building your evening...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Generate My Evening
                  </>
                )}
              </motion.button>
            </div>
          </motion.div>
        ) : (
          /* ── Generated Plan ── */
          <motion.div key="plan" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-heading font-bold text-white">{plan.title}</h2>
                <p className="text-white/40 text-sm">Your personalized evening plan</p>
              </div>
              <button
                onClick={() => setPlan(null)}
                className="text-xs text-violet-400 hover:text-violet-300 font-medium"
              >
                Regenerate
              </button>
            </div>

            {/* Plan stats */}
            <div className="grid grid-cols-3 gap-3 mb-8">
              {[
                { label: 'Total', value: `₹${plan.totalCost}`, icon: '💸' },
                { label: 'Travel', value: plan.travel, icon: '🚇' },
                { label: 'Distance', value: plan.distance, icon: '📍' },
              ].map(s => (
                <div key={s.label} className="glass-card p-3 text-center">
                  <span className="text-xl">{s.icon}</span>
                  <p className="font-bold text-white text-sm mt-1">{s.value}</p>
                  <p className="text-[10px] text-white/30 uppercase tracking-wider mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>

            {/* Timeline */}
            <div className="relative mb-10">
              <div className="absolute left-[1.375rem] top-6 bottom-6 w-px bg-gradient-to-b from-violet-500/60 via-violet-500/30 to-transparent" />

              <div className="space-y-4">
                {plan.stops.map((stop, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.15 + 0.2 }}
                    className="flex gap-4"
                  >
                    {/* Timeline dot */}
                    <div className="flex flex-col items-center shrink-0">
                      <div className="w-11 h-11 rounded-2xl bg-ev-card border border-ev-border flex items-center justify-center text-xl shadow-lg z-10">
                        {stop.emoji}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 glass-card p-4 mb-0">
                      <div className="flex items-start justify-between">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs font-mono text-violet-400 font-semibold">{stop.time}</span>
                            <span className="text-[10px] text-white/30 uppercase tracking-wider">{stop.duration}</span>
                          </div>
                          <h3 className="font-heading font-bold text-white text-base">{stop.title}</h3>
                          <p className="text-xs text-white/40 mt-0.5">{stop.type}</p>
                        </div>
                        <div className="text-right shrink-0 ml-3">
                          <span className={`font-bold text-sm ${stop.cost === 0 ? 'text-emerald-400' : 'text-amber-400'}`}>
                            {stop.cost === 0 ? 'Free' : `₹${stop.cost}`}
                          </span>
                          {stop.eventId && (
                            <Link to={`/event/${stop.eventId}`} className="block text-[10px] text-violet-400 hover:text-violet-300 mt-1">
                              View event →
                            </Link>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1 py-4 rounded-2xl font-bold text-base bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/30"
                onClick={() => {
                  const firstEvent = plan.stops.find(s => s.eventId);
                  if (firstEvent) navigate(`/event/${firstEvent.eventId}/ticketing`);
                }}
              >
                Book This Plan
              </motion.button>
              <Link to="/crews">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="py-4 px-6 rounded-2xl font-bold text-sm glass border border-ev-border text-white/60 hover:text-white hover:border-violet-500/40 transition-all flex items-center gap-2"
                >
                  <Users className="w-4 h-4" />
                  Share with Crew
                </motion.button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
