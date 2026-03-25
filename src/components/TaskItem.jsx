import { motion } from 'framer-motion';
import { memo } from 'react';

export const TaskItem = memo(({ task, onToggle, onDelete }) => {
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -100 }}
      className={`flex items-center justify-between rounded bg-white p-3 shadow-sm mb-2 ${
        task.completed ? 'opacity-60' : ''
      }`}
    >
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id, task.completed)}
          className="h-5 w-5 cursor-pointer"
        />
        <span className={task.completed ? 'line-through text-gray-500' : ''}>
          {task.title}
        </span>
        <span className="text-xs rounded px-2 py-1 bg-gray-100 text-gray-600">
          {task.category}
        </span>
      </div>
      <button
        onClick={() => onDelete(task.id)}
        className="text-red-500 hover:text-red-700 font-bold"
      >
        ×
      </button>
    </motion.li>
  );
});