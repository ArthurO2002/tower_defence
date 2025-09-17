import React from 'react';
import Tower from './Tower';
import { Cell as CellType, Tower as TowerType } from '../types';

interface CellProps {
    cell: CellType;
    isSelected: boolean;
    inRange?: boolean; // New prop to indicate if cell is in range of tower being placed
    onClick: () => void;
    onTowerMouseEnter?: (tower: TowerType) => void;
    onTowerMouseLeave?: () => void;
    onCellMouseEnter?: () => void;
    onCellMouseLeave?: () => void;
}

const Cell: React.FC<CellProps> = ({
                                       cell,
                                       isSelected,
                                       inRange = false,
                                       onClick,
                                       onTowerMouseEnter,
                                       onTowerMouseLeave,
                                       onCellMouseEnter,
                                       onCellMouseLeave
                                   }) => {
    const canPlace = isSelected && cell.type === 'grass' && !cell.tower;
    
    // Apply in-range class for tower placement range preview
    // This highlights grass cells that fall within the tower's shooting range
    // as part of the tower placement range preview feature
    const inRangeClass = inRange && cell.type === 'grass' && !cell.tower ? 'in-range' : '';

    return (
        <div
            className={`cell ${cell.type} ${canPlace ? 'can-place' : ''} ${inRangeClass}`}
            onClick={onClick}
            onMouseEnter={onCellMouseEnter}
            onMouseLeave={onCellMouseLeave}
        >
            {cell.tower && (
                <Tower
                    tower={cell.tower}
                    onMouseEnter={onTowerMouseEnter}
                    onMouseLeave={onTowerMouseLeave}
                />
            )}
        </div>
    );
};

export default Cell;