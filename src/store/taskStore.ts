import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Priority = 'Low' | 'Medium' | 'High';
export type FilterType = 'all' | 'active' | 'completed';

export interface Task {
  id: string;
  title: string;
  priority: Priority;
  completed: boolean;
}

interface TaskStore {
  tasks: Task[];
  activeFilter: FilterType;

  // Actions
  addTask: (title: string, priority: Priority) => void;
  toggleDone: (id: string) => void;
  setFilter: (filter: FilterType) => void;
  removeTask: (id: string) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
}

const generateId = (): string => `task_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

export const useTaskStore = create<TaskStore>()(
  persist(
    (set) => ({
      tasks: [],
      activeFilter: 'all',

      addTask: (title: string, priority: Priority) =>
        set((state) => ({
          tasks: [
            ...state.tasks,
            {
              id: generateId(),
              title,
              priority,
              completed: false,
            },
          ],
        })),

      toggleDone: (id: string) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id ? { ...task, completed: !task.completed } : task,
          ),
        })),

      setFilter: (filter: FilterType) =>
        set({
          activeFilter: filter,
        }),

      removeTask: (id: string) =>
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== id),
        })),

      updateTask: (id: string, updates: Partial<Task>) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id ? { ...task, ...updates } : task,
          ),
        })),
    }),
    {
      name: 'task-store',
      version: 1,
      partialize: (state) => ({
        tasks: state.tasks,
        activeFilter: state.activeFilter,
      }),
    },
  ),
);
