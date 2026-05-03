
import { useState, useEffect, useCallback } from 'react';

const SCORING_KEY = 'mindwrap_xp_data';
const STREAK_KEY = 'mindwrap_streak_data';
const PROGRESS_KEY = 'mindwrap_progress_v2';

const initialXPData = {
  totalPoints: 0,
  dailyXP: 0,
  weeklyXP: 0,
  allTimeXP: 0,
  pointsByCategory: {},
  lastUpdated: null,
  weekStart: null
};

export function useScoringSystem() {
  const [xpData, setXpData] = useState(() => {
    try {
      const stored = window.localStorage.getItem(SCORING_KEY);
      return stored ? JSON.parse(stored) : initialXPData;
    } catch (e) {
      console.error("Failed to parse scoring data:", e);
      return initialXPData;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(SCORING_KEY, JSON.stringify(xpData));
    } catch (e) {
      console.error("Failed to save scoring data:", e);
    }
  }, [xpData]);

  const getStats = useCallback(() => {
    try {
      const streakData = JSON.parse(window.localStorage.getItem(STREAK_KEY) || '{}');
      const progressData = JSON.parse(window.localStorage.getItem(PROGRESS_KEY) || '{}');
      
      // Calculate overall accuracy
      let totalAttempts = 0;
      let totalHits = 0;
      const categoryAccuracy = {};
      
      if (progressData.categoryAttempts && progressData.accuracyByCategory) {
         for (const [cat, attempts] of Object.entries(progressData.categoryAttempts)) {
            const acc = progressData.accuracyByCategory[cat] || 0;
            const hits = Math.round((acc / 100) * attempts);
            totalAttempts += attempts;
            totalHits += hits;
            categoryAccuracy[cat] = { accuracy: acc };
         }
      }
      const overallAccuracy = totalAttempts > 0 ? Math.round((totalHits / totalAttempts) * 100) : 0;

      return {
        totalXP: xpData.totalPoints || 0,
        dailyXP: xpData.dailyXP || 0,
        weeklyXP: xpData.weeklyXP || 0,
        pointsByCategory: xpData.pointsByCategory || {},
        streak: streakData.currentStreak || 0,
        totalCompleted: progressData.completedAllTime || 0,
        overallAccuracy,
        categoryAccuracy,
        totalPoints: xpData.totalPoints || 0,
        level: Math.floor((xpData.totalPoints || 0) / 100) + 1,
        xp: xpData.totalPoints || 0
      };
    } catch (error) {
      console.error("Failed to retrieve scoring stats:", error);
      return { 
        totalXP: 0, dailyXP: 0, weeklyXP: 0, pointsByCategory: {},
        streak: 0, totalCompleted: 0, overallAccuracy: 0, categoryAccuracy: {},
        totalPoints: 0, level: 1, xp: 0
      };
    }
  }, [xpData]);

  const getXP = useCallback(() => {
    try {
      return xpData.totalPoints || 0;
    } catch (error) {
      console.error("Failed to get XP:", error);
      return 0;
    }
  }, [xpData]);

  const getStreakMultiplier = useCallback(() => {
    try {
      const stored = window.localStorage.getItem(STREAK_KEY);
      if (!stored) return 1;
      const streakData = JSON.parse(stored);
      const currentStreak = streakData.currentStreak || 0;
      
      if (currentStreak >= 14) return 2.0;
      if (currentStreak >= 7) return 1.5;
      if (currentStreak >= 3) return 1.2;
      return 1;
    } catch (error) {
      console.error("Failed to retrieve streak multiplier:", error);
      return 1;
    }
  }, []);

  const addPoints = useCallback((points, category) => {
    const today = new Date().toISOString().split('T')[0];
    const now = new Date();
    
    setXpData(prev => {
      let newDaily = prev.dailyXP || 0;
      let newWeekly = prev.weeklyXP || 0;
      let weekStart = prev.weekStart ? new Date(prev.weekStart) : new Date();

      if (prev.lastUpdated !== today) {
        newDaily = 0;
      }

      const diffTime = Math.abs(now - weekStart);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      if (diffDays >= 7 || !prev.weekStart) {
        newWeekly = 0;
        weekStart = now;
      }

      const newCategoryPoints = {
        ...(prev.pointsByCategory || {}),
        [category]: (prev.pointsByCategory?.[category] || 0) + points
      };

      return {
        ...prev,
        totalPoints: (prev.totalPoints || 0) + points,
        allTimeXP: (prev.allTimeXP || 0) + points,
        dailyXP: newDaily + points,
        weeklyXP: newWeekly + points,
        pointsByCategory: newCategoryPoints,
        lastUpdated: today,
        weekStart: weekStart.toISOString()
      };
    });
  }, []);

  const calculateXP = useCallback((challenge, timeSpent, currentStreak, isFirstInCategory) => {
    let breakdown = [];
    let earned = 0;

    const base = challenge.points || 20;
    let diffMult = 1;
    if (challenge.difficulty === 'Medium') diffMult = 1.5;
    if (challenge.difficulty === 'Hard') diffMult = 2;
    
    const baseDifficultyPoints = Math.round(base * diffMult);
    earned += baseDifficultyPoints;
    breakdown.push({ label: 'Base + Difficulty', points: baseDifficultyPoints });

    if (timeSpent < 10) {
      earned += 10;
      breakdown.push({ label: 'Speed Bonus (Lightning)', points: 10 });
    } else if (timeSpent <= 20) {
      earned += 5;
      breakdown.push({ label: 'Speed Bonus (Quick)', points: 5 });
    }

    if (challenge.streakBonus !== false && currentStreak > 0) {
      const streakPoints = Math.min(currentStreak * 5, 50);
      earned += streakPoints;
      breakdown.push({ label: 'Streak Bonus', points: streakPoints });
    }

    if (isFirstInCategory) {
      earned += 10;
      breakdown.push({ label: 'Category Mastery', points: 10 });
    }

    return { totalEarned: earned, breakdown };
  }, []);

  const incrementStreak = useCallback(() => {
    try {
      const stored = window.localStorage.getItem(STREAK_KEY);
      const data = stored ? JSON.parse(stored) : { currentStreak: 0, longestStreak: 0, milestones: [] };
      const newStreak = (data.currentStreak || 0) + 1;
      const newLongest = Math.max(newStreak, data.longestStreak || 0);
      
      window.localStorage.setItem(STREAK_KEY, JSON.stringify({
        ...data,
        currentStreak: newStreak,
        longestStreak: newLongest,
        lastChallengeDate: new Date().toISOString().split('T')[0]
      }));
      console.log("Streak incremented successfully to:", newStreak);
    } catch(e) {
      console.error("Error incrementing streak:", e);
    }
  }, []);

  const resetStreak = useCallback(() => {
    try {
      const stored = window.localStorage.getItem(STREAK_KEY);
      const data = stored ? JSON.parse(stored) : {};
      window.localStorage.setItem(STREAK_KEY, JSON.stringify({
        ...data,
        currentStreak: 0
      }));
      console.log("Streak reset successfully.");
    } catch(e) {
      console.error("Error resetting streak:", e);
    }
  }, []);

  // Alias for backward compatibility
  const addXP = addPoints;

  console.log("useScoringSystem mounted. Exporting functions.");

  return { 
    xpData, 
    calculateXP, 
    addXP, 
    getStats, 
    addPoints, 
    getXP, 
    getStreakMultiplier,
    incrementStreak,
    resetStreak
  };
}
