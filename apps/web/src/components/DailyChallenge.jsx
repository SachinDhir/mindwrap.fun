
import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Brain, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const DailyChallenge = ({ challenge, compact = false }) => {
  if (compact) {
    return (
      <Card className="bg-card shadow-lg rounded-2xl border-border hover:shadow-xl transition-all duration-300">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-primary/10 rounded-xl">
              <Brain className="h-6 w-6 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-lg mb-2 text-card-foreground leading-snug">
                Today's Challenge
              </h3>
              <p className="text-card-foreground/80 text-sm leading-relaxed mb-4">
                {challenge.question.substring(0, 100)}...
              </p>
              <Link to="/daily-challenges">
                <Button className="bg-primary text-primary-foreground hover:brightness-110 transition-all duration-200 active:scale-[0.98]">
                  Start Challenge
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="bg-card shadow-lg rounded-2xl border-border">
        <CardContent className="p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-primary/10 rounded-xl">
              <Brain className="h-7 w-7 text-primary" />
            </div>
            <div>
              <h3 className="font-bold text-xl text-card-foreground">Today's Challenge</h3>
              <p className="text-sm text-card-foreground/70">{challenge.category}</p>
            </div>
          </div>
          
          <h4 className="text-lg font-semibold text-card-foreground mb-4 leading-snug">
            {challenge.question}
          </h4>

          <div className="space-y-3">
            {challenge.options.map((option, index) => (
              <div
                key={index}
                className="p-4 rounded-xl border-2 border-border bg-muted/30 text-card-foreground hover:border-primary/50 transition-all duration-200 cursor-pointer"
              >
                {option}
              </div>
            ))}
          </div>

          <Link to="/daily-challenges">
            <Button className="w-full mt-6 bg-primary text-primary-foreground hover:brightness-110 transition-all duration-200 active:scale-[0.98]" size="lg">
              Answer Challenge
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default DailyChallenge;
