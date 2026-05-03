
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Briefcase, GraduationCap, TrendingUp, ArrowLeft, RotateCcw } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useSimulatorState } from '@/hooks/useSimulatorState';

const LifeChoicesSimulator = () => {
  const initialState = {
    stage: 1,
    careerPath: null,
    choices: [],
    score: 0
  };

  const { gameState, isGameOver, gameResult, updateState, endGame, resetGame } = useSimulatorState(initialState);

  const scenarios = {
    1: {
      question: 'You just graduated college. What is your next move?',
      options: [
        { 
          text: 'Take a stable corporate job ($60k/year)', 
          icon: Briefcase,
          path: 'corporate',
          score: 10
        },
        { 
          text: 'Join a startup ($45k/year + equity)', 
          icon: TrendingUp,
          path: 'startup',
          score: 15
        },
        { 
          text: 'Pursue a master\'s degree', 
          icon: GraduationCap,
          path: 'education',
          score: 12
        }
      ]
    },
    2: {
      corporate: {
        question: 'After 2 years at the corporate job, you get an offer from a competitor for 30% more salary. What do you do?',
        options: [
          { text: 'Stay loyal to current company', score: 8 },
          { text: 'Take the new offer', score: 15 },
          { text: 'Negotiate a raise at current job', score: 18 }
        ]
      },
      startup: {
        question: 'The startup is struggling. You are offered a management role at a stable company. What do you do?',
        options: [
          { text: 'Stay with the startup', score: 20 },
          { text: 'Take the stable job', score: 12 },
          { text: 'Start your own company', score: 25 }
        ]
      },
      education: {
        question: 'You completed your master\'s. A research position and a high-paying industry job are both available. What do you choose?',
        options: [
          { text: 'Research position (lower pay, high impact)', score: 15 },
          { text: 'Industry job (high pay)', score: 18 },
          { text: 'Pursue a PhD', score: 12 }
        ]
      }
    },
    3: {
      question: 'You are now 5 years into your career. How do you invest your savings?',
      options: [
        { text: 'Safe index funds', score: 10 },
        { text: 'Real estate investment', score: 15 },
        { text: 'Start a side business', score: 20 },
        { text: 'Keep it in savings', score: 5 }
      ]
    }
  };

  const currentScenario = gameState.stage === 1 
    ? scenarios[1]
    : gameState.stage === 2 && gameState.careerPath
    ? scenarios[2][gameState.careerPath]
    : scenarios[3];

  const handleChoice = (option) => {
    const newScore = gameState.score + option.score;
    const newChoices = [...gameState.choices, { stage: gameState.stage, choice: option.text, score: option.score }];

    if (gameState.stage === 1) {
      updateState({
        stage: 2,
        careerPath: option.path,
        choices: newChoices,
        score: newScore
      });
    } else if (gameState.stage === 2) {
      updateState({
        stage: 3,
        choices: newChoices,
        score: newScore
      });
    } else {
      const finalScore = newScore;
      let message = '';
      
      if (finalScore >= 60) {
        message = 'Outstanding! You made excellent life choices and built a successful career path.';
      } else if (finalScore >= 40) {
        message = 'Good job! You made solid decisions and have a stable career trajectory.';
      } else {
        message = 'You made it through, but some choices could have been better. Try different paths!';
      }

      endGame({ 
        success: finalScore >= 40, 
        message,
        score: finalScore
      });
    }
  };

  return (
    <>
      <Helmet>
        <title>Life Choices Simulator - Career Path Decisions | mindwrap.fun</title>
        <meta name="description" content="Navigate career and life decisions in this branching choice simulator. See how your choices shape your future." />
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
                    Life Choices Simulator
                  </h1>
                  <p className="text-lg text-foreground/70 leading-relaxed">
                    Make career and life decisions. See how your choices shape your future.
                  </p>
                </div>

                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-foreground/70">Stage {gameState.stage} of 3</span>
                    <span className="text-sm font-semibold text-foreground">Score: {gameState.score}</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-primary transition-all duration-500"
                      style={{ width: `${(gameState.stage / 3) * 100}%` }}
                    />
                  </div>
                </div>

                <Card className="bg-card shadow-lg rounded-2xl border-border mb-6">
                  <CardContent className="p-8">
                    <h2 className="text-xl md:text-2xl font-bold text-card-foreground mb-8 leading-snug" style={{textWrap: 'balance'}}>
                      {currentScenario.question}
                    </h2>

                    <div className="space-y-4">
                      {currentScenario.options.map((option, index) => {
                        const OptionIcon = option.icon;
                        return (
                          <motion.button
                            key={index}
                            onClick={() => handleChoice(option)}
                            className="w-full p-6 rounded-xl border-2 border-border bg-card hover:border-primary hover:bg-primary/5 text-left transition-all duration-200 active:scale-[0.98]"
                            whileHover={{ scale: 1.01 }}
                          >
                            <div className="flex items-start gap-4">
                              {OptionIcon && (
                                <div className="p-3 bg-primary/10 rounded-xl flex-shrink-0">
                                  <OptionIcon className="h-6 w-6 text-primary" />
                                </div>
                              )}
                              <div className="flex-1">
                                <p className="font-semibold text-card-foreground mb-1">{option.text}</p>
                                {option.path && (
                                  <p className="text-sm text-card-foreground/60">
                                    {option.path === 'corporate' && 'Stable income, clear career ladder'}
                                    {option.path === 'startup' && 'High risk, high reward potential'}
                                    {option.path === 'education' && 'Long-term investment in knowledge'}
                                  </p>
                                )}
                              </div>
                            </div>
                          </motion.button>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>

                {gameState.choices.length > 0 && (
                  <Card className="bg-muted/30 rounded-xl border-border">
                    <CardContent className="p-6">
                      <h3 className="font-semibold text-card-foreground mb-4">Your Journey So Far:</h3>
                      <div className="space-y-2">
                        {gameState.choices.map((choice, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-card rounded-lg">
                            <span className="text-sm text-card-foreground">Stage {choice.stage}: {choice.choice}</span>
                            <span className="text-sm font-semibold text-primary">+{choice.score}</span>
                          </div>
                        ))}
                      </div>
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
                <Card className={`shadow-lg rounded-2xl border-2 ${gameResult.success ? 'border-primary bg-primary/5' : 'border-accent bg-accent/5'}`}>
                  <CardContent className="p-8 text-center">
                    <div className="text-6xl mb-4">
                      {gameResult.success ? '🎯' : '🤔'}
                    </div>
                    <h2 className="text-3xl font-bold text-card-foreground mb-4">
                      Your Life Path Complete
                    </h2>
                    <p className="text-lg text-card-foreground/80 mb-6 leading-relaxed">
                      {gameResult.message}
                    </p>
                    <div className="bg-card rounded-xl p-6 mb-6">
                      <p className="text-sm text-card-foreground/70 mb-2">Final Score</p>
                      <p className="text-4xl font-bold text-card-foreground">{gameResult.score}</p>
                    </div>
                    <div className="space-y-3 mb-6">
                      <h3 className="font-semibold text-card-foreground">Your Choices:</h3>
                      {gameState.choices.map((choice, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-card rounded-lg">
                          <span className="text-sm text-card-foreground">Stage {choice.stage}: {choice.choice}</span>
                          <span className="text-sm font-semibold text-primary">+{choice.score}</span>
                        </div>
                      ))}
                    </div>
                    <Button
                      onClick={resetGame}
                      className="bg-primary text-primary-foreground hover:brightness-110 transition-all duration-200 active:scale-[0.98]"
                      size="lg"
                    >
                      <RotateCcw className="mr-2 h-5 w-5" />
                      Try Different Path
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

export default LifeChoicesSimulator;
