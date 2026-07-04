const express = require('express');
const router = express.Router();
const customerController = require('../controllers/customerController');

router.post('/add_customer', customerController.addCustomer);
router.get('/customers', customerController.getAllCustomers);
router.get('/customers/:id', customerController.getCustomerById);
router.delete('/customers/:id', customerController.deleteCustomer);

module.exports = router;
