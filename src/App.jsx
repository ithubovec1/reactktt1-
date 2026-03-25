import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { TaskProvider, useTaskContext } from './context/TaskContext';
import { TaskForm } from './components/TaskForm';
import { TaskList } from './components/TaskList';

// Компонент навигации
const Navbar = () => (
  <nav className="bg-white shadow p-4 mb-4">
    <div className="max-w-2xl mx-auto flex justify-between items-center">
      <Link to="/" className="font-bold text-blue-600 text-xl">TaskOrbit</Link>
      <Link to="/about" className="text-gray-600 hover:text-blue-500 transition-colors">
        О проекте
      </Link>
    </div>
  </nav>
);

// Главная страница
const HomePage = () => {
  const { tasks, loading, error, addTask, toggleTask, deleteTask } = useTaskContext();

  if (loading) {
    return <div className="text-center mt-10 text-gray-500">Загрузка...</div>;
  }

  if (error) {
    return <div className="text-center mt-10 text-red-500">{error}</div>;
  }

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6 text-center text-blue-600">
        TaskOrbit
      </h1>
      <TaskForm onAdd={addTask} />
      <TaskList tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} />
    </div>
  );
};

// Страница "О проекте"
const AboutPage = () => (
  <div className="max-w-2xl mx-auto p-4">
    <h2 className="text-2xl font-bold mb-4 text-gray-800">О проекте</h2>
    <div className="bg-white rounded-lg shadow p-6">
      <p className="text-gray-600 mb-4">
        TaskOrbit — это SPA-приложение для управления списком задач.
      </p>
      <h3 className="text-lg font-semibold mb-2 text-gray-700">Технологии:</h3>
      <ul className="list-disc list-inside text-gray-600 space-y-1">
        <li>React 18 + Vite</li>
        <li>React Router v6</li>
        <li>Context API</li>
        <li>Tailwind CSS</li>
        <li>Framer Motion</li>
        <li>JSON Server</li>
      </ul>
    </div>
  </div>
);

// Основной компонент
function App() {
  return (
    <TaskProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </div>
      </BrowserRouter>
    </TaskProvider>
  );
}

export default App;