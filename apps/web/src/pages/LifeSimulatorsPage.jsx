
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { DollarSign, Target, TrendingUp, Loader2 } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SimulatorCard from '@/components/SimulatorCard';

const LifeSimulatorsPage = () => {
  const simulators = [
    {
      title: 'Survive the Week',
      description: 'Manage a weekly budget of $500. Make spending decisions, pay rent, and see if you can make it to payday without going broke.',
      icon: DollarSign,
      difficulty: 'Beginner',
      path: '/simulators/survive-the-week',
    },
    {
      title: 'Study vs Distraction',
      description: 'You have 4 hours to study for tomorrow\'s exam. Resist distractions from your phone, friends, and social media to complete your study session.',
      icon: Target,
      difficulty: 'Intermediate',
      path: '/simulators/study-vs-distraction',
    },
    {
      title: 'Life Choices Simulator',
      description: 'Navigate career and life decisions from college graduation to mid-career. See how your choices shape your future path and success.',
      icon: TrendingUp,
      difficulty: 'Advanced',
      path: '/simulators/life-choices',
    }
  ];

  return (
    <>
      <Helmet>
        <title>Life Simulators - Interactive Decision Making Games | mindwrap.fun</title>
        <meta name="description" content="Practice real-world decision making through interactive life simulators. Test your budgeting, time management, and career planning skills." />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        
        <main className="flex-1 py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-16"
            >
              <span className="text-secondary font-black uppercase tracking-widest text-sm bg-secondary/10 px-4 py-2 rounded-xl mb-4 inline-block">Interactive</span>
              <h1 className="text-4xl md:text-6xl font-black text-foreground mb-6 leading-tight mt-4 tracking-tight">
                Life Simulators
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-medium leading-relaxed">
                Practice real-world decision making in interactive scenarios. Build skills that matter in everyday life and test your strategies in a safe environment.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {simulators.map((simulator, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <SimulatorCard {...simulator} />
                </motion.div>
              ))}
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default LifeSimulatorsPage;
