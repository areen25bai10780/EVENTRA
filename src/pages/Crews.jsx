import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Plus, Heart, Flame, Eye, MapPin, Clock, ChevronRight, X, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { eventsData, crewsData } from '../data/mockData';
import { useAppContext } from '../App';

const VOTE_ICONS = {
  heart: { icon: Heart, label: '❤️', color: 'text-rose-400', bg: 'bg-rose-500/10 border-rose-500/30' },
  fire: { icon: Flame, label: '🔥', color: 'text-orange-400', bg: 'bg-orange-500/10 border-orange-500/30' },
  eyes: { icon: Eye, label: '👀', color: 'text-cyan-400', bg: 'bg-cyan-500/10 border-cyan-500/30' },
};

function CrewCard({ crew, votes, onVote, onSelect }) {
  const sortedEvents = [...crew.eventIds].sort((a, b) => {
    const va = Object.values(votes[a] || {}).reduce((s, v) => s + v, 0);
    const vb = Object.values(votes[b] || {}).reduce((s, v) => s + v, 0);
    return vb - va;
  });

  return (
    <div className="glass-card p-5 mb-5">
      {/* Crew header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-xl">
            {crew.emoji}
          </div>
          <div>
            <h3 className="font-heading font-bold text-white">{crew.name}</h3>
            <p className="text-xs text-white/40">{crew.members.length} members</p>
          </div>
        </div>
        <div className="flex -space-x-2">
          {crew.members.slice(0, 4).map((m, i) => (
            <div key={i} className={`w-7 h-7 rounded-full bg-gradient-to-br ${m.color} flex items-center justify-center text-[9px] font-bold text-white border-2 border-ev-card`}>
              {m.avatar}
            </div>
          ))}
        </div>
      </div>

      {/* Events with votes */}
      <div className="space-y-3">
        {sortedEvents.map((eventId, rank) => {
          const event = eventsData.find(e => e.id === eventId);
          if (!event) return null;
          const eventVotes = votes[eventId] || { heart: 0, fire: 0, eyes: 0 };
          const totalVotes = Object.values(eventVotes).reduce((s, v) => s + v, 0);
          const isLeading = rank === 0 && totalVotes > 0;

          return (
            <div key={eventId} className={`rounded-2xl p-3 transition-all ${isLeading ? 'border border-violet-500/40 bg-violet-500/5' : 'border border-ev-border bg-ev-surface/30'}`}>
              <div className="flex gap-3">
                <div className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0">
                  <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
                  {isLeading && (
                    <div className="absolute inset-0 flex items-center justify-center bg-violet-600/60 text-white text-[10px] font-bold">
                      🏆
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <Link to={`/event/${event.id}`}>
                        <h4 className="font-semibold text-sm text-white truncate hover:text-violet-300 transition-colors">{event.title}</h4>
                      </Link>
                      <p className="text-[10px] text-white/40 mt-0.5 flex items-center gap-1">
                        <Clock className="w-2.5 h-2.5" />{event.date} · <MapPin className="w-2.5 h-2.5" />{event.location}
                      </p>
                      <p className="text-amber-400 font-bold text-xs mt-1">₹{event.price.toLocaleString('en-IN')}</p>
                    </div>
                  </div>

                  {/* Vote buttons */}
                  <div className="flex items-center gap-2 mt-2">
                    {Object.entries(VOTE_ICONS).map(([key, cfg]) => (
                      <motion.button
                        key={key}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.85 }}
                        onClick={() => onVote(crew.id, eventId, key)}
                        className={`flex items-center gap-1 px-2.5 py-1.5 rounded-xl border text-xs font-bold transition-all ${cfg.bg} ${cfg.color}`}
                      >
                        {cfg.label}
                        <AnimatePresence mode="wait">
                          <motion.span
                            key={eventVotes[key]}
                            initial={{ scale: 1.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="font-mono"
                          >
                            {eventVotes[key]}
                          </motion.span>
                        </AnimatePresence>
                      </motion.button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Book winner */}
      {sortedEvents.length > 0 && (() => {
        const winnerVotes = Object.values(votes[sortedEvents[0]] || {}).reduce((s, v) => s + v, 0);
        if (winnerVotes === 0) return null;
        return (
          <Link to={`/event/${sortedEvents[0]}/ticketing`}>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full mt-4 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold text-sm shadow-lg shadow-violet-500/20"
            >
              Book the Winning Event 🏆
            </motion.button>
          </Link>
        );
      })()}
    </div>
  );
}

export default function Crews() {
  const { crews, addCrew, updateCrewVotes } = useAppContext();
  const [votes, setVotes] = useState(() => {
    const initial = {};
    crewsData.forEach(c => { initial[c.id] = { ...c.votes }; });
    return initial;
  });
  const [showCreate, setShowCreate] = useState(false);
  const [newCrewName, setNewCrewName] = useState('');
  const [newCrewEmoji, setNewCrewEmoji] = useState('🔥');

  const allCrews = [...crewsData, ...crews];

  const handleVote = (crewId, eventId, voteType) => {
    setVotes(prev => {
      const crewVotes = { ...(prev[crewId] || {}) };
      const evVotes = { heart: 0, fire: 0, eyes: 0, ...(crewVotes[eventId] || {}) };
      evVotes[voteType]++;
      return { ...prev, [crewId]: { ...crewVotes, [eventId]: evVotes } };
    });
    updateCrewVotes(crewId, eventId, voteType);
  };

  const handleCreateCrew = () => {
    if (!newCrewName.trim()) return;
    const newCrew = {
      id: `custom-${Date.now()}`,
      name: newCrewName.trim(),
      emoji: newCrewEmoji,
      members: [{ name: 'Areen', avatar: 'AS', color: 'from-violet-500 to-indigo-500' }],
      votes: { e11: { heart: 0, fire: 0, eyes: 0 }, e1: { heart: 0, fire: 0, eyes: 0 } },
      eventIds: ['e11', 'e1'],
    };
    addCrew(newCrew);
    setVotes(prev => ({ ...prev, [newCrew.id]: { ...newCrew.votes } }));
    setNewCrewName('');
    setShowCreate(false);
  };

  const emojis = ['🔥', '⚡', '🎵', '🎨', '🍜', '🎭', '🚀', '💎'];

  return (
    <div className="pt-24 min-h-screen px-5 md:px-8 max-w-2xl mx-auto pb-24">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-rose-500 to-orange-500 flex items-center justify-center">
            <Users className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="section-label">Crew Mode</span>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl md:text-5xl font-heading font-black text-white mb-1">Your Crews</h1>
            <p className="text-white/40">Vote on events. Book together.</p>
          </div>
          <button
            onClick={() => setShowCreate(true)}
            className="flex items-center gap-2 bg-violet-600 hover:bg-violet-500 text-white font-bold px-4 py-2.5 rounded-xl text-sm transition-colors"
          >
            <Plus className="w-4 h-4" /> New Crew
          </button>
        </div>
      </motion.div>

      {/* Create crew modal */}
      <AnimatePresence>
        {showCreate && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="glass-card p-5 mb-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-white">Create New Crew</h3>
              <button onClick={() => setShowCreate(false)}><X className="w-4 h-4 text-white/40" /></button>
            </div>
            <div className="flex flex-wrap gap-2 mb-4">
              {emojis.map(e => (
                <button key={e} onClick={() => setNewCrewEmoji(e)}
                  className={`w-10 h-10 rounded-xl border text-xl flex items-center justify-center transition-all ${newCrewEmoji === e ? 'border-violet-500/50 bg-violet-500/20' : 'border-ev-border bg-ev-surface/30 hover:border-ev-border2'}`}>
                  {e}
                </button>
              ))}
            </div>
            <input
              type="text"
              value={newCrewName}
              onChange={e => setNewCrewName(e.target.value)}
              placeholder="Crew name e.g. Friday Chaos"
              className="w-full glass-card px-4 py-3 text-white placeholder:text-white/25 focus:outline-none focus:border-violet-500/50 text-sm mb-4"
            />
            <button onClick={handleCreateCrew}
              className="w-full py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-bold text-sm transition-colors">
              Create Crew
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Crews list */}
      {allCrews.map((crew) => (
        <CrewCard
          key={crew.id}
          crew={crew}
          votes={votes[crew.id] || crew.votes || {}}
          onVote={handleVote}
        />
      ))}
    </div>
  );
}
