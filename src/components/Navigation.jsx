import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, Map, CalendarClock, Users, Ticket, User, Sparkles, Plus, Clapperboard, ChevronRight } from 'lucide-react';
import { useAppContext } from '../App';

const navItems = [
  { name: 'Discover', path: '/', icon: Compass },
  { name: 'Radar', path: '/radar', icon: Map },
  { name: 'Plan', path: '/plan', icon: CalendarClock },
  { name: 'Crews', path: '/crews', icon: Users },
  { name: 'Tickets', path: '/experiences', icon: Ticket },
];

export default function Navigation() {
  const { savedEvents, bookings } = useAppContext();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <>
      {/* ── Desktop/Mobile Top Header ── */}
      <header className="fixed top-0 w-full z-50 py-3">
        <div className="mx-auto px-5 max-w-7xl">
          <div className="glass-dark rounded-2xl px-5 py-3 flex items-center justify-between">
            {/* Logo */}
            <NavLink to="/" className="flex items-center gap-2.5 group">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/30">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-heading font-black tracking-wider text-white">
                EVENTRA
              </span>
            </NavLink>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-white/10 text-white'
                        : 'text-white/50 hover:text-white/80 hover:bg-white/5'
                    }`
                  }
                >
                  <item.icon className="w-4 h-4" />
                  {item.name}
                </NavLink>
              ))}
            </nav>

            {/* Right side */}
            <div className="flex items-center gap-2">
              {/* Creator Mode */}
              <button
                onClick={() => navigate('/creator')}
                className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-white/50 hover:text-white hover:bg-white/5 transition-all"
              >
                <Clapperboard className="w-4 h-4" />
                Creator
              </button>

              {/* Tickets badge */}
              <NavLink to="/experiences" className="relative">
                <div className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all">
                  <Ticket className="w-4 h-4 text-white/60" />
                </div>
                {bookings.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-violet-500 rounded-full text-[9px] font-bold text-white flex items-center justify-center">
                    {bookings.length}
                  </span>
                )}
              </NavLink>

              {/* Profile */}
              <NavLink to="/profile">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500/80 to-indigo-600/80 flex items-center justify-center shadow-lg shadow-violet-500/20 text-white text-xs font-bold">
                  AS
                </div>
              </NavLink>
            </div>
          </div>
        </div>
      </header>

      {/* ── Mobile Bottom Navigation ── */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-50 pb-safe">
        <div className="mx-4 mb-4">
          <div className="glass-dark rounded-2xl px-4 py-3 flex items-center justify-around">
            {navItems.slice(0, 5).map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `flex flex-col items-center gap-1 p-1.5 rounded-xl transition-all ${
                    isActive ? 'text-violet-400' : 'text-white/40'
                  }`
                }
              >
                <item.icon className="w-5 h-5" />
                <span className="text-[9px] font-medium">{item.name}</span>
              </NavLink>
            ))}
          </div>
        </div>
      </nav>

      {/* ── Mobile Floating Plan Button ── */}
      <motion.div
        className="md:hidden fixed bottom-24 right-5 z-40"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.5, type: 'spring', stiffness: 400, damping: 20 }}
      >
        <NavLink to="/plan">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 shadow-lg shadow-violet-500/40 flex items-center justify-center"
          >
            <Plus className="w-6 h-6 text-white" />
          </motion.button>
        </NavLink>
      </motion.div>
    </>
  );
}
