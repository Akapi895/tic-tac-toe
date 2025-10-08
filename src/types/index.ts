export const Player = {
    X: 'X',
    O: 'O'
} as const;

export type Player = typeof Player[keyof typeof Player];

export type SquareValue = Player | null;

export type GameMode = 'pvp' | 'pve';
export type Difficulty = 'easy' | 'hard';

export interface GameState {
    board: SquareValue[];
    currentPlayer: Player;
    winner: Player | null | 'draw';
    isDraw: boolean;
    gameMode: GameMode;
    difficulty: Difficulty;
}

export interface Score {
    playerX: number;
    playerO: number;
    draws: number;
}

export interface GameScores {
    pvp: Score;
    pve: Score;
}

export type StartingPlayer = 'X' | 'O';

export interface GameSetup {
    startingPlayer: StartingPlayer;
    isSetupComplete: boolean;
}