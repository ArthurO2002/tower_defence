import React from 'react';
import { Tower } from '../types';
import { CELL_SIZE } from '../constants';

interface TowerRangeIndicatorProps {
    tower: Tower;
    isVisible?: boolean;
}

const TowerRangeIndicator: React.FC<TowerRangeIndicatorProps> = ({ tower, isVisible = true }) => {
    const radius = tower.range * CELL_SIZE;
    const centerX = (tower.position.x + 0.5) * CELL_SIZE;
    const centerY = (tower.position.y + 0.5) * CELL_SIZE;

    if (!isVisible) return null;

    return (
        <div
            className="tower-range tower-range-hover"
            style={{
                background: 'red',
                left: centerX - radius,
                top: centerY - radius,
                width: radius * 2,
                height: radius * 2,
            }}
        />
    );
};

export default TowerRangeIndicator;