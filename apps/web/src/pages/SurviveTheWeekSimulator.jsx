
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { DollarSign, ShoppingCart, Home, Utensils, ArrowLeft, RotateCcw } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useSimulatorState } from '@/hooks/useSimulatorState';

const SurviveTheWeekSimulator = () => {
  const initialState = {
    budget: 500,
    spent: 0,
    day: 1,
    decisions: []
  };

  const { gameState, isGameOver, gameResult, updateState, endGame, resetGame } = useSimulatorState(initialState);

  const scenarios = [
    {
      day: 1,
      question: 'Your friend invites you to a concert. Tickets are $80.',
      options: [
        { text: 'Go to the concert', cost: 80 },
        { text: 'Decline politely', cost: 0 }
      ]
    },
    {
      day: 2,
      question: 'You need groceries. Choose your shopping approach.',
      options: [
        { text: 'Buy premium brands ($120)', cost: 120 },
        { text: 'Buy store brands ($80)', cost: 80 },
        { text: 'Buy only essentials ($50)', cost: 50 }
      ]
    },
    {
      day: 3,
      question: 'Your car needs gas. How much do you fill?',
      options: [
        { text: 'Fill the tank ($60)', cost: 60 },
        { text: 'Half tank ($30)', cost: 30 }
      ]
    },
    {
      day: 4,
      question: 'Lunch break at work. What do you do?',
      options: [
        { text: 'Order delivery ($25)', cost: 25 },
        { text: 'Eat packed lunch ($0)', cost: 0 }
      ]
    },
    {
      day: 5,
      question: 'Weekend plans. Your friends want to go out.',
      options: [
        { text: 'Dinner and drinks ($70)', cost: 70 },
        { text: 'Coffee meetup ($15)', cost: 15 },
        { text: 'Host at home ($30)', cost: 30 }
      ]
    }
  ];

  const currentScenario = scenarios[gameState.day - 1];
  const remaining = gameState.budget - gameState.spent;
  const rentDue = 200;
  const minimumNeeded = rentDue + 50;

  const handleChoice = (option) => {
    const newSpent = gameState.spent + option.cost;
    const newDay = gameState.day + 1;
    const newDecisions = [...gameState.decisions, { day: gameState.day, choice: option.text, cost: option.cost }];

    updateState({
      spent: newSpent,
      day: newDay,
      decisions: newDecisions
    });

    if (newDay > 5) {
      const finalRemaining = gameState.budget - newSpent;
      if (finalRemaining >= minimumNeeded) {
        endGame({ success: true, remaining: finalRemaining, message: 'You survived the week with smart budgeting!' });
      } else if (finalRemaining >= rentDue) {
        endGame({ success: true, remaining: finalRemaining, message: 'You made rent, but barely. Try to save more next time.' });
      } else {
        endGame({ success: false, remaining: finalRemaining, message: 'You could not afford rent. Better budgeting needed!' });
      }
    }
  };

  return (
    <>
      <Helmet>
        <title>Survive the Week - Budget Simulator | mindwrap.fun</title>
        <meta name="description" content="Test your budgeting skills in this week-long financial survival simulator. Make smart spending decisions and survive the week." />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        
        <main className="flex-1 py-12 px-4">
          <div className="max-w-4xl mx-auto">
            <Link to="/simulators">
              <Button variant="ghost" className="mb-6">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Simulators
              </Button>
            </Link>

            {!isGameOver ? (
              <>
                <div className="mb-8">
                  <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight" style={{textWrap: 'balance'}}>
                    Survive the Week
                  </h1>
                  <p className="text-lg text-foreground/70 leading-relaxed">
                    You have $500 for the week. Rent is $200. Can you make it through?
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <Card className="bg-card shadow-md rounded-xl border-border">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-2">
                        <DollarSign className="h-5 w-5 text-primary" />
                        <span className="text-sm font-medium text-card-foreground/70">Budget</span>
                      </div>
                      <p className="text-2xl font-bold text-card-foreground">${gameState.budget}</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-card shadow-md rounded-xl border-border">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-2">
                        <ShoppingCart className="h-5 w-5 text-destructive" />
                        <span className="text-sm font-medium text-card-foreground/70">Spent</span>
                      </div>
                      <p className="text-2xl font-bold text-card-foreground">${gameState.spent}</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-card shadow-md rounded-xl border-border">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-2">
                        <Home className="h-5 w-5 text-accent" />
                        <span className="text-sm font-medium text-card-foreground/70">Remaining</span>
                      </div>
                      <p className="text-2xl font-bold text-card-foreground">${remaining}</p>
                    </CardContent>
                  </Card>
                </div>

                <Card className="bg-card shadow-lg rounded-2xl border-border mb-6">
                  <CardContent className="p-8">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-xl font-bold text-card-foreground">Day {gameState.day} of 5</h2>
                      <Progress value={(gameState.day / 5) * 100} className="w-32" />
                    </div>

                    <h3 className="text-lg font-semibold text-card-foreground mb-6 leading-snug">
                      {currentScenario.question}
                    </h3>

                    <div className="space-y-4">
                      {currentScenario.options.map((option, index) => (
                        <motion.button
                          key={index}
                          onClick={() => handleChoice(option)}
                          className="w-full p-5 rounded-xl border-2 border-border bg-card hover:border-primary hover:bg-primary/5 text-left transition-all duration-200 active:scale-[0.98]"
                          whileHover={{ scale: 1.01 }}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-medium text-card-foreground">{option.text}</span>
                            <span className={`font-bold ${option.cost > 0 ? 'text-destructive' : 'text-primary'}`}>
                              {option.cost > 0 ? `-$${option.cost}` : 'Free'}
                            </span>
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {remaining < minimumNeeded && (
                  <Card className="bg-destructive/10 border-2 border-destructive rounded-xl">
                    <CardContent className="p-4">
                      <p className="text-sm text-card-foreground font-medium">
                        ⚠️ Warning: You need at least ${minimumNeeded} to cover rent and essentials!
                      </p>
                    </CardContent>
                  </Card>
                )}
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                <Card className={`shadow-lg rounded-2xl border-2 ${gameResult.success ? 'border-primary bg-primary/5' : 'border-destructive bg-destructive/5'}`}>
                  <CardContent className="p-8 text-center">
                    <div className="text-6xl mb-4">
                      {gameResult.success ? '🎉' : '😔'}
                    </div>
                    <h2 className="text-3xl font-bold text-card-foreground mb-4">
                      {gameResult.success ? 'Success!' : 'Game Over'}
                    </h2>
                    <p className="text-lg text-card-foreground/80 mb-6 leading-relaxed">
                      {gameResult.message}
                    </p>
                    <div className="bg-card rounded-xl p-6 mb-6">
                      <p className="text-sm text-card-foreground/70 mb-2">Final Balance</p>
                      <p className="text-4xl font-bold text-card-foreground">${gameResult.remaining}</p>
                    </div>
                    <div className="space-y-3 mb-6">
                      <h3 className="font-semibold text-card-foreground">Your Decisions:</h3>
                      {gameState.decisions.map((decision, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-card rounded-lg">
                          <span className="text-sm text-card-foreground">Day {decision.day}: {decision.choice}</span>
                          <span className={`text-sm font-semibold ${decision.cost > 0 ? 'text-destructive' : 'text-primary'}`}>
                            {decision.cost > 0 ? `-$${decision.cost}` : 'Free'}
                          </span>
                        </div>
                      ))}
                    </div>
                    <Button
                      onClick={resetGame}
                      className="bg-primary text-primary-foreground hover:brightness-110 transition-all duration-200 active:scale-[0.98]"
                      size="lg"
                    >
                      <RotateCcw className="mr-2 h-5 w-5" />
                      Play Again
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default SurviveTheWeekSimulator;
