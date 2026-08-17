import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Minus, Plus, Ticket, Shield, Zap, Crown, Check, Smartphone, CreditCard, Wallet } from 'lucide-react';
import { getEventById } from '../data/mockData';
import { useAppContext } from '../App';
import { v4 as uuidv4 } from 'uuid';

const ticketTypes = [
  { key: 'early', label: 'EARLY ACCESS', icon: Zap, multiplier: 0.8, perks: ['Priority entry', 'Limited availability'], color: 'from-emerald-500 to-teal-500' },
  { key: 'general', label: 'GENERAL', icon: Ticket, multiplier: 1, perks: ['Standard entry', 'Full event access'], color: 'from-violet-500 to-indigo-500' },
  { key: 'vip', label: 'VIP', icon: Crown, multiplier: 2.5, perks: ['Front row access', 'Backstage pass', 'Complimentary drinks'], color: 'from-amber-500 to-orange-500' },
];

const paymentMethods = [
  { key: 'upi', label: 'UPI', icon: Smartphone, desc: 'PhonePe, GPay, BHIM' },
  { key: 'card', label: 'Card', icon: CreditCard, desc: 'Debit or Credit card' },
  { key: 'wallet', label: 'Wallet', icon: Wallet, desc: 'Paytm, Amazon Pay' },
];

