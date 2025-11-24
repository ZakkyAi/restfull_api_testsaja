const db = require('../db');

const getProjectsByUser = (req, res) => {
  const userId = req.params.userId;
  
  db.all('SELECT * FROM projects WHERE user_id = ? ORDER BY created_at DESC',
    [userId], (err, projects) => {
      if (err) {
        return res.status(500).json({ message: err.message });
      }
      res.status(200).json(projects);
    });
};

const createProject = (req, res) => {
  const { user_id, name, description, color } = req.body;
  
  if (!user_id || !name) {
    return res.status(400).json({ message: 'User ID and project name required' });
  }

  db.run('INSERT INTO projects (user_id, name, description, color) VALUES (?, ?, ?, ?)',
    [user_id, name, description, color || '#667eea'], function(err) {
      if (err) {
        return res.status(500).json({ message: err.message });
      }
      res.status(201).json({ 
        id: this.lastID, 
        user_id, 
        name, 
        description, 
        color: color || '#667eea' 
      });
    });
};

const updateProject = (req, res) => {
  const { name, description, color } = req.body;
  
  db.run('UPDATE projects SET name = ?, description = ?, color = ? WHERE id = ?',
    [name, description, color, req.params.id], function(err) {
      if (err) {
        return res.status(500).json({ message: err.message });
      }
      if (this.changes === 0) {
        return res.status(404).json({ message: 'Project not found' });
      }
      res.status(200).json({ message: 'Project updated' });
    });
};

const deleteProject = (req, res) => {
  db.run('DELETE FROM projects WHERE id = ?', [req.params.id], function(err) {
    if (err) {
      return res.status(500).json({ message: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ message: 'Project not found' });
    }
    res.status(200).json({ message: 'Project deleted' });
  });
};

module.exports = {
  getProjectsByUser,
  createProject,
  updateProject,
  deleteProject
};
