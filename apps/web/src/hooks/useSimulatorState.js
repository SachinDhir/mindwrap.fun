
import { useState } from 'react';

export function useSimulatorState(initialState) {
  const [gameState, setGameState] = useState(initialState);
  const [isGameOver, setIsGameOver] = useState(false);
  const [gameResult, setGameResult] = useState(null);

  const updateState = (updates) => {
    setGameState(prev => ({ ...prev, ...updates }));
  };

  const endGame = (result) => {
    setIsGameOver(true);
    setGameResult(result);
  };

  const resetGame = () => {
    setGameState(initialState);
    setIsGameOver(false);
    setGameResult(null);
  };

  return {
    gameState,
    isGameOver,
    gameResult,
    updateState,
    endGame,
    resetGame
  };
}
