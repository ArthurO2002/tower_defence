import React from 'react';
import { Projectile as ProjectileType } from '../types';
import { CELL_SIZE } from '../constants';
interface ProjectileProps {
    projectile: ProjectileType;
}
const Projectile: React.FC<ProjectileProps> = ({ projectile }) => {
    const leftPos = projectile.position.x * CELL_SIZE;
    const topPos = projectile.position.y * CELL_SIZE;
    return (
        <div
            className="projectile"
            style={{
                left: leftPos,
                top: topPos,
                transform: 'translate(-50%, -50%)'
            }}
        >
            ➤
        </div>
    );
};
export default Projectile;