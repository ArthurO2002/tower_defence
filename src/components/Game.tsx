import React, { useState, useEffect, useCallback, useRef } from 'react';
import Grid from './Grid';
import HUD from './HUD';
import Menu from './Menu';
import GameOverlay from './GameOverlay';
import { GameState, Tower, Enemy, Projectile, Cell } from '../types';
import { GRID_SIZE, GAME_PATH, WAVES, TOWER_TYPES } from '../constants';
import { generateId, distance } from '../utils';

const Game: React.FC = () => {
    // Initialize grid
    const initializeGrid = useCallback((): Cell[][] => {
        const grid: Cell[][] = [];
        const pathSet = new Set(GAME_PATH.map(pos => `${pos.x},${pos.y}`));

        for (let y = 0; y < GRID_SIZE; y++) {
            const row: Cell[] = [];
            for (let x = 0; x < GRID_SIZE; x++) {
                row.push({
                    x,
                    y,
                    type: pathSet.has(`${x},${y}`) ? 'road' : 'grass'
                });
            }
            grid.push(row);
        }
        return grid;
    }, []);

    const [gameState, setGameState] = useState<GameState>({
        money: 100, // Reduced starting money to make early game more challenging
        health: 15, // Reduced starting health to increase difficulty
        maxHealth: 15, // Reduced max health to match starting health
        currentWave: 0,
        isWaveActive: false,
        isGameOver: false,
        isVictory: false,
        selectedTowerType: null,
        gameSpeedMultiplier: 2 // Start at normal speed
    });

    const [grid, setGrid] = useState<Cell[][]>(initializeGrid);
    const [towers, setTowers] = useState<Tower[]>([]);
    const [enemies, setEnemies] = useState<Enemy[]>([]);
    const [projectiles, setProjectiles] = useState<Projectile[]>([]);

    const gameLoopRef = useRef<number>(null);
    const lastTimeRef = useRef<number>(0);
    const waveSpawnRef = useRef<{
        enemiesSpawned: number;
        lastSpawnTime: number;
        isSpawning: boolean;
    }>({
        enemiesSpawned: 0,
        lastSpawnTime: 0,
        isSpawning: false
    });

    // Game loop
    const gameLoop = useCallback((currentTime: number) => {
        const deltaTime = currentTime - lastTimeRef.current;
        lastTimeRef.current = currentTime;

        if (gameState.isGameOver || gameState.isVictory) {
            return;
        }

        // Spawn enemies during wave - apply speed multiplier to spawn interval
        if (gameState.isWaveActive && waveSpawnRef.current.isSpawning) {
            const currentWaveData = WAVES[gameState.currentWave - 1];
            const timeSinceLastSpawn = currentTime - waveSpawnRef.current.lastSpawnTime;
            // Faster game speed means shorter spawn intervals
            const adjustedSpawnInterval = currentWaveData.spawnInterval / gameState.gameSpeedMultiplier;

            if (timeSinceLastSpawn >= adjustedSpawnInterval &&
                waveSpawnRef.current.enemiesSpawned < currentWaveData.enemyCount) {

                const newEnemy: Enemy = {
                    id: generateId(),
                    position: { ...GAME_PATH[0] },
                    targetPosition: { ...GAME_PATH[1] },
                    pathIndex: 0,
                    health: currentWaveData.enemyHealth,
                    maxHealth: currentWaveData.enemyHealth,
                    speed: currentWaveData.enemySpeed,
                    bounty: currentWaveData.bounty,
                    moveProgress: 0
                };

                setEnemies(prev => [...prev, newEnemy]);
                waveSpawnRef.current.enemiesSpawned++;
                waveSpawnRef.current.lastSpawnTime = currentTime;

                if (waveSpawnRef.current.enemiesSpawned >= currentWaveData.enemyCount) {
                    waveSpawnRef.current.isSpawning = false;
                }
            }
        }

        // Update enemies - apply speed multiplier to movement
        setEnemies(prev => {
            const updatedEnemies: Enemy[] = [];
            let enemiesReachedBase = 0; // Track how many enemies reached the base

            prev.forEach(enemy => {
                const updatedEnemy = { ...enemy };

                // Move along path - enemy speed is multiplied by game speed multiplier
                const effectiveSpeed = enemy.speed * gameState.gameSpeedMultiplier;
                const moveDistance = (effectiveSpeed * deltaTime) / 1000;
                updatedEnemy.moveProgress += moveDistance;

                if (updatedEnemy.moveProgress >= 1) {
                    // Move to next path segment
                    updatedEnemy.pathIndex++;
                    updatedEnemy.moveProgress = updatedEnemy.moveProgress - 1;

                    if (updatedEnemy.pathIndex >= GAME_PATH.length - 1) {
                        // Enemy reached the end - count it for base damage but don't add to updatedEnemies
                        enemiesReachedBase++;
                        return; // Don't add this enemy to the updated list
                    } else {
                        updatedEnemy.position = { ...GAME_PATH[updatedEnemy.pathIndex] };
                        if (updatedEnemy.pathIndex + 1 < GAME_PATH.length) {
                            updatedEnemy.targetPosition = { ...GAME_PATH[updatedEnemy.pathIndex + 1] };
                        }
                    }
                } else {
                    // Interpolate position
                    const current = GAME_PATH[updatedEnemy.pathIndex];
                    const target = GAME_PATH[updatedEnemy.pathIndex + 1];

                    updatedEnemy.position = {
                        x: current.x + (target.x - current.x) * updatedEnemy.moveProgress,
                        y: current.y + (target.y - current.y) * updatedEnemy.moveProgress
                    };
                }

                updatedEnemies.push(updatedEnemy);
            });

            // Apply base damage - 4 HP per enemy that reached the base
            if (enemiesReachedBase > 0) {
                setGameState(prevState => ({
                    ...prevState,
                    health: Math.max(0, prevState.health - (enemiesReachedBase * 4))
                }));
            }

            return updatedEnemies;
        });

        // Tower shooting logic - apply speed multiplier to fire rate
        setTowers(prevTowers => prevTowers.map(tower => {
            const timeSinceLastShot = currentTime - tower.lastFired;
            // Tower fire rate is multiplied by game speed multiplier
            const effectiveFireRate = tower.fireRate * gameState.gameSpeedMultiplier;
            const fireInterval = 1000 / effectiveFireRate;

            if (timeSinceLastShot >= fireInterval) {
                // Find closest enemy in range
                const enemiesInRange = enemies.filter(enemy =>
                    distance(tower.position, enemy.position) <= tower.range
                );

                if (enemiesInRange.length > 0) {
                    const closestEnemy = enemiesInRange.reduce((closest, enemy) =>
                        distance(tower.position, enemy.position) < distance(tower.position, closest.position)
                            ? enemy : closest
                    );

                    // Create projectile
                    const newProjectile: Projectile = {
                        id: generateId(),
                        position: { ...tower.position },
                        targetPosition: { ...closestEnemy.position },
                        targetEnemyId: closestEnemy.id,
                        damage: tower.damage,
                        speed: 10 // cells per second
                    };

                    setProjectiles(prev => [...prev, newProjectile]);

                    return { ...tower, lastFired: currentTime };
                }
            }

            return tower;
        }));

        // Update projectiles - apply speed multiplier to projectile movement
        setProjectiles(prev => prev.map(projectile => {
            const target = enemies.find(e => e.id === projectile.targetEnemyId);
            if (!target) {
                return null; // Mark for removal if target is dead
            }

            // Projectile speed is multiplied by game speed multiplier
            const effectiveSpeed = projectile.speed * gameState.gameSpeedMultiplier;
            const moveDistance = (effectiveSpeed * deltaTime) / 1000;
            const dx = target.position.x - projectile.position.x;
            const dy = target.position.y - projectile.position.y;
            const distanceToTarget = Math.sqrt(dx * dx + dy * dy);

            if (distanceToTarget <= moveDistance) {
                // Hit target
                setEnemies(prevEnemies => prevEnemies.map(enemy => {
                    if (enemy.id === target.id) {
                        const newHealth = enemy.health - projectile.damage;
                        if (newHealth <= 0) {
                            // Enemy died, give money
                            setGameState(prevState => ({
                                ...prevState,
                                money: prevState.money + enemy.bounty
                            }));
                            return null; // Mark for removal
                        }
                        return { ...enemy, health: newHealth };
                    }
                    return enemy;
                }).filter(enemy => enemy !== null) as Enemy[]);

                return null; // Mark projectile for removal
            } else {
                // Move towards target
                const moveX = (dx / distanceToTarget) * moveDistance;
                const moveY = (dy / distanceToTarget) * moveDistance;

                return {
                    ...projectile,
                    position: {
                        x: projectile.position.x + moveX,
                        y: projectile.position.y + moveY
                    }
                };
            }
        }).filter(proj => proj !== null) as Projectile[]);

        // Check wave completion
        if (gameState.isWaveActive && !waveSpawnRef.current.isSpawning && enemies.length === 0) {
            if (gameState.currentWave >= WAVES.length) {
                // Victory!
                setGameState(prev => ({
                    ...prev,
                    isWaveActive: false,
                    isVictory: true
                }));
            } else {
                // Wave completed - give bonus money for completing wave (reduced to make game harder)
                const bonusMoney = 15 + gameState.currentWave * 3; // Reduced bonus to force strategic tower purchases
                setGameState(prev => ({
                    ...prev,
                    isWaveActive: false,
                    money: prev.money + bonusMoney,
                }));
            }
        }

        gameLoopRef.current = requestAnimationFrame(gameLoop);
    }, [gameState.isWaveActive, gameState.currentWave, gameState.isGameOver, gameState.isVictory, gameState.gameSpeedMultiplier, enemies, towers]);

    useEffect(() => {
        if(!gameState.isWaveActive)
            setGameState(prev => ({
                ...prev,
                currentWave: gameState.currentWave + 1,
            }));
    }, [gameState.isWaveActive]);

    // Start game loop
    useEffect(() => {
        gameLoopRef.current = requestAnimationFrame(gameLoop);
        return () => {
            if (gameLoopRef.current) {
                cancelAnimationFrame(gameLoopRef.current);
            }
        };
    }, [gameLoop]);

    // Check game over
    useEffect(() => {
        if (gameState.health <= 0 && !gameState.isGameOver) {
            setGameState(prev => ({ ...prev, isGameOver: true }));
        }
    }, [gameState.health, gameState.isGameOver]);

    const handleCellClick = (x: number, y: number) => {
        if (!gameState.selectedTowerType || gameState.isWaveActive) return;

        const cell = grid[y][x];
        if (cell.type !== 'grass' || cell.tower) return;

        const towerType = TOWER_TYPES.find(t => t.type === gameState.selectedTowerType);
        if (!towerType || gameState.money < towerType.cost) return;

        const newTower: Tower = {
            id: generateId(),
            type: towerType.type,
            position: { x, y },
            cost: towerType.cost,
            range: towerType.range,
            damage: towerType.damage,
            fireRate: towerType.fireRate,
            lastFired: 0
        };

        setTowers(prev => [...prev, newTower]);
        setGameState(prev => ({
            ...prev,
            money: prev.money - towerType.cost,
            selectedTowerType: null
        }));

        setGrid(prev => {
            const newGrid = [...prev];
            newGrid[y] = [...newGrid[y]];
            newGrid[y][x] = { ...newGrid[y][x], tower: newTower };
            return newGrid;
        });
    };

    // Start wave function - implements forced sequential wave progression
    // 1. Player can only start Wave 2 after finishing Wave 1 by pressing the Start Wave button
    // 2. Wave number is incremented when a wave is completed (in wave completion logic)
    // 3. Player cannot manually change or skip wave numbers
    // 4. This pattern continues until Wave 10 or Game Over
    const startWave = () => {
        if (gameState.isWaveActive || gameState.isGameOver || gameState.isVictory) return;

        // Simply set the wave to active - wave number is already incremented when a wave is completed
        setGameState(prev => ({ ...prev, isWaveActive: true }));
        
        waveSpawnRef.current = {
            enemiesSpawned: 0,
            lastSpawnTime: performance.now(),
            isSpawning: true
        };
    };

    // Toggle game speed between normal (1x) and fast (2x)
    const toggleGameSpeed = () => {
        setGameState(prev => ({
            ...prev,
            gameSpeedMultiplier: prev.gameSpeedMultiplier === 2 ? 8 : 2
        }));
    };

    const restartGame = () => {
        setGameState({
            money: 120, // Updated starting money
            health: 20,
            maxHealth: 20,
            currentWave: 0,
            isWaveActive: false,
            isGameOver: false,
            isVictory: false,
            selectedTowerType: null,
            gameSpeedMultiplier: 2 // Reset to normal speed
        });

        setGrid(initializeGrid());
        setTowers([]);
        setEnemies([]);
        setProjectiles([]);

        waveSpawnRef.current = {
            enemiesSpawned: 0,
            lastSpawnTime: 0,
            isSpawning: false
        };
    };

    const selectTowerType = (towerType: string | null) => {
        setGameState(prev => ({ ...prev, selectedTowerType: towerType }));
    };

    return (
        <div className="game">
            <HUD
                gameState={gameState}
                onStartWave={startWave}
                onRestart={restartGame}
                onToggleSpeed={toggleGameSpeed}
            />
            <div className="game-content">
                <Grid
                    grid={grid}
                    enemies={enemies}
                    projectiles={projectiles}
                    selectedTowerType={gameState.selectedTowerType}
                    onCellClick={handleCellClick}
                />
                <Menu
                    towerTypes={TOWER_TYPES}
                    selectedTowerType={gameState.selectedTowerType}
                    money={gameState.money}
                    onSelectTowerType={selectTowerType}
                />
            </div>
            {(gameState.isGameOver || gameState.isVictory) && (
                <GameOverlay
                    isVictory={gameState.isVictory}
                    onRestart={restartGame}
                />
            )}
        </div>
    );
};

export default Game;