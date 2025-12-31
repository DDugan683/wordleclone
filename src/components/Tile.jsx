import { LETTER_STATUS } from '../utils/gameLogic';

function Tile({ letter, status, delay = 0 }) {
  const getBackgroundColor = () => {
    switch (status) {
      case LETTER_STATUS.CORRECT:
        return 'bg-green-600';
      case LETTER_STATUS.PRESENT:
        return 'bg-yellow-500';
      case LETTER_STATUS.ABSENT:
        return 'bg-gray-500';
      default:
        return letter ? 'bg-white border-gray-400' : 'bg-white border-gray-300';
    }
  };

  const getBorderColor = () => {
    if (status && status !== LETTER_STATUS.UNUSED) {
      return 'border-transparent';
    }
    return letter ? 'border-gray-400' : 'border-gray-300';
  };

  const getTextColor = () => {
    if (status && status !== LETTER_STATUS.UNUSED) {
      return 'text-white';
    }
    return 'text-black';
  };

  const shouldFlip = status && status !== LETTER_STATUS.UNUSED;

  return (
    <div
      className={`
        w-14 h-14 border-2 flex items-center justify-center
        text-2xl font-bold uppercase
        transition-all duration-100
        ${getBackgroundColor()}
        ${getBorderColor()}
        ${getTextColor()}
        ${shouldFlip ? 'flip-animation' : ''}
      `}
      style={{
        animationDelay: shouldFlip ? `${delay}ms` : '0ms'
      }}
    >
      {letter}
    </div>
  );
}

export default Tile;
