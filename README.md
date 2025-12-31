# Wordle Clone

A fully functional Wordle clone built with React, Vite, Tailwind CSS, and Lucide React icons.

## Features

- **Classic Wordle Gameplay**: Guess the 5-letter word in 6 attempts
- **Color-Coded Feedback**:
  - 🟩 Green: Letter is correct and in the right position
  - 🟨 Yellow: Letter is in the word but wrong position
  - ⬜ Gray: Letter is not in the word
- **Duplicate Letter Handling**: Correctly handles edge cases with duplicate letters
- **Official Word List**: Uses the complete official Wordle word list (2,315 words)
- **Virtual Keyboard**: On-screen keyboard with color-coded keys based on guessed letters
- **Physical Keyboard Support**: Type guesses using your keyboard
- **Game Over Modal**: Shows results with option to view detailed statistics
- **Results View**: Review all your guesses with color-coded tiles
- **Flip Animations**: Smooth tile flip animations when submitting guesses
- **Responsive Design**: Works on both desktop and mobile devices
- **Random Word Selection**: Each new game picks a different random word

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd WordleClone
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## How to Play

1. Type a 5-letter word using your keyboard or the on-screen keyboard
2. Press Enter to submit your guess
3. The tiles will flip to reveal:
   - Green if the letter is correct and in the right position
   - Yellow if the letter is in the word but in the wrong position
   - Gray if the letter is not in the word at all
4. Use the feedback to make your next guess
5. You have 6 attempts to guess the word
6. After the game ends, click "See Results" to review your guesses or "Play Again" to start a new game

## Tech Stack

- **React** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS v4** - Styling with PostCSS
- **Lucide React** - Icons
- **JavaScript (ES6+)** - Programming language

## Project Structure

```
src/
├── components/
│   ├── Wordle.jsx          # Main game component
│   ├── Grid.jsx            # 5x6 game grid
│   ├── Tile.jsx            # Individual letter tiles
│   ├── Keyboard.jsx        # Virtual keyboard
│   └── GameOverModal.jsx   # End game modal
├── utils/
│   └── gameLogic.js        # Game logic and evaluation
├── constants.js            # Official Wordle word list
├── App.jsx                 # App wrapper
├── index.css               # Global styles and animations
└── main.jsx                # Entry point
```

## Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## License

This project is for educational purposes only.
