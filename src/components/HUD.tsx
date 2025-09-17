import React from 'react';
import { GameState } from '../types';
import { TOTAL_WAVES } from '../constants';

interface HUDProps {
    gameState: GameState;
    onStartWave: () => void;
    onNextWave: () => void;
    onRestart: () => void;
    onToggleSpeed: () => void;
}

const HUD: React.FC<HUDProps> = ({ gameState, onStartWave, onNextWave, onRestart, onToggleSpeed }) => {
    const canStartWave = !gameState.isWaveActive && !gameState.isGameOver && !gameState.isVictory;
    const canNextWave = !gameState.isWaveActive && gameState.currentWave < TOTAL_WAVES && !gameState.isGameOver && !gameState.isVictory;

    return (
        <div className="hud">
            <div className="hud-stats">
                <div className="stat">
                    <span className="stat-label">Money:</span>
                    <span className="stat-value">${gameState.money}</span>
                </div>
                <div className="stat">
                    <span className="stat-label">Health:</span>
                    <span className="stat-value">{gameState.health}/{gameState.maxHealth}</span>
                </div>
                <div className="stat">
                    <span className="stat-label">Wave:</span>
                    <span className="stat-value">{gameState.currentWave}/{TOTAL_WAVES}</span>
                </div>
            </div>

            <div className="hud-controls">
                {canStartWave && (
                    <button
                        className="btn btn-primary"
                        onClick={onStartWave}
                    >
                        Start Wave {gameState.currentWave}
                    </button>
                )}

                {canNextWave && (
                    <button
                        className="btn btn-secondary"
                        onClick={onNextWave}
                    >
                        Next Wave
                    </button>
                )}

                <button
                    className="btn btn-info"
                    onClick={onToggleSpeed}
                >
                    Speed: {gameState.gameSpeedMultiplier === 2 ? 'Normal' : 'Fast'}
                </button>

                <button
                    className="btn btn-danger"
                    onClick={onRestart}
                >
                    Restart Game
                </button>
            </div>

            {gameState.isWaveActive && (
                <div className="wave-status">
                    Wave {gameState.currentWave} Active!
                </div>
            )}
        </div>
    );
};

export default HUD;