import { useState, useEffect, useCallback } from 'react';
import { fetchTasks, createTask, updateTask, deleteTask } from './services/api';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import FilterBar from './components/FilterBar';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [globalError, setGlobalError] = useState('');

  // Load tasks whenever the filter changes
  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchTasks(filter);
      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  async function handleAdd(title) {
    const newTask = await createTask(title);
    // Optimistically prepend; reload to respect current filter
    if (filter === '' || filter === 'incomplete') {
      setTasks((prev) => [newTask, ...prev]);
    }
  }

  async function handleToggle(id, completed) {
    setGlobalError('');
    try {
      const updated = await updateTask(id, { completed });
      setTasks((prev) =>
        prev.map((t) => (t.id === id ? updated : t))
      );
      // If filtering, remove task from list if it no longer matches
      if (filter === 'completed' && !completed) {
        setTasks((prev) => prev.filter((t) => t.id !== id));
      }
      if (filter === 'incomplete' && completed) {
        setTasks((prev) => prev.filter((t) => t.id !== id));
      }
    } catch (err) {
      setGlobalError(err.message);
    }
  }

  async function handleDelete(id) {
    setGlobalError('');
    try {
      await deleteTask(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setGlobalError(err.message);
    }
  }

  async function handleEdit(id, title) {
    setGlobalError('');
    const updated = await updateTask(id, { title });
    setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
  }

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="app-wrapper">
      <header className="app-header">
        <h1>Task Manager</h1>
        <p>Stay organised. One task at a time.</p>
      </header>

      <TaskForm onAdd={handleAdd} />

      {globalError && (
        <div className="error-banner" role="alert">
          ⚠️ {globalError}
        </div>
      )}

      <FilterBar current={filter} onChange={(f) => setFilter(f)} />

      {!loading && !error && tasks.length > 0 && (
        <p className="task-stats">
          <span>{completedCount}</span> of <span>{tasks.length}</span> task
          {tasks.length !== 1 ? 's' : ''} completed
        </p>
      )}

      <TaskList
        tasks={tasks}
        loading={loading}
        error={error}
        onToggle={handleToggle}
        onDelete={handleDelete}
        onEdit={handleEdit}
      />
    </div>
  );
}
