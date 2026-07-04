const express = require('express');
const router = express.Router();

router.use(require('./customerRoutes'));
router.use(require('./petRoutes'));
router.use(require('./adoptionRoutes'));
router.use(require('./reportRoutes'));

module.exports = router;
