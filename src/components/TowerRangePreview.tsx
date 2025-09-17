import React from 'react';
import { Position } from '../types';
import { CELL_SIZE } from '../constants';

interface TowerRangePreviewProps {
    position: Position;
    range: number;
}

// Tower placement range preview component - shows range before placing tower
const TowerRangePreview: React.FC<TowerRangePreviewProps> = ({ position, range }) => {
    const radius = range * CELL_SIZE;
    const centerX = (position.x + 0.5) * CELL_SIZE;
    const centerY = (position.y + 0.5) * CELL_SIZE;

    return (
        <div
            className="tower-range-preview"
            style={{
                left: centerX - radius,
                top: centerY - radius,
                width: radius * 2,
                height: radius * 2,
            }}
        />
    );
};

export default TowerRangePreview;