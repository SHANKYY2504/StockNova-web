const express = require('express');
const router = express.Router();
const sessionController = require('../controllers/sessionController');
router.get('/', sessionController.getSessions);
router.get('/:id', sessionController.getSessionDetail);
module.exports = router;
