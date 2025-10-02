const partModel = require('../models/participantModel');

exports.registerParticipant = async (req, res) => {
  try {
    const { session_id, name, email, phone } = req.body;
    const { rows } = await partModel.create([session_id, name, email, phone, null, "pending"]);
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updatePaymentStatus = async (req, res) => {
  try {
    const { participantId, status } = req.body;
    await partModel.updatePaymentStatus(participantId, status);
    res.sendStatus(200);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
