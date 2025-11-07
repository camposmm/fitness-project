export type Workout = {
  id: string;
  date: string; // YYYY-MM-DD
  type: 'run' | 'lift' | 'cycle' | 'yoga' | 'other';
  minutes: number;
  calories: number;
};

export type Goal = {
  id: string;
  title: string;
  target: number;   // e.g., minutes per week
  progress: number; // 0..target
};

export const workouts: Workout[] = [
  { id: 'w1', date: '2025-11-01', type: 'run',  minutes: 30, calories: 280 },
  { id: 'w2', date: '2025-11-03', type: 'lift', minutes: 45, calories: 220 },
  { id: 'w3', date: '2025-11-05', type: 'yoga', minutes: 25, calories: 90  },
];

export const goals: Goal[] = [
  { id: 'g1', title: 'Weekly Activity (min)', target: 150, progress: 75 },
  { id: 'g2', title: 'Hydration (cups/day)', target: 8, progress: 5 },
];
