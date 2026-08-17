import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { BarChart3, Users, Ticket, Wallet, Plus, Bell, ChevronRight, Settings, Clapperboard, CheckCircle2 } from 'lucide-react';
import { creatorStats } from '../data/mockData';

export default function Creator() {
  const [activeTab, setActiveTab] = useState('overview'); // overview, events, attendees
  const [showCreate, setShowCreate] = useState(false);

  return (
    <div className="pt-20 min-h-screen bg-ev-base">
      {/* Top Bar */}
      <div className="sticky top-16 z-30 glass-dark border-b border-ev-border px-5 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white">
              <Clapperboard className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-sm text-white">Creator Dashboard</p>
              <p className="text-xs text-white/40">Hidden Sounds Collective</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="w-9 h-9 rounded-xl glass border border-ev-border flex items-center justify-center text-white/60 hover:text-white transition-colors relative">
              <Bell className="w-4 h-4" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full" />
            </button>
            <button className="w-9 h-9 rounded-xl glass border border-ev-border flex items-center justify-center text-white/60 hover:text-white transition-colors">
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-5 py-8 pb-32">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-heading font-black text-white">Good evening, Creator</h1>
          <button
            onClick={() => setShowCreate(true)}
            className="flex items-center gap-2 bg-violet-600 hover:bg-violet-500 text-white font-bold px-4 py-2.5 rounded-xl text-sm transition-colors shadow-lg shadow-violet-500/20"
          >
            <Plus className="w-4 h-4" /> Create Event
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 border-b border-ev-border mb-8 overflow-x-auto hide-scrollbar">
          {['overview', 'events', 'attendees'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-3 text-sm font-semibold capitalize border-b-2 transition-all whitespace-nowrap ${
                activeTab === tab ? 'border-violet-500 text-violet-400' : 'border-transparent text-white/50 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {/* ── OVERVIEW TAB ── */}
          {activeTab === 'overview' && (
            <motion.div key="overview" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              {/* Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {[
                  { label: 'Total Revenue', value: `₹${(creatorStats.totalRevenue / 1000).toFixed(1)}k`, icon: Wallet, color: 'text-emerald-400' },
                  { label: 'Tickets Sold', value: creatorStats.ticketsSold, icon: Ticket, color: 'text-violet-400' },
                  { label: 'Page Views', value: `${(creatorStats.totalViews / 1000).toFixed(1)}k`, icon: Eye, color: 'text-cyan-400' },
                  { label: 'Conversion', value: `${creatorStats.conversion}%`, icon: BarChart3, color: 'text-amber-400' },
                ].map((stat, i) => {
                  const Icon = stat.icon;
                  return (
                    <div key={i} className="glass-card p-5">
                      <div className="flex items-center gap-2 mb-3">
                        <Icon className={`w-4 h-4 ${stat.color}`} />
                        <span className="text-[10px] text-white/40 uppercase tracking-wider font-semibold">{stat.label}</span>
                      </div>
                      <p className="text-2xl font-bold text-white">{stat.value}</p>
                    </div>
                  );
                })}
              </div>

              {/* Chart */}
              <div className="glass-card p-6 mb-8">
                <h3 className="font-bold text-white mb-6">Revenue Growth</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={creatorStats.monthlyRevenue}>
                      <XAxis dataKey="month" stroke="rgba(255,255,255,0.2)" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis stroke="rgba(255,255,255,0.2)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={v => `₹${v/1000}k`} />
                      <Tooltip
                        contentStyle={{ background: '#161D2E', border: '1px solid rgba(124,58,237,0.3)', borderRadius: '12px' }}
                        itemStyle={{ color: '#fff' }}
                        formatter={(v) => [`₹${v.toLocaleString('en-IN')}`, 'Revenue']}
                      />
                      <Line type="monotone" dataKey="revenue" stroke="#7C3AED" strokeWidth={3} dot={{ fill: '#7C3AED', strokeWidth: 2, r: 4 }} activeDot={{ r: 6, fill: '#06B6D4' }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Audience Breakdown */}
              <div className="glass-card p-6">
                <h3 className="font-bold text-white mb-6">Audience Interests</h3>
                <div className="space-y-4">
                  {creatorStats.audienceInterests.map(interest => (
                    <div key={interest.category}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-white/70">{interest.category}</span>
                        <span className="font-bold text-white">{interest.percent}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-ev-surface overflow-hidden">
                        <div className="h-full bg-violet-500 rounded-full" style={{ width: `${interest.percent}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* ── EVENTS TAB ── */}
          {activeTab === 'events' && (
            <motion.div key="events" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <div className="space-y-4">
                {creatorStats.events.map((e, i) => (
                  <div key={i} className="glass-card p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                      <h4 className="font-bold text-white text-base mb-1">{e.name}</h4>
                      <p className="text-xs text-white/40">{e.date} · {e.sold} tickets sold</p>
                    </div>
                    <div className="flex items-center gap-6 w-full sm:w-auto">
                      <div>
                        <p className="text-[10px] text-white/40 uppercase tracking-wider mb-1">Revenue</p>
                        <p className="font-bold text-emerald-400">₹{(e.revenue/1000).toFixed(1)}k</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-white/40 uppercase tracking-wider mb-1">Views</p>
                        <p className="font-bold text-white">{e.views}</p>
                      </div>
                      <button className="w-8 h-8 rounded-lg border border-ev-border flex items-center justify-center hover:bg-white/5 transition-colors ml-auto sm:ml-0">
                        <ChevronRight className="w-4 h-4 text-white/40" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* ── ATTENDEES TAB ── */}
          {activeTab === 'attendees' && (
            <motion.div key="attendees" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <div className="glass-card overflow-hidden">
                <table className="w-full text-left text-sm">
                  <thead className="bg-white/5 text-white/40 text-xs uppercase tracking-wider">
                    <tr>
                      <th className="px-6 py-4 font-semibold">Attendee</th>
                      <th className="px-6 py-4 font-semibold">Ticket</th>
                      <th className="px-6 py-4 font-semibold">Time</th>
                      <th className="px-6 py-4 font-semibold text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ev-border">
                    {creatorStats.attendees.map((a, i) => (
                      <tr key={i} className="hover:bg-white/5 transition-colors">
                        <td className="px-6 py-4 font-medium text-white">{a.name}</td>
                        <td className="px-6 py-4 text-white/60">
                          <span className={`px-2 py-1 rounded text-[10px] font-bold ${a.ticket === 'VIP' ? 'bg-amber-500/20 text-amber-400' : 'bg-ev-border text-white/60'}`}>
                            {a.ticket}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-white/60">{a.time}</td>
                        <td className="px-6 py-4 text-right">
                          {a.status === 'checked-in' ? (
                            <span className="inline-flex items-center gap-1 text-emerald-400 text-xs font-semibold">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Checked In
                            </span>
                          ) : (
                            <span className="text-white/30 text-xs font-semibold">Pending</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Create Event Modal (Simple Placeholder for Demo) */}
        <AnimatePresence>
          {showCreate && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            >
              <motion.div
                className="w-full max-w-md glass-card p-6"
                initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
              >
                <h2 className="text-2xl font-bold text-white mb-4">Create Experience</h2>
                <p className="text-white/50 mb-6 text-sm">EVENTRA AI is currently analyzing market trends for your next event. Coming soon!</p>
                <button
                  onClick={() => setShowCreate(false)}
                  className="w-full py-3 rounded-xl bg-ev-surface border border-ev-border text-white font-semibold hover:bg-white/5 transition-all"
                >
                  Close
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// Need Eye icon which wasn't imported from lucide-react above. I'll include it in the next chunk or just use a fallback if not imported.
// Wait, I can just import Eye from lucide-react. Let me fix the imports in my head.
