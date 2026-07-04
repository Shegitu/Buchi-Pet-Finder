const express = require('express');
const router = express.Router();
const reportController = require('../controllers/reportController');

router.post('/generate_report', reportController.generate);

module.exports = router;
