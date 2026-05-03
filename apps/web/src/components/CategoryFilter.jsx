
import React from 'react';
import { Card } from '@/components/ui/card';

const CategoryFilter = ({ categories, selectedCategory, onCategorySelect }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
      {categories.map((cat) => {
        const isSelected = selectedCategory === cat.name;
        return (
          <Card 
            key={cat.name}
            onClick={() => onCategorySelect(cat.name)}
            className={`cursor-pointer transition-all duration-300 p-5 flex flex-col items-center justify-center text-center gap-3 border-2 rounded-2xl ${
              isSelected 
                ? 'bg-secondary text-secondary-foreground border-secondary shadow-lg scale-105' 
                : 'bg-card hover:bg-secondary/5 hover:border-secondary/30 text-foreground border-border card-shadow'
            }`}
          >
            <span className="font-bold text-sm md:text-base leading-tight">{cat.name}</span>
            <span className={`text-xs font-bold px-3 py-1 rounded-lg ${
              isSelected 
                ? 'bg-black/20 text-white' 
                : 'bg-muted text-muted-foreground'
            }`}>
              {cat.count} Tasks
            </span>
          </Card>
        );
      })}
    </div>
  );
};

export default CategoryFilter;
