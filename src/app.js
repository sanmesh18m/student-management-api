const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const mongoose = require('mongoose');
const studentRoutes = require('./routes/studentRoutes');
const AppError = require('./middleware/AppError');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');

const app = express();

app.disable('x-powered-by');
app.use(helmet());

const configuredOrigins = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(',').map((origin) => origin.trim()).filter(Boolean)
  : null;
app.use(cors({
  origin(origin, callback) {
    if (!origin || !configuredOrigins || configuredOrigins.includes(origin)) return callback(null, true);
    return callback(new AppError('This origin is not allowed by the CORS policy.', 403));
  },
}));

app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: false, limit: '10kb' }));
if (process.env.NODE_ENV !== 'test') app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));

app.use('/api', rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 300,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { success: false, message: 'Too many requests. Please try again later.' },
}));

app.get('/', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'Student Management REST API is running.',
    version: '1.0.0',
    endpoints: {
      health: '/health',
      students: '/api/students',
    },
    documentation: 'See README.md for endpoint details and Postman instructions.',
  });
});

app.get('/health', (_req, res) => {
  const databaseConnected = mongoose.connection.readyState === 1;
  res.status(databaseConnected ? 200 : 503).json({
    success: databaseConnected,
    status: databaseConnected ? 'healthy' : 'database_disconnected',
    database: databaseConnected ? 'connected' : 'disconnected',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/students', studentRoutes);
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
