// User types
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  level: UserLevel;
  totalXP: number;
  currentStreak: number;
  longestStreak: number;
  createdAt: Date;
  updatedAt: Date;
}

export enum UserLevel {
  A1 = 'A1',
  A2 = 'A2',
  B1 = 'B1',
  B2 = 'B2',
  C1 = 'C1',
  C2 = 'C2',
}

// Lesson types
export interface Lesson {
  id: string;
  title: string;
  description: string;
  level: UserLevel;
  unit: string;
  order: number;
  xpReward: number;
  exercises: Exercise[];
  isCompleted: boolean;
  isPremium: boolean;
}

export enum ExerciseType {
  MULTIPLE_CHOICE = 'MULTIPLE_CHOICE',
  FILL_BLANK = 'FILL_BLANK',
  TRANSLATION = 'TRANSLATION',
  LISTENING = 'LISTENING',
  SPEAKING = 'SPEAKING',
  MATCHING = 'MATCHING',
  ORDERING = 'ORDERING',
}

export interface Exercise {
  id: string;
  type: ExerciseType;
  question: string;
  options?: string[];
  correctAnswer: string | string[];
  audioUrl?: string;
  imageUrl?: string;
  hint?: string;
  explanation?: string;
}

// Progress types
export interface UserProgress {
  userId: string;
  lessonId: string;
  isCompleted: boolean;
  score: number;
  mistakes: number;
  timeSpent: number; // in seconds
  completedAt?: Date;
}

// Achievement types
export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  xpReward: number;
  requirement: AchievementRequirement;
}

export interface AchievementRequirement {
  type: 'streak' | 'lessons' | 'xp' | 'perfect_score';
  value: number;
}

// Daily Goal types
export interface DailyGoal {
  userId: string;
  date: string;
  targetXP: number;
  earnedXP: number;
  isCompleted: boolean;
}

// Leaderboard types
export interface LeaderboardEntry {
  rank: number;
  user: Pick<User, 'id' | 'name' | 'avatar'>;
  xp: number;
  streak: number;
}

// API Response types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}
