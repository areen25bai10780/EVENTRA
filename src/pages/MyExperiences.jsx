import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Clock, Ticket, ChevronRight } from 'lucide-react';
import { useAppContext } from '../App';

export default function MyExperiences() {
  const { bookings } = useAppContext();
  const [tab, setTab] = useState('upcoming');

  // Simple split: if event date is in the past, it's a memory
  const now = new Date();
  const upcoming = bookings.filter(b => {
    try { return new Date(b.eventDate.replace(/(\d+) (\w+) (\d+)/, '$2 $1, $3')) >= now; } catch { return true; }
  });
  const memories = bookings.filter(b => {
    try { return new Date(b.eventDate.replace(/(\d+) (\w+) (\d+)/, '$2 $1, $3')) < now; } catch { return false; }
  });

  const displayList = tab === 'upcoming' ? upcoming : memories;

  return (
    <div className="pt-20 min-h-screen">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-4xl md:text-5xl font-heading font-black mb-2">My Experiences</h1>
          <p className="text-gray-500 dark:text-gray-400">Your journey through events.</p>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 bg-gray-100 dark:bg-dark-card p-1 rounded-xl w-fit">
          {['upcoming', 'memories'].map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-6 py-2.5 rounded-lg font-medium text-sm capitalize transition-all ${
                tab === t
                  ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm'
                  : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
            >
              {t === 'upcoming' ? `Upcoming (${upcoming.length})` : `Memories (${memories.length})`}
            </button>
          ))}
        </div>

        {/* Booking Cards */}
        <div className="space-y-4 pb-24">
          {displayList.map((booking, i) => (
            <motion.div
              key={booking.bookingId}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <Link to={`/pass/${booking.bookingId}`}>
                <div className="group bg-white dark:bg-dark-card rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-lg transition-all flex">
                  {/* Image */}
                  <div className="w-28 md:w-36 shrink-0 relative">
                    <img src={booking.eventImage} alt="" className="w-full h-full object-cover" />
                    <div className={`absolute inset-0 bg-gradient-to-r ${booking.eventGradient} opacity-40 mix-blend-multiply`} />
                  </div>

                  {/* Content */}
                  <div className="flex-1 p-4 md:p-5 flex flex-col justify-between min-w-0">
                    <div>
                      <h3 className="font-bold text-base md:text-lg truncate group-hover:text-brand-saffron transition-colors">{booking.eventTitle}</h3>
                      <div className="flex flex-wrap gap-3 mt-2 text-sm text-gray-500 dark:text-gray-400">
                        <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{booking.eventDate}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{booking.eventTime}</span>
                      </div>
                      <div className="flex items-center gap-1 mt-1 text-sm text-gray-500 dark:text-gray-400">
                        <MapPin className="w-3.5 h-3.5" /> {booking.eventVenue}, {booking.eventLocation}
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-2">
                        <Ticket className="w-4 h-4 text-brand-saffron" />
                        <span className="text-sm font-medium">{booking.totalTickets} ticket{booking.totalTickets > 1 ? 's' : ''}</span>
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-brand-saffron transition-colors" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {displayList.length === 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
            <p className="text-5xl mb-4">{tab === 'upcoming' ? '🎫' : '📸'}</p>
            <p className="text-gray-400 text-lg mb-2">
              {tab === 'upcoming' ? 'No upcoming experiences yet.' : 'No memories yet.'}
            </p>
            <p className="text-gray-400 text-sm mb-6">
              {tab === 'upcoming' ? 'Start by discovering events that match your vibe.' : "Attend events and they'll appear here."}
            </p>
            <Link to="/explore">
              <button className="bg-brand-saffron text-white font-bold px-8 py-3 rounded-xl hover:shadow-lg transition-all">
                Explore Events
              </button>
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  );
}
