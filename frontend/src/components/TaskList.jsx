import TaskItem from './TaskItem';

export default function TaskList({ tasks, loading, error, onToggle, onDelete, onEdit }) {
  if (loading) {
    return (
      <div className="state-loading" aria-live="polite">
        <div className="spinner" aria-hidden="true" />
        Loading tasks…
      </div>
    );
  }

  if (error) {
    return (
      <div className="state-error" role="alert">
        ⚠️ {error}
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="state-empty" aria-live="polite">
        No tasks here. Add one above!
      </div>
    );
  }

  return (
    <ul className="task-list" aria-label="Task list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}
