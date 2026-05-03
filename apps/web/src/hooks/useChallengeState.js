
import { useState } from 'react';
import { useLocalStorage } from './useLocalStorage';

export function useChallengeState() {
  const [score, setScore] = useLocalStorage('mindwrap_score', 0);
  const [streak, setStreak] = useLocalStorage('mindwrap_streak', 0);
  const [lastChallengeDate, setLastChallengeDate] = useLocalStorage('mindwrap_last_challenge', null);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const submitAnswer = (answer, correctAnswer) => {
    setSelectedAnswer(answer);
    const correct = answer === correctAnswer;
    setIsCorrect(correct);
    setShowFeedback(true);

    if (correct) {
      setScore(prev => prev + 10);
      
      const today = new Date().toDateString();
      const yesterday = new Date(Date.now() - 86400000).toDateString();
      
      if (lastChallengeDate === yesterday) {
        setStreak(prev => prev + 1);
      } else if (lastChallengeDate !== today) {
        setStreak(1);
      }
      
      setLastChallengeDate(today);
    }
  };

  const resetChallenge = () => {
    setSelectedAnswer(null);
    setShowFeedback(false);
    setIsCorrect(false);
  };

  return {
    score,
    streak,
    selectedAnswer,
    showFeedback,
    isCorrect,
    submitAnswer,
    resetChallenge
  };
}
