
import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const SimulatorCard = ({ title, description, icon: Icon, difficulty, path }) => {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="h-full"
    >
      <Card className="bg-card card-shadow border-2 hover:border-secondary/30 h-full flex flex-col group overflow-hidden">
        <CardContent className="p-8 flex flex-col h-full">
          <div className="flex justify-between items-start mb-6">
            <div className="p-4 bg-secondary/10 text-secondary rounded-2xl group-hover:bg-secondary group-hover:text-secondary-foreground transition-colors duration-300">
              <Icon className="h-8 w-8" />
            </div>
            <span className="text-xs font-black uppercase tracking-wider px-3 py-1.5 bg-muted text-muted-foreground rounded-lg">
              {difficulty}
            </span>
          </div>
          
          <h3 className="font-black text-2xl mb-3 text-foreground leading-tight">
            {title}
          </h3>
          
          <p className="text-muted-foreground leading-relaxed mb-8 flex-1">
            {description}
          </p>

          <Link to={path} className="mt-auto block">
            <Button className="w-full bg-primary text-primary-foreground hover:brightness-110 active:scale-95 transition-all duration-300 h-12 rounded-xl font-bold text-base shadow-sm">
              Start Simulator
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default SimulatorCard;
