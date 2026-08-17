import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Calendar, MapPin, Share2 } from 'lucide-react';
import { memoriesData } from '../data/mockData';
import { useAppContext } from '../App';

export default function Moments() {
  const { memories } = useAppContext();
  const allMemories = [...memories, ...memoriesData];

  return (
    <div className="pt-24 min-h-screen px-5 md:px-8 max-w-2xl mx-auto pb-32">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center">
            <Camera className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="section-label">Your Timeline</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-heading font-black text-white mb-2">My Moments</h1>
        <p className="text-white/40">The stories you've lived. The memories you've made.</p>
      </motion.div>

      <div className="relative">
        <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-rose-500/50 via-violet-500/20 to-transparent" />

        <div className="space-y-12">
          {allMemories.map((memory, i) => (
            <motion.div
              key={memory.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative flex items-start gap-6"
            >
              {/* Timeline marker */}
              <div className="flex flex-col items-center shrink-0 w-16 pt-2">
                <span className="text-sm font-bold text-white mb-1">{memory.date}</span>
                <span className="text-[10px] text-white/40 mb-3">{memory.year}</span>
                <div className="w-4 h-4 rounded-full bg-ev-base border-2 border-rose-500 z-10" />
              </div>

              {/* Content Card */}
              <div className="flex-1 glass-card overflow-hidden group">
                <div className="relative h-48 overflow-hidden">
                  <img src={memory.image} alt={memory.eventTitle} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ev-card to-transparent" />
                  <div className="absolute top-3 right-3 w-8 h-8 rounded-full glass flex items-center justify-center backdrop-blur-md">
                    <span className="text-sm">{memory.emoji}</span>
                  </div>
                  <div className="absolute bottom-3 left-4">
                    <h3 className="font-heading font-bold text-lg text-white">{memory.eventTitle}</h3>
                    <p className="text-xs text-white/60 flex items-center gap-1 mt-1">
                      <MapPin className="w-3 h-3" /> {memory.location}
                    </p>
                  </div>
                </div>

                <div className="p-5">
                  <p className="text-sm text-white/80 leading-relaxed italic mb-4">"{memory.note}"</p>
                  <div className="flex items-center justify-between">
                    <div className="flex -space-x-2">
                      {memory.people && memory.people.map((person, pi) => (
                        <div key={pi} className="w-7 h-7 rounded-full bg-ev-surface border-2 border-ev-card flex items-center justify-center text-[10px] font-bold text-white/70" title={person}>
                          {person.charAt(0)}
                        </div>
                      ))}
                    </div>
                    <button className="text-xs text-white/40 hover:text-white flex items-center gap-1 transition-colors">
                      <Share2 className="w-3.5 h-3.5" /> Share
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
