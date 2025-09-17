import React from 'react';
import { Tower as TowerType } from '../types';

interface TowerProps {
    tower: TowerType;
    onMouseEnter?: (tower: TowerType) => void;
    onMouseLeave?: () => void;
}

const Tower: React.FC<TowerProps> = ({ tower, onMouseEnter, onMouseLeave }) => {
    const handleMouseEnter = () => {
        if (onMouseEnter) {
            onMouseEnter(tower);
        }
    };

    const handleMouseLeave = () => {
        if (onMouseLeave) {
            onMouseLeave();
        }
    };

    return (
        <div
            className={`tower tower-${tower.type}`}
            title={`${tower.type} tower - Range: ${tower.range}, Damage: ${tower.damage}`}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            🏹
        </div>
    );
};

export default Tower;