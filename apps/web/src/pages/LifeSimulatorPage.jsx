
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, ArrowRight, CheckCircle2, XCircle, Brain, RotateCcw, Home } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import apiServerClient from '@/lib/apiServerClient';
import { useEngagement } from '@/hooks/useEngagement';

const FLOW_STATES = {
  SCENARIO: 'scenario',
  DECISION: 'decision',
  FEEDBACK: 'feedback',
  SCORE: 'score',
  RESULT: 'result'
};

const LifeSimulatorPage = () => {
  const { updateStreak, addPoints, stats } = useEngagement();
  const [scenarios, setScenarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [currentScenarioIdx, setCurrentScenarioIdx] = useState(0);
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [flowState, setFlowState] = useState(FLOW_STATES.SCENARIO);
  
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [stepPoints, setStepPoints] = useState(0);

  useEffect(() => {
    const loadScenarios = async () => {
      try {
        const res = await apiServerClient.fetch('/scenarios');
        if (!res.ok) throw new Error('Failed to load scenarios');
        const data = await res.json();
        setScenarios(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadScenarios();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <Loader2 className="h-10 w-10 text-secondary animate-spin" />
        </div>
      </div>
    );
  }

  if (error || scenarios.length === 0) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="game-card text-center text-destructive">
            <h2 className="text-xl font-bold mb-2">Error</h2>
            <p>{error || 'No scenarios available.'}</p>
          </div>
        </div>
      </div>
    );
  }

  const scenario = scenarios[currentScenarioIdx];
  const step = scenario.steps[currentStepIdx];
  const isCorrect = selectedOption === step?.correctAnswer;

  const handleNextFlow = () => {
    switch (flowState) {
      case FLOW_STATES.SCENARIO:
        setFlowState(FLOW_STATES.DECISION);
        break;
      case FLOW_STATES.FEEDBACK:
        setFlowState(FLOW_STATES.SCORE);
        break;
      case FLOW_STATES.SCORE:
        if (currentStepIdx < scenario.steps.length - 1) {
          setCurrentStepIdx(prev => prev + 1);
          setSelectedOption(null);
          setFlowState(FLOW_STATES.SCENARIO);
        } else {
          setFlowState(FLOW_STATES.RESULT);
        }
        break;
      default:
        break;
    }
  };

  const handleOptionSelect = (idx) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    
    const isCorrectChoice = idx === step.correctAnswer;
    const earned = isCorrectChoice ? 20 : 0;
    
    setStepPoints(earned);
    if (earned > 0) {
      setScore(prev => prev + earned);
      addPoints(earned);
      updateStreak();
    }
    
    setFlowState(FLOW_STATES.FEEDBACK);
  };

  const handleReplay = () => {
    setCurrentStepIdx(0);
    setSelectedOption(null);
    setScore(0);
    setFlowState(FLOW_STATES.SCENARIO);
  };

  const handleAnotherPath = () => {
    const nextIdx = (currentScenarioIdx + 1) % scenarios.length;
    setCurrentScenarioIdx(nextIdx);
    setCurrentStepIdx(0);
    setSelectedOption(null);
    setScore(0);
    setFlowState(FLOW_STATES.SCENARIO);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1 flex flex-col items-center py-10 px-4">
        <div className="w-full max-w-3xl">
          
          <AnimatePresence mode="wait">
            {flowState === FLOW_STATES.SCENARIO && (
              <motion.div 
                key="scenario"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="game-card flex flex-col items-center text-center p-8 md:p-12"
              >
                <div className="w-full flex justify-between items-center mb-8">
                  <span className="text-sm font-bold text-muted-foreground uppercase tracking-widest">
                    Step {currentStepIdx + 1} of {scenario.steps.length}
                  </span>
                  <div className="flex gap-2">
                    <span className="px-3 py-1 bg-secondary/10 text-secondary text-xs font-bold rounded-lg uppercase">
                      {scenario.emotion || 'Scenario'}
                    </span>
                    <span className="px-3 py-1 bg-accent/20 text-accent-foreground text-xs font-bold rounded-lg uppercase">
                      {scenario.decisionType || 'Decision'}
                    </span>
                  </div>
                </div>
                
                <h1 className="text-3xl md:text-4xl font-black text-foreground mb-6 text-balance">
                  {scenario.title}
                </h1>
                
                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-10 max-w-2xl text-left border-l-4 border-secondary pl-6">
                  {step.context || scenario.context}
                </p>

                <button onClick={handleNextFlow} className="game-button w-full sm:w-auto mt-auto">
                  Continue <ArrowRight className="ml-2 h-5 w-5" />
                </button>
              </motion.div>
            )}

            {flowState === FLOW_STATES.DECISION && (
              <motion.div 
                key="decision"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-full"
              >
                <div className="mb-6 flex justify-between items-center px-2">
                  <span className="text-sm font-bold text-muted-foreground uppercase tracking-widest">
                    Step {currentStepIdx + 1} of {scenario.steps.length}
                  </span>
                </div>
                <div className="game-card mb-8">
                  <h2 className="text-2xl md:text-3xl font-black text-foreground leading-tight">
                    {step.question}
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {step.options.map((opt, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleOptionSelect(idx)}
                      disabled={selectedOption !== null}
                      className={`p-6 text-left rounded-2xl border-2 transition-all duration-300 font-bold text-lg leading-snug hover:scale-[1.02] active:scale-95 ${
                        selectedOption === idx 
                          ? 'border-secondary bg-secondary/10 text-foreground'
                          : 'border-border bg-card text-foreground hover:border-secondary hover:shadow-md'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {flowState === FLOW_STATES.FEEDBACK && (
              <motion.div 
                key="feedback"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className={`game-card border-2 p-8 md:p-10 ${isCorrect ? 'border-primary bg-primary/5' : 'border-destructive bg-destructive/5'}`}
              >
                <div className="flex items-center gap-4 mb-6">
                  {isCorrect ? <CheckCircle2 className="h-10 w-10 text-primary" /> : <XCircle className="h-10 w-10 text-destructive" />}
                  <h3 className={`text-3xl font-black ${isCorrect ? 'text-primary' : 'text-destructive'}`}>
                    {isCorrect ? 'Correct Decision!' : 'Not Quite'}
                  </h3>
                </div>
                
                <p className="text-lg text-foreground font-medium leading-relaxed mb-8">
                  {step.explanation}
                </p>

                <div className="flex flex-wrap gap-2 mb-10">
                  <span className="px-3 py-1 bg-background text-muted-foreground text-xs font-bold rounded-lg border border-border uppercase">
                    Real-world applied
                  </span>
                  <span className="px-3 py-1 bg-background text-muted-foreground text-xs font-bold rounded-lg border border-border uppercase">
                    Skills tested
                  </span>
                </div>

                <button onClick={handleNextFlow} className="game-button w-full sm:w-auto">
                  Next <ArrowRight className="ml-2 h-5 w-5" />
                </button>
              </motion.div>
            )}

            {flowState === FLOW_STATES.SCORE && (
              <motion.div 
                key="score"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="game-card flex flex-col items-center text-center p-12"
              >
                <h3 className="text-2xl font-bold text-muted-foreground uppercase tracking-widest mb-4">Points Earned</h3>
                <motion.div 
                  initial={{ scale: 0, y: 20 }}
                  animate={{ scale: 1, y: 0 }}
                  transition={{ type: "spring", bounce: 0.5 }}
                  className={`text-6xl font-black mb-8 ${stepPoints > 0 ? 'text-primary' : 'text-muted-foreground'}`}
                >
                  +{stepPoints}
                </motion.div>
                
                <div className="flex gap-4 mb-10">
                  <div className="streak-badge">🔥 {stats.currentStreak} Streak</div>
                </div>

                <button onClick={handleNextFlow} className="game-button w-full sm:w-auto">
                  {currentStepIdx < scenario.steps.length - 1 ? 'Next Step' : 'View Results'} <ArrowRight className="ml-2 h-5 w-5" />
                </button>
              </motion.div>
            )}

            {flowState === FLOW_STATES.RESULT && (() => {
              const maxScore = scenario.steps.length * 20;
              const percentage = Math.round((score / maxScore) * 100);
              let label = 'Needs Practice';
              let emoji = '💪';
              if (percentage >= 80) { label = 'Smart Thinker'; emoji = '🧠'; }
              else if (percentage >= 50) { label = 'Getting There'; emoji = '📈'; }

              return (
                <motion.div 
                  key="result"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="game-card flex flex-col items-center p-8 md:p-12 text-center"
                >
                  <div className="text-6xl mb-6">{emoji}</div>
                  <h2 className="text-4xl font-black text-foreground mb-2">{label}</h2>
                  <p className="text-xl font-bold text-muted-foreground mb-8">
                    Final Score: <span className="text-primary">{score}</span> / {maxScore}
                  </p>

                  <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10 text-left">
                    <div className="bg-muted/50 p-4 rounded-xl border border-border">
                      <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">Points Today</p>
                      <p className="text-2xl font-black text-foreground">{stats.dailyPoints}</p>
                    </div>
                    <div className="bg-muted/50 p-4 rounded-xl border border-border">
                      <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">Level Progress</p>
                      <p className="text-2xl font-black text-foreground">{stats.progressToNextLevel}%</p>
                      <div className="progress-bar h-2 mt-2">
                        <div className="progress-bar-fill bg-secondary" style={{ width: `${stats.progressToNextLevel}%` }} />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
                    <button onClick={handleReplay} className="game-button">
                      <RotateCcw className="mr-2 h-5 w-5" /> Play Again
                    </button>
                    <button onClick={handleAnotherPath} className="game-button-secondary">
                      Another Path
                    </button>
                    <Link to="/" className="w-full sm:w-auto">
                      <button className="game-button-outline w-full">
                        <Home className="mr-2 h-5 w-5" /> Home
                      </button>
                    </Link>
                  </div>
                </motion.div>
              );
            })()}
          </AnimatePresence>

        </div>
      </main>
    </div>
  );
};

export default LifeSimulatorPage;
