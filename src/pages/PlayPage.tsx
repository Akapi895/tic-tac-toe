import React, { useState, useEffect } from 'react';
import Board from '../components/Board';
import GameInfo from '../components/GameInfo';
import GameSetupModal from '../components/GameSetupModal';
import TutorialModal from './TutorialModal';
import useGame from '../hooks/useGame';
import { Player } from '../types/index';

const PlayPage: React.FC = () => {
  const [showTutorial, setShowTutorial] = useState(false);
  const [sidebarVisible, setSidebarVisible] = useState(true);
  const [showSidebarHint, setShowSidebarHint] = useState(false);
  
  const {
    board,
    currentPlayer,
    gameOver,
    winner,
    winningLine,
    gameMode,
    difficulty,
    isAIThinking,
    showSetupModal,
    gameStarted,
    currentScore,
    handleSquareClick,
    startNewGame,
    handleGameSetup,
    resetScore,
    resetAllScores,
    changeGameMode,
    changeDifficulty,
    cancelGameSetup,
  } = useGame();

  useEffect(() => {
    if (gameStarted) {
      setSidebarVisible(false);
      // Show hint that sidebar can be toggled
      setShowSidebarHint(true);
      const timer = setTimeout(() => {
        setShowSidebarHint(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [gameStarted]);

  useEffect(() => {
    if (gameOver && winner) {
      // Delay showing sidebar slightly for better UX
      const timer = setTimeout(() => {
        setSidebarVisible(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [gameOver, winner]);

  const getGameStatus = () => {
    if (!gameStarted) {
      return 'Nhấn "Bắt đầu" để chơi';
    }
    
    if (winner === 'draw') {
      return 'Hòa!';
    } else if (winner) {
      const winnerName = gameMode === 'pve' 
        ? (winner === Player.X ? 'Bạn thắng!' : 'Máy thắng!')
        : `Player ${winner} thắng!`;
      return winnerName;
    } else {
      if (gameMode === 'pve') {
        if (isAIThinking) {
          return 'Máy đang suy nghĩ...';
        } else {
          return currentPlayer === Player.X ? 'Lượt của bạn' : 'Máy đang suy nghĩ...';
        }
      } else {
        return `Lượt của Player ${currentPlayer}`;
      }
    }
  };

  return (
    <div className="h-screen w-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex overflow-hidden relative">
      {sidebarVisible && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setSidebarVisible(false)}
        />
      )}

      <button
        onClick={() => setSidebarVisible(!sidebarVisible)}
        className={`group fixed top-4 left-4 w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg z-50 border-2 transition-all duration-300 transform hover:scale-110 ${
          sidebarVisible 
            ? 'bg-gradient-to-br from-white to-gray-50 hover:from-gray-50 hover:to-gray-100 text-gray-700 border-gray-300 hover:border-gray-400 hover:shadow-xl' 
            : 'bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700 hover:from-blue-600 hover:via-blue-700 hover:to-blue-800 text-white border-blue-400/30 hover:border-blue-300/50 ring-2 ring-blue-200/50 hover:ring-blue-300/70 hover:shadow-2xl'
        }`}
        title={sidebarVisible ? "Ẩn sidebar" : "Hiện sidebar"}
      >
        {!sidebarVisible && (
          <div className="absolute inset-0 bg-gradient-to-br from-blue-400/40 to-purple-400/40 rounded-2xl blur-lg group-hover:blur-xl transition-all duration-300 -z-10"></div>
        )}
        
        <svg 
          className={`w-6 h-6 transition-all duration-300 transform group-hover:scale-110 ${sidebarVisible ? 'rotate-180' : ''}`} 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
        </svg>
        
        <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </button>

      {showSidebarHint && (
        <div className="fixed top-4 left-20 bg-blue-500 text-white px-4 py-2 rounded-lg shadow-lg z-40 text-sm animate-pulse">
          👆 Click để mở lại sidebar
        </div>
      )}

      <button
        onClick={() => setShowTutorial(true)}
        className="group fixed top-4 right-4 w-14 h-14 bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700 hover:from-blue-600 hover:via-blue-700 hover:to-blue-800 text-white rounded-2xl flex items-center justify-center text-xl font-black transition-all duration-300 shadow-lg hover:shadow-2xl z-50 border-2 border-blue-400/30 hover:border-blue-300/50 transform hover:scale-110 hover:rotate-12"
        title="Hướng dẫn chơi"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blue-400/40 to-purple-400/40 rounded-2xl blur-lg group-hover:blur-xl transition-all duration-300 -z-10"></div>
        
        <span className="relative z-10 transform group-hover:scale-110 transition-transform duration-200">
          ?
        </span>
        
        <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        <div className="absolute inset-0 rounded-2xl ring-2 ring-blue-300/0 group-hover:ring-blue-300/50 transition-all duration-300 transform group-hover:scale-110"></div>
      </button>

      <div className={`fixed top-4 left-16 bg-white rounded-2xl shadow-2xl z-40 transition-all duration-300 ease-in-out hover:shadow-3xl border border-gray-200 ${
        sidebarVisible 
          ? 'translate-x-0 w-80 h-[calc(100vh-2rem)] lg:w-96 lg:h-[85vh]' 
          : '-translate-x-[120%] w-80 h-[calc(100vh-2rem)] lg:w-96 lg:h-[85vh]'
      }`}>
        <div className="h-full overflow-hidden rounded-2xl">
          <GameInfo
            currentScore={currentScore}
            gameMode={gameMode}
            difficulty={difficulty}
            gameStarted={gameStarted}
            onStartNewGame={startNewGame}
            onResetScore={resetScore}
            onResetAllScores={resetAllScores}
            onGameModeChange={changeGameMode}
            onDifficultyChange={changeDifficulty}
          />
        </div>
      </div>

      <div className="flex-1 h-full flex flex-col">
        <div className="flex-shrink-0 p-6 bg-white shadow-sm">
          <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
            Tic Tac Toe
          </h1>
          <div className="text-center">
            <span className={`text-xl font-semibold px-4 py-2 rounded-full ${
              gameOver 
                ? winner === 'draw' 
                  ? 'bg-gray-200 text-gray-700' 
                  : 'bg-green-100 text-green-800'
                : currentPlayer === Player.X 
                  ? 'bg-blue-100 text-blue-800' 
                  : 'bg-red-100 text-red-800'
            }`}>
              {getGameStatus()}
            </span>
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center p-6">
          <Board
            squares={board}
            onClick={handleSquareClick}
            winner={winner}
            winningLine={winningLine}
            isAIThinking={isAIThinking}
            gameStarted={gameStarted}
          />
        </div>

        <div className="flex-shrink-0 p-4 bg-gray-50 border-t">
          <div className="text-center text-sm text-gray-600">
            {gameMode === 'pve' && (
              <p>
                Chế độ: Người vs Máy ({difficulty === 'easy' ? 'Dễ' : 'Khó - Minimax'})
              </p>
            )}
            {gameMode === 'pvp' && (
              <p>Chế độ: Người vs Người</p>
            )}
          </div>
        </div>
      </div>

      <GameSetupModal
        isOpen={showSetupModal}
        gameMode={gameMode}
        onSetupComplete={handleGameSetup}
        onCancel={cancelGameSetup}
      />

      <TutorialModal
        isOpen={showTutorial}
        onClose={() => setShowTutorial(false)}
      />
    </div>
  );
};

export default PlayPage;
