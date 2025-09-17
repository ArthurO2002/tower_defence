import React from 'react';
import { TowerType } from '../types';
interface MenuProps {
    towerTypes: TowerType[];
    selectedTowerType: string | null;
    money: number;
    onSelectTowerType: (towerType: string | null) => void;
}
const Menu: React.FC<MenuProps> = ({
   towerTypes,
   selectedTowerType,
   money,
   onSelectTowerType
}) => {
    return (
    <div className="menu">
        <h3>Towers</h3>
        {selectedTowerType && (
            <button
                className="btn btn-secondary cancel-btn"
                onClick={() => onSelectTowerType(null)}
            >
                Cancel Selection
            </button>
        )}

        {towerTypes.map(towerType => {
            const canAfford = money >= towerType.cost;
            const isSelected = selectedTowerType === towerType.type;

            return (
                <div
                    key={towerType.type}
                    className={`tower-card ${isSelected ? 'selected' : ''} ${!canAfford ? 'disabled' : ''}`}
                    onClick={() => canAfford ? onSelectTowerType(towerType.type) : null}
                >
                    <div className="tower-icon">🏹</div>
                    <div className="tower-info">
                        <h4>{towerType.name}</h4>
                        <p className="tower-description">{towerType.description}</p>
                        <div className="tower-stats">
                            <div className="stat-row">
                                <span>Cost: ${towerType.cost}</span>
                            </div>
                            <div className="stat-row">
                                <span>Range: {towerType.range}</span>
                            </div>
                            <div className="stat-row">
                                <span>Damage: {towerType.damage}</span>
                            </div>
                            <div className="stat-row">
                                <span>Fire Rate: {towerType.fireRate}/s</span>
                            </div>
                        </div>
                    </div>
                </div>
            );
        })}
    </div>
);
};
export default Menu;