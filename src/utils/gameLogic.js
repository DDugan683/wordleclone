// Letter status constants
export const LETTER_STATUS = {
  CORRECT: 'correct',
  PRESENT: 'present',
  ABSENT: 'absent',
  UNUSED: 'unused'
};

/**
 * Evaluates a guess against the target word
 * Handles duplicate letters correctly (e.g., ABBEY vs BABES)
 */
export function evaluateGuess(guess, targetWord) {
  const result = Array(5).fill(LETTER_STATUS.ABSENT);
  const targetLetters = targetWord.split('');
  const guessLetters = guess.split('');

  // First pass: mark correct letters (green)
  for (let i = 0; i < 5; i++) {
    if (guessLetters[i] === targetLetters[i]) {
      result[i] = LETTER_STATUS.CORRECT;
      targetLetters[i] = null; // Mark as used
    }
  }

  // Second pass: mark present letters (yellow)
  for (let i = 0; i < 5; i++) {
    if (result[i] === LETTER_STATUS.CORRECT) continue;

    const letterIndex = targetLetters.indexOf(guessLetters[i]);
    if (letterIndex !== -1) {
      result[i] = LETTER_STATUS.PRESENT;
      targetLetters[letterIndex] = null; // Mark as used
    }
  }

  return result;
}

/**
 * Updates keyboard letter states based on all guesses
 */
export function updateKeyboardState(guesses, evaluations) {
  const keyState = {};

  guesses.forEach((guess, guessIndex) => {
    const letters = guess.split('');
    const evaluation = evaluations[guessIndex];

    letters.forEach((letter, i) => {
      const status = evaluation[i];

      // Priority: correct > present > absent
      if (status === LETTER_STATUS.CORRECT) {
        keyState[letter] = LETTER_STATUS.CORRECT;
      } else if (status === LETTER_STATUS.PRESENT && keyState[letter] !== LETTER_STATUS.CORRECT) {
        keyState[letter] = LETTER_STATUS.PRESENT;
      } else if (!keyState[letter]) {
        keyState[letter] = status;
      }
    });
  });

  return keyState;
}

/**
 * Validates if a word is in the allowed guesses list
 */
export function isValidWord(word, allowedWords) {
  return allowedWords.includes(word.toUpperCase());
}
