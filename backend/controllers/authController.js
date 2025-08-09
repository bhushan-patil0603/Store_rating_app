const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const login = async (req, res) => {
  const { email, password } = req.body;
  
  const user = await User.findByEmail(email);
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const token = jwt.sign({ id: user.id, role: user.role, name:user.name }, process.env.JWT_SECRET, {
    expiresIn: '1d',
  });
  
  res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
};

const signup = async (req, res) => {
  const { name, email, password, address, role } = req.body;
  
  // Validation
  if (name.length < 5 || name.length > 60) {
    return res.status(400).json({ error: 'Name must be between 5 and 60 characters' });
  }
  if (address.length > 400) {
    return res.status(400).json({ error: 'Address must not exceed 400 characters' });
  }
  if (!/^(?=.*[A-Z])(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,16}$/.test(password)) {
    return res.status(400).json({ error: 'Password must be 8-16 characters with at least one uppercase letter and one special character' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Invalid email format' });
  }

  try {
    const id = await User.create({ name, email, password, address, role });
    const token = jwt.sign({ id, role, name }, process.env.JWT_SECRET, {
      expiresIn: '1d',
    });
    res.status(201).json({ token, user: { id: id, name, email, role } });
  } catch (error) {
    res.status(400).json({ error: 'Email already exists' });
  }
};

module.exports = { login, signup };
