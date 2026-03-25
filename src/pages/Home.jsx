import { useTaskContext } from '../context/TaskContext';
import { TaskForm } from '../components/TaskForm';
import { TaskList } from '../components/TaskList';

export const Home = () => {
  const { tasks, loading, error, addTask, toggleTask, deleteTask } = useTaskContext();

  if (loading) return <div className="text-center mt-10">Загрузка...</div>;
  if (error) return <div className="text-center text-red-500 mt-10">{error}</div>;

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6 text-center text-blue-600">TaskOrbit</h1>
      <TaskForm onAdd={addTask} />
      <TaskList tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} />
    </div>
  );
};