'use client';

import { useTaskStore, FilterType } from '@/store/taskStore';

export default function FilterBar() {
  const activeFilter = useTaskStore((state) => state.activeFilter);
  const setFilter = useTaskStore((state) => state.setFilter);

  const filters: { label: string; value: FilterType }[] = [
    { label: 'All', value: 'all' },
    { label: 'Pending', value: 'active' },
    { label: 'Done', value: 'completed' },
  ];

  return (
    <div className="flex gap-2 mb-6">
      {filters.map((filter) => (
        <button
          key={filter.value}
          onClick={() => setFilter(filter.value)}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            activeFilter === filter.value
              ? 'bg-blue-500 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}
