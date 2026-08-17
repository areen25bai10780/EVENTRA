import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, MapPin, Clock, Users, X } from 'lucide-react';
import { eventsData, categories, cities } from '../data/mockData';

export default function Explore() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedCity, setSelectedCity] = useState('All');
  const [priceRange, setPriceRange] = useState('All');
  const [showFilters, setShowFilters] = useState(false);

  const priceRanges = [
    { label: 'All', min: 0, max: Infinity },
    { label: 'Under ₹500', min: 0, max: 500 },
    { label: '₹500 – ₹2000', min: 500, max: 2000 },
    { label: '₹2000 – ₹5000', min: 2000, max: 5000 },
    { label: '₹5000+', min: 5000, max: Infinity },
  ];

  const filtered = useMemo(() => {
    return eventsData.filter(event => {
      const matchSearch = searchQuery.length < 2 || event.title.toLowerCase().includes(searchQuery.toLowerCase()) || event.location.toLowerCase().includes(searchQuery.toLowerCase()) || event.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchCategory = selectedCategory === 'All' || event.category === selectedCategory;
      const matchCity = selectedCity === 'All' || event.location === selectedCity;
      const range = priceRanges.find(r => r.label === priceRange) || priceRanges[0];
      const matchPrice = event.price >= range.min && event.price <= range.max;
      return matchSearch && matchCategory && matchCity && matchPrice;
    });
  }, [searchQuery, selectedCategory, selectedCity, priceRange]);

  const activeFilterCount = [selectedCategory !== 'All', selectedCity !== 'All', priceRange !== 'All'].filter(Boolean).length;

  return (
    <div className="pt-20 min-h-screen">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-4xl md:text-5xl font-heading font-black mb-2">Explore</h1>
          <p className="text-gray-500 dark:text-gray-400">{filtered.length} experiences found</p>
        </motion.div>

        {/* Search + Filter Toggle */}
        <div className="flex gap-3 mb-6">
          <div className="flex-1 flex items-center bg-white dark:bg-dark-card rounded-xl border border-gray-200 dark:border-gray-700 px-4 py-3">
            <Search className="w-5 h-5 text-gray-400 mr-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search events..."
              className="w-full bg-transparent focus:outline-none dark:text-white"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl border font-medium text-sm transition-all ${showFilters ? 'bg-brand-saffron text-white border-brand-saffron' : 'bg-white dark:bg-dark-card border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300'}`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span className="hidden sm:inline">Filters</span>
            {activeFilterCount > 0 && (
              <span className="w-5 h-5 bg-white text-brand-saffron rounded-full text-xs font-bold flex items-center justify-center">{activeFilterCount}</span>
            )}
          </button>
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-white dark:bg-dark-card rounded-2xl border border-gray-200 dark:border-gray-700 p-6 mb-8 overflow-hidden"
          >
            {/* Category */}
            <div className="mb-6">
              <h3 className="font-semibold text-sm text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">Category</h3>
              <div className="flex flex-wrap gap-2">
                {['All', ...categories].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${selectedCategory === cat ? 'bg-brand-saffron text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* City */}
            <div className="mb-6">
              <h3 className="font-semibold text-sm text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">City</h3>
              <div className="flex flex-wrap gap-2">
                {['All', ...cities].map(city => (
                  <button
                    key={city}
                    onClick={() => setSelectedCity(city)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${selectedCity === city ? 'bg-brand-blue text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'}`}
                  >
                    {city}
                  </button>
                ))}
              </div>
            </div>

            {/* Price */}
            <div className="mb-4">
              <h3 className="font-semibold text-sm text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">Price Range</h3>
              <div className="flex flex-wrap gap-2">
                {priceRanges.map(r => (
                  <button
                    key={r.label}
                    onClick={() => setPriceRange(r.label)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${priceRange === r.label ? 'bg-brand-gold text-brand-maroon' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'}`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            {activeFilterCount > 0 && (
              <button
                onClick={() => { setSelectedCategory('All'); setSelectedCity('All'); setPriceRange('All'); }}
                className="text-sm text-brand-saffron font-medium flex items-center gap-1 mt-2 hover:underline"
              >
                <X className="w-3 h-3" /> Clear all filters
              </button>
            )}
          </motion.div>
        )}

        {/* Results Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-20">
          {filtered.map((event, i) => (
            <Link key={event.id} to={`/event/${event.id}`}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                whileHover={{ y: -6 }}
                className="group relative rounded-2xl overflow-hidden h-[320px] cursor-pointer"
              >
                <img src={event.image} alt={event.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                <div className={`absolute inset-0 bg-gradient-to-t ${event.gradient} opacity-50 mix-blend-multiply`} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-medium px-3 py-1 rounded-full">
                  {event.category}
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="text-xl font-heading font-bold text-white mb-1 group-hover:text-brand-gold transition-colors">{event.title}</h3>
                  <div className="flex items-center gap-3 text-white/60 text-sm mb-3">
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{event.date}</span>
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{event.location}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-brand-gold font-bold text-lg">₹{event.price.toLocaleString('en-IN')}</span>
                    <span className="text-white/40 text-xs flex items-center gap-1"><Users className="w-3 h-3" />{(event.interested / 1000).toFixed(1)}k</span>
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-4xl mb-4">🔍</p>
            <p className="text-gray-400 text-lg">No events match your criteria.</p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory('All'); setSelectedCity('All'); setPriceRange('All'); }}
              className="text-brand-saffron font-medium mt-4 hover:underline"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
