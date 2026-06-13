'use client';

import { useTaskStore } from '@/store/taskStore';
import TaskItem from './TaskItem';

export default function TaskList() {
  const tasks = useTaskStore((state) => state.tasks);
  const activeFilter = useTaskStore((state) => state.activeFilter);

  // Filter tasks based on activeFilter
  const filteredTasks = tasks.filter((task) => {
    if (activeFilter === 'all') {
      return true;
    }
    if (activeFilter === 'active') {
      return !task.completed;
    }
    if (activeFilter === 'completed') {
      return task.completed;
    }
    return true;
  });

  return (
    <div className="space-y-4">
      {filteredTasks.length === 0 ? (
        <div className="flex items-center justify-center p-12 bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg">
          <p className="text-lg text-gray-500 font-medium">No tasks found</p>
        </div>
      ) : (
        <ul className="space-y-3">
          {filteredTasks.map((task) => (
            <li key={task.id}>
              <TaskItem task={task} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
