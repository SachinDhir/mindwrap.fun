
import React, { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

const ChallengeTimer = ({ timeLimit = 30, onTimeUp, isActive = true }) => {
  const [timeLeft, setTimeLeft] = useState(timeLimit);

  useEffect(() => {
    setTimeLeft(timeLimit);
  }, [timeLimit]);

  useEffect(() => {
    if (!isActive || timeLeft <= 0) return;

    const timerId = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerId);
          onTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerId);
  }, [isActive, timeLeft, onTimeUp]);

  const percentage = (timeLeft / timeLimit) * 100;
  
  let colorClass = 'bg-primary';
  if (timeLeft <= 10) colorClass = 'bg-warning';
  if (timeLeft <= 5) colorClass = 'bg-destructive';

  let textColor = 'text-primary';
  if (timeLeft <= 10) textColor = 'text-warning';
  if (timeLeft <= 5) textColor = 'text-destructive';

  return (
    <div className="w-full mt-6">
      <div className="flex items-center justify-between mb-2">
        <div className={`flex items-center gap-2 font-bold ${textColor} ${timeLeft <= 5 ? 'animate-bounce-sm' : ''}`}>
          <Clock className="h-5 w-5" />
          <span>{timeLeft}s</span>
        </div>
        {timeLeft <= 5 && isActive && (
          <span className="text-xs font-bold text-destructive uppercase tracking-wider animate-fade-in">
            Hurry!
          </span>
        )}
      </div>
      <div className="w-full h-3 bg-muted rounded-full overflow-hidden relative">
        <div 
          className={`absolute top-0 left-0 h-full rounded-full transition-all duration-1000 ease-linear ${colorClass}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export default ChallengeTimer;
