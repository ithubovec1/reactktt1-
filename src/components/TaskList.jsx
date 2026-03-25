import { useMemo } from 'react';
import { AnimatePresence } from 'framer-motion';
import { TaskItem } from './TaskItem';

export const TaskList = ({ tasks, onToggle, onDelete }) => {
  const activeTasks = useMemo(() => {
    return tasks.filter((t) => !t.completed);
  }, [tasks]);

  const completedTasks = useMemo(() => {
    return tasks.filter((t) => t.completed);
  }, [tasks]);

  if (tasks.length === 0) return <p className="text-center text-gray-500">Список пуст</p>;

  return (
    <div>
      <h3 className="text-lg font-bold mb-2 text-gray-700">Активные</h3>
      <ul className="mb-6">
        <AnimatePresence>
          {activeTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={onToggle}
              onDelete={onDelete}
            />
          ))}
        </AnimatePresence>
      </ul>

      {completedTasks.length > 0 && (
        <>
          <h3 className="text-lg font-bold mb-2 text-gray-700">Завершенные</h3>
          <ul>
            <AnimatePresence>
              {completedTasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onToggle={onToggle}
                  onDelete={onDelete}
                />
              ))}
            </AnimatePresence>
          </ul>
        </>
      )}
    </div>
  );
};