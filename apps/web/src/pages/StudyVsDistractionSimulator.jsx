
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { BookOpen, Smartphone, Clock, ArrowLeft, RotateCcw, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useSimulatorState } from '@/hooks/useSimulatorState';

const StudyVsDistractionSimulator = () => {
  const initialState = {
    studyProgress: 0,
    timeRemaining: 240,
    distractionCount: 0,
    round: 1
  };

  const { gameState, isGameOver, gameResult, updateState, endGame, resetGame } = useSimulatorState(initialState);

  const distractions = [
    { text: 'Your phone buzzes with a group chat notification', impact: 15 },
    { text: 'A friend texts asking if you want to hang out', impact: 20 },
    { text: 'You see a notification from your favorite YouTuber', impact: 25 },
    { text: 'Social media notification: Someone liked your post', impact: 10 },
    { text: 'Your roommate asks if you want to order food', impact: 15 },
    { text: 'You remember a funny video you wanted to watch', impact: 20 }
  ];

  const currentDistraction = distractions[gameState.round % distractions.length];

  const handleStudy = () => {
    const newProgress = Math.min(100, gameState.studyProgress + 25);
    const newTime = gameState.timeRemaining - 60;
    const newRound = gameState.round + 1;

    updateState({
      studyProgress: newProgress,
      timeRemaining: newTime,
      round: newRound
    });

    if (newProgress >= 100) {
      endGame({ 
        success: true, 
        message: 'Excellent focus! You completed your study session.',
        score: Math.round((newTime / 240) * 100)
      });
    } else if (newTime <= 0) {
      endGame({ 
        success: false, 
        message: 'Time ran out before you finished studying.',
        score: Math.round(newProgress)
      });
    }
  };

  const handleDistraction = () => {
    const newTime = gameState.timeRemaining - currentDistraction.impact;
    const newCount = gameState.distractionCount + 1;
    const newRound = gameState.round + 1;

    updateState({
      timeRemaining: newTime,
      distractionCount: newCount,
      round: newRound
    });

    if (newTime <= 0) {
      endGame({ 
        success: false, 
        message: 'You got too distracted and ran out of time.',
        score: Math.round(gameState.studyProgress)
      });
    } else if (newCount >= 5) {
      endGame({ 
        success: false, 
        message: 'Too many distractions prevented you from studying effectively.',
        score: Math.round(gameState.studyProgress)
      });
    }
  };

  return (
    <>
      <Helmet>
        <title>Study vs Distraction - Time Management Simulator | mindwrap.fun</title>
        <meta name="description" content="Test your focus and time management skills. Resist distractions and complete your study session." />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        
        <main className="flex-1 py-12 px-4">
          <div className="max-w-4xl mx-auto">
            <Link to="/simulators">
              <Button variant="ghost" className="mb-6">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Simulators
              </Button>
            </Link>

            {!isGameOver ? (
              <>
                <div className="mb-8">
                  <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight" style={{textWrap: 'balance'}}>
                    Study vs Distraction
                  </h1>
                  <p className="text-lg text-foreground/70 leading-relaxed">
                    You have 4 hours to study for tomorrow's exam. Stay focused and resist distractions!
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <Card className="bg-card shadow-md rounded-xl border-border">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-2">
                        <BookOpen className="h-5 w-5 text-primary" />
                        <span className="text-sm font-medium text-card-foreground/70">Study Progress</span>
                      </div>
                      <p className="text-2xl font-bold text-card-foreground">{gameState.studyProgress}%</p>
                      <Progress value={gameState.studyProgress} className="mt-2" />
                    </CardContent>
                  </Card>

                  <Card className="bg-card shadow-md rounded-xl border-border">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-2">
                        <Clock className="h-5 w-5 text-accent" />
                        <span className="text-sm font-medium text-card-foreground/70">Time Left</span>
                      </div>
                      <p className="text-2xl font-bold text-card-foreground">{gameState.timeRemaining} min</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-card shadow-md rounded-xl border-border">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-2">
                        <Smartphone className="h-5 w-5 text-destructive" />
                        <span className="text-sm font-medium text-card-foreground/70">Distractions</span>
                      </div>
                      <p className="text-2xl font-bold text-card-foreground">{gameState.distractionCount}/5</p>
                    </CardContent>
                  </Card>
                </div>

                <Card className="bg-card shadow-lg rounded-2xl border-border">
                  <CardContent className="p-8">
                    <div className="text-center mb-8">
                      <div className="text-5xl mb-4">📱</div>
                      <h3 className="text-lg font-semibold text-card-foreground mb-2 leading-snug">
                        {currentDistraction.text}
                      </h3>
                      <p className="text-sm text-card-foreground/70">
                        This will cost you {currentDistraction.impact} minutes
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Button
                          onClick={handleStudy}
                          className="w-full h-24 bg-primary text-primary-foreground hover:brightness-110 transition-all duration-200 text-lg"
                        >
                          <BookOpen className="mr-3 h-6 w-6" />
                          Keep Studying
                          <span className="block text-sm mt-1 opacity-90">+25% progress, -60 min</span>
                        </Button>
                      </motion.div>

                      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Button
                          onClick={handleDistraction}
                          variant="outline"
                          className="w-full h-24 border-2 border-destructive text-destructive hover:bg-destructive/10 transition-all duration-200 text-lg"
                        >
                          <Smartphone className="mr-3 h-6 w-6" />
                          Check Phone
                          <span className="block text-sm mt-1 opacity-90">-{currentDistraction.impact} min</span>
                        </Button>
                      </motion.div>
                    </div>
                  </CardContent>
                </Card>

                {gameState.distractionCount >= 3 && (
                  <Card className="bg-destructive/10 border-2 border-destructive rounded-xl mt-6">
                    <CardContent className="p-4">
                      <p className="text-sm text-card-foreground font-medium">
                        ⚠️ Warning: You are getting too distracted! Focus on studying.
                      </p>
                    </CardContent>
                  </Card>
                )}
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                <Card className={`shadow-lg rounded-2xl border-2 ${gameResult.success ? 'border-primary bg-primary/5' : 'border-destructive bg-destructive/5'}`}>
                  <CardContent className="p-8 text-center">
                    <div className="text-6xl mb-4">
                      {gameResult.success ? '🎓' : '📱'}
                    </div>
                    <h2 className="text-3xl font-bold text-card-foreground mb-4">
                      {gameResult.success ? 'Well Done!' : 'Better Luck Next Time'}
                    </h2>
                    <p className="text-lg text-card-foreground/80 mb-6 leading-relaxed">
                      {gameResult.message}
                    </p>
                    <div className="bg-card rounded-xl p-6 mb-6">
                      <div className="flex items-center justify-center gap-3 mb-2">
                        <Trophy className="h-6 w-6 text-primary" />
                        <p className="text-sm text-card-foreground/70">Final Score</p>
                      </div>
                      <p className="text-4xl font-bold text-card-foreground">{gameResult.score}</p>
                    </div>
                    <Button
                      onClick={resetGame}
                      className="bg-primary text-primary-foreground hover:brightness-110 transition-all duration-200 active:scale-[0.98]"
                      size="lg"
                    >
                      <RotateCcw className="mr-2 h-5 w-5" />
                      Try Again
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default StudyVsDistractionSimulator;
