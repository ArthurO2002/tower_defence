import React from 'react';
import Tower from './Tower';
import { Cell as CellType, Tower as TowerType } from '../types';

interface CellProps {
    cell: CellType;
    isSelected: boolean;
    onClick: () => void;
    onTowerMouseEnter?: (tower: TowerType) => void;
    onTowerMouseLeave?: () => void;
    onCellMouseEnter?: () => void;
    onCellMouseLeave?: () => void;
}

const Cell: React.FC<CellProps> = ({
                                       cell,
                                       isSelected,
                                       onClick,
                                       onTowerMouseEnter,
                                       onTowerMouseLeave,
                                       onCellMouseEnter,
                                       onCellMouseLeave
                                   }) => {
    const canPlace = isSelected && cell.type === 'grass' && !cell.tower;

    return (
        <div
            className={`cell ${cell.type} ${canPlace ? 'can-place' : ''}`}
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