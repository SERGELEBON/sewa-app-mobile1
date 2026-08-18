export const XP_REWARDS = {
  LESSON_COMPLETE: 10,
  PERFECT_LESSON: 20,
  DAILY_GOAL: 5,
  STREAK_MILESTONE: 50,
  ACHIEVEMENT: 100,
} as const;

export const STREAK_MILESTONES = [7, 14, 30, 60, 90, 180, 365] as const;

export const DAILY_GOAL_OPTIONS = [10, 20, 30, 50] as const;

export const LESSON_PASS_THRESHOLD = 0.7; // 70% correct answers

export const MAX_MISTAKES_PER_LESSON = 3;

export const LEVEL_ORDER = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const;

export const COLORS = {
  primary: '#58CC02',
  secondary: '#FF9600',
  error: '#FF4B4B',
  success: '#58CC02',
  warning: '#FFB800',
  background: '#FFFFFF',
  text: '#4B4B4B',
  textSecondary: '#777777',
  border: '#E5E5E5',
} as const;

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/api/auth/login',
    REGISTER: '/api/auth/register',
    LOGOUT: '/api/auth/logout',
    ME: '/api/auth/me',
  },
  LESSONS: {
    LIST: '/api/lessons',
    GET: (id: string) => `/api/lessons/${id}`,
    COMPLETE: (id: string) => `/api/lessons/${id}/complete`,
  },
  PROGRESS: {
    GET: '/api/progress',
    UPDATE: '/api/progress',
  },
  LEADERBOARD: {
    GET: '/api/leaderboard',
  },
  ACHIEVEMENTS: {
    LIST: '/api/achievements',
    GET: (id: string) => `/api/achievements/${id}`,
  },
  AI: {
    CHECK_PRONUNCIATION: '/api/ai/pronunciation',
    GET_HINT: '/api/ai/hint',
    EXPLAIN: '/api/ai/explain',
  },
} as const;
