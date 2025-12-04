import { useState, useCallback, useMemo, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import Snowfall from './components/Snowfall';
import StartScreen from './components/StartScreen';
import Header from './components/Header';
import FundStats from './components/FundStats';
import PitchCard from './components/PitchCard';
import Portfolio from './components/Portfolio';
import QuestionModal from './components/QuestionModal';
import GameOver from './components/GameOver';
import { getRandomStartups } from './data/startups';
import './App.css';

const INITIAL_CANDY_COINS = 1000;
const TOTAL_ROUNDS = 10;
const STORAGE_KEY = 'santas-venture-workshop-save';

// Helper functions for localStorage
const saveGameState = (state) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.error('Failed to save game state:', e);
  }
};

const loadGameState = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {
    console.error('Failed to load game state:', e);
  }
  return null;
};

const clearGameState = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    console.error('Failed to clear game state:', e);
  }
};

function App() {
  const [gameState, setGameState] = useState('start'); // 'start', 'playing', 'gameover'
  const [startups, setStartups] = useState([]);
  const [currentRound, setCurrentRound] = useState(1);
  const [candyCoins, setCandyCoins] = useState(INITIAL_CANDY_COINS);
  const [investments, setInvestments] = useState([]);
  const [passed, setPassed] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [resultType, setResultType] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [hasSavedGame, setHasSavedGame] = useState(false);

  // Check for saved game on mount
  useEffect(() => {
    const savedState = loadGameState();
    if (savedState && savedState.gameState === 'playing') {
      setHasSavedGame(true);
    }
  }, []);

  // Save game state whenever it changes (during gameplay)
  useEffect(() => {
    if (gameState === 'playing' && startups.length > 0) {
      saveGameState({
        gameState,
        startups,
        currentRound,
        candyCoins,
        investments,
        passed
      });
    }
  }, [gameState, startups, currentRound, candyCoins, investments, passed]);

  const currentStartup = useMemo(() => {
    return startups[currentRound - 1] || null;
  }, [startups, currentRound]);

  const stats = useMemo(() => {
    const successfulDeals = investments.filter(inv => inv.wasSuccessful).length;
    const totalInvested = investments.reduce((acc, inv) => acc + inv.askAmount, 0);
    const avgNPS = investments.length > 0
      ? Math.round(investments.reduce((acc, inv) => acc + inv.metrics.nps, 0) / investments.length)
      : 0;
    const avgCAC = investments.length > 0
      ? Math.round(investments.reduce((acc, inv) => acc + inv.metrics.cac, 0) / investments.length)
      : 0;

    return {
      totalInvested,
      dealsCount: investments.length,
      successfulDeals,
      totalRounds: TOTAL_ROUNDS,
      avgNPS,
      avgCAC,
      candyCoins
    };
  }, [investments, candyCoins]);

  const startGame = useCallback((continueGame = false) => {
    if (continueGame) {
      const savedState = loadGameState();
      if (savedState) {
        setStartups(savedState.startups);
        setCurrentRound(savedState.currentRound);
        setCandyCoins(savedState.candyCoins);
        setInvestments(savedState.investments);
        setPassed(savedState.passed);
        setGameState('playing');
        return;
      }
    }
    
    // New game
    const newStartups = getRandomStartups(TOTAL_ROUNDS);
    setStartups(newStartups);
    setCurrentRound(1);
    setCandyCoins(INITIAL_CANDY_COINS);
    setInvestments([]);
    setPassed([]);
    setGameState('playing');
    setHasSavedGame(false);
  }, []);

  const processInvestmentResult = useCallback((startup) => {
    const random = Math.random();
    const wasSuccessful = random < startup.hiddenSuccess;
    return { ...startup, wasSuccessful };
  }, []);

  const moveToNextRound = useCallback(() => {
    if (currentRound >= TOTAL_ROUNDS) {
      // Game Over - calculate results and clear save
      setInvestments(prev => prev.map(inv => {
        if (inv.wasSuccessful === undefined) {
          return processInvestmentResult(inv);
        }
        return inv;
      }));
      clearGameState();
      setGameState('gameover');
    } else {
      setCurrentRound(prev => prev + 1);
    }
    setShowResult(false);
    setResultType(null);
  }, [currentRound, processInvestmentResult]);

  const handleInvest = useCallback((startup) => {
    if (candyCoins < startup.askAmount) {
      alert("Not enough Candy Coins! 🍬");
      return;
    }

    setIsProcessing(true);
    setShowResult(true);
    setResultType('invest');

    const investedStartup = processInvestmentResult(startup);
    
    setCandyCoins(prev => prev - startup.askAmount);
    setInvestments(prev => [...prev, investedStartup]);

    setTimeout(() => {
      setIsProcessing(false);
      moveToNextRound();
    }, 1500);
  }, [candyCoins, processInvestmentResult, moveToNextRound]);

  const handlePass = useCallback((startup) => {
    setIsProcessing(true);
    setShowResult(true);
    setResultType('pass');

    setPassed(prev => [...prev, startup]);

    setTimeout(() => {
      setIsProcessing(false);
      moveToNextRound();
    }, 1200);
  }, [moveToNextRound]);

  const handleAskQuestion = useCallback(() => {
    setIsModalOpen(true);
  }, []);

  const handleModalDecision = useCallback((decision) => {
    setIsModalOpen(false);
    if (decision === 'invest') {
      handleInvest(currentStartup);
    } else if (decision === 'pass') {
      handlePass(currentStartup);
    }
  }, [currentStartup, handleInvest, handlePass]);

  const handlePlayAgain = useCallback(() => {
    clearGameState();
    setHasSavedGame(false);
    setGameState('start');
  }, []);

  const handleExit = useCallback(() => {
    // Game is auto-saved, just go back to start
    setGameState('start');
    setHasSavedGame(true);
  }, []);

  return (
    <div className="app">
      <Snowfall />
      
      <AnimatePresence mode="wait">
        {gameState === 'start' && (
          <StartScreen 
            key="start" 
            onStart={startGame} 
            hasSavedGame={hasSavedGame}
          />
        )}

        {gameState === 'playing' && (
          <div key="game" className="game-container">
            <Header 
              candyCoins={candyCoins} 
              round={currentRound} 
              totalRounds={TOTAL_ROUNDS}
              onExit={handleExit}
            />
            
            <main className="main-content">
              <aside className="sidebar left">
                <FundStats stats={stats} />
              </aside>

              <section className="pitch-section">
                <AnimatePresence mode="wait">
                  <PitchCard
                    key={currentStartup?.id}
                    startup={currentStartup}
                    onInvest={handleInvest}
                    onPass={handlePass}
                    onAskQuestion={handleAskQuestion}
                    disabled={isProcessing || candyCoins < (currentStartup?.askAmount || 0)}
                    showResult={showResult}
                    resultType={resultType}
                  />
                </AnimatePresence>
              </section>

              <aside className="sidebar right">
                <Portfolio investments={investments} passed={passed} />
              </aside>
            </main>

            <QuestionModal
              isOpen={isModalOpen}
              onClose={() => setIsModalOpen(false)}
              startup={currentStartup}
              onDecision={handleModalDecision}
            />
      </div>
        )}

        {gameState === 'gameover' && (
          <GameOver 
            key="gameover"
            stats={stats}
            investments={investments}
            onPlayAgain={handlePlayAgain}
          />
        )}
      </AnimatePresence>
      </div>
  );
}

export default App;
