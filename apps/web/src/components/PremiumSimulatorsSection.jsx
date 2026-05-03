
import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Lock, TrendingUp, Briefcase, Target } from 'lucide-react';

const PremiumSimulatorsSection = () => {
  const premiumSimulators = [
    {
      title: 'Advanced Financial Modeling',
      description: 'Master complex investment strategies and portfolio management',
      icon: TrendingUp
    },
    {
      title: 'Expert Decision Making',
      description: 'Navigate high-stakes business scenarios with real-world consequences',
      icon: Briefcase
    },
    {
      title: 'Strategic Planning Mastery',
      description: 'Develop long-term thinking skills through multi-year simulations',
      icon: Target
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight" style={{textWrap: 'balance'}}>
            Premium Simulators
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto leading-relaxed">
            Unlock advanced learning experiences with our premium simulator collection
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {premiumSimulators.map((simulator, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="bg-card shadow-lg rounded-2xl border-border relative overflow-hidden h-full">
                <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-semibold">
                  Coming Soon
                </div>
                <CardContent className="p-6 opacity-75">
                  <div className="p-3 bg-muted rounded-xl w-fit mb-4 relative">
                    <simulator.icon className="h-6 w-6 text-muted-foreground" />
                    <Lock className="h-4 w-4 text-muted-foreground absolute -top-1 -right-1" />
                  </div>
                  
                  <h3 className="font-bold text-lg mb-2 text-card-foreground leading-snug">
                    {simulator.title}
                  </h3>
                  
                  <p className="text-card-foreground/70 text-sm leading-relaxed">
                    {simulator.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Button 
            disabled
            className="bg-accent text-accent-foreground hover:brightness-110 transition-all duration-200 opacity-50 cursor-not-allowed pointer-events-none"
            size="lg"
          >
            <Lock className="mr-2 h-5 w-5" />
            Upgrade to Premium
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PremiumSimulatorsSection;
