const { v4: uuidv4 } = require('uuid');

// In-memory store — persisted across requests within the same process instance
const tasks = [];

/**
 * GET /tasks
 * Returns all tasks, optionally filtered by ?status=completed|incomplete
 */
function getAllTasks(req, res) {
  const { status } = req.query;

  let result = tasks;

  if (status === 'completed') {
    result = tasks.filter((t) => t.completed === true);
  } else if (status === 'incomplete') {
    result = tasks.filter((t) => t.completed === false);
  }

  res.json(result);
}

/**
 * POST /tasks
 * Creates a new task. Requires { title } in request body.
 */
function createTask(req, res) {
  const { title } = req.body;

  if (!title || typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ error: 'Title is required and must be a non-empty string.' });
  }

  const newTask = {
    id: uuidv4(),
    title: title.trim(),
    completed: false,
    createdAt: new Date().toISOString(),
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
}

/**
 * PATCH /tasks/:id
 * Updates a task's completed status and/or title.
 * Body may contain: { completed?: boolean, title?: string }
 */
function updateTask(req, res) {
  const { id } = req.params;
  const { completed, title } = req.body;

  const task = tasks.find((t) => t.id === id);
  if (!task) {
    return res.status(404).json({ error: `Task with id "${id}" not found.` });
  }

  if (completed !== undefined) {
    if (typeof completed !== 'boolean') {
      return res.status(400).json({ error: '"completed" must be a boolean.' });
    }
    task.completed = completed;
  }

  if (title !== undefined) {
    if (typeof title !== 'string' || title.trim() === '') {
      return res.status(400).json({ error: '"title" must be a non-empty string.' });
    }
    task.title = title.trim();
  }

  res.json(task);
}

/**
 * DELETE /tasks/:id
 * Removes a task by id.
 */
function deleteTask(req, res) {
  const { id } = req.params;
  const index = tasks.findIndex((t) => t.id === id);

  if (index === -1) {
    return res.status(404).json({ error: `Task with id "${id}" not found.` });
  }

  tasks.splice(index, 1);
  res.status(204).send();
}

module.exports = { getAllTasks, createTask, updateTask, deleteTask };
