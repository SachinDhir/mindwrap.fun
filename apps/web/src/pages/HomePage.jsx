
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Flame, Star, Target } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useEngagement } from '@/hooks/useEngagement';

const HomePage = () => {
  const { stats } = useEngagement();

  return (
    <>
      <Helmet>
        <title>mindwrap.fun - Daily Thinking Challenges</title>
        <meta name="description" content="Master critical thinking through daily challenges and interactive life simulators." />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background selection:bg-primary/20">
        <Header />
        
        <main className="flex-1 flex flex-col items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-md w-full flex flex-col items-center"
          >
            <div className="text-center mb-8">
              <h1 className="text-3xl md:text-4xl font-black text-foreground mb-2">Ready to play?</h1>
              <p className="text-muted-foreground font-medium">Your daily mental workout awaits.</p>
            </div>

            <Link to="/daily-challenge" className="w-full mb-10">
              <button className="game-button w-full h-[64px] text-xl shadow-primary/25 shadow-xl">
                Start Today's Challenge
              </button>
            </Link>

            <div className="w-full flex flex-col gap-4">
              <div className="game-card flex items-center justify-between bg-card">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-accent/20 rounded-xl">
                    <Flame className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Current Streak</p>
                    <p className="text-xl font-black text-foreground">🔥 {stats.currentStreak} day streak</p>
                  </div>
                </div>
              </div>

              <div className="game-card flex items-center justify-between bg-card">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-primary/10 rounded-xl">
                    <Star className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Points Today</p>
                    <p className="text-xl font-black text-foreground">You scored {stats.dailyPoints} points today</p>
                  </div>
                </div>
              </div>

              <div className="game-card bg-card">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-secondary/10 rounded-xl">
                    <Target className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Level {stats.level} Progress</p>
                    <p className="text-base font-bold text-foreground">
                      Next level: {stats.nextLevelXP} points <span className="text-muted-foreground">({stats.pointsNeeded} more needed)</span>
                    </p>
                  </div>
                </div>
                <div className="progress-bar h-4">
                  <div 
                    className="progress-bar-fill bg-secondary" 
                    style={{ width: `${stats.progressToNextLevel}%` }}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default HomePage;
