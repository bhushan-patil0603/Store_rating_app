const pool = require('../config/db');

class Store {
  static async create({ name, email, address, ownerId }) {
    const [result] = await pool.query(
      'INSERT INTO stores (name, email, address, owner_id) VALUES (?, ?, ?, ?)',
      [name, email, address, ownerId]
    );
    return result.insertId;
  }

  static async getAll() {
    const [rows] = await pool.query(`
      SELECT s.*, AVG(r.rating) as average_rating
      FROM stores s
      LEFT JOIN ratings r ON s.id = r.store_id
      GROUP BY s.id
    `);
    return rows;
  }

  static async findById(id) {
    const [rows] = await pool.query(`
      SELECT s.*, AVG(r.rating) as average_rating
      FROM stores s
      LEFT JOIN ratings r ON s.id = r.store_id
      WHERE s.id = ?
      GROUP BY s.id
    `, [id]);
    return rows[0];
  }

  static async findByOwnerId(ownerId) {
    const [rows] = await pool.query(`
      SELECT s.*, AVG(r.rating) as average_rating
      FROM stores s
      LEFT JOIN ratings r ON s.id = r.store_id
      WHERE s.owner_id = ?
      GROUP BY s.id
    `, [ownerId]);
    return rows;
  }
}

module.exports = Store;