
import React from 'react';
import { Check, X, Flame, Zap, ArrowRight, Compass, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ChallengeFeedback = ({ 
  challenge, 
  userAnswer, 
  isCorrect, 
  pointsEarned, 
  currentStreak, 
  onNext 
}) => {
  return (
    <div className="absolute inset-0 top-auto mt-4 z-20 animate-slide-up bg-background border-t-4 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] rounded-t-3xl overflow-hidden flex flex-col max-h-[85vh]"
         style={{ borderColor: isCorrect ? 'hsl(var(--success))' : 'hsl(var(--destructive))' }}>
      
      <div className={`flex-shrink-0 p-6 sm:p-8 flex items-start gap-4 ${isCorrect ? 'bg-success/15' : 'bg-destructive/15'}`}>
        <div className={`p-3 rounded-full flex-shrink-0 ${isCorrect ? 'bg-success text-success-foreground' : 'bg-destructive text-destructive-foreground'} animate-bounce-sm`}>
          {isCorrect ? <Check className="h-8 w-8 stroke-[3]" /> : <X className="h-8 w-8 stroke-[3]" />}
        </div>
        
        <div className="flex-1 min-w-0">
          <h2 className={`text-2xl font-bold mb-2 ${isCorrect ? 'text-success' : 'text-destructive'}`}>
            {isCorrect ? 'Excellent job!' : 'Not quite right.'}
          </h2>
          
          <div className="flex flex-wrap gap-3 mt-3">
            {isCorrect && pointsEarned > 0 && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-warning/20 text-warning-foreground font-bold rounded-lg text-sm">
                <Zap className="h-4 w-4 text-warning fill-warning" />
                +{pointsEarned} XP
              </span>
            )}
            {currentStreak > 0 && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-orange-500/20 text-orange-600 font-bold rounded-lg text-sm">
                <Flame className="h-4 w-4 text-orange-500 fill-orange-500" />
                Streak: {currentStreak}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-8 bg-card">
        <div>
          <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-3">Correct Answer</h3>
          <p className="text-lg font-medium text-foreground bg-success/10 border-l-4 border-success p-4 rounded-r-xl">
            {challenge.options[challenge.correctAnswer]}
          </p>
        </div>

        {!isCorrect && userAnswer !== null && userAnswer !== -1 && (
          <div>
            <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-3">Your Answer</h3>
            <p className="text-lg text-foreground bg-destructive/10 border-l-4 border-destructive p-4 rounded-r-xl opacity-80 line-through">
              {challenge.options[userAnswer]}
            </p>
          </div>
        )}

        <div>
          <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-2">
            <Target className="h-4 w-4" /> Explanation
          </h3>
          <p className="text-base text-foreground leading-relaxed">
            {challenge.explanation}
          </p>
        </div>

        {challenge.realWorldApplication && (
          <div className="bg-accent/10 rounded-2xl p-5 border border-accent/20">
            <h3 className="text-sm font-bold text-accent uppercase tracking-wider mb-2 flex items-center gap-2">
              <Compass className="h-4 w-4" /> Real-World Use
            </h3>
            <p className="text-base text-foreground/90 leading-relaxed">
              {challenge.realWorldApplication}
            </p>
          </div>
        )}

        {challenge.skillsTestedArray?.length > 0 && (
          <div>
            <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-3">Skills Upgraded</h3>
            <div className="flex flex-wrap gap-2">
              {challenge.skillsTestedArray.map((skill, i) => (
                <span key={i} className="px-3 py-1 bg-secondary text-secondary-foreground font-semibold rounded-full text-sm">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="flex-shrink-0 p-6 bg-card border-t border-border">
        <Button 
          onClick={onNext}
          className={`w-full h-14 text-lg btn-3d ${isCorrect ? 'btn-3d-primary' : 'btn-3d-destructive'}`}
        >
          Continue <ArrowRight className="ml-2 h-6 w-6" />
        </Button>
      </div>
    </div>
  );
};

export default ChallengeFeedback;
