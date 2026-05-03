
import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { RotateCcw, Home, Award } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Link } from 'react-router-dom';

const ResultScreen = ({ score, totalQuestions, category, onReplay }) => {
  const percentage = Math.round((score / (totalQuestions * 10)) * 100) || 0;
  
  let label = 'Needs Practice';
  let emoji = '💪';
  let color = 'text-destructive';
  let bg = 'bg-destructive/10';

  if (percentage >= 80) {
    label = 'Smart Thinker';
    emoji = '🧠';
    color = 'text-primary';
    bg = 'bg-primary/10';
  } else if (percentage >= 50) {
    label = 'Getting There';
    emoji = '📈';
    color = 'text-accent';
    bg = 'bg-accent/10';
  }

  useEffect(() => {
    if (percentage >= 80) {
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.5 },
        colors: ['#22C55E', '#6366F1', '#FBBF24']
      });
    }
  }, [percentage]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-md mx-auto text-center bg-card p-10 rounded-3xl shadow-xl border border-border"
    >
      <div className={`w-24 h-24 mx-auto rounded-full ${bg} flex items-center justify-center text-5xl mb-6 shadow-sm`}>
        {emoji}
      </div>
      <h2 className="text-3xl font-black text-foreground mb-3">{label}</h2>
      <p className="text-lg text-muted-foreground mb-8 font-medium">
        You scored <span className={`font-bold ${color}`}>{score}</span> points in {category}
      </p>
      
      <div className="bg-muted/50 rounded-2xl p-6 mb-8 flex justify-between items-center border border-border">
        <div className="flex flex-col text-left">
          <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Accuracy</span>
          <span className="text-2xl font-black text-foreground">{percentage}%</span>
        </div>
        <Award className={`h-10 w-10 ${color}`} />
      </div>
      
      <div className="flex flex-col gap-4">
        <Button onClick={onReplay} className="w-full h-14 text-lg font-bold rounded-xl bg-secondary text-secondary-foreground hover:brightness-110 shadow-sm">
          <RotateCcw className="mr-2 h-5 w-5" />
          Play Again
        </Button>
        <Link to="/">
          <Button variant="outline" className="w-full h-14 text-lg font-bold rounded-xl border-2 hover:bg-muted">
            <Home className="mr-2 h-5 w-5" />
            Back to Home
          </Button>
        </Link>
      </div>
    </motion.div>
  );
};

export default ResultScreen;
