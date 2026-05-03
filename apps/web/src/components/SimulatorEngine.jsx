
import React, { useState, useEffect, useCallback } from 'react';
import apiServerClient from '@/lib/apiServerClient';
import { Loader2 } from 'lucide-react';
import QuestionCard from './QuestionCard';
import ResultScreen from './ResultScreen';
import { motion } from 'framer-motion';

const SimulatorEngine = React.memo(() => {
  const [scenarios, setScenarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [currentScenarioIndex, setCurrentScenarioIndex] = useState(0);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const fetchScenarios = async () => {
    try {
      setLoading(true);
      const response = await apiServerClient.fetch('/scenarios');
      if (!response.ok) throw new Error('Failed to fetch scenarios');
      const data = await response.json();
      setScenarios(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchScenarios();
  }, []);

  const handleSelect = useCallback((index) => {
    if (showFeedback) return;
    setSelectedAnswer(index);
    setShowFeedback(true);
    
    const currentScenario = scenarios[currentScenarioIndex];
    const currentStep = currentScenario.steps[currentStepIndex];
    
    if (index === currentStep.correctAnswer) {
      setScore(prev => prev + 10);
    }
  }, [scenarios, currentScenarioIndex, currentStepIndex, showFeedback]);

  const handleNext = useCallback(() => {
    const currentScenario = scenarios[currentScenarioIndex];
    if (currentStepIndex < currentScenario.steps.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
    } else {
      setIsFinished(true);
    }
  }, [scenarios, currentScenarioIndex, currentStepIndex]);

  const handleReplay = useCallback(() => {
    setCurrentStepIndex(0);
    setScore(0);
    setIsFinished(false);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setCurrentScenarioIndex(Math.floor(Math.random() * scenarios.length));
  }, [scenarios.length]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[500px]">
        <Loader2 className="h-12 w-12 animate-spin text-secondary mb-4" />
        <p className="text-lg font-bold text-muted-foreground tracking-wide">Loading simulation...</p>
      </div>
    );
  }

  if (error || scenarios.length === 0) {
    return (
      <div className="text-center p-12 bg-destructive/10 rounded-2xl border-2 border-destructive/20 max-w-2xl mx-auto mt-12">
        <p className="text-destructive font-black text-xl">{error || 'No scenarios found.'}</p>
      </div>
    );
  }

  const currentScenario = scenarios[currentScenarioIndex];

  if (isFinished) {
    return (
      <div className="pt-12">
        <ResultScreen 
          score={score} 
          totalQuestions={currentScenario.steps.length} 
          category={currentScenario.title}
          onReplay={handleReplay}
        />
      </div>
    );
  }

  const currentStep = currentScenario.steps[currentStepIndex];
  const isCorrect = selectedAnswer === currentStep.correctAnswer;

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8">
      <div className="mb-10 bg-card p-6 rounded-2xl card-shadow">
        <div className="flex justify-between items-center mb-4">
          <span className="text-xs font-black text-secondary uppercase tracking-widest px-3 py-1.5 bg-secondary/10 rounded-lg">
            {currentScenario.title}
          </span>
          <span className="text-sm font-bold text-muted-foreground">
            Step {currentStepIndex + 1} of {currentScenario.steps.length}
          </span>
        </div>
        <div className="w-full bg-muted h-2.5 rounded-full overflow-hidden shadow-inner">
          <div 
            className="bg-secondary h-full transition-all duration-500 ease-out" 
            style={{ width: `${((currentStepIndex + 1) / currentScenario.steps.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="bg-card card-shadow p-8 rounded-2xl mb-10 border-l-8 border-secondary">
        <p className="text-xl md:text-2xl font-medium text-foreground leading-relaxed">
          {currentScenario.context}
        </p>
      </div>

      <QuestionCard 
        question={currentStep.question}
        options={currentStep.options}
        onSelect={handleSelect}
        isAnswered={showFeedback}
        selectedAnswer={selectedAnswer}
      />

      {showFeedback && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`mt-10 p-8 rounded-2xl border-2 shadow-lg ${isCorrect ? 'bg-primary/5 border-primary/30' : 'bg-destructive/5 border-destructive/30'}`}
        >
          <h3 className={`text-2xl font-black mb-3 ${isCorrect ? 'text-primary' : 'text-destructive'}`}>
            {isCorrect ? 'Excellent Choice! ✅' : 'Not Quite Right ❌'}
          </h3>
          <p className="text-foreground/90 text-lg mb-8 leading-relaxed font-medium">{currentStep.explanation}</p>
          <button 
            onClick={handleNext}
            className={`h-14 px-10 rounded-xl font-bold text-lg text-white shadow-sm transition-all hover:scale-105 active:scale-95 ${isCorrect ? 'bg-primary' : 'bg-destructive'}`}
          >
            {currentStepIndex < currentScenario.steps.length - 1 ? 'Continue Simulation' : 'See Final Results'}
          </button>
        </motion.div>
      )}
    </div>
  );
});

SimulatorEngine.displayName = 'SimulatorEngine';
export default SimulatorEngine;
