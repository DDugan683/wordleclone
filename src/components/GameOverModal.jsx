import { X, RotateCcw, BarChart3 } from 'lucide-react';

function GameOverModal({ isOpen, isWin, targetWord, attempts, onClose, onRestart, onViewResults }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
        >
          <X size={24} />
        </button>

        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">
            {isWin ? '🎉 Congratulations!' : '😔 Game Over'}
          </h2>

          {isWin ? (
            <div>
              <p className="text-lg mb-2">You guessed the word!</p>
              <p className="text-gray-600 mb-4">
                Attempts: <span className="font-bold">{attempts}/6</span>
              </p>
            </div>
          ) : (
            <div>
              <p className="text-lg mb-2">Better luck next time!</p>
              <p className="text-gray-600 mb-2">The word was:</p>
              <p className="text-3xl font-bold text-green-600 mb-4">{targetWord}</p>
            </div>
          )}

          <div className="flex gap-3 justify-center mt-6">
            <button
              onClick={onViewResults}
              className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              <BarChart3 size={20} />
              See Results
            </button>
            <button
              onClick={onRestart}
              className="flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
            >
              <RotateCcw size={20} />
              Play Again
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GameOverModal;
