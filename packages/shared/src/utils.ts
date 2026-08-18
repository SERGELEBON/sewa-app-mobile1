import { UserLevel, LEVEL_ORDER } from './constants';

/**
 * Calculate user level based on total XP
 */
export function calculateLevel(totalXP: number): UserLevel {
  if (totalXP < 500) return 'A1';
  if (totalXP < 1500) return 'A2';
  if (totalXP < 3000) return 'B1';
  if (totalXP < 5000) return 'B2';
  if (totalXP < 8000) return 'C1';
  return 'C2';
}

/**
 * Calculate XP needed for next level
 */
export function xpForNextLevel(currentLevel: UserLevel): number {
  const thresholds = {
    A1: 500,
    A2: 1500,
    B1: 3000,
    B2: 5000,
    C1: 8000,
    C2: Infinity,
  };
  return thresholds[currentLevel];
}

/**
 * Format time in seconds to readable format (e.g., "5m 30s")
 */
export function formatTime(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (minutes === 0) return `${secs}s`;
  return `${minutes}m ${secs}s`;
}

/**
 * Calculate lesson completion percentage
 */
export function calculateCompletionPercentage(
  completed: number,
  total: number
): number {
  if (total === 0) return 0;
  return Math.round((completed / total) * 100);
}

/**
 * Check if user maintained streak (last activity within 24h)
 */
export function isStreakActive(lastActivityDate: Date): boolean {
  const now = new Date();
  const diffMs = now.getTime() - lastActivityDate.getTime();
  const diffHours = diffMs / (1000 * 60 * 60);
  return diffHours <= 24;
}

/**
 * Shuffle array (Fisher-Yates algorithm)
 */
export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Get level index for comparison
 */
export function getLevelIndex(level: UserLevel): number {
  return LEVEL_ORDER.indexOf(level);
}

/**
 * Check if level A is higher than level B
 */
export function isLevelHigher(levelA: UserLevel, levelB: UserLevel): boolean {
  return getLevelIndex(levelA) > getLevelIndex(levelB);
}
