const db = require('../config/db');
const User = require('../models/User');

const createUser = async (req, res) => {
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
    const userId = await User.create({ name, email, password, address, role });
    res.status(201).json({ id: userId, name, email, role });
  } catch (error) {
    res.status(400).json({ error: 'Email already exists' });
  }
};

const getUsers = async (req, res) => {
  const { name, email, address, role, sortBy, sortOrder } = req.query;
  console.log("1",name)
  console.log("1",email)
  console.log("1",address)
  console.log("1",role)
  console.log("1",sortBy)
  console.log("1",sortOrder)
  let query = 'SELECT id, name, email, address, role FROM users WHERE 1=1';
  const params = [];

  if (name) {
    query += ' AND name LIKE ?';
    params.push(`%${name}%`);
  }
  if (email) {
    query += ' AND email LIKE ?';
    params.push(`%${email}%`);
  }
  // if (address) {
  //   query += ' AND address LIKE ?';
  //   params.push(`%${address}%`);
  // }
  if (role) {
    query += ' AND role = ?';
    params.push(role);
  }

  if (sortBy) {
    query += ` ORDER BY ${sortBy} ${sortOrder || 'ASC'}`;
  }
  console.log(query)
  console.log(params)
  const [users] = await db.query(query, params);
  res.json(users);
};

const updatePassword = async (req, res) => {
  const { newPassword } = req.body;
  if (!/^(?=.*[A-Z])(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,16}$/.test(newPassword)) {
    return res.status(400).json({ error: 'Invalid password format' });
  }

  await User.updatePassword(req.user.id, newPassword);
  res.json({ message: 'Password updated successfully' });
};

module.exports = { createUser, getUsers, updatePassword };
