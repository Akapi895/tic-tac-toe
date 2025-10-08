# 🎮 Tic Tac Toe Game

A modern, interactive Tic Tac Toe game built with React, TypeScript, and Tailwind CSS featuring AI opponent with Minimax algorithm.

## ✨ Features

- **Two Game Modes:**

  - 👥 **Player vs Player**: Local multiplayer on the same device
  - 🤖 **Player vs AI**: Challenge the computer with two difficulty levels

- **AI Difficulty Levels:**

  - 😊 **Easy**: Random moves for beginners
  - 🔥 **Hard**: Minimax algorithm - nearly unbeatable!

- **Premium UI/UX:**

  - Floating sidebar with auto-hide functionality
  - Premium visual effects and animations
  - Responsive design for all devices
  - Smooth transitions and hover effects

- **Game Features:**
  - Score tracking for both game modes
  - Game setup modal for turn selection
  - Interactive tutorial
  - Keyboard shortcuts (ESC to close modals)

## 🛠️ Tech Stack

- **Frontend**: React 19.1.1 + TypeScript
- **Build Tool**: Vite 7.1.9
- **Styling**: Tailwind CSS 3.4.0
- **AI Algorithm**: Minimax with alpha-beta optimization
- **State Management**: React Hooks (useState, useEffect, useCallback)

## 🚀 Installation & Setup

### Prerequisites

- Node.js (version 16.0.0 or higher)
- npm or yarn package manager

### Step 1: Clone the Repository

```bash
git clone https://github.com/Akapi895/tic-tac-toe.git
cd tic-tac-toe
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Step 4: Build for Production

```bash
npm run build
```

### Step 5: Preview Production Build

```bash
npm run preview
```

## 🎯 How to Play

### Basic Rules

- The game is played on a 3×3 grid
- Players take turns placing X and O
- First to get 3 in a row (horizontal, vertical, or diagonal) wins
- If all squares are filled with no winner, it's a draw

### Getting Started

1. Click the **"Bắt đầu"** (Start) button in the sidebar
2. Choose who goes first in the setup modal
3. Click on empty squares to place your mark
4. Try to get three in a row while blocking your opponent!

### Game Controls

- **👆 Click empty squares**: Place your mark
- **🆕 "Ván mới" button**: Start a new game
- **🔄 "Reset" button**: Reset current mode scores
- **⚙️ Sidebar**: Switch between game modes and difficulty
- **❓ Tutorial button**: View detailed instructions

## 🤖 AI Algorithm

The AI uses the **Minimax algorithm** in hard mode:

- Recursively evaluates all possible game states
- Chooses the move that maximizes AI's chances while minimizing player's chances
- Makes the AI nearly unbeatable - can you manage a draw?

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── Board.tsx       # Game board with 3D effects
│   ├── Square.tsx      # Individual squares
│   ├── GameInfo.tsx    # Floating sidebar
│   └── GameSetupModal.tsx
├── hooks/
│   └── useGame.ts      # Main game logic hook
├── pages/
│   ├── PlayPage.tsx    # Main game page
│   └── TutorialModal.tsx
├── types/
│   └── index.ts        # TypeScript definitions
├── utils/
│   └── minimax.ts      # AI algorithm
└── styles/
    └── index.css       # Custom animations
```

## 🎨 Features Showcase

- **Floating Sidebar**: Auto-hides during gameplay
- **Premium Effects**: Gradients, shadows, and animations
- **Smart AI**: Minimax algorithm for challenging gameplay
- **Responsive Design**: Works on desktop and mobile
- **Smooth Animations**: CSS transitions and transforms
- **Score Tracking**: Separate scores for PvP and PvE modes

## 🎮 Game Screenshots

The game features a modern, clean interface with:

- 3D game board with glow effects
- Animated squares with hover states
- Floating control panel
- Premium button designs
- AI thinking indicators

## 🤝 Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🏆 Challenge Yourself!

Can you beat the AI on hard mode? The Minimax algorithm makes it nearly impossible to win - but achieving a draw is still a victory! 🎯
