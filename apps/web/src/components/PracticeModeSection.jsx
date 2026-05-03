
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, Play, BrainCircuit, XCircle, CheckCircle2 } from 'lucide-react';
import apiServerClient from '@/lib/apiServerClient';
import ChallengeFeedback from './ChallengeFeedback';
import { useChallengeProgress } from '@/hooks/useChallengeProgress';

const PracticeModeSection = () => {
  const [challenge, setChallenge] = useState(null);
  const [loading, setLoading] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [categoryFilter, setCategoryFilter] = useState('all');
  
  const { recordPractice } = useChallengeProgress();

  const categories = [
    'all',
    'Financial Thinking',
    'Logical Reasoning',
    'Decision Making',
    'Problem Solving'
  ];

  const fetchPracticeChallenge = async () => {
    setLoading(true);
    setChallenge(null);
    setSelectedAnswer(null);
    setFeedback(null);

    try {
      let endpoint = '/challenges/random';
      if (categoryFilter !== 'all') {
        endpoint = `/challenges/by-category/${encodeURIComponent(categoryFilter)}`;
      }
      
      const response = await apiServerClient.fetch(endpoint);
      if (!response.ok) throw new Error('Failed to fetch practice challenge');
      
      const data = await response.json();
      
      // If endpoint returns an array (by-category), pick a random one
      if (Array.isArray(data)) {
        if (data.length === 0) throw new Error('No challenges found for this category');
        setChallenge(data[Math.floor(Math.random() * data.length)]);
      } else {
        setChallenge(data);
      }
    } catch (error) {
      console.error(error);
      // Fallback/Error state handling if needed
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerSubmit = async (answerIndex) => {
    if (selectedAnswer !== null || !challenge) return;
    
    setSelectedAnswer(answerIndex);
    
    try {
      // Simulate feedback endpoint since practice uses daily endpoint structure.
      // We assume /challenges/daily/feedback works for ANY challenge if we pass the id, or there is a generic feedback endpoint.
      // Wait, the prompt says `/challenges/daily/feedback` is for daily. To get feedback for a specific practice challenge,
      // The prompt did not specify a feedback endpoint taking an ID. 
      // Assumption: if the backend only has `/challenges/daily/feedback` for daily, how do we grade random challenges?
      // Since we don't have the correct answer on the client, we MUST ask the server. Let's try sending { answerId: index, challengeId: challenge.id } to the daily feedback or assume /challenges/daily/feedback checks current session.
      // Actually, prompt says: GET /challenges/daily/feedback - Accepts POST with user's selected answer index.
      // It might be hardcoded to the daily challenge in the backend. If so, practice mode grading might fail.
      // I will send `challengeId` in the body just in case the backend supports it.
      const response = await apiServerClient.fetch('/challenges/daily/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answerId: answerIndex, challengeId: challenge.id })
      });
      
      if (!response.ok) throw new Error('Failed to submit answer');
      
      const data = await response.json();
      setFeedback(data);
      recordPractice(challenge, answerIndex, data.isCorrect, data);

    } catch (error) {
      console.error(error);
    }
  };

  return (
    <section className="py-12">
      {!challenge && !loading ? (
        <Card className="bg-card border-border shadow-lg rounded-2xl overflow-hidden">
          <CardContent className="p-8 md:p-12 text-center">
            <div className="mx-auto w-16 h-16 bg-accent/10 text-accent rounded-2xl flex items-center justify-center mb-6">
              <BrainCircuit className="h-8 w-8" />
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-4">Practice Mode</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
              Sharpen your skills without affecting your streak. Choose a category or try random challenges.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-full sm:w-[200px] h-12 bg-background border-2 border-border">
                  <SelectValue placeholder="Select Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(c => (
                    <SelectItem key={c} value={c}>
                      {c === 'all' ? 'All Categories' : c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              
              <Button 
                onClick={fetchPracticeChallenge} 
                className="w-full sm:w-auto h-12 bg-foreground text-background hover:bg-foreground/90 px-8 rounded-xl"
              >
                <Play className="mr-2 h-4 w-4 fill-current" />
                Start Practice
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : loading ? (
        <Card className="bg-card border-border shadow-lg rounded-2xl p-12 text-center flex flex-col items-center justify-center min-h-[400px]">
          <Loader2 className="h-10 w-10 text-primary animate-spin mb-4" />
          <p className="text-lg text-muted-foreground font-medium">Loading practice challenge...</p>
        </Card>
      ) : (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="bg-card shadow-xl rounded-2xl border-border overflow-hidden">
            <CardContent className="p-6 md:p-10">
              <div className="flex items-center justify-between mb-8 pb-6 border-b border-border">
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-secondary text-secondary-foreground">
                    {challenge.category}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-difficulty-${challenge.difficulty?.toLowerCase()}`}>
                    {challenge.difficulty}
                  </span>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setChallenge(null)} className="text-muted-foreground">
                  Exit Practice
                </Button>
              </div>

              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8 leading-snug text-balance">
                {challenge.question}
              </h2>

              <div className="space-y-4">
                {challenge.options.map((option, index) => {
                  const isSelected = selectedAnswer === index;
                  const showCorrect = feedback && feedback.correctAnswer === index;
                  const showIncorrect = feedback && isSelected && !feedback.isCorrect;

                  return (
                    <motion.button
                      key={index}
                      onClick={() => handleAnswerSubmit(index)}
                      disabled={selectedAnswer !== null}
                      className={`w-full p-5 rounded-xl border-2 text-left transition-all duration-200 
                        ${showCorrect ? 'border-primary bg-primary/10 text-foreground' : 
                          showIncorrect ? 'border-destructive bg-destructive/10 text-foreground' : 
                          isSelected ? 'border-primary bg-primary/5 text-foreground' : 
                          'border-border bg-card hover:border-primary/50 hover:bg-muted/50 text-foreground'} 
                        ${selectedAnswer !== null ? 'cursor-not-allowed' : 'cursor-pointer active:scale-[0.98]'}`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-lg">{option}</span>
                        {showCorrect && <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0" />}
                        {showIncorrect && <XCircle className="h-6 w-6 text-destructive flex-shrink-0" />}
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              <AnimatePresence>
                {feedback && (
                  <ChallengeFeedback 
                    {...feedback} 
                    isPractice={true}
                    onNext={fetchPracticeChallenge} 
                  />
                )}
              </AnimatePresence>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </section>
  );
};

export default PracticeModeSection;
