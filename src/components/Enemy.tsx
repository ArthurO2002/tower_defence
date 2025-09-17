import React from 'react';
import { Enemy as EnemyType } from '../types';
import { CELL_SIZE } from '../constants';
interface EnemyProps {
    enemy: EnemyType;
}
const Enemy: React.FC<EnemyProps> = ({ enemy }) => {
    const leftPos = enemy.position.x * CELL_SIZE;
    const topPos = enemy.position.y * CELL_SIZE;
    const healthPercent = (enemy.health / enemy.maxHealth) * 100;
    return (
        <div
            className="enemy"
            style={{
                left: leftPos,
                top: topPos,
                transform: 'translate(-50%, -50%)'
            }}
        >
            <div className="enemy-sprite">🔴</div>
            <div className="enemy-health-bar">
                <div
                    className="enemy-health-fill"
                    style={{ width: `${healthPercent}%` }}
                />
            </div>
        </div>
    );
};
export default Enemy;