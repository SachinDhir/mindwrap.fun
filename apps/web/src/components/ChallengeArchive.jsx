
import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useChallengeProgress } from '@/hooks/useChallengeProgress';
import { CheckCircle2, XCircle, ChevronDown, ChevronUp, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ChallengeArchive = () => {
  const { progress } = useChallengeProgress();
  const [expandedId, setExpandedId] = useState(null);
  const [filterCategory, setFilterCategory] = useState('all');

  const history = [...progress.history].sort((a, b) => new Date(b.date) - new Date(a.date));
  
  const filteredHistory = filterCategory === 'all' 
    ? history 
    : history.filter(h => h.category === filterCategory);

  const toggleExpand = (id) => {
    setExpandedId(prev => prev === id ? null : id);
  };

  if (history.length === 0) {
    return (
      <Card className="bg-muted border-dashed border-2 border-border rounded-2xl">
        <CardContent className="p-12 text-center">
          <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
          <h3 className="text-xl font-bold text-foreground mb-2">Archive Empty</h3>
          <p className="text-muted-foreground">Complete a Daily Challenge to start building your archive.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <section className="py-8">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-foreground">Past Challenges</h2>
        <Select value={filterCategory} onValueChange={setFilterCategory}>
          <SelectTrigger className="w-[180px] bg-background">
            <SelectValue placeholder="Filter Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            <SelectItem value="Financial Thinking">Financial Thinking</SelectItem>
            <SelectItem value="Logical Reasoning">Logical Reasoning</SelectItem>
            <SelectItem value="Decision Making">Decision Making</SelectItem>
            <SelectItem value="Problem Solving">Problem Solving</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-4">
        {filteredHistory.map((record, idx) => (
          <Card key={`${record.id}-${idx}`} className="bg-card shadow-sm border-border overflow-hidden">
            <div 
              className="p-5 flex items-center justify-between cursor-pointer hover:bg-muted/30 transition-colors"
              onClick={() => toggleExpand(idx)}
            >
              <div className="flex items-center gap-4 flex-1">
                <div className="flex-shrink-0">
                  {record.isCorrect ? (
                    <CheckCircle2 className="h-6 w-6 text-primary" />
                  ) : (
                    <XCircle className="h-6 w-6 text-destructive" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-xs font-semibold text-muted-foreground">
                      {new Date(record.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-secondary text-secondary-foreground">
                      {record.category}
                    </span>
                  </div>
                  <h4 className="font-semibold text-foreground truncate">{record.question}</h4>
                </div>
              </div>
              <div className="flex-shrink-0 ml-4 text-muted-foreground">
                {expandedId === idx ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
              </div>
            </div>

            <AnimatePresence>
              {expandedId === idx && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                >
                  <CardContent className="p-5 pt-0 border-t border-border mt-4">
                    <div className="mt-4 space-y-4">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground mb-2">Your Answer:</p>
                        <p className={`p-3 rounded-lg border ${record.isCorrect ? 'bg-primary/10 border-primary text-foreground' : 'bg-destructive/10 border-destructive text-foreground'}`}>
                          {record.options[record.userAnswer]}
                        </p>
                      </div>
                      
                      {!record.isCorrect && record.feedback?.correctAnswer !== undefined && (
                        <div>
                          <p className="text-sm font-medium text-muted-foreground mb-2">Correct Answer:</p>
                          <p className="p-3 rounded-lg border bg-primary/10 border-primary text-foreground">
                            {record.options[record.feedback.correctAnswer]}
                          </p>
                        </div>
                      )}

                      {record.feedback?.explanation && (
                        <div className="bg-muted p-4 rounded-xl mt-4">
                          <p className="text-sm text-foreground leading-relaxed">
                            <span className="font-bold mr-2">Explanation:</span> 
                            {record.feedback.explanation}
                          </p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </motion.div>
              )}
            </AnimatePresence>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default ChallengeArchive;
