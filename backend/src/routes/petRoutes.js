const express = require('express');
const router = express.Router();
const petController = require('../controllers/petController');
const upload = require('../middleware/upload');

router.post('/create_pet', upload.array('photos'), petController.createPet);
router.post('/get_pets', petController.getPets);
router.get('/pets/filter', petController.filterPets);
router.get('/pets/:id', petController.getPetById);
router.delete('/pets/:id', petController.deletePet);
router.post('/pets/:id/photos', upload.array('photos'), petController.uploadPhotos);

module.exports = router;
