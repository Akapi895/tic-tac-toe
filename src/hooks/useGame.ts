import { useState, useEffect, useCallback } from 'react';
import { Player } from '../types/index';
import type { SquareValue, GameMode, Difficulty, GameScores, StartingPlayer } from '../types/index';
import { checkWinner, getAIMove, getWinningLine } from '../utils/minimax';

const useGame = () => {
    const [board, setBoard] = useState<SquareValue[]>(Array(9).fill(null));
    const [currentPlayer, setCurrentPlayer] = useState<Player>(Player.X);
    const [gameOver, setGameOver] = useState<boolean>(false);
    const [winner, setWinner] = useState<Player | 'draw' | null>(null);
    const [winningLine, setWinningLine] = useState<number[] | null>(null);
    const [gameMode, setGameMode] = useState<GameMode>('pve');
    const [difficulty, setDifficulty] = useState<Difficulty>('hard');
    const [isAIThinking, setIsAIThinking] = useState<boolean>(false);
    const [showSetupModal, setShowSetupModal] = useState<boolean>(false);
    const [gameStarted, setGameStarted] = useState<boolean>(false);
    const [scores, setScores] = useState<GameScores>({
        pvp: { playerX: 0, playerO: 0, draws: 0 },
        pve: { playerX: 0, playerO: 0, draws: 0 }
    });

    const handleSquareClick = useCallback((index: number) => {
        if (!gameStarted) return;
        
        if (board[index] || gameOver || isAIThinking) return;
        
        if (gameMode === 'pve' && currentPlayer !== Player.X) return;

        const newBoard = [...board];
        newBoard[index] = currentPlayer;
        setBoard(newBoard);
        
        const gameWinner = checkWinner(newBoard);
        if (gameWinner) {
            setGameOver(true);
            setWinner(gameWinner);
            setWinningLine(getWinningLine(newBoard));
            
            setScores((prevScores: GameScores) => {
                const currentScore = prevScores[gameMode];
                const updatedScore = { ...currentScore };
                
                if (gameWinner === Player.X) {
                    updatedScore.playerX += 1;
                } else if (gameWinner === Player.O) {
                    updatedScore.playerO += 1;
                } else {
                    updatedScore.draws += 1;
                }
                
                return {
                    ...prevScores,
                    [gameMode]: updatedScore
                };
            });
        } else {
            setCurrentPlayer(currentPlayer === Player.X ? Player.O : Player.X);
        }
    }, [board, currentPlayer, gameOver, gameMode, isAIThinking]);

    useEffect(() => {
        if (gameStarted && gameMode === 'pve' && currentPlayer === Player.O && !gameOver) {
            setIsAIThinking(true);
            
            const timer = setTimeout(() => {
                const aiMove = getAIMove(board, difficulty);
                if (aiMove !== -1) {
                    const newBoard = [...board];
                    newBoard[aiMove] = Player.O;
                    setBoard(newBoard);
                    
                    const gameWinner = checkWinner(newBoard);
                    if (gameWinner) {
                        setGameOver(true);
                        setWinner(gameWinner);
                        setWinningLine(getWinningLine(newBoard));
                        
                        setScores((prevScores: GameScores) => {
                            const currentScore = prevScores.pve;
                            const updatedScore = { ...currentScore };
                            
                            if (gameWinner === Player.X) {
                                updatedScore.playerX += 1;
                            } else if (gameWinner === Player.O) {
                                updatedScore.playerO += 1;
                            } else {
                                updatedScore.draws += 1;
                            }
                            
                            return {
                                ...prevScores,
                                pve: updatedScore
                            };
                        });
                    } else {
                        setCurrentPlayer(Player.X);
                    }
                }
                setIsAIThinking(false);
            }, 500);

            return () => {
                clearTimeout(timer);
                setIsAIThinking(false);
            };
        }
    }, [gameStarted, currentPlayer, gameMode, gameOver, board, difficulty]);

    const startNewGame = useCallback(() => {
        setShowSetupModal(true);
        setGameStarted(false);
    }, []);

    const handleGameSetup = useCallback((startingPlayer: StartingPlayer) => {
        setBoard(Array(9).fill(null));
        setCurrentPlayer(startingPlayer);
        setGameOver(false);
        setWinner(null);
        setWinningLine(null);
        setIsAIThinking(false);
        setShowSetupModal(false);
        setGameStarted(true);
    }, []);

    const cancelGameSetup = useCallback(() => {
        setShowSetupModal(false);
    }, []);

    const resetGame = useCallback(() => {
        setBoard(Array(9).fill(null));
        setCurrentPlayer(Player.X);
        setGameOver(false);
        setWinner(null);
        setWinningLine(null);
        setIsAIThinking(false);
        setGameStarted(false);
    }, []);

    const resetScore = useCallback(() => {
        setScores(prevScores => ({
            ...prevScores,
            [gameMode]: { playerX: 0, playerO: 0, draws: 0 }
        }));
    }, [gameMode]);

    const resetAllScores = useCallback(() => {
        setScores({
            pvp: { playerX: 0, playerO: 0, draws: 0 },
            pve: { playerX: 0, playerO: 0, draws: 0 }
        });
    }, []);

    const changeGameMode = useCallback((mode: GameMode) => {
        setGameMode(mode);
        resetGame();
    }, [resetGame]);

    const changeDifficulty = useCallback((newDifficulty: Difficulty) => {
        setDifficulty(newDifficulty);
        if (gameMode === 'pve') {
            resetGame();
        }
    }, [gameMode, resetGame]);

    const getCurrentScore = useCallback(() => {
        return scores[gameMode];
    }, [scores, gameMode]);

    return {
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
        scores,
        currentScore: getCurrentScore(),
        handleSquareClick,
        startNewGame,
        handleGameSetup,
        resetGame,
        resetScore,
        resetAllScores,
        changeGameMode,
        changeDifficulty,
        cancelGameSetup,
    };
};

export default useGame;