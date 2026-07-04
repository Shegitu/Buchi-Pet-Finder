const adoptionService = require('../services/adoptionService');
const { AppError } = require('../utils/AppError');

async function adopt(req, res, next) {
  try {
    const { customerId, petId } = req.body;
    if (!customerId || !petId) {
      throw new AppError('customerId and petId are required');
    }
    const result = await adoptionService.createAdoption(petId, customerId);
    res.json({ status: 'success', adoptionId: result.adoptionId });
  } catch (err) {
    next(err);
  }
}

async function getAdoptionRequests(req, res, next) {
  try {
    const { from_date, to_date } = req.query;
    if (!from_date || !to_date) {
      throw new AppError('from_date and to_date are required');
    }
    const data = await adoptionService.getRequestsByDateRange(from_date, to_date);
    res.json({ status: 'success', data });
  } catch (err) {
    next(err);
  }
}

async function getAllAdoptions(req, res, next) {
  try {
    const data = await adoptionService.getAllAdoptions();
    res.json({ status: 'success', data });
  } catch (err) {
    next(err);
  }
}

async function updateStatus(req, res, next) {
  try {
    const data = await adoptionService.updateAdoptionStatus(req.params.id, req.body.status);
    res.json({ status: 'success', data });
  } catch (err) {
    next(err);
  }
}

async function deleteAdoption(req, res, next) {
  try {
    await adoptionService.deleteAdoption(req.params.id);
    res.json({ status: 'success' });
  } catch (err) {
    next(err);
  }
}

module.exports = { adopt, getAdoptionRequests, getAllAdoptions, updateStatus, deleteAdoption };
