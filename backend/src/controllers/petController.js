const petService = require('../services/petService');
const petSearchService = require('../services/petSearchService');
const { AppError } = require('../utils/AppError');

function toArray(value) {
  if (value === undefined || value === null) return [];
  return Array.isArray(value) ? value : [value];
}

async function createPet(req, res, next) {
  try {
    const { type, gender, size, age, goodWithChildren, name, owner } = req.body;
    if (!type || !gender || !size) {
      throw new AppError('type, gender and size are required');
    }
    const result = await petService.createPet(
      { type, gender, size, age, goodWithChildren, name, owner },
      req.files
    );
    res.json({ status: 'success', petId: result.petId });
  } catch (err) {
    next(err);
  }
}

async function getPets(req, res, next) {
  try {
    const body = req.body || {};
    const searchRequest = {
      type: toArray(body.type),
      gender: toArray(body.gender),
      size: toArray(body.size),
      age: toArray(body.age),
      goodWithChildren: typeof body.goodWithChildren === 'boolean' ? body.goodWithChildren : undefined,
      limit: body.limit && Number(body.limit) > 0 ? Number(body.limit) : 10
    };
    const pets = await petSearchService.searchPets(searchRequest);
    res.json({ status: 'success', pets });
  } catch (err) {
    next(err);
  }
}

async function getPetById(req, res, next) {
  try {
    const pet = await petService.getPetById(req.params.id);
    res.json({ status: 'success', data: pet });
  } catch (err) {
    next(err);
  }
}

async function deletePet(req, res, next) {
  try {
    await petService.deletePet(req.params.id);
    res.json({ status: 'success' });
  } catch (err) {
    next(err);
  }
}

async function uploadPhotos(req, res, next) {
  try {
    const pet = await petService.uploadPhotos(req.params.id, req.files);
    res.json({ status: 'success', data: pet });
  } catch (err) {
    next(err);
  }
}

async function filterPets(req, res, next) {
  try {
    const pets = await petService.filterPets(req.query.type);
    res.json({ status: 'success', data: pets });
  } catch (err) {
    next(err);
  }
}

module.exports = { createPet, getPets, getPetById, deletePet, uploadPhotos, filterPets };
