
import { useState, useEffect } from 'react';

const STREAK_KEY = 'mindwrap_streak_data';

const initialStreakData = {
  currentStreak: 0,
  longestStreak: 0,
  lastChallengeDate: null,
  milestones: []
};

export function useStreakSystem() {
  const [streakData, setStreakData] = useState(() => {
    try {
      const stored = window.localStorage.getItem(STREAK_KEY);
      const data = stored ? JSON.parse(stored) : initialStreakData;
      
      // Validate streak on load
      if (data.lastChallengeDate) {
        const today = new Date().toISOString().split('T')[0];
        const lastDate = new Date(data.lastChallengeDate);
        const currentDate = new Date(today);
        const diffDays = Math.round(Math.abs(currentDate - lastDate) / (1000 * 60 * 60 * 24));
        
        if (diffDays > 1) {
          return { ...data, currentStreak: 0 };
        }
      }
      return data;
    } catch (e) {
      return initialStreakData;
    }
  });

  useEffect(() => {
    window.localStorage.setItem(STREAK_KEY, JSON.stringify(streakData));
  }, [streakData]);

  const updateStreak = () => {
    const today = new Date().toISOString().split('T')[0];
    
    setStreakData(prev => {
      if (prev.lastChallengeDate === today) return prev; // Already updated today

      const lastDate = prev.lastChallengeDate ? new Date(prev.lastChallengeDate) : null;
      const currentDate = new Date(today);
      let newStreak = prev.currentStreak;

      if (!lastDate) {
        newStreak = 1;
      } else {
        const diffDays = Math.round(Math.abs(currentDate - lastDate) / (1000 * 60 * 60 * 24));
        if (diffDays === 1) {
          newStreak += 1;
        } else if (diffDays > 1) {
          newStreak = 1;
        }
      }

      const newMilestones = [...prev.milestones];
      const milestoneChecks = [7, 14, 30, 60, 100];
      if (milestoneChecks.includes(newStreak) && !newMilestones.includes(newStreak)) {
        newMilestones.push(newStreak);
      }

      return {
        currentStreak: newStreak,
        longestStreak: Math.max(newStreak, prev.longestStreak),
        lastChallengeDate: today,
        milestones: newMilestones
      };
    });
  };

  let streakMultiplier = 1;
  if (streakData.currentStreak >= 3 && streakData.currentStreak <= 6) streakMultiplier = 1.2;
  if (streakData.currentStreak >= 7 && streakData.currentStreak <= 13) streakMultiplier = 1.5;
  if (streakData.currentStreak >= 14) streakMultiplier = 2.0;

  const todayStr = new Date().toISOString().split('T')[0];
  const isStreakActive = streakData.lastChallengeDate === todayStr || 
    (streakData.lastChallengeDate && Math.round(Math.abs(new Date(todayStr) - new Date(streakData.lastChallengeDate)) / (1000 * 60 * 60 * 24)) === 1);

  return {
    ...streakData,
    streakMultiplier,
    isStreakActive,
    updateStreak
  };
}
