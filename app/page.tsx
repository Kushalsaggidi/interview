'use client';

import AddTaskForm from '@/components/AddTaskForm';
import FilterBar from '@/components/FilterBar';
import TaskList from '@/components/TaskList';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-slate-900 dark:to-slate-800 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-2">
            Task Manager
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Stay organized and boost your productivity
          </p>
        </div>

        {/* Main Container */}
        <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6 md:p-8 space-y-6">
          {/* Add Task Form */}
          <div className="border-b border-gray-200 dark:border-slate-700 pb-6">
            <AddTaskForm />
          </div>

          {/* Filter Bar */}
          <div className="pt-2">
            <FilterBar />
          </div>

          {/* Task List */}
          <div className="pt-4">
            <TaskList />
          </div>
        </div>
      </div>
    </div>
  );
}
