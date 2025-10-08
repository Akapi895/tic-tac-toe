import React from 'react';
import type { SquareValue } from '../types/index';

interface SquareProps {
    value: SquareValue;
    onClick: () => void;
    isWinning?: boolean;
    disabled?: boolean;
}

const Square: React.FC<SquareProps> = ({ value, onClick, isWinning = false, disabled = false }) => {
    return (
        <button 
            className={`
                w-24 h-24 bg-gradient-to-br from-white to-gray-50 hover:from-gray-50 hover:to-gray-100 
                border-2 border-gray-300 rounded-2xl shadow-md
                text-3xl font-black transition-all duration-300 transform
                ${value === 'X' ? 'text-blue-600 shadow-blue-200' : value === 'O' ? 'text-red-600 shadow-red-200' : ''}
                ${isWinning ? 'bg-gradient-to-br from-yellow-200 to-yellow-300 border-yellow-400 shadow-yellow-300 animate-pulse scale-105' : ''}
                ${disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer hover:shadow-lg hover:scale-105'}
                ${!value && !disabled ? 'hover:bg-gradient-to-br hover:from-blue-50 hover:to-indigo-50 hover:border-blue-300' : ''}
                ${value ? 'shadow-lg scale-105' : 'hover:shadow-xl'}
                relative overflow-hidden
            `}
            onClick={onClick}
            disabled={disabled || !!value}
        >
            <div className="absolute inset-0 opacity-5">
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-gray-200 to-transparent"></div>
            </div>
            
            <span className={`relative z-10 ${value ? 'drop-shadow-sm' : ''}`}>
                {value}
            </span>
            
            {!value && !disabled && (
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400/10 to-purple-400/10 opacity-0 hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
            )}
        </button>
    );
};

export default Square;