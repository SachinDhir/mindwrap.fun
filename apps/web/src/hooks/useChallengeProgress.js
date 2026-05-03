
import { useState, useEffect } from 'react';

const PROGRESS_KEY = 'mindwrap_progress_v2';

const initialProgress = {
  completedToday: 0,
  completedThisWeek: 0,
  completedAllTime: 0,
  accuracyByCategory: {},
  categoryAttempts: {},
  lastCompletionTime: null,
  dailyGoalProgress: 0,
  dailyGoalTarget: 5,
  hasClaimedDailyBonus: false
};

export function useChallengeProgress() {
  const [progress, setProgress] = useState(() => {
    try {
      const stored = window.localStorage.getItem(PROGRESS_KEY);
      const data = stored ? JSON.parse(stored) : initialProgress;
      
      if (data.lastCompletionTime) {
        const today = new Date().toISOString().split('T')[0];
        const lastDate = data.lastCompletionTime.split('T')[0];
        
        if (today !== lastDate) {
          return { 
            ...data, 
            completedToday: 0, 
            dailyGoalProgress: 0, 
            hasClaimedDailyBonus: false 
          };
        }
      }
      return data;
    } catch (e) {
      return initialProgress;
    }
  });

  useEffect(() => {
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  }, [progress]);

  const recordCompletion = (challenge, isCorrect) => {
    const now = new Date().toISOString();
    
    setProgress(prev => {
      const cat = challenge.category;
      const attempts = (prev.categoryAttempts[cat] || 0) + 1;
      const correctHits = Math.round(((prev.accuracyByCategory[cat] || 0) / 100) * (attempts - 1)) + (isCorrect ? 1 : 0);
      const newAccuracy = Math.round((correctHits / attempts) * 100);

      const newDailyProgress = Math.min(prev.dailyGoalProgress + 1, prev.dailyGoalTarget);

      return {
        ...prev,
        completedToday: prev.completedToday + 1,
        completedThisWeek: prev.completedThisWeek + 1, // simplified week tracking
        completedAllTime: prev.completedAllTime + 1,
        lastCompletionTime: now,
        dailyGoalProgress: newDailyProgress,
        categoryAttempts: { ...prev.categoryAttempts, [cat]: attempts },
        accuracyByCategory: { ...prev.accuracyByCategory, [cat]: newAccuracy }
      };
    });
  };

  const setBonusClaimed = () => {
    setProgress(p => ({ ...p, hasClaimedDailyBonus: true }));
  };

  return {
    ...progress,
    recordCompletion,
    setBonusClaimed
  };
}
