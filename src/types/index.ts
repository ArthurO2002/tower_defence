export interface Position {
    x: number;
    y: number;
}
export interface Cell {
    x: number;
    y: number;
    type: 'grass' | 'road';
    tower?: Tower;
}
export interface Tower {
    id: string;
    type: string;
    position: Position;
    cost: number;
    range: number;
    damage: number;
    fireRate: number; // shots per second
    lastFired: number;
}
export interface Enemy {
    id: string;
    position: Position;
    targetPosition: Position;
    pathIndex: number;
    health: number;
    maxHealth: number;
    speed: number; // cells per second
    bounty: number;
    moveProgress: number; // 0-1, progress between current and target cell
}
export interface Projectile {
    id: string;
    position: Position;
    targetPosition: Position;
    targetEnemyId: string;
    damage: number;
    speed: number; // pixels per second
}
export interface Wave {
    waveNumber: number;
    enemyCount: number;
    enemyHealth: number;
    enemySpeed: number;
    spawnInterval: number; // milliseconds between spawns
    bounty: number;
}
export interface GameState {
    money: number;
    health: number;
    maxHealth: number;
    currentWave: number;
    isWaveActive: boolean;
    isGameOver: boolean;
    isVictory: boolean;
    selectedTowerType: string | null;
    gameSpeedMultiplier: number; // 1 for normal, 2 for fast speed
}
export interface TowerType {
    type: string;
    name: string;
    cost: number;
    range: number;
    damage: number;
    fireRate: number;
    description: string;
}