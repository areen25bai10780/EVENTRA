import React from 'react';
import { motion } from 'framer-motion';
import { User, Mail, MapPin, Ticket, Settings, LogOut, ChevronRight, Sparkles } from 'lucide-react';
import { useAppContext } from '../App';

export default function Profile() {
  const { bookings } = useAppContext();

  const menuItems = [
    { icon: Ticket, label: 'My Bookings', value: `${bookings.length} events`, link: '/experiences' },
    { icon: MapPin, label: 'Preferred City', value: 'Delhi' },
    { icon: Settings, label: 'Settings', value: '' },
    { icon: LogOut, label: 'Sign Out', value: '', danger: true },
  ];

  return (
    <div className="pt-20 min-h-screen">
      <div className="container mx-auto px-6 max-w-lg">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-brand-saffron to-brand-maroon mx-auto mb-4 flex items-center justify-center shadow-xl">
            <span className="text-3xl font-heading font-bold text-white">AS</span>
          </div>
          <h1 className="text-2xl font-heading font-bold mb-1">Areen Sharma</h1>
          <p className="text-gray-500 dark:text-gray-400 flex items-center justify-center gap-1 text-sm">
            <Mail className="w-4 h-4" /> areen@eventra.in
          </p>
          <div className="flex items-center justify-center gap-2 mt-3">
            <Sparkles className="w-4 h-4 text-brand-gold" />
            <span className="text-sm font-medium text-brand-gold">Eventra Explorer</span>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-3 gap-3 mb-10"
        >
          {[
            { label: 'Events', value: bookings.length },
            { label: 'Cities', value: [...new Set(bookings.map(b => b.eventLocation))].length || 0 },
            { label: 'Tickets', value: bookings.reduce((a, b) => a + b.totalTickets, 0) },
          ].map((stat, i) => (
            <div key={i} className="bg-white dark:bg-dark-card rounded-2xl p-4 text-center border border-gray-200 dark:border-gray-700">
              <p className="text-2xl font-bold text-brand-saffron">{stat.value}</p>
              <p className="text-xs text-gray-500 uppercase tracking-wider mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Menu */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-dark-card rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden"
        >
          {menuItems.map((item, i) => (
            <button
              key={i}
              className={`w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors ${
                i < menuItems.length - 1 ? 'border-b border-gray-100 dark:border-gray-800' : ''
              } ${item.danger ? 'text-red-500' : ''}`}
            >
              <div className="flex items-center gap-3">
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                {item.value && <span className="text-sm">{item.value}</span>}
                <ChevronRight className="w-4 h-4" />
              </div>
            </button>
          ))}
        </motion.div>

        {/* App Info */}
        <div className="text-center mt-12 pb-24">
          <p className="text-gray-400 text-sm">EVENTRA v1.0</p>
          <p className="text-gray-400 text-xs mt-1">Made with ❤️ in India</p>
        </div>
      </div>
    </div>
  );
}
