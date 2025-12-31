import { Delete } from 'lucide-react';
import { LETTER_STATUS } from '../utils/gameLogic';

function Keyboard({ onKeyPress, keyStates }) {
  const rows = [
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
    ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACKSPACE']
  ];

  const getKeyColor = (key) => {
    const status = keyStates[key];
    switch (status) {
      case LETTER_STATUS.CORRECT:
        return 'bg-green-600 text-white';
      case LETTER_STATUS.PRESENT:
        return 'bg-yellow-500 text-white';
      case LETTER_STATUS.ABSENT:
        return 'bg-gray-500 text-white';
      default:
        return 'bg-gray-300 text-black hover:bg-gray-400';
    }
  };

  const getKeyWidth = (key) => {
    if (key === 'ENTER' || key === 'BACKSPACE') {
      return 'px-4 text-xs font-semibold';
    }
    return 'w-10';
  };

  return (
    <div className="w-full max-w-lg mx-auto">
      {rows.map((row, rowIndex) => (
        <div key={rowIndex} className="flex justify-center gap-1.5 mb-2">
          {row.map((key) => (
            <button
              key={key}
              onClick={() => onKeyPress(key)}
              className={`
                h-14 rounded font-bold uppercase
                transition-colors duration-200
                flex items-center justify-center
                ${getKeyWidth(key)}
                ${getKeyColor(key)}
              `}
            >
              {key === 'BACKSPACE' ? (
                <Delete size={20} />
              ) : (
                key
              )}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}

export default Keyboard;
