import React, { createContext, useContext, useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navigation from './components/Navigation';
import Discover from './pages/Discover';
import Explore from './pages/Explore';
import EventDetails from './pages/EventDetails';
import Ticketing from './pages/Ticketing';
import EventraPass from './pages/EventraPass';
import MyExperiences from './pages/MyExperiences';
import Profile from './pages/Profile';
import Plan from './pages/Plan';
import Radar from './pages/Radar';
import Crews from './pages/Crews';
import Creator from './pages/Creator';
import Onboarding from './pages/Onboarding';
import Moments from './pages/Moments';
import './App.css';

// ─── Global App Context ────────────────────────────────────────────────────────

const AppContext = createContext();
export const useAppContext = () => useContext(AppContext);

// ─── Scroll To Top ─────────────────────────────────────────────────────────────

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
};

// ─── App ───────────────────────────────────────────────────────────────────────

export default function App() {
  const [bookings, setBookings] = useState(() => {
    try { return JSON.parse(localStorage.getItem('eventra_bookings')) || []; } catch { return []; }
  });
  const [savedEvents, setSavedEvents] = useState(() => {
    try { return JSON.parse(localStorage.getItem('eventra_saved')) || []; } catch { return []; }
  });
  const [crews, setCrews] = useState(() => {
    try { return JSON.parse(localStorage.getItem('eventra_crews')) || []; } catch { return []; }
  });
  const [memories, setMemories] = useState(() => {
    try { return JSON.parse(localStorage.getItem('eventra_memories')) || []; } catch { return []; }
  });
  const [onboardingDone, setOnboardingDone] = useState(() => {
    try { return JSON.parse(localStorage.getItem('eventra_onboarding')) || false; } catch { return false; }
  });
  const [userProfile, setUserProfile] = useState(() => {
    try { return JSON.parse(localStorage.getItem('eventra_profile')) || null; } catch { return null; }
  });
  const [activeVibe, setActiveVibe] = useState(null);

  useEffect(() => { localStorage.setItem('eventra_bookings', JSON.stringify(bookings)); }, [bookings]);
  useEffect(() => { localStorage.setItem('eventra_saved', JSON.stringify(savedEvents)); }, [savedEvents]);
  useEffect(() => { localStorage.setItem('eventra_crews', JSON.stringify(crews)); }, [crews]);
  useEffect(() => { localStorage.setItem('eventra_memories', JSON.stringify(memories)); }, [memories]);
  useEffect(() => { localStorage.setItem('eventra_onboarding', JSON.stringify(onboardingDone)); }, [onboardingDone]);
  useEffect(() => { if (userProfile) localStorage.setItem('eventra_profile', JSON.stringify(userProfile)); }, [userProfile]);

  const addBooking = (booking) => setBookings(prev => [booking, ...prev]);
  const toggleSaved = (eventId) => setSavedEvents(prev =>
    prev.includes(eventId) ? prev.filter(id => id !== eventId) : [...prev, eventId]
  );
  const addMemory = (memory) => setMemories(prev => [memory, ...prev]);
  const addCrew = (crew) => setCrews(prev => [crew, ...prev]);
  const updateCrewVotes = (crewId, eventId, voteType) => {
    setCrews(prev => prev.map(c => {
      if (c.id !== crewId) return c;
      const votes = { ...(c.votes || {}), [eventId]: { heart: 0, fire: 0, eyes: 0, ...(c.votes?.[eventId] || {}) } };
      votes[eventId][voteType] = (votes[eventId][voteType] || 0) + 1;
      return { ...c, votes };
    }));
  };

  const contextValue = {
    bookings, addBooking,
    savedEvents, toggleSaved,
    crews, addCrew, updateCrewVotes,
    memories, addMemory,
    onboardingDone, setOnboardingDone,
    userProfile, setUserProfile,
    activeVibe, setActiveVibe,
  };

  return (
    <AppContext.Provider value={contextValue}>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen bg-ev-base text-white font-body pb-20 md:pb-0 transition-colors duration-300 relative overflow-x-hidden">
          {/* Global ambient background */}
          <div className="fixed inset-0 pointer-events-none z-0 bg-ev-mesh" />
          <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.015]"
            style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '32px 32px' }} />

          <Navigation />

          <main className="relative z-10 w-full">
            <Routes>
              <Route path="/" element={<Discover />} />
              <Route path="/explore" element={<Explore />} />
              <Route path="/event/:id" element={<EventDetails />} />
              <Route path="/event/:id/ticketing" element={<Ticketing />} />
              <Route path="/pass/:bookingId" element={<EventraPass />} />
              <Route path="/experiences" element={<MyExperiences />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/plan" element={<Plan />} />
              <Route path="/radar" element={<Radar />} />
              <Route path="/crews" element={<Crews />} />
              <Route path="/creator" element={<Creator />} />
              <Route path="/onboarding" element={<Onboarding />} />
              <Route path="/moments" element={<Moments />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </AppContext.Provider>
  );
}
