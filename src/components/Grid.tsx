import React, { useState } from 'react';
import Cell from './Cell';
import Enemy from './Enemy';
import Projectile from './Projectile';
import TowerRangeIndicator from './TowerRangeIndicator';
import TowerRangePreview from './TowerRangePreview';
import { Cell as CellType, Tower, Enemy as EnemyType, Projectile as ProjectileType } from '../types';
import { TOWER_TYPES } from '../constants';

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

    return (
        <div className="grid-container">
            <div className="grid">
                {grid.map((row, y) =>
                    row.map((cell, x) => (
                        <Cell
                            key={`${x}-${y}`}
                            cell={cell}
                            isSelected={selectedTowerType !== null}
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

                {/* Tower placement range preview - show when hovering over valid placement cell */}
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