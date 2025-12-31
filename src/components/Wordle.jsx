import { useState, useEffect, useCallback } from 'react';
import Grid from './Grid';
import Keyboard from './Keyboard';
import GameOverModal from './GameOverModal';
import { X, RotateCcw } from 'lucide-react';
import { WORDS } from '../constants';
import {
  evaluateGuess,
  updateKeyboardState,
  isValidWord
} from '../utils/gameLogic';

const WORD_LENGTH = 5;
const MAX_GUESSES = 6;

function Wordle() {
  const [targetWord, setTargetWord] = useState('');
  const [guesses, setGuesses] = useState([]);
  const [currentGuess, setCurrentGuess] = useState('');
  const [evaluations, setEvaluations] = useState([]);
  const [keyStates, setKeyStates] = useState({});
  const [gameStatus, setGameStatus] = useState('playing'); // 'playing', 'won', 'lost'
  const [showModal, setShowModal] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [error, setError] = useState('');

  // Initialize game
  useEffect(() => {
    const word = WORDS[Math.floor(Math.random() * WORDS.length)];
    setTargetWord(word);
  }, []);

  // Handle keyboard input
  const handleKeyPress = useCallback((key) => {
    if (gameStatus !== 'playing') return;

    if (key === 'ENTER') {
      submitGuess();
    } else if (key === 'BACKSPACE') {
      setCurrentGuess(prev => prev.slice(0, -1));
      setError('');
    } else if (currentGuess.length < WORD_LENGTH && /^[A-Z]$/.test(key)) {
      setCurrentGuess(prev => prev + key);
      setError('');
    }
  }, [currentGuess, gameStatus]);

  // Physical keyboard support
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      if (e.key === 'Enter') {
        handleKeyPress('ENTER');
      } else if (e.key === 'Backspace') {
        handleKeyPress('BACKSPACE');
      } else if (/^[a-zA-Z]$/.test(e.key)) {
        handleKeyPress(e.key.toUpperCase());
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyPress]);

  const submitGuess = () => {
    if (currentGuess.length !== WORD_LENGTH) {
      setError('Not enough letters');
      return;
    }

    if (!isValidWord(currentGuess, WORDS)) {
      setError('Not in word list');
      return;
    }

    const evaluation = evaluateGuess(currentGuess, targetWord);
    const newGuesses = [...guesses, currentGuess];
    const newEvaluations = [...evaluations, evaluation];

    setGuesses(newGuesses);
    setEvaluations(newEvaluations);
    setKeyStates(updateKeyboardState(newGuesses, newEvaluations));
    setCurrentGuess('');
    setError('');

    // Check win condition
    if (currentGuess === targetWord) {
      setTimeout(() => {
        setGameStatus('won');
        setShowModal(true);
      }, 1500);
    } else if (newGuesses.length >= MAX_GUESSES) {
      setTimeout(() => {
        setGameStatus('lost');
        setShowModal(true);
      }, 1500);
    }
  };

  const restartGame = () => {
    // Pick a random word (different from current)
    let newWord;
    do {
      newWord = WORDS[Math.floor(Math.random() * WORDS.length)];
    } while (newWord === targetWord);

    setTargetWord(newWord);
    setGuesses([]);
    setCurrentGuess('');
    setEvaluations([]);
    setKeyStates({});
    setGameStatus('playing');
    setShowModal(false);
    setShowResults(false);
  };

  const handleViewResults = () => {
    setShowModal(false);
    setShowResults(true);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-300 py-4 px-4">
        <h1 className="text-4xl font-bold text-center">Wordle Clone</h1>
      </header>

      {/* Main Game */}
      <main className="flex-1 flex flex-col items-center justify-center py-8 px-4">
        {/* Error message */}
        {error && (
          <div className="mb-4 px-4 py-2 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>
        )}

        {/* Grid */}
        <Grid
          guesses={guesses}
          currentGuess={currentGuess}
          evaluations={evaluations}
        />

        {/* Keyboard */}
        <Keyboard onKeyPress={handleKeyPress} keyStates={keyStates} />
      </main>

      {/* Game Over Modal */}
      <GameOverModal
        isOpen={showModal}
        isWin={gameStatus === 'won'}
        targetWord={targetWord}
        attempts={guesses.length}
        onClose={() => setShowModal(false)}
        onRestart={restartGame}
        onViewResults={handleViewResults}
      />

      {/* Results View */}
      {showResults && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6 relative">
            <button
              onClick={() => setShowResults(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
            >
              <X size={24} />
            </button>

            <h2 className="text-2xl font-bold mb-6 text-center">Your Results</h2>

            <div className="space-y-4">
              <div className="text-center">
                <p className="text-gray-600 mb-2">Word:</p>
                <p className="text-3xl font-bold text-green-600 mb-4">{targetWord}</p>
              </div>

              <div className="text-center">
                <p className="text-gray-600 mb-2">Attempts:</p>
                <p className="text-2xl font-bold">{guesses.length}/{MAX_GUESSES}</p>
              </div>

              <div className="border-t pt-4 mt-4">
                <p className="text-gray-600 mb-3 text-center">Your Guesses:</p>
                <div className="space-y-2">
                  {guesses.map((guess, index) => (
                    <div key={index} className="flex gap-1 justify-center">
                      {guess.split('').map((letter, i) => {
                        const status = evaluations[index][i];
                        let bgColor = 'bg-gray-500';
                        if (status === 'correct') bgColor = 'bg-green-600';
                        else if (status === 'present') bgColor = 'bg-yellow-500';

                        return (
                          <div
                            key={i}
                            className={`w-10 h-10 ${bgColor} text-white flex items-center justify-center font-bold rounded`}
                          >
                            {letter}
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={restartGame}
                className="w-full mt-6 flex items-center justify-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
              >
                <RotateCcw size={20} />
                Play Again
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Wordle;
