const db = require('../db');

const getTasksByProject = (req, res) => {
  const projectId = req.params.projectId;
  
  db.all('SELECT * FROM tasks WHERE project_id = ? ORDER BY created_at DESC',
    [projectId], (err, tasks) => {
      if (err) {
        return res.status(500).json({ message: err.message });
      }
      res.status(200).json(tasks);
    });
};

const createTask = (req, res) => {
  const { project_id, title, description, status, priority, due_date } = req.body;
  
  if (!project_id || !title) {
    return res.status(400).json({ message: 'Project ID and title required' });
  }

  db.run('INSERT INTO tasks (project_id, title, description, status, priority, due_date) VALUES (?, ?, ?, ?, ?, ?)',
    [project_id, title, description, status || 'todo', priority || 'medium', due_date], function(err) {
      if (err) {
        return res.status(500).json({ message: err.message });
      }
      res.status(201).json({ 
        id: this.lastID, 
        project_id, 
        title, 
        description,
        status: status || 'todo',
        priority: priority || 'medium',
        due_date
      });
    });
};

const updateTask = (req, res) => {
  const { title, description, status, priority, due_date } = req.body;
  
  db.run('UPDATE tasks SET title = ?, description = ?, status = ?, priority = ?, due_date = ? WHERE id = ?',
    [title, description, status, priority, due_date, req.params.id], function(err) {
      if (err) {
        return res.status(500).json({ message: err.message });
      }
      if (this.changes === 0) {
        return res.status(404).json({ message: 'Task not found' });
      }
      res.status(200).json({ message: 'Task updated' });
    });
};

const deleteTask = (req, res) => {
  db.run('DELETE FROM tasks WHERE id = ?', [req.params.id], function(err) {
    if (err) {
      return res.status(500).json({ message: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ message: 'Task not found' });
    }
    res.status(200).json({ message: 'Task deleted' });
  });
};

module.exports = {
  getTasksByProject,
  createTask,
  updateTask,
  deleteTask
};