export default function Ticketing() {
  const { id } = useParams();
  const navigate = useNavigate();
  const event = getEventById(id);
  const { addBooking } = useAppContext();

  const [quantities, setQuantities] = useState({ early: 0, general: 0, vip: 0 });
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [step, setStep] = useState('select'); // select | payment | processing
  const [upiId, setUpiId] = useState('');

  if (!event) return <div className="pt-24 text-center text-white/60">Event not found</div>;

  const subtotal = ticketTypes.reduce((sum, t) => sum + quantities[t.key] * Math.round(event.price * t.multiplier), 0);
  const serviceFee = Math.round(subtotal * 0.05);
  const total = subtotal + serviceFee;
  const totalTickets = Object.values(quantities).reduce((a, b) => a + b, 0);

  const updateQty = (key, delta) => {
    setQuantities(prev => ({ ...prev, [key]: Math.max(0, Math.min(10, prev[key] + delta)) }));
  };

  const handleBooking = () => {
    if (totalTickets === 0) return;
    setStep('processing');
    const bookingId = uuidv4().slice(0, 8).toUpperCase();
    const selectedTickets = ticketTypes.filter(t => quantities[t.key] > 0).map(t => ({
      type: t.label,
      quantity: quantities[t.key],
      pricePerTicket: Math.round(event.price * t.multiplier),
    }));
    const booking = {
      bookingId, eventId: event.id, eventTitle: event.title, eventImage: event.image,
      eventDate: event.date, eventTime: event.time, eventVenue: event.venue,
      eventLocation: event.location, eventGradient: event.gradient,
      tickets: selectedTickets, totalTickets, subtotal, serviceFee, total,
      userName: 'Areen Sharma', bookedAt: new Date().toISOString(), paymentMethod,
    };
    setTimeout(() => { addBooking(booking); navigate(`/pass/${bookingId}`); }, 2000);
  };

  return (
    <div className="pt-20 min-h-screen bg-ev-base">
      {/* Header */}
      <div className="sticky top-16 z-30 glass-dark border-b border-ev-border px-5 py-3">
        <div className="max-w-2xl mx-auto flex items-center gap-3">
          <button onClick={() => step === 'payment' ? setStep('select') : navigate(-1)}
            className="w-9 h-9 rounded-xl glass border border-ev-border flex items-center justify-center text-white/60 hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="flex-1 min-w-0">
            <p className="font-bold text-sm text-white truncate">{event.title}</p>
            <p className="text-xs text-white/40">{event.date} · {event.venue}</p>
          </div>
          {/* Step indicator */}
          <div className="flex items-center gap-2">
            {['select', 'payment'].map((s, i) => (
              <div key={s} className={`h-1.5 rounded-full transition-all ${s === step || (step === 'processing' && s === 'payment') ? 'w-8 bg-violet-500' : step === 'payment' && s === 'select' ? 'w-4 bg-violet-500/40' : 'w-4 bg-ev-border'}`} />
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-5 py-8 pb-32">
        <AnimatePresence mode="wait">
          {/* ── Step 1: Ticket Selection ── */}
          {step === 'select' && (
            <motion.div key="select" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
              <h2 className="text-2xl font-heading font-bold text-white mb-1">Choose your experience</h2>
              <p className="text-white/40 text-sm mb-8">Select ticket type and quantity</p>

              <div className="space-y-4 mb-8">
                {ticketTypes.map((t, i) => {
                  const unitPrice = Math.round(event.price * t.multiplier);
                  const selected = quantities[t.key] > 0;
                  return (
                    <motion.div
                      key={t.key}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className={`glass-card p-5 transition-all ${selected ? 'border border-violet-500/50 shadow-lg shadow-violet-500/10' : ''}`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${t.color} flex items-center justify-center shadow-lg`}>
                            <t.icon className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <h3 className="font-bold text-white text-sm">{t.label}</h3>
                            <p className="text-amber-400 font-bold">₹{unitPrice.toLocaleString('en-IN')}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <button onClick={() => updateQty(t.key, -1)} disabled={quantities[t.key] === 0}
                            className="w-8 h-8 rounded-xl border border-ev-border flex items-center justify-center disabled:opacity-30 hover:border-violet-500/50 transition-colors">
                            <Minus className="w-3.5 h-3.5 text-white/60" />
                          </button>
                          <span className="w-6 text-center font-bold text-white">{quantities[t.key]}</span>
                          <button onClick={() => updateQty(t.key, 1)} disabled={quantities[t.key] >= 10}
                            className="w-8 h-8 rounded-xl border border-ev-border flex items-center justify-center disabled:opacity-30 hover:border-violet-500/50 transition-colors">
                            <Plus className="w-3.5 h-3.5 text-white/60" />
                          </button>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-3">
                        {t.perks.map(perk => (
                          <span key={perk} className="text-xs text-white/40 flex items-center gap-1">
                            <Shield className="w-3 h-3 text-emerald-400" /> {perk}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Summary */}
              <AnimatePresence>
                {totalTickets > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-card p-5 mb-6"
                  >
                    <h3 className="font-bold text-white mb-4">Order Summary</h3>
                    <div className="space-y-2 text-sm">
                      {ticketTypes.filter(t => quantities[t.key] > 0).map(t => (
                        <div key={t.key} className="flex justify-between">
                          <span className="text-white/50">{t.label} × {quantities[t.key]}</span>
                          <span className="text-white">₹{(quantities[t.key] * Math.round(event.price * t.multiplier)).toLocaleString('en-IN')}</span>
                        </div>
                      ))}
                      <div className="border-t border-ev-border pt-2 flex justify-between text-white/50">
                        <span>Service fee (5%)</span><span>₹{serviceFee.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between text-base font-bold">
                        <span className="text-white">Total</span>
                        <span className="text-amber-400">₹{total.toLocaleString('en-IN')}</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.button
                whileHover={totalTickets > 0 ? { scale: 1.02 } : {}}
                whileTap={totalTickets > 0 ? { scale: 0.98 } : {}}
                onClick={() => totalTickets > 0 && setStep('payment')}
                disabled={totalTickets === 0}
                className={`w-full py-4 rounded-2xl font-bold text-base transition-all ${
                  totalTickets > 0
                    ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/30 cursor-pointer'
                    : 'bg-ev-card text-white/30 cursor-not-allowed border border-ev-border'
                }`}
              >
                {totalTickets > 0 ? `Continue — ₹${total.toLocaleString('en-IN')}` : 'Select tickets to continue'}
              </motion.button>
            </motion.div>
          )}

          {/* ── Step 2: Payment ── */}
          {step === 'payment' && (
            <motion.div key="payment" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <h2 className="text-2xl font-heading font-bold text-white mb-1">Complete payment</h2>
              <p className="text-white/40 text-sm mb-8">Demo payment — no real transaction</p>

              {/* Payment method selection */}
              <div className="space-y-3 mb-8">
                <p className="text-xs text-white/40 uppercase tracking-wider font-semibold mb-3">Payment Method</p>
                {paymentMethods.map(method => (
                  <button
                    key={method.key}
                    onClick={() => setPaymentMethod(method.key)}
                    className={`w-full glass-card p-4 flex items-center gap-4 transition-all ${
                      paymentMethod === method.key ? 'border-violet-500/50 shadow-lg shadow-violet-500/10' : 'hover:border-ev-border2'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${paymentMethod === method.key ? 'bg-violet-500/20 border border-violet-500/40' : 'bg-ev-surface border border-ev-border'}`}>
                      <method.icon className={`w-5 h-5 ${paymentMethod === method.key ? 'text-violet-400' : 'text-white/40'}`} />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="font-semibold text-sm text-white">{method.label}</p>
                      <p className="text-xs text-white/40">{method.desc}</p>
                    </div>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === method.key ? 'border-violet-500 bg-violet-500' : 'border-ev-border'}`}>
                      {paymentMethod === method.key && <Check className="w-3 h-3 text-white" />}
                    </div>
                  </button>
                ))}
              </div>

              {/* UPI ID input */}
              {paymentMethod === 'upi' && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mb-8">
                  <label className="text-xs text-white/40 uppercase tracking-wider font-semibold block mb-3">UPI ID</label>
                  <input
                    type="text"
                    value={upiId}
                    onChange={e => setUpiId(e.target.value)}
                    placeholder="yourname@upi"
                    className="w-full glass-card px-4 py-3 text-white placeholder:text-white/25 focus:outline-none focus:border-violet-500/50 text-sm"
                  />
                </motion.div>
              )}

              {/* Total */}
              <div className="glass-card p-5 mb-6 flex items-center justify-between">
                <div>
                  <p className="text-xs text-white/40 uppercase tracking-wider">Total payable</p>
                  <p className="text-3xl font-bold text-white mt-1">₹{total.toLocaleString('en-IN')}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-white/40">Tickets</p>
                  <p className="font-bold text-white">{totalTickets}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-6 text-xs text-white/30">
                <Shield className="w-3 h-3 text-emerald-400" />
                <span>Demo mode — no real payment processed</span>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleBooking}
                className="w-full py-4 rounded-2xl font-bold text-base bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/30 hover:shadow-violet-500/50 transition-all"
              >
                Pay ₹{total.toLocaleString('en-IN')} via {paymentMethods.find(m => m.key === paymentMethod)?.label}
              </motion.button>
            </motion.div>
          )}

          {/* ── Step 3: Processing ── */}
          {step === 'processing' && (
            <motion.div key="processing" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center py-24 text-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
                className="w-16 h-16 rounded-full border-2 border-violet-500/20 border-t-violet-500 mb-6"
              />
              <h2 className="text-2xl font-heading font-bold text-white mb-2">Securing your spot...</h2>
              <p className="text-white/40">Hang tight, this takes a moment.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
