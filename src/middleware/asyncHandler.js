// Express 5 forwards rejected async route-handler promises to the error middleware.
// This helper keeps route/controller declarations consistent across Express versions.
const asyncHandler = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

module.exports = asyncHandler;
