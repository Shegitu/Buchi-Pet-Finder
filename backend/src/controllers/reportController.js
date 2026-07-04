const reportService = require('../services/reportService');
const { AppError } = require('../utils/AppError');

async function generate(req, res, next) {
  try {
    const { fromDate, toDate } = req.body;
    if (!fromDate || !toDate) {
      throw new AppError('fromDate and toDate are required');
    }
    const data = await reportService.generateReport(fromDate, toDate);
    res.json({ status: 'success', data });
  } catch (err) {
    next(err);
  }
}

module.exports = { generate };
