import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Calendar, Clock, MapPin, Ticket, Sparkles, Camera, ChevronRight } from 'lucide-react';
import { useAppContext } from '../App';

function QRCode({ data }) {
  const size = 130;
  const cells = 15;
  const cellSize = size / cells;
  const seed = data.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  const pattern = [];
  for (let y = 0; y < cells; y++) {
    for (let x = 0; x < cells; x++) {
      const isBorder = x === 0 || y === 0 || x === cells - 1 || y === cells - 1;
      const isCorner = (x < 4 && y < 4) || (x >= cells - 4 && y < 4) || (x < 4 && y >= cells - 4);
      const isActive = isCorner || isBorder || ((x * 7 + y * 13 + seed) % 3 === 0);
      if (isActive) pattern.push(<rect key={`${x}-${y}`} x={x * cellSize} y={y * cellSize} width={cellSize} height={cellSize} fill="currentColor" />);
    }
  }
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="text-ev-void">
      {pattern}
    </svg>
  );
}

export default function EventraPass() {
  const { bookingId } = useParams();
  const { bookings, addMemory } = useAppContext();
  const [revealed, setRevealed] = useState(false);
  const [addedToMemory, setAddedToMemory] = useState(false);

  const booking = bookings.find(b => b.bookingId === bookingId);
  useEffect(() => { const t = setTimeout(() => setRevealed(true), 500); return () => clearTimeout(t); }, []);

  if (!booking) {
    return (
      <div className="pt-24 text-center min-h-screen">
        <p className="text-2xl mb-4 text-white/60">Booking not found</p>
        <Link to="/" className="text-violet-400 hover:underline">Go to Discover</Link>
      </div>
    );
  }

  const handleAddToMemory = () => {
    addMemory({
      id: `m-${booking.bookingId}`,
      eventTitle: booking.eventTitle,
      date: new Date(booking.bookedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
      year: new Date(booking.bookedAt).getFullYear().toString(),
      location: booking.eventLocation,
      image: booking.eventImage,
      note: 'Added from my ticket. What a night!',
      emoji: '🎫',
      people: [],
    });
    setAddedToMemory(true);
  };

  return (
    <div className="pt-20 min-h-screen flex flex-col items-center justify-start px-5 pb-24">
      {/* Success */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 400, damping: 20, delay: 0.1 }}
        className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center mb-5 mt-4 shadow-lg shadow-emerald-500/30"
      >
        <Check className="w-8 h-8 text-white" strokeWidth={3} />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-3xl md:text-4xl font-heading font-black text-white text-center mb-1"
      >
        You're going.
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-white/40 text-center mb-10"
      >
        Your pass is ready. See you there.
      </motion.p>

      {/* Pass Card */}
      <motion.div
        initial={{ opacity: 0, y: 60, rotateX: 15 }}
        animate={revealed ? { opacity: 1, y: 0, rotateX: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
        className="w-full max-w-sm"
        style={{ perspective: 1000 }}
      >
        {/* Ticket */}
        <div className="rounded-3xl overflow-hidden shadow-2xl" style={{ background: '#161D2E', border: '1px solid #1E2D45' }}>
          {/* Header image */}
          <div className="relative h-44 overflow-hidden">
            <img src={booking.eventImage} alt="" className="w-full h-full object-cover" />
            <div className={`absolute inset-0 bg-gradient-to-t ${booking.eventGradient} opacity-50 mix-blend-multiply`} />
            <div className="absolute inset-0 bg-gradient-to-t from-ev-card/95 to-transparent" />
            <div className="absolute top-3 left-4 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span className="text-white/70 font-heading font-bold text-xs tracking-widest uppercase">EVENTRA PASS</span>
            </div>
            <div className="absolute bottom-3 left-4 right-4">
              <h2 className="text-lg font-heading font-bold text-white leading-tight">{booking.eventTitle}</h2>
            </div>
          </div>

          {/* Ticket perforation */}
          <div className="relative flex items-center px-4">
            <div className="absolute -left-3 w-6 h-6 rounded-full" style={{ background: '#0C0F1A' }} />
            <div className="flex-1 border-t-2 border-dashed border-ev-border" />
            <div className="absolute -right-3 w-6 h-6 rounded-full" style={{ background: '#0C0F1A' }} />
          </div>

          {/* Details */}
          <div className="p-5 space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-[9px] text-white/30 uppercase tracking-wider mb-0.5">Attendee</p>
                <p className="font-semibold text-sm text-white">{booking.userName}</p>
              </div>
              <div>
                <p className="text-[9px] text-white/30 uppercase tracking-wider mb-0.5">Booking ID</p>
                <p className="font-mono font-bold text-sm text-violet-400">{booking.bookingId}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-start gap-2">
                <Calendar className="w-3.5 h-3.5 text-violet-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-[9px] text-white/30">Date</p>
                  <p className="font-semibold text-xs text-white">{booking.eventDate}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="w-3.5 h-3.5 text-violet-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-[9px] text-white/30">Time</p>
                  <p className="font-semibold text-xs text-white">{booking.eventTime}</p>
                </div>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 text-violet-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-[9px] text-white/30">Venue</p>
                <p className="font-semibold text-xs text-white">{booking.eventVenue}, {booking.eventLocation}</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Ticket className="w-3.5 h-3.5 text-violet-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-[9px] text-white/30">Tickets</p>
                {booking.tickets.map((t, i) => (
                  <p key={i} className="font-semibold text-xs text-white">{t.type} × {t.quantity}</p>
                ))}
              </div>
            </div>

            {/* QR */}
            <div className="flex justify-center pt-3">
              <motion.div
                className="bg-white p-4 rounded-2xl"
                animate={{ boxShadow: ['0 0 0px rgba(124,58,237,0)', '0 0 20px rgba(124,58,237,0.3)', '0 0 0px rgba(124,58,237,0)'] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <QRCode data={booking.bookingId} />
              </motion.div>
            </div>
            <p className="text-center text-[10px] text-white/30">Scan at venue for entry</p>

            {/* Status badge */}
            <div className="flex justify-center">
              <span className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold"
                style={{ background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.3)', color: '#10B981' }}>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                READY TO GO
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Actions */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="mt-8 flex flex-col gap-3 w-full max-w-sm"
      >
        {!addedToMemory ? (
          <button
            onClick={handleAddToMemory}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl text-sm font-semibold text-white/60 border border-ev-border hover:border-violet-500/40 hover:text-white transition-all glass"
          >
            <Camera className="w-4 h-4" /> Add to Memories
          </button>
        ) : (
          <div className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl text-sm font-semibold text-emerald-400">
            <Check className="w-4 h-4" /> Added to My Moments!
          </div>
        )}
        <div className="flex gap-3">
          <Link to="/experiences" className="flex-1">
            <button className="w-full py-3 rounded-2xl bg-violet-600 hover:bg-violet-500 text-white font-bold text-sm transition-colors">
              My Tickets
            </button>
          </Link>
          <Link to="/" className="flex-1">
            <button className="w-full py-3 rounded-2xl glass border border-ev-border text-white/60 hover:text-white font-semibold text-sm transition-all">
              Discover More
            </button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
