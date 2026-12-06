const mongoose = require('mongoose');
const AppError = require('./AppError');

function notFoundHandler(req, _res, next) {
  next(new AppError(`Route not found: ${req.method} ${req.originalUrl}`, 404));
}

function errorHandler(err, _req, res, _next) {
  let statusCode = err.statusCode || err.status || 500;
  let message = err.type === 'entity.parse.failed' ? 'Malformed JSON request body.' : (err.message || 'Internal server error.');
  let details = err.details;

  if (err instanceof mongoose.Error.ValidationError) {
    statusCode = 400;
    message = 'Database validation failed.';
    details = Object.values(err.errors).map((item) => ({ field: item.path, message: item.message }));
  } else if (err instanceof mongoose.Error.CastError) {
    statusCode = 400;
    message = `Invalid value for ${err.path}.`;
  } else if (err && err.code === 11000) {
    statusCode = 409;
    const field = Object.keys(err.keyValue || {})[0] || 'field';
    message = `A student with this ${field} already exists.`;
    details = err.keyValue;
  }

  if (statusCode >= 500 && process.env.NODE_ENV !== 'production') {
    console.error(err);
  }

  const response = { success: false, message };
  if (details) response.details = details;
  if (process.env.NODE_ENV !== 'production' && statusCode >= 500) response.stack = err.stack;
  res.status(statusCode).json(response);
}

module.exports = { notFoundHandler, errorHandler };
