
import { useState, useEffect, useCallback } from 'react';

const ENGAGEMENT_KEY = 'mindwrap_engagement_v1';

const defaultStats = {
  currentStreak: 0,
  longestStreak: 0,
  lastPlayedDate: null,
  dailyPoints: 0,
  totalXP: 0,
};

export function useEngagement() {
  const [stats, setStats] = useState(() => {
    try {
      const stored = window.localStorage.getItem(ENGAGEMENT_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        return checkAndResetDaily(parsed);
      }
    } catch (e) {
      console.error('Failed to parse engagement stats:', e);
    }
    return defaultStats;
  });

  useEffect(() => {
    window.localStorage.setItem(ENGAGEMENT_KEY, JSON.stringify(stats));
  }, [stats]);

  function checkAndResetDaily(currentStats) {
    const today = new Date().toISOString().split('T')[0];
    const lastPlayed = currentStats.lastPlayedDate ? currentStats.lastPlayedDate.split('T')[0] : null;

    if (lastPlayed && lastPlayed !== today) {
      const yesterday = new Date();
      yesterday.setUTCDate(yesterday.getUTCDate() - 1);
      const yesterdayStr = yesterday.toISOString().split('T')[0];

      let newStreak = currentStats.currentStreak;
      if (lastPlayed !== yesterdayStr) {
        newStreak = 0; // Broken streak
      }

      return {
        ...currentStats,
        dailyPoints: 0,
        currentStreak: newStreak,
      };
    }
    return currentStats;
  }

  const updateStreak = useCallback(() => {
    const today = new Date().toISOString().split('T')[0];
    
    setStats((prev) => {
      const state = checkAndResetDaily(prev);
      const lastPlayed = state.lastPlayedDate ? state.lastPlayedDate.split('T')[0] : null;
      
      let newStreak = state.currentStreak;
      if (lastPlayed !== today) {
        newStreak += 1;
      }
      
      return {
        ...state,
        currentStreak: newStreak,
        longestStreak: Math.max(newStreak, state.longestStreak),
        lastPlayedDate: new Date().toISOString(),
      };
    });
  }, []);

  const addPoints = useCallback((points) => {
    setStats((prev) => {
      const state = checkAndResetDaily(prev);
      return {
        ...state,
        dailyPoints: state.dailyPoints + points,
        totalXP: state.totalXP + points,
      };
    });
  }, []);

  const resetDailyPoints = useCallback(() => {
    setStats((prev) => ({
      ...prev,
      dailyPoints: 0,
    }));
  }, []);

  const getEngagementStats = useCallback(() => {
    const s = checkAndResetDaily(stats);
    let level = 1;
    let nextLevelXP = 51;
    let progress = 0;
    
    if (s.totalXP > 150) {
      level = 3;
      nextLevelXP = s.totalXP;
      progress = 100;
    } else if (s.totalXP > 50) {
      level = 2;
      nextLevelXP = 151;
      progress = ((s.totalXP - 50) / 100) * 100;
    } else {
      level = 1;
      nextLevelXP = 51;
      progress = (s.totalXP / 50) * 100;
    }

    return {
      ...s,
      level,
      nextLevelXP,
      progressToNextLevel: Math.min(progress, 100),
      pointsNeeded: nextLevelXP - s.totalXP
    };
  }, [stats]);

  return {
    stats: getEngagementStats(),
    updateStreak,
    addPoints,
    resetDailyPoints,
    getEngagementStats,
  };
}
