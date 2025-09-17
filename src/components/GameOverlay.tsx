import React from 'react';
interface GameOverlayProps {
    isVictory: boolean;
    onRestart: () => void;
}
const GameOverlay: React.FC<GameOverlayProps> = ({ isVictory, onRestart }) => {
    return (
        <div className="game-overlay">
            <div className="overlay-content">
                <h2>{isVictory ? '🎉 Victory!' : '💀 Game Over'}</h2>
                <p>
                    {isVictory
                        ? 'Congratulations! You successfully defended your base through all 10 waves!'
                        : 'Your base has been destroyed! Better luck next time.'
                    }
                </p>
                <button className="btn btn-primary" onClick={onRestart}>
                    Play Again
                </button>
            </div>
        </div>
    );
};
export default GameOverlay;