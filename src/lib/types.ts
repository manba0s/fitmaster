import { EXERCISE_INTENSITIES, EXERCISE_TYPES, GOAL_UNITS } from "./constants";

export type Workout = {
  id: string;
  date: string;
  type: typeof EXERCISE_TYPES[number];
  duration: number; // in minutes
  intensity: typeof EXERCISE_INTENSITIES[number];
  calories: number; 
};

export type Goal = {
  id: string;
  name: string;
  target: number;
  current: number;
  unit: typeof GOAL_UNITS[number];
};
