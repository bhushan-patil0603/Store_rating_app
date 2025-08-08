const pool = require('../config/db');

class Rating {
  static async create({ userId, storeId, rating }) {
    const [result] = await pool.query(
      'INSERT INTO ratings (user_id, store_id, rating) VALUES (?, ?, ?)',
      [userId, storeId, rating]
    );
    return result.insertId;
  }

  static async update({ userId, storeId, rating }) {
    await pool.query(
      'UPDATE ratings SET rating = ? WHERE user_id = ? AND store_id = ?',
      [rating, userId, storeId]
    );
  }

  static async findByUserAndStore(userId, storeId) {
    const [rows] = await pool.query(
      'SELECT * FROM ratings WHERE user_id = ? AND store_id = ?',
      [userId, storeId]
    );
    return rows[0];
  }

  static async getByStoreId(storeId) {
    const [rows] = await pool.query(`
      SELECT r.*, u.name as user_name
      FROM ratings r
      JOIN users u ON r.user_id = u.id
      WHERE r.store_id = ?
    `, [storeId]);
    return rows;
  }

  static async getAllData(storeId) {
    const [data] = await pool.query(`
      SELECT * FROM ratings`, [storeId]);
    return data;
  }
}

module.exports = Rating;