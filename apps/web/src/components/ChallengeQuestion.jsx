
import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2, XCircle, ArrowRight, Trophy } from 'lucide-react';

const ChallengeQuestion = ({ 
  question, 
  options, 
  correctAnswer, 
  explanation,
  selectedAnswer,
  showFeedback,
  isCorrect,
  onAnswerSelect,
  onNext,
  score,
  streak
}) => {
  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-primary" />
              <span className="text-lg font-semibold text-foreground">Score: {score}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-semibold text-foreground">Streak: {streak} 🔥</span>
            </div>
          </div>
        </div>

        <Card className="bg-card shadow-lg rounded-2xl border-border">
          <CardContent className="p-8">
            <h2 className="text-2xl md:text-3xl font-bold text-card-foreground mb-8 leading-snug" style={{textWrap: 'balance'}}>
              {question}
            </h2>

            <div className="space-y-4">
              {options.map((option, index) => {
                const isSelected = selectedAnswer === option;
                const isCorrectOption = option === correctAnswer;
                const showCorrect = showFeedback && isCorrectOption;
                const showIncorrect = showFeedback && isSelected && !isCorrect;

                return (
                  <motion.button
                    key={index}
                    onClick={() => !showFeedback && onAnswerSelect(option)}
                    disabled={showFeedback}
                    className={`w-full p-5 rounded-xl border-2 text-left transition-all duration-200 ${
                      showCorrect
                        ? 'border-primary bg-primary/10 text-card-foreground'
                        : showIncorrect
                        ? 'border-destructive bg-destructive/10 text-card-foreground'
                        : isSelected
                        ? 'border-primary bg-primary/5 text-card-foreground'
                        : 'border-border bg-card hover:border-primary/50 hover:bg-muted/50 text-card-foreground'
                    } ${showFeedback ? 'cursor-not-allowed' : 'cursor-pointer active:scale-[0.98]'}`}
                    whileHover={!showFeedback ? { scale: 1.01 } : {}}
                    whileTap={!showFeedback ? { scale: 0.99 } : {}}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-base">{option}</span>
                      {showCorrect && <CheckCircle2 className="h-5 w-5 text-primary" />}
                      {showIncorrect && <XCircle className="h-5 w-5 text-destructive" />}
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {showFeedback && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`mt-6 p-5 rounded-xl ${
                  isCorrect ? 'bg-primary/10 border-2 border-primary' : 'bg-destructive/10 border-2 border-destructive'
                }`}
              >
                <div className="flex items-start gap-3">
                  {isCorrect ? (
                    <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="h-6 w-6 text-destructive flex-shrink-0 mt-0.5" />
                  )}
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-card-foreground">
                      {isCorrect ? 'Correct!' : 'Not quite'}
                    </h3>
                    <p className="text-card-foreground/90 leading-relaxed">{explanation}</p>
                  </div>
                </div>
              </motion.div>
            )}

            {showFeedback && onNext && (
              <Button
                onClick={onNext}
                className="w-full mt-6 bg-primary text-primary-foreground hover:brightness-110 transition-all duration-200 active:scale-[0.98]"
                size="lg"
              >
                Next Challenge
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ChallengeQuestion;
