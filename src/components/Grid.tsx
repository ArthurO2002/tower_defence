import React, { useState } from 'react';
import Cell from './Cell';
import Enemy from './Enemy';
import Projectile from './Projectile';
import TowerRangeIndicator from './TowerRangeIndicator';
import TowerRangePreview from './TowerRangePreview';
import { Cell as CellType, Tower, Enemy as EnemyType, Projectile as ProjectileType } from '../types';
import { TOWER_TYPES } from '../constants';
import { distance } from '../utils';

interface GridProps {
    grid: CellType[][];
    enemies: EnemyType[];
    projectiles: ProjectileType[];
    selectedTowerType: string | null;
    onCellClick: (x: number, y: number) => void;
}

const Grid: React.FC<GridProps> = ({
                                       grid,
                                       enemies,
                                       projectiles,
                                       selectedTowerType,
                                       onCellClick
                                   }) => {
    const [hoveredTower, setHoveredTower] = useState<Tower | null>(null);
    // Tower placement range preview - track hovered cell when placing towers
    const [hoveredCell, setHoveredCell] = useState<{ x: number; y: number } | null>(null);

    const handleTowerMouseEnter = (tower: Tower) => {
        setHoveredTower(tower);
    };

    const handleTowerMouseLeave = () => {
        setHoveredTower(null);
    };

    // Handle cell hover for tower placement preview
    const handleCellMouseEnter = (x: number, y: number) => {
        if (selectedTowerType && grid[y][x].type === 'grass' && !grid[y][x].tower) {
            setHoveredCell({ x, y });
        }
    };

    const handleCellMouseLeave = () => {
        setHoveredCell(null);
    };

    // Get the selected tower type data for range preview
    const selectedTowerData = selectedTowerType
        ? TOWER_TYPES.find(t => t.type === selectedTowerType)
        : null;
        
    // Function to check if a cell is within range of the hovered cell for tower placement
    // This implements the tower placement range preview highlighting
    const isCellInRange = (cellX: number, cellY: number): boolean => {
        if (!hoveredCell || !selectedTowerData) return false;
        
        // Calculate distance between hovered cell and this cell
        const cellDistance = distance(
            { x: hoveredCell.x, y: hoveredCell.y },
            { x: cellX, y: cellY }
        );
        
        // Cell is in range if distance is less than or equal to tower range
        return cellDistance <= selectedTowerData.range;
    };

    return (
        <div className="grid-container">
            <div className="grid">
                {grid.map((row, y) =>
                    row.map((cell, x) => (
                        <Cell
                            key={`${x}-${y}`}
                            cell={cell}
                            isSelected={selectedTowerType !== null}
                            inRange={isCellInRange(x, y)} // Pass whether cell is in range of tower being placed
                            onClick={() => onCellClick(x, y)}
                            onTowerMouseEnter={handleTowerMouseEnter}
                            onTowerMouseLeave={handleTowerMouseLeave}
                            onCellMouseEnter={() => handleCellMouseEnter(x, y)}
                            onCellMouseLeave={handleCellMouseLeave}
                        />
                    ))
                )}

                {/* Render tower range indicators - show for hovered tower */}
                {hoveredTower && (
                    <TowerRangeIndicator
                        key={`range-${hoveredTower.id}`}
                        tower={hoveredTower}
                        isVisible={true}
                    />
                )}

                {/* Tower placement range preview - now using cell highlighting instead of circle
                    We're keeping the circle as a fallback/additional visual indicator */}
                {hoveredCell && selectedTowerData && (
                    <TowerRangePreview
                        position={hoveredCell}
                        range={selectedTowerData.range}
                    />
                )}

                {/* Render enemies */}
                {enemies.map(enemy => (
                    <Enemy key={enemy.id} enemy={enemy} />
                ))}

                {/* Render projectiles */}
                {projectiles.map(projectile => (
                    <Projectile key={projectile.id} projectile={projectile} />
                ))}
            </div>
        </div>
    );
};

export default Grid;