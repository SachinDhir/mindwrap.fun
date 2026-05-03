
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { DollarSign, Lightbulb, Target, Zap, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import apiServerClient from '@/lib/apiServerClient';

const SkillCategoriesPage = () => {
  const [challenges, setChallenges] = useState([]);

  useEffect(() => {
    // Attempt to fetch challenges to count them per category. 
    // If endpoint doesn't return list, we gracefully fallback to static counts.
    const fetchCounts = async () => {
      try {
        const res = await apiServerClient.fetch('/challenges');
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data)) {
            setChallenges(data);
          }
        }
      } catch (e) {
        console.error('Could not fetch all challenges:', e);
      }
    };
    fetchCounts();
  }, []);

  const getCount = (categoryName) => {
    if (!challenges.length) return 10; // Fallback
    return challenges.filter(c => c.category === categoryName).length || 10;
  };

  const categories = [
    {
      title: 'Master Money Decisions',
      category: 'Financial Thinking',
      description: 'Budgeting, saving, investing, and thinking like a financial planner.',
      icon: DollarSign,
      color: 'text-green-500',
      bg: 'bg-green-500/10'
    },
    {
      title: 'Sharpen Your Logic',
      category: 'Logical Reasoning',
      description: 'Identify patterns, spot fallacies, and think systematically.',
      icon: Lightbulb,
      color: 'text-yellow-500',
      bg: 'bg-yellow-500/10'
    },
    {
      title: 'Make Better Choices',
      category: 'Decision Making',
      description: 'Understand trade-offs, risk assessment, and long-term thinking.',
      icon: Target,
      color: 'text-secondary',
      bg: 'bg-secondary/10'
    },
    {
      title: 'Solve Real Problems',
      category: 'Problem Solving',
      description: 'Build mental models and develop strategic creative solutions.',
      icon: Zap,
      color: 'text-orange-500',
      bg: 'bg-orange-500/10'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Choose Your Skill Path - mindwrap.fun</title>
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        
        <main className="flex-1 py-12 px-4 max-w-4xl mx-auto w-full">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-black text-foreground mb-4 tracking-tight text-balance">
              Choose your skill path
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground font-medium">
              Master one skill at a time through focused journeys.
            </p>
          </div>

          <div className="flex flex-col gap-6">
            {categories.map((cat, idx) => {
              const count = getCount(cat.category);
              const progress = Math.floor(Math.random() * count); // Placeholder for actual progress
              const streak = Math.floor(Math.random() * 5); // Placeholder for local streak per category
              
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="game-card flex flex-col md:flex-row gap-6 items-start md:items-center w-full hover:-translate-y-1 transition-transform"
                >
                  <div className={`p-5 rounded-2xl ${cat.bg} shrink-0`}>
                    <cat.icon className={`h-10 w-10 ${cat.color}`} />
                  </div>
                  
                  <div className="flex-1">
                    <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest mb-1">{cat.category}</p>
                    <h2 className="text-2xl font-black text-foreground mb-2">{cat.title}</h2>
                    <p className="text-muted-foreground font-medium mb-4 leading-relaxed">{cat.description}</p>
                    
                    <div className="flex flex-wrap items-center gap-4 text-sm font-bold">
                      <span className="bg-muted px-3 py-1.5 rounded-lg text-foreground">
                        {progress}/{count} completed
                      </span>
                      {streak > 0 && (
                        <span className="streak-badge">🔥 {streak} day streak in {cat.category}</span>
                      )}
                    </div>
                  </div>
                  
                  <div className="w-full md:w-auto mt-4 md:mt-0 shrink-0">
                    <Link to="/daily-challenge" className="w-full">
                      <button className="game-button w-full md:w-auto shadow-sm">
                        {progress > 0 ? 'Continue Journey' : 'Start Journey'} <Play className="ml-2 h-4 w-4" />
                      </button>
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default SkillCategoriesPage;
