
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Flame } from 'lucide-react';

const StreakBanner = () => {
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem('mindwrap_streak_data');
      if (stored) {
        const data = JSON.parse(stored);
        setStreak(data.currentStreak || 0);
      }
    } catch (e) {
      console.error('Failed to load streak', e);
    }
  }, []);

  if (streak === 0) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-accent/20 border-2 border-accent rounded-2xl p-4 flex items-center justify-between shadow-sm"
    >
      <div className="flex items-center gap-4">
        <div className="p-3 bg-accent rounded-xl shadow-sm">
          <Flame className="h-6 w-6 text-accent-foreground" />
        </div>
        <div>
          <p className="text-xs font-extrabold text-accent-foreground/70 uppercase tracking-widest">Active Streak</p>
          <p className="text-2xl font-black text-foreground">{streak} Days</p>
        </div>
      </div>
      <div className="flex gap-2">
        {streak >= 7 && <span className="px-3 py-1 bg-accent text-accent-foreground text-xs font-black rounded-lg shadow-sm">7 Day 🔥</span>}
        {streak >= 14 && <span className="px-3 py-1 bg-secondary text-secondary-foreground text-xs font-black rounded-lg shadow-sm">14 Day ⚡</span>}
        {streak >= 30 && <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-black rounded-lg shadow-sm">30 Day 🏆</span>}
      </div>
    </motion.div>
  );
};

export default StreakBanner;
