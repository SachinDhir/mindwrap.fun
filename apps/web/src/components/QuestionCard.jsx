
import React from 'react';
import { motion } from 'framer-motion';

const QuestionCard = React.memo(({ question, options, onSelect, isAnswered, selectedAnswer }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-2xl mx-auto bg-card card-shadow p-8"
    >
      <h2 className="text-2xl md:text-3xl font-black text-foreground mb-8 leading-tight">
        {question}
      </h2>
      <div className="flex flex-col gap-4">
        {options.map((option, index) => {
          const isSelected = selectedAnswer === index;
          let btnClass = 'border-2 border-border bg-background text-foreground hover:border-secondary hover:bg-secondary/5';
          
          if (isAnswered) {
            if (isSelected) {
              btnClass = 'border-2 border-secondary bg-secondary/10 text-foreground scale-[1.02] shadow-sm';
            } else {
              btnClass = 'border-2 border-border bg-muted/30 text-muted-foreground opacity-50';
            }
          }

          return (
            <button
              key={index}
              disabled={isAnswered}
              onClick={() => onSelect(index)}
              className={`w-full text-left flex items-center p-5 rounded-2xl text-lg font-medium transition-all duration-300 ${btnClass} ${isAnswered ? 'cursor-default' : 'cursor-pointer'}`}
            >
              <span className="w-10 h-10 rounded-xl bg-background border-2 border-border flex items-center justify-center mr-4 font-black text-muted-foreground flex-shrink-0">
                {String.fromCharCode(65 + index)}
              </span>
              {option}
            </button>
          );
        })}
      </div>
    </motion.div>
  );
});

QuestionCard.displayName = 'QuestionCard';
export default QuestionCard;
