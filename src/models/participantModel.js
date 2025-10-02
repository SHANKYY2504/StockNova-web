const pool = require('../config/db');
module.exports = {
  create: (data) => pool.query(
    'INSERT INTO participants (session_id, name, email, phone, payment_id, payment_status) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *', data),
  updatePaymentStatus: (id, status) => pool.query('UPDATE participants SET payment_status = $1 WHERE id = $2', [status, id]),
  getParticipantsBySession: (sessionId) => pool.query('SELECT * FROM participants WHERE session_id = $1', [sessionId])
};
