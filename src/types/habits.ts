export interface Habit {
  id: string;
  title: string;
  createdAt: string;
  completions: string[];
  description?: string;
  color?: string;
}
