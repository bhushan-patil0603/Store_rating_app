const Store = require('../models/Store');

const createStore = async (req, res) => {
  const { name, email, address } = req.body;

  // Validation
  if (name.length < 20 || name.length > 60) {
    return res.status(400).json({ error: 'Name must be between 20 and 60 characters' });
  }
  if (address.length > 400) {
    return res.status(400).json({ error: 'Address must not exceed 400 characters' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Invalid email format' });
  }

  try {
    const storeId = await Store.create({ name, email, address, ownerId: req.user.id });
    res.status(201).json({ id: storeId, name, email, address });
  } catch (error) {
    res.status(400).json({ error: 'Email already exists' });
  }
};

const getStores = async (req, res) => {
  const { name, address, sortBy, sortOrder } = req.query;
  let query = `
    SELECT s.*, AVG(r.rating) as average_rating
    FROM stores s
    LEFT JOIN ratings r ON s.id = r.store_id
    WHERE 1=1
  `;
  const params = [];

  if (name) {
    query += ' AND s.name LIKE ?';
    params.push(`%${name}%`);
  }
  if (address) {
    query += ' AND s.address LIKE ?';
    params.push(`%${address}%`);
  }

  query += ' GROUP BY s.id';
  if (sortBy) {
    query += ` ORDER BY ${sortBy} ${sortOrder || 'ASC'}`;
  }

  const [stores] = await pool.query(query, params);
  res.json(stores);
};

module.exports = { createStore, getStores };
