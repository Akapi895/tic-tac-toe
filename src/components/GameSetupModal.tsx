import React, { useState, useEffect } from 'react';
import type { GameMode, StartingPlayer } from '../types/index';
import { Player } from '../types/index';

interface GameSetupModalProps {
  isOpen: boolean;
  gameMode: GameMode;
  onSetupComplete: (startingPlayer: StartingPlayer) => void;
  onCancel: () => void;
}

const GameSetupModal: React.FC<GameSetupModalProps> = ({ 
  isOpen, 
  gameMode, 
  onSetupComplete, 
  onCancel 
}) => {
  const [selectedPlayer, setSelectedPlayer] = useState<StartingPlayer>(Player.X);

  useEffect(() => {
    const handleEscapeKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCancel();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscapeKey);
    }

    return () => {
      document.removeEventListener('keydown', handleEscapeKey);
    };
  }, [isOpen, onCancel]);

  if (!isOpen) return null;

  const handleConfirm = () => {
    onSetupComplete(selectedPlayer);
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onCancel();
    }
  };

  const getModalTitle = () => {
    return gameMode === 'pvp' ? 'Chọn người chơi đi trước' : 'Chọn ai đi trước';
  };

  const getPlayerOptions = () => {
    if (gameMode === 'pvp') {
      return [
        {
          value: Player.X as StartingPlayer,
          label: 'Player X đi trước',
          description: 'Player X sẽ đánh nước đầu tiên',
          color: 'text-blue-600',
          bgColor: 'bg-blue-50 border-blue-200'
        },
        {
          value: Player.O as StartingPlayer,
          label: 'Player O đi trước',
          description: 'Player O sẽ đánh nước đầu tiên',
          color: 'text-red-600',
          bgColor: 'bg-red-50 border-red-200'
        }
      ];
    } else {
      return [
        {
          value: Player.X as StartingPlayer,
          label: 'Bạn đi trước',
          description: 'Bạn sẽ đánh nước đầu tiên (X)',
          color: 'text-blue-600',
          bgColor: 'bg-blue-50 border-blue-200'
        },
        {
          value: Player.O as StartingPlayer,
          label: 'Máy đi trước',
          description: 'Máy sẽ đánh nước đầu tiên (O)',
          color: 'text-red-600',
          bgColor: 'bg-red-50 border-red-200'
        }
      ];
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-lg p-6 max-w-md mx-4 shadow-xl">
        <div className="text-center mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-2">
            {getModalTitle()}
          </h2>
          <p className="text-sm text-gray-600">
            {gameMode === 'pvp' 
              ? 'Quyết định ai sẽ có lượt đi đầu tiên trong trận đấu'
              : 'Chọn ai sẽ đi trước trong trận đấu với máy'
            }
          </p>
        </div>

        <div className="space-y-3 mb-6">
          {getPlayerOptions().map((option) => (
            <label
              key={option.value}
              className={`
                flex items-center space-x-3 p-4 border-2 rounded-lg cursor-pointer transition-all
                ${selectedPlayer === option.value 
                  ? `${option.bgColor} border-current ${option.color}`
                  : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                }
              `}
            >
              <input
                type="radio"
                value={option.value}
                checked={selectedPlayer === option.value}
                onChange={(e) => setSelectedPlayer(e.target.value as StartingPlayer)}
                className="w-4 h-4"
              />
              <div className="flex-1">
                <div className={`font-semibold ${selectedPlayer === option.value ? option.color : 'text-gray-800'}`}>
                  {option.label}
                </div>
                <div className="text-sm text-gray-600">
                  {option.description}
                </div>
              </div>
            </label>
          ))}
        </div>

        <div className="flex space-x-3">
          <button
            onClick={onCancel}
            className="flex-1 py-2 px-4 bg-gray-500 hover:bg-gray-600 text-white rounded-lg transition-colors font-medium"
          >
            Hủy
          </button>
          <button
            onClick={handleConfirm}
            className="flex-1 py-2 px-4 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors font-medium"
          >
            Bắt đầu
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameSetupModal;