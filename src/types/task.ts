export type Priority = 'high' | 'medium' | 'low' | null;

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  completed: boolean;
}
