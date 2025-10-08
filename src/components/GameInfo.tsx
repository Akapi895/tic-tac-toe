import React, { useState } from 'react';
import type { GameMode, Difficulty, Score } from '../types/index';

interface GameInfoProps {
  currentScore: Score;
  gameMode: GameMode;
  difficulty: Difficulty;
  gameStarted: boolean;
  onStartNewGame: () => void;
  onResetScore: () => void;
  onResetAllScores: () => void;
  onGameModeChange: (mode: GameMode) => void;
  onDifficultyChange: (difficulty: Difficulty) => void;
}

const GameInfo: React.FC<GameInfoProps> = ({ 
  currentScore, 
  gameMode, 
  difficulty,
  gameStarted,
  onStartNewGame, 
  onResetScore,
  onResetAllScores,
  onGameModeChange, 
  onDifficultyChange
}) => {
  const [activeTab, setActiveTab] = useState<GameMode>(gameMode);

  React.useEffect(() => {
    setActiveTab(gameMode);
  }, [gameMode]);

  const handleTabClick = (mode: GameMode) => {
    setActiveTab(mode);
    onGameModeChange(mode);
  };

  return (
    <div className="w-full h-full bg-white flex flex-col rounded-2xl overflow-hidden">
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-3">
        <h2 className="text-lg font-bold text-center">🎮 Game Control</h2>
        <p className="text-blue-100 text-xs text-center mt-1">Điều khiển trò chơi</p>
      </div>

      <div className="flex bg-gray-100 shadow-sm border-b border-gray-200">
        <button
          onClick={() => handleTabClick('pvp')}
          className={`flex-1 py-2 px-2 text-xs font-semibold transition-all duration-200 relative ${
            activeTab === 'pvp'
              ? 'bg-white text-blue-600 shadow-sm border-b-2 border-blue-500'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-50 hover:text-gray-800'
          }`}
        >
          <span className="flex items-center justify-center">
            👥 PvP
          </span>
        </button>
        <button
          onClick={() => handleTabClick('pve')}
          className={`flex-1 py-2 px-2 text-xs font-semibold transition-all duration-200 relative ${
            activeTab === 'pve'
              ? 'bg-white text-purple-600 shadow-sm border-b-2 border-purple-500'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-50 hover:text-gray-800'
          }`}
        >
          <span className="flex items-center justify-center">
            🤖 PvE
          </span>
        </button>
      </div>

      <div className="flex-1 flex flex-col bg-white">
        {activeTab === 'pvp' && (
          <div className="flex-1 flex flex-col tab-content">
            <div className="mx-3 mt-3 mb-3 bg-gradient-to-br from-blue-50 to-blue-100 p-3 rounded-lg shadow-md border border-blue-200">
              <h3 className="text-sm font-bold text-blue-800 mb-3 text-center flex items-center justify-center">
                🏆 Điểm PvP
              </h3>
              <div className="space-y-2">
                <div className="bg-white p-2 rounded-md shadow-sm flex justify-between items-center">
                  <div className="flex items-center">
                    <span className="text-lg mr-1">❌</span>
                    <span className="font-medium text-gray-700 text-xs">Player 1:</span>
                  </div>
                  <span className="font-bold text-lg text-blue-600 bg-blue-50 px-2 py-1 rounded-md">{currentScore.playerX}</span>
                </div>
                <div className="bg-white p-2 rounded-md shadow-sm flex justify-between items-center">
                  <div className="flex items-center">
                    <span className="text-lg mr-1">⭕</span>
                    <span className="font-medium text-gray-700 text-xs">Player 2:</span>
                  </div>
                  <span className="font-bold text-lg text-red-600 bg-red-50 px-2 py-1 rounded-md">{currentScore.playerO}</span>
                </div>
                <div className="bg-white p-2 rounded-md shadow-sm flex justify-between items-center">
                  <div className="flex items-center">
                    <span className="text-lg mr-1">🤝</span>
                    <span className="font-medium text-gray-700 text-xs">Hòa:</span>
                  </div>
                  <span className="font-bold text-lg text-gray-600 bg-gray-50 px-2 py-1 rounded-md">{currentScore.draws}</span>
                </div>
              </div>
            </div>

            <div className="flex-1"></div>
            
            <div className="p-3 space-y-2">
              <button
                onClick={onStartNewGame}
                className="w-full py-2 px-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-lg transition-all duration-200 font-semibold shadow-md hover:shadow-lg transform hover:scale-105 flex items-center justify-center text-sm"
              >
                <span className="mr-1">🎮</span>
                {gameStarted ? 'Ván mới' : 'Bắt đầu'}
              </button>
              <button
                onClick={onResetScore}
                className="w-full py-2 px-3 bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white rounded-lg transition-all duration-200 font-medium shadow-md hover:shadow-lg transform hover:scale-105 flex items-center justify-center text-xs"
              >
                <span className="mr-1">🔄</span>
                Reset PvP
              </button>
              <button
                onClick={onResetAllScores}
                className="w-full py-2 px-3 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white rounded-lg transition-all duration-200 font-medium shadow-md hover:shadow-lg transform hover:scale-105 text-xs flex items-center justify-center"
              >
                <span className="mr-1">🗑️</span>
                Reset tất cả
              </button>
            </div>
          </div>
        )}

        {activeTab === 'pve' && (
          <div className="flex-1 flex flex-col tab-content">
            <div className="mx-3 mt-3 mb-2 bg-gradient-to-br from-purple-50 to-purple-100 p-3 rounded-lg shadow-md border border-purple-200">
              <h3 className="text-sm font-bold text-purple-800 mb-2 text-center flex items-center justify-center">
                🏆 Điểm PvE
              </h3>
              <div className="space-y-2">
                <div className="bg-white p-2 rounded-md shadow-sm flex justify-between items-center">
                  <div className="flex items-center">
                    <span className="text-lg mr-1">😊</span>
                    <span className="font-medium text-gray-700 text-xs">Bạn:</span>
                  </div>
                  <span className="font-bold text-lg text-blue-600 bg-blue-50 px-2 py-1 rounded-md">{currentScore.playerX}</span>
                </div>
                <div className="bg-white p-2 rounded-md shadow-sm flex justify-between items-center">
                  <div className="flex items-center">
                    <span className="text-lg mr-1">🤖</span>
                    <span className="font-medium text-gray-700 text-xs">Máy:</span>
                  </div>
                  <span className="font-bold text-lg text-red-600 bg-red-50 px-2 py-1 rounded-md">{currentScore.playerO}</span>
                </div>
                <div className="bg-white p-2 rounded-md shadow-sm flex justify-between items-center">
                  <div className="flex items-center">
                    <span className="text-lg mr-1">🤝</span>
                    <span className="font-medium text-gray-700 text-xs">Hòa:</span>
                  </div>
                  <span className="font-bold text-lg text-gray-600 bg-gray-50 px-2 py-1 rounded-md">{currentScore.draws}</span>
                </div>
              </div>
            </div>

            <div className="mx-3 mb-2 bg-gradient-to-br from-orange-50 to-orange-100 p-3 rounded-lg shadow-md border border-orange-200">
              <h3 className="text-sm font-bold text-orange-800 mb-2 text-center flex items-center justify-center">
                ⚙️ Độ khó
              </h3>
              <div className="space-y-2">
                <label className={`flex items-center space-x-2 cursor-pointer p-2 rounded-lg transition-all duration-200 border ${
                  difficulty === 'easy' 
                    ? 'bg-green-100 border-green-300 shadow-sm' 
                    : 'bg-white border-gray-200 hover:bg-green-50 hover:border-green-200'
                }`}>
                  <input
                    type="radio"
                    value="easy"
                    checked={difficulty === 'easy'}
                    onChange={(e) => onDifficultyChange(e.target.value as Difficulty)}
                    className="w-3 h-3 text-green-600"
                  />
                  <div className="flex items-center">
                    <span className="text-lg mr-1">😊</span>
                    <div>
                      <span className="font-bold text-green-700 text-xs">Dễ</span>
                      <p className="text-xs text-green-600">Ngẫu nhiên</p>
                    </div>
                  </div>
                </label>
                <label className={`flex items-center space-x-2 cursor-pointer p-2 rounded-lg transition-all duration-200 border ${
                  difficulty === 'hard' 
                    ? 'bg-red-100 border-red-300 shadow-sm' 
                    : 'bg-white border-gray-200 hover:bg-red-50 hover:border-red-200'
                }`}>
                  <input
                    type="radio"
                    value="hard"
                    checked={difficulty === 'hard'}
                    onChange={(e) => onDifficultyChange(e.target.value as Difficulty)}
                    className="w-3 h-3 text-red-600"
                  />
                  <div className="flex items-center">
                    <span className="text-lg mr-1">🔥</span>
                    <div>
                      <span className="font-bold text-red-700 text-xs">Khó</span>
                      <p className="text-xs text-red-600">Minimax</p>
                    </div>
                  </div>
                </label>
              </div>
            </div>

            <div className="flex-1"></div>
            
            <div className="p-3 space-y-2">
              <button
                onClick={onStartNewGame}
                className="w-full py-2 px-3 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white rounded-lg transition-all duration-200 font-semibold shadow-md hover:shadow-lg transform hover:scale-105 flex items-center justify-center text-sm"
              >
                <span className="mr-1">🎮</span>
                {gameStarted ? 'Ván mới' : 'Bắt đầu'}
              </button>
              <button
                onClick={onResetScore}
                className="w-full py-2 px-3 bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white rounded-lg transition-all duration-200 font-medium shadow-md hover:shadow-lg transform hover:scale-105 flex items-center justify-center text-xs"
              >
                <span className="mr-1">🔄</span>
                Reset PvE
              </button>
              <button
                onClick={onResetAllScores}
                className="w-full py-2 px-3 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white rounded-lg transition-all duration-200 font-medium shadow-md hover:shadow-lg transform hover:scale-105 text-xs flex items-center justify-center"
              >
                <span className="mr-1">🗑️</span>
                Reset tất cả
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GameInfo;