const customerService = require('../services/customerService');
const { AppError } = require('../utils/AppError');

async function addCustomer(req, res, next) {
  try {
    const { name, phone, email } = req.body;
    if (!name || !phone) {
      throw new AppError('name and phone are required');
    }
    const result = await customerService.addCustomer(name, phone, email);
    res.json({ status: 'success', customerId: result.customerId });
  } catch (err) {
    next(err);
  }
}

async function getAllCustomers(req, res, next) {
  try {
    const customers = await customerService.getAllCustomers();
    res.json({ status: 'success', data: customers });
  } catch (err) {
    next(err);
  }
}

async function getCustomerById(req, res, next) {
  try {
    const customer = await customerService.getCustomerById(req.params.id);
    res.json({ status: 'success', data: customer });
  } catch (err) {
    next(err);
  }
}

async function deleteCustomer(req, res, next) {
  try {
    await customerService.deleteCustomer(req.params.id);
    res.json({ status: 'success' });
  } catch (err) {
    next(err);
  }
}

module.exports = { addCustomer, getAllCustomers, getCustomerById, deleteCustomer };
