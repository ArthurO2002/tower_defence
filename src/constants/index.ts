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
        cost: 50, // Increased back to original cost to make the game harder
        range: 3,
        damage: 10, // Reduced back to original damage to make the game harder
        fireRate: 0.8, // shots per second (slightly reduced)
        description: 'Basic archer tower with good range'
    }
];

// Enhanced wave scaling system - more challenging progression to encourage tower purchases
export const WAVES: Wave[] = Array.from({ length: TOTAL_WAVES }, (_, i) => {
    const waveNumber = i + 1;

    // Progressive enemy count: starts at 10, increases more rapidly
    const enemyCount = Math.min(10 + Math.floor(i * 2.5), 30);

    // Steeper health scaling: ~30% increase each wave
    // Wave 1: 30 HP, Wave 2: 39 HP, Wave 3: 51 HP, Wave 4: 66 HP, etc.
    const baseHealth = 30;
    const healthMultiplier = Math.pow(1.3, i); // 30% increase per wave
    const enemyHealth = Math.round(baseHealth * healthMultiplier);

    // More frequent speed increases to make later waves more challenging
    const enemySpeed = 1 + Math.floor(i / 2) * 0.15; // Speed increases every 2 waves

    // Enemies spawn faster in each wave
    const spawnInterval = Math.max(1600 - i * 100, 700); // Start at 1.6s, min 0.7s

    // Reduced bounty system: forces players to be more strategic with tower purchases
    // Players should need to save money between waves for more expensive towers
    const baseBounty = 6 + Math.floor(i * 1.2); // Less money per enemy
    const bounty = Math.round(baseBounty * (1 + i * 0.08)); // Reduced scaling

    return {
        waveNumber,
        enemyCount,
        enemyHealth,
        enemySpeed,
        spawnInterval,
        bounty
    };
});