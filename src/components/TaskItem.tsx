'use client';

import { Task, useTaskStore } from '@/store/taskStore';

interface TaskItemProps {
  task: Task;
}

export default function TaskItem({ task }: TaskItemProps) {
  const toggleDone = useTaskStore((state) => state.toggleDone);

  const priorityColor = {
    Low: 'bg-blue-100 text-blue-800',
    Medium: 'bg-yellow-100 text-yellow-800',
    High: 'bg-red-100 text-red-800',
  }[task.priority];

  const statusColor = task.completed
    ? 'bg-green-100 text-green-800'
    : 'bg-gray-100 text-gray-800';

  const statusText = task.completed ? 'Done' : 'Pending';

  return (
    <div className="flex items-center justify-between gap-4 p-4 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
      <div className="flex-1 min-w-0">
        <h3
          className={`text-lg font-semibold text-gray-900 truncate ${
            task.completed ? 'line-through text-gray-500' : ''
          }`}
        >
          {task.title}
        </h3>
        <div className="flex gap-2 mt-2">
          <span className={`px-3 py-1 text-sm font-medium rounded-full ${priorityColor}`}>
            {task.priority}
          </span>
          <span className={`px-3 py-1 text-sm font-medium rounded-full ${statusColor}`}>
            {statusText}
          </span>
        </div>
      </div>

      <button
        onClick={() => toggleDone(task.id)}
        className={`px-4 py-2 font-semibold rounded-lg transition-colors whitespace-nowrap ${
          task.completed
            ? 'bg-green-500 hover:bg-green-600 text-white'
            : 'bg-blue-500 hover:bg-blue-600 text-white'
        }`}
      >
        {task.completed ? 'Undo' : 'Complete'}
      </button>
    </div>
  );
}
