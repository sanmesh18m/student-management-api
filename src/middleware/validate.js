const { validationResult } = require('express-validator');
const AppError = require('./AppError');

function validateRequest(req, _res, next) {
  const result = validationResult(req);
  if (!result.isEmpty()) {
    return next(new AppError('Request validation failed.', 400, result.array().map(({ path, msg, location }) => ({ field: path, message: msg, location }))));
  }
  next();
}

module.exports = validateRequest;
