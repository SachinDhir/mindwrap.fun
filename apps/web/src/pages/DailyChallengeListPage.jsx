
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Loader2, ArrowRight } from 'lucide-react';
import apiServerClient from '@/lib/apiServerClient';
import Header from '@/components/Header';
import ChallengeTimer from '@/components/ChallengeTimer';
import { useEngagement } from '@/hooks/useEngagement';
import confetti from 'canvas-confetti';
import { motion } from 'framer-motion';

const DailyChallengeListPage = () => {
  const { stats, updateStreak, addPoints } = useEngagement();
  
  const [challenge, setChallenge] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);
  const [pointsEarned, setPointsEarned] = useState(0);
  const [timerActive, setTimerActive] = useState(true);

  const fetchChallenge = async () => {
    setLoading(true);
    setError(null);
    setSelectedAnswer(null);
    setIsCorrect(null);
    setPointsEarned(0);
    setTimerActive(true);
    
    try {
      const response = await apiServerClient.fetch('/challenges/daily');
      if (!response.ok) throw new Error('Failed to load challenge');
      const data = await response.json();
      setChallenge(data);
    } catch (err) {
      console.error(err);
      setError(err.message || 'Failed to load challenge.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchChallenge();
  }, []);

  const handleAnswerSubmit = (index, isTimeout = false) => {
    if (selectedAnswer !== null || !challenge) return;
    
    setTimerActive(false);
    const answeredIndex = isTimeout ? -1 : index;
    setSelectedAnswer(answeredIndex);
    
    const correct = answeredIndex === challenge.correctAnswer;
    setIsCorrect(correct);
    
    if (correct) {
      const earned = 20; // Fixed points for correct daily challenge
      setPointsEarned(earned);
      addPoints(earned);
      updateStreak();
      
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#22C55E', '#6366F1', '#FBBF24']
      });
    } else {
      updateStreak(); // still updates streak if they played, prompt says "If user plays today, streak continues"
    }
  };

  return (
    <>
      <Helmet>
        <title>Daily Challenge - mindwrap.fun</title>
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />

        <main className="flex-1 flex flex-col items-center p-4 md:p-6 w-full">
          {/* Engagement Stats Top Right */}
          <div className="w-full max-w-4xl flex justify-end gap-3 mb-6">
            <div className="streak-badge bg-card border-border">🔥 {stats.currentStreak} Streak</div>
            <div className="points-display">🌟 {stats.dailyPoints} Pts</div>
          </div>

          <div className="max-w-3xl mx-auto w-full">
            {loading ? (
              <div className="flex flex-col items-center justify-center min-h-[400px]">
                <Loader2 className="h-10 w-10 text-secondary animate-spin mb-4" />
                <p className="text-lg font-bold text-muted-foreground">Loading challenge...</p>
              </div>
            ) : error ? (
              <div className="game-card text-center border-destructive">
                <p className="text-xl font-black text-destructive mb-6">{error}</p>
                <button onClick={fetchChallenge} className="game-button">
                  Try Again
                </button>
              </div>
            ) : challenge ? (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full"
              >
                <div className="game-card p-6 md:p-10 mb-6">
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                    <span className="px-3 py-1.5 bg-secondary/10 text-secondary text-xs font-black rounded-lg uppercase tracking-widest">
                      {challenge.category || 'Daily Challenge'}
                    </span>
                    {challenge.difficulty && (
                      <span className="px-3 py-1.5 bg-muted text-muted-foreground text-xs font-black rounded-lg uppercase tracking-widest">
                        {challenge.difficulty}
                      </span>
                    )}
                  </div>

                  {challenge.scenario && (
                    <div className="bg-muted/40 rounded-xl p-5 mb-8 border border-border">
                      <p className="text-lg text-foreground font-medium leading-relaxed">
                        {challenge.scenario}
                      </p>
                    </div>
                  )}

                  <h1 className="text-2xl md:text-3xl font-black text-foreground leading-tight text-balance mb-10">
                    {challenge.question}
                  </h1>

                  <div className="flex flex-col gap-4">
                    {challenge.options.map((option, index) => {
                      const isSelected = selectedAnswer === index;
                      const isCorrectAnswer = index === challenge.correctAnswer;
                      
                      let btnStateClass = 'border-2 border-border bg-card text-foreground hover:border-secondary hover:shadow-md';
                      if (selectedAnswer !== null) {
                        if (isCorrectAnswer) btnStateClass = 'border-2 border-primary bg-primary/10 text-foreground scale-[1.02] shadow-md ring-2 ring-primary/20';
                        else if (isSelected && !isCorrectAnswer) btnStateClass = 'border-2 border-destructive bg-destructive/10 text-foreground opacity-70';
                        else btnStateClass = 'border-2 border-border bg-muted/30 text-muted-foreground opacity-50';
                      }

                      return (
                        <button
                          key={index}
                          disabled={selectedAnswer !== null}
                          onClick={() => handleAnswerSubmit(index)}
                          className={`w-full text-left flex items-center p-5 rounded-2xl text-lg font-bold transition-all duration-300 ${btnStateClass} ${selectedAnswer !== null ? 'cursor-default pointer-events-none' : 'cursor-pointer hover:scale-[1.02] active:scale-95'}`}
                        >
                          <span className="w-12 h-12 rounded-xl bg-background border-2 border-border shadow-sm flex items-center justify-center mr-5 font-black text-muted-foreground flex-shrink-0 text-xl">
                            {String.fromCharCode(65 + index)}
                          </span>
                          <span className="leading-snug">{option}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-8">
                    <ChallengeTimer 
                      timeLimit={challenge.timeLimit || 30} 
                      isActive={timerActive} 
                      onTimeUp={() => handleAnswerSubmit(-1, true)} 
                    />
                  </div>
                </div>

                {selectedAnswer !== null && (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`game-card border-2 p-6 md:p-8 ${isCorrect ? 'border-primary bg-primary/5' : 'border-destructive bg-destructive/5'}`}
                  >
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-6">
                      <div>
                        <h3 className={`text-2xl md:text-3xl font-black mb-2 ${isCorrect ? 'text-primary' : 'text-destructive'}`}>
                          {isCorrect ? 'Brilliant! ✅' : 'Not Quite ❌'}
                        </h3>
                        {isCorrect && <p className="text-lg font-bold text-foreground">You earned +{pointsEarned} points</p>}
                      </div>
                      <button onClick={fetchChallenge} className="game-button w-full md:w-auto">
                        Next Challenge <ArrowRight className="ml-2 h-5 w-5" />
                      </button>
                    </div>
                    
                    <div className="bg-card rounded-2xl p-6 border border-border shadow-sm">
                      <h4 className="text-sm font-black text-muted-foreground uppercase tracking-widest mb-3">Explanation</h4>
                      <p className="text-foreground text-lg font-medium leading-relaxed">
                        {challenge.explanation}
                      </p>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ) : null}
          </div>
        </main>
      </div>
    </>
  );
};

export default DailyChallengeListPage;
