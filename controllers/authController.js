const db = require('../db');

const register = (req, res) => {
  const { username, email, password } = req.body;
  
  if (!username || !email || !password) {
    return res.status(400).json({ message: 'All fields required' });
  }

  db.run('INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
    [username, email, password], function(err) {
      if (err) {
        return res.status(400).json({ message: 'User already exists' });
      }
      res.status(201).json({ id: this.lastID, username, email });
    });
};

const login = (req, res) => {
  const { username, password } = req.body;
  
  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password required' });
  }

  db.get('SELECT * FROM users WHERE username = ? AND password = ?',
    [username, password], (err, user) => {
      if (err || !user) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }
      res.status(200).json({ id: user.id, username: user.username, email: user.email });
    });
};

module.exports = { register, login };
