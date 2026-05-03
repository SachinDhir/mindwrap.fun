
import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Flame, Target, Trophy, TrendingUp } from 'lucide-react';
import { useScoringSystem } from '@/hooks/useScoringSystem';

const ChallengeStreakTracker = () => {
  const scoringHook = useScoringSystem() || {};
  const { getStats } = scoringHook;
  
  let rawStats;
  try {
    rawStats = typeof getStats === 'function' ? getStats() : {};
  } catch (error) {
    rawStats = {};
  }

  const stats = {
    totalPoints: rawStats?.totalPoints || 0,
    level: rawStats?.level || 1,
    streak: rawStats?.streak || 0,
    totalCompleted: rawStats?.totalCompleted || 0,
    overallAccuracy: rawStats?.overallAccuracy || 0,
    categoryAccuracy: rawStats?.categoryAccuracy || {}
  };

  const categories = [
    { name: 'Financial Thinking', accuracy: stats.categoryAccuracy['Financial Thinking']?.accuracy || 0 },
    { name: 'Logical Reasoning', accuracy: stats.categoryAccuracy['Logical Reasoning']?.accuracy || 0 },
    { name: 'Decision Making', accuracy: stats.categoryAccuracy['Decision Making']?.accuracy || 0 },
    { name: 'Problem Solving', accuracy: stats.categoryAccuracy['Problem Solving']?.accuracy || 0 },
  ];

  return (
    <Card className="bg-card shadow-md rounded-2xl border border-border overflow-hidden">
      <div className="bg-accent/10 p-6 border-b border-accent/20">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="relative">
              <motion.div 
                animate={{ scale: [1, 1.1, 1] }} 
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute inset-0 bg-accent/30 rounded-full blur-xl"
              />
              <div className="p-4 bg-accent rounded-full relative z-10 shadow-sm">
                <Flame className="h-10 w-10 text-accent-foreground" />
              </div>
            </div>
            <div>
              <p className="text-sm font-bold text-accent-foreground/70 uppercase tracking-widest">Current Streak</p>
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-extrabold text-foreground">{stats.streak}</span>
                <span className="text-lg font-bold text-muted-foreground">days</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-8 bg-card px-6 py-4 rounded-2xl shadow-sm border border-border">
            <div className="text-center">
              <div className="flex justify-center mb-1">
                <Trophy className="h-6 w-6 text-primary" />
              </div>
              <p className="text-3xl font-extrabold text-foreground">{stats.totalCompleted}</p>
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-1">Completed</p>
            </div>
            <div className="w-px h-12 bg-border"></div>
            <div className="text-center">
              <div className="flex justify-center mb-1">
                <Target className="h-6 w-6 text-secondary" />
              </div>
              <p className="text-3xl font-extrabold text-foreground">{stats.overallAccuracy}%</p>
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-1">Accuracy</p>
            </div>
          </div>
        </div>
      </div>
      
      <CardContent className="p-6">
        <h4 className="text-sm font-bold text-secondary mb-4 uppercase tracking-widest flex items-center gap-2">
          <TrendingUp className="h-5 w-5" />
          Accuracy by Category
        </h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((cat, idx) => (
            <div key={idx} className="bg-background rounded-xl p-4 flex flex-col justify-between border border-border shadow-sm">
              <span className="text-sm font-bold text-foreground mb-3 leading-tight">{cat.name}</span>
              <div className="flex items-end justify-between mt-auto">
                <span className={`text-xl font-extrabold ${cat.accuracy >= 70 ? 'text-primary' : cat.accuracy >= 40 ? 'text-accent' : 'text-destructive'}`}>
                  {cat.accuracy}%
                </span>
                <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${cat.accuracy >= 70 ? 'bg-primary' : cat.accuracy >= 40 ? 'bg-accent' : 'bg-destructive'}`} 
                    style={{ width: `${cat.accuracy}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default ChallengeStreakTracker;
