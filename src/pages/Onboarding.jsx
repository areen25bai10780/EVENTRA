import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, User } from 'lucide-react';
import { useAppContext } from '../App';

const steps = [
  {
    title: "Welcome to EVENTRA",
    subtitle: "Let's tune the platform to your frequency.",
    type: "intro"
  },
  {
    title: "What's your primary vibe?",
    subtitle: "Select the energy that defines your evenings.",
    options: [
      { id: 'music', label: 'Music Explorer', emoji: '🎵' },
      { id: 'creative', label: 'Creative Soul', emoji: '🎨' },
      { id: 'social', label: 'Social Butterfly', emoji: '✨' },
      { id: 'chill', label: 'Laid-back & Chill', emoji: '🌙' },
    ]
  },
  {
    title: "What's your usual budget?",
    subtitle: "This helps us filter the best experiences for you.",
    options: [
      { id: 'budget', label: 'Under ₹500', emoji: '💸' },
      { id: 'mid', label: '₹500 - ₹2000', emoji: '🎟️' },
      { id: 'premium', label: '₹2000+', emoji: '💎' },
      { id: 'any', label: 'Price is no object', emoji: '🚀' },
    ]
  },
  {
    title: "Analyzing your Vibe DNA...",
    subtitle: "Generating your personalized discovery profile.",
    type: "processing"
  }
];

export default function Onboarding() {
  const [step, setStep] = useState(0);
  const [selections, setSelections] = useState({ vibe: '', budget: '' });
  const navigate = useNavigate();
  const { setOnboardingDone, setUserProfile } = useAppContext();

  const nextStep = () => {
    if (step === 3) {
      setOnboardingDone(true);
      setUserProfile({
        name: 'Areen Sharma',
        vibePersonality: {
          identity: [selections.vibe, selections.budget],
          energy: 85, social: 90, creative: 70, chill: 40
        }
      });
      navigate('/');
    } else {
      setStep(s => s + 1);
      if (step + 1 === 3) {
        setTimeout(() => {
          setOnboardingDone(true);
          navigate('/');
        }, 3000);
      }
    }
  };

  const handleSelect = (val) => {
    if (step === 1) setSelections(s => ({ ...s, vibe: val }));
    if (step === 2) setSelections(s => ({ ...s, budget: val }));
    setTimeout(nextStep, 300);
  };

  return (
    <div className="fixed inset-0 z-50 bg-ev-base flex flex-col">
      <div className="absolute inset-0 bg-ev-mesh opacity-50" />
      
      <div className="flex-1 flex items-center justify-center p-5 relative z-10">
        <div className="w-full max-w-md">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="text-center"
            >
              {steps[step].type === 'intro' && (
                <div>
                  <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-violet-500/30">
                    <Sparkles className="w-10 h-10 text-white" />
                  </div>
                  <h1 className="text-4xl font-heading font-black text-white mb-3">{steps[step].title}</h1>
                  <p className="text-white/50 mb-10">{steps[step].subtitle}</p>
                  <button onClick={nextStep} className="bg-white text-violet-700 font-bold px-8 py-4 rounded-2xl w-full flex items-center justify-center gap-2 hover:bg-white/90 transition-all shadow-xl">
                    Begin Setup <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              )}

              {steps[step].options && (
                <div>
                  <h2 className="text-3xl font-heading font-bold text-white mb-2">{steps[step].title}</h2>
                  <p className="text-white/50 mb-8">{steps[step].subtitle}</p>
                  <div className="space-y-3">
                    {steps[step].options.map(opt => (
                      <button
                        key={opt.id}
                        onClick={() => handleSelect(opt.label)}
                        className="w-full glass-card p-5 flex items-center justify-between hover:border-violet-500/50 hover:bg-white/5 transition-all text-left"
                      >
                        <span className="font-semibold text-white">{opt.label}</span>
                        <span className="text-2xl">{opt.emoji}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {steps[step].type === 'processing' && (
                <div className="flex flex-col items-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                    className="w-24 h-24 rounded-full border-4 border-ev-surface border-t-violet-500 mb-8"
                  />
                  <h2 className="text-2xl font-heading font-bold text-white mb-2">{steps[step].title}</h2>
                  <p className="text-white/50">{steps[step].subtitle}</p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      
      {/* Progress dots */}
      <div className="pb-10 flex justify-center gap-2 relative z-10">
        {[0, 1, 2, 3].map(i => (
          <div key={i} className={`h-1.5 rounded-full transition-all duration-500 ${i === step ? 'w-8 bg-violet-500' : i < step ? 'w-4 bg-violet-500/50' : 'w-4 bg-white/10'}`} />
        ))}
      </div>
    </div>
  );
}
