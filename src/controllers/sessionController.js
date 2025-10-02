const sessionModel = require('../models/sessionModel');

exports.getSessions = async (req, res) => {
  try {
    const { rows } = await sessionModel.getAll();
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getSessionDetail = async (req, res) => {
  try {
    const { id } = req.params;
    const { rows } = await sessionModel.getById(id);
    if (!rows.length) return res.status(404).json({ message: "Not found" });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
