import { Player } from '../types';
import type { SquareValue, Difficulty } from '../types';

function minimax(board: SquareValue[], depth: number, isMaximizing: boolean): number {
    const scores = {
        [Player.X]: -1,
        [Player.O]: 1,
        'draw': 0
    };

    const winner = checkWinner(board);
    if (winner) {
        return scores[winner as keyof typeof scores] || 0;
    }

    if (isMaximizing) {
        let bestScore = -Infinity;
        for (let i = 0; i < board.length; i++) {
            if (board[i] === null) {
                board[i] = Player.O;
                const score = minimax(board, depth + 1, false);
                board[i] = null;
                bestScore = Math.max(score, bestScore);
            }
        }
        return bestScore;
    } else {
        let bestScore = Infinity;
        for (let i = 0; i < board.length; i++) {
            if (board[i] === null) {
                board[i] = Player.X;
                const score = minimax(board, depth + 1, true);
                board[i] = null;
                bestScore = Math.min(score, bestScore);
            }
        }
        return bestScore;
    }
}

function checkWinner(board: SquareValue[]): Player | 'draw' | null {
    const winningCombinations = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    for (const combination of winningCombinations) {
        const [a, b, c] = combination;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            return board[a];
        }
    }

    return board.includes(null) ? null : 'draw';
}

export function getAIMove(board: SquareValue[], difficulty: Difficulty): number {
    const availableMoves = board
        .map((square, index) => square === null ? index : null)
        .filter(index => index !== null) as number[];

    if (availableMoves.length === 0) return -1;

    if (difficulty === 'easy') {
        const randomIndex = Math.floor(Math.random() * availableMoves.length);
        return availableMoves[randomIndex];
    } else {
        let bestScore = -Infinity;
        let bestMove = availableMoves[0];

        for (const move of availableMoves) {
            board[move] = Player.O;
            const score = minimax(board, 0, false);
            board[move] = null;

            if (score > bestScore) {
                bestScore = score;
                bestMove = move;
            }
        }
        return bestMove;
    }
}

export function getWinningLine(board: SquareValue[]): number[] | null {
    const winningCombinations = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    for (const combination of winningCombinations) {
        const [a, b, c] = combination;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            return combination;
        }
    }
    return null;
}

export { checkWinner };