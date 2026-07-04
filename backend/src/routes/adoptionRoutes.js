const express = require('express');
const router = express.Router();
const adoptionController = require('../controllers/adoptionController');

router.post('/adopt', adoptionController.adopt);
router.get('/get_adoption_requests', adoptionController.getAdoptionRequests);
router.get('/adoptions', adoptionController.getAllAdoptions);
router.patch('/adoptions/:id/status', adoptionController.updateStatus);
router.delete('/adoptions/:id', adoptionController.deleteAdoption);

module.exports = router;
