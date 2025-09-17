import { Position } from '../types';
export function distance(pos1: Position, pos2: Position): number {
    const dx = pos2.x - pos1.x;
    const dy = pos2.y - pos1.y;
    return Math.sqrt(dx * dx + dy * dy);
}
export function manhattanDistance(pos1: Position, pos2: Position): number {
    return Math.abs(pos2.x - pos1.x) + Math.abs(pos2.y - pos1.y);
}
export function generateId(): string {
    return Math.random().toString(36).substr(2, 9);
}
export function lerp(start: number, end: number, t: number): number {
    return start + (end - start) * t;
}
export function isPositionEqual(pos1: Position, pos2: Position): boolean {
    return pos1.x === pos2.x && pos1.y === pos2.y;
}