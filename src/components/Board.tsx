import React from 'react';
import Square from './Square';
import type { SquareValue } from '../types/index';

interface BoardProps {
  squares: SquareValue[];
  onClick: (index: number) => void;
  winner: string | null;
  winningLine?: number[] | null;
  isAIThinking?: boolean;
  gameStarted?: boolean;
}

const Board: React.FC<BoardProps> = ({ 
  squares, 
  onClick, 
  winner, 
  winningLine, 
  isAIThinking = false, 
  gameStarted = true 
}) => {
  return (
    <div className="flex flex-col items-center justify-center h-full p-6">
      <div className={`relative transition-all duration-500 ${
        isAIThinking || !gameStarted ? 'scale-95 opacity-75 cursor-not-allowed' : 'scale-100'
      }`}>
        <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-3xl blur-xl"></div>
        
        <div className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-6 rounded-3xl shadow-2xl border border-gray-600">
          <div className="absolute inset-2 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-2xl"></div>
          
          <div className="relative grid grid-cols-3 gap-4 p-2">
            {squares.map((square, index) => (
              <Square 
                key={index} 
                value={square} 
                onClick={() => onClick(index)}
                isWinning={winningLine?.includes(index) || false}
                disabled={!!winner || isAIThinking || !gameStarted}
              />
            ))}
          </div>
          
          <div className="absolute inset-6 pointer-events-none">
            <div className="absolute top-1/3 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-500 to-transparent opacity-30"></div>
            <div className="absolute top-2/3 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-500 to-transparent opacity-30"></div>
            <div className="absolute left-1/3 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gray-500 to-transparent opacity-30"></div>
            <div className="absolute left-2/3 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gray-500 to-transparent opacity-30"></div>
          </div>
        </div>
        
        {winner && winner !== 'draw' && (
          <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/20 to-orange-400/20 rounded-3xl animate-pulse"></div>
        )}
      </div>

      {isAIThinking && (
        <div className="mt-6 bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-3 rounded-full shadow-lg flex items-center space-x-3 animate-bounce">
          <div className="text-xl animate-spin">�</div>
          <span className="font-medium">Máy đang suy nghĩ...</span>
          <div className="flex space-x-1">
            <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
            <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
        </div>
      )}

      {!gameStarted && !isAIThinking && (
        <div className="mt-6 bg-gradient-to-r from-gray-600 to-gray-700 text-white px-6 py-3 rounded-full shadow-lg flex items-center space-x-2">
          <span className="text-xl">⏳</span>
          <span className="font-medium">Nhấn "Bắt đầu" để chơi</span>
        </div>
      )}
    </div>
  );
};

export default Board;