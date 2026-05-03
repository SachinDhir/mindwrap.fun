
import React from 'react';
import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';

const LevelBadge = ({ totalXP = 0 }) => {
  let level = 'Beginner';
  let badge = '🥉';
  let nextLevelXP = 50;
  let progress = (totalXP / 50) * 100;

  if (totalXP > 150) {
    level = 'Strategist';
    badge = '🥇';
    nextLevelXP = totalXP; 
    progress = 100;
  } else if (totalXP > 50) {
    level = 'Thinker';
    badge = '🥈';
    nextLevelXP = 150;
    progress = ((totalXP - 50) / 100) * 100;
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card card-shadow p-5 flex flex-col gap-4"
    >
      <div className="flex items-center gap-4">
        <div className="flex items-center justify-center h-12 w-12 bg-secondary/10 rounded-2xl text-2xl border border-secondary/20 shadow-sm">
          {badge}
        </div>
        <div>
          <p className="text-xs font-extrabold text-secondary uppercase tracking-widest">Current Rank</p>
          <p className="text-xl font-black text-foreground">{level}</p>
        </div>
      </div>
      {totalXP <= 150 && (
        <div className="bg-background rounded-xl p-3 border border-border">
          <div className="flex justify-between text-xs font-bold text-muted-foreground mb-2 px-1">
            <span>{totalXP} XP</span>
            <span>{nextLevelXP} XP</span>
          </div>
          <div className="w-full bg-muted h-2.5 rounded-full overflow-hidden shadow-inner">
            <div 
              className="bg-secondary h-full transition-all duration-700 ease-out" 
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default LevelBadge;
