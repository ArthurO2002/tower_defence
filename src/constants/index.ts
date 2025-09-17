import { Position, Wave, TowerType } from '../types';

export const GRID_SIZE = 50;
export const CELL_SIZE = 12; // pixels
export const TOTAL_WAVES = 10;

// Predefined path from top-left to bottom-right with some turns
export const GAME_PATH: Position[] = [
    // Start from left edge
    { x: 0, y: 15 },
    { x: 1, y: 15 },
    { x: 2, y: 15 },
    { x: 3, y: 15 },
    { x: 4, y: 15 },
    { x: 5, y: 15 },
    { x: 6, y: 15 },
    { x: 7, y: 15 },
    { x: 8, y: 15 },
    { x: 9, y: 15 },
    { x: 10, y: 15 },
    { x: 11, y: 15 },
    { x: 12, y: 15 },

    // Turn down
    { x: 12, y: 16 },
    { x: 12, y: 17 },
    { x: 12, y: 18 },
    { x: 12, y: 19 },
    { x: 12, y: 20 },
    { x: 12, y: 21 },
    { x: 12, y: 22 },
    { x: 12, y: 23 },
    { x: 12, y: 24 },
    { x: 12, y: 25 },

    // Turn right
    { x: 13, y: 25 },
    { x: 14, y: 25 },
    { x: 15, y: 25 },
    { x: 16, y: 25 },
    { x: 17, y: 25 },
    { x: 18, y: 25 },
    { x: 19, y: 25 },
    { x: 20, y: 25 },
    { x: 21, y: 25 },
    { x: 22, y: 25 },
    { x: 23, y: 25 },
    { x: 24, y: 25 },
    { x: 25, y: 25 },
    { x: 26, y: 25 },
    { x: 27, y: 25 },
    { x: 28, y: 25 },
    { x: 29, y: 25 },
    { x: 30, y: 25 },
    { x: 31, y: 25 },
    { x: 32, y: 25 },
    { x: 33, y: 25 },
    { x: 34, y: 25 },
    { x: 35, y: 25 },
    { x: 36, y: 25 },
    { x: 37, y: 25 },

    // Turn up
    { x: 37, y: 24 },
    { x: 37, y: 23 },
    { x: 37, y: 22 },
    { x: 37, y: 21 },
    { x: 37, y: 20 },
    { x: 37, y: 19 },
    { x: 37, y: 18 },
    { x: 37, y: 17 },
    { x: 37, y: 16 },
    { x: 37, y: 15 },
    { x: 37, y: 14 },
    { x: 37, y: 13 },
    { x: 37, y: 12 },
    { x: 37, y: 11 },
    { x: 37, y: 10 },

    // Final stretch to the right edge (base)
    { x: 38, y: 10 },
    { x: 39, y: 10 },
    { x: 40, y: 10 },
    { x: 41, y: 10 },
    { x: 42, y: 10 },
    { x: 43, y: 10 },
    { x: 44, y: 10 },
    { x: 45, y: 10 },
    { x: 46, y: 10 },
    { x: 47, y: 10 },
    { x: 48, y: 10 },
    { x: 49, y: 10 },
];

export const TOWER_TYPES: TowerType[] = [
    {
        type: 'arrow',
        name: 'Arrow Tower',
        cost: 40, // Reduced from 50 to make more affordable
        range: 3,
        damage: 18, // Increased from 15 to help deal with higher HP enemies
        fireRate: 1.5, // shots per second
        description: 'Basic archer tower with good range'
    }
];

// Reworked wave scaling system - progressive difficulty with balanced economy
export const WAVES: Wave[] = Array.from({ length: TOTAL_WAVES }, (_, i) => {
    const waveNumber = i + 1;

    // Progressive enemy count: starts at 8, increases by 2-3 each wave
    const enemyCount = Math.min(8 + Math.floor(i * 2.2), 25);

    // Progressive health scaling: ~25% increase each wave (more challenging than before)
    // Wave 1: 25 HP, Wave 2: 31 HP, Wave 3: 39 HP, Wave 4: 49 HP, etc.
    const baseHealth = 25;
    const healthMultiplier = Math.pow(1.25, i); // 25% increase per wave
    const enemyHealth = Math.round(baseHealth * healthMultiplier);

    // Slight speed increase every few waves to keep it challenging
    const enemySpeed = 1 + Math.floor(i / 3) * 0.15; // Speed increases every 3 waves

    // Spawn interval decreases slightly each wave (enemies spawn faster)
    const spawnInterval = Math.max(1800 - i * 80, 800); // Start at 1.8s, min 0.8s

    // Bounty system: scaled to ensure players can afford 1-2 towers per wave
    // Base bounty increases with wave difficulty to maintain economy balance
    const baseBounty = 8 + Math.floor(i * 1.5); // More money for harder enemies
    const bounty = Math.round(baseBounty * (1 + i * 0.1)); // Additional scaling

    return {
        waveNumber,
        enemyCount,
        enemyHealth,
        enemySpeed,
        spawnInterval,
        bounty
    };
});