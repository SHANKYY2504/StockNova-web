const express = require('express');
const router = express.Router();
const participantController = require('../controllers/participantController');
router.post('/register', participantController.registerParticipant);
router.post('/payment/webhook', participantController.updatePaymentStatus);
module.exports = router;
