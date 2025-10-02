const pool = require('../config/db');
module.exports = {
  getAll: () => pool.query('SELECT * FROM sessions ORDER BY session_date'),
  getById: (id) => pool.query('SELECT * FROM sessions WHERE id = $1', [id]),
  create: (data) => pool.query(
    'INSERT INTO sessions (topic, agenda, trainer_name, registration_number, session_date, session_time, price) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *', data)
};
