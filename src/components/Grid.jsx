import Tile from './Tile';

function Grid({ guesses, currentGuess, evaluations }) {
  const TOTAL_ROWS = 6;
  const WORD_LENGTH = 5;

  const rows = Array(TOTAL_ROWS).fill(null).map((_, rowIndex) => {
    if (rowIndex < guesses.length) {
      // Submitted guess
      return {
        letters: guesses[rowIndex].split(''),
        evaluation: evaluations[rowIndex]
      };
    } else if (rowIndex === guesses.length) {
      // Current guess being typed
      return {
        letters: currentGuess.split('').concat(Array(WORD_LENGTH - currentGuess.length).fill('')),
        evaluation: Array(WORD_LENGTH).fill(null)
      };
    } else {
      // Empty row
      return {
        letters: Array(WORD_LENGTH).fill(''),
        evaluation: Array(WORD_LENGTH).fill(null)
      };
    }
  });

  return (
    <div className="grid gap-1.5 mb-8">
      {rows.map((row, rowIndex) => (
        <div key={rowIndex} className="flex gap-1.5 justify-center">
          {row.letters.map((letter, colIndex) => (
            <Tile
              key={colIndex}
              letter={letter}
              status={row.evaluation[colIndex]}
              delay={colIndex * 100}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

export default Grid;
