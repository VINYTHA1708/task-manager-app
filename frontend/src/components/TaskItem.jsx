import { useState } from 'react';

function formatDate(isoString) {
  return new Date(isoString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(task.title);
  const [busy, setBusy] = useState(false);

  async function handleToggle() {
    setBusy(true);
    try {
      await onToggle(task.id, !task.completed);
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete() {
    setBusy(true);
    try {
      await onDelete(task.id);
    } finally {
      setBusy(false);
    }
  }

  async function handleEditSave() {
    const trimmed = editValue.trim();
    if (!trimmed || trimmed === task.title) {
      setEditing(false);
      setEditValue(task.title);
      return;
    }
    setBusy(true);
    try {
      await onEdit(task.id, trimmed);
      setEditing(false);
    } catch {
      // revert on failure
      setEditValue(task.title);
      setEditing(false);
    } finally {
      setBusy(false);
    }
  }

  function handleEditKeyDown(e) {
    if (e.key === 'Enter') handleEditSave();
    if (e.key === 'Escape') {
      setEditValue(task.title);
      setEditing(false);
    }
  }

  return (
    <li
      className={`task-item${task.completed ? ' completed' : ''}`}
      aria-label={`Task: ${task.title}`}
    >
      <input
        id={`check-${task.id}`}
        type="checkbox"
        className="task-checkbox"
        checked={task.completed}
        onChange={handleToggle}
        disabled={busy}
        aria-label={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
      />

      <div className="task-body">
        {editing ? (
          <input
            className="edit-input"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onBlur={handleEditSave}
            onKeyDown={handleEditKeyDown}
            autoFocus
            aria-label="Edit task title"
          />
        ) : (
          <p className="task-title">{task.title}</p>
        )}
        <p className="task-date">Added {formatDate(task.createdAt)}</p>
      </div>

      <div className="task-actions">
        <button
          id={`edit-${task.id}`}
          className="btn-icon"
          title={editing ? 'Save' : 'Edit task'}
          onClick={() => {
            if (editing) handleEditSave();
            else setEditing(true);
          }}
          disabled={busy}
          aria-label="Edit task"
        >
          {editing ? '✓' : '✏️'}
        </button>
        <button
          id={`delete-${task.id}`}
          className="btn-icon danger"
          title="Delete task"
          onClick={handleDelete}
          disabled={busy}
          aria-label="Delete task"
        >
          🗑️
        </button>
      </div>
    </li>
  );
}
