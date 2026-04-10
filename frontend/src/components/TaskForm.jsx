import { useState } from 'react';

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) {
      setError('Task title cannot be empty.');
      return;
    }

    setError('');
    setLoading(true);
    try {
      await onAdd(trimmed);
      setTitle('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <form className="task-form" onSubmit={handleSubmit} aria-label="Add task form">
        <input
          id="new-task-input"
          type="text"
          placeholder="What needs to be done?"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (error) setError('');
          }}
          disabled={loading}
          aria-label="New task title"
          autoComplete="off"
        />
        <button
          id="add-task-btn"
          type="submit"
          className="btn-primary"
          disabled={loading}
        >
          {loading ? 'Adding…' : '+ Add Task'}
        </button>
      </form>
      {error && <p className="form-error" role="alert">{error}</p>}
    </>
  );
}
