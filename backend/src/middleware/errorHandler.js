const { AppError } = require('../utils/AppError');

function errorHandler(err, req, res, next) {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      status: 'error',
      message: err.message,
      timestamp: new Date().toISOString()
    });
  }

  console.error(err);
  return res.status(500).json({
    status: 'error',
    message: 'An unexpected error occurred: ' + err.message,
    timestamp: new Date().toISOString()
  });
}

module.exports = errorHandler;
