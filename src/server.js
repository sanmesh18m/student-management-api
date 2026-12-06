require('dotenv').config();
const http = require('node:http');
const mongoose = require('mongoose');
const app = require('./app');
const connectDB = require('./config/db');

const PORT = Number(process.env.PORT) || 5000;
let server;

async function startServer() {
  await connectDB();
  server = http.createServer(app);
  server.listen(PORT, '0.0.0.0', () => {
    console.log(`Student Management API listening on port ${PORT}`);
  });
}

async function shutdown(signal) {
  console.log(`${signal} received. Shutting down gracefully...`);
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
  await mongoose.connection.close().catch((error) => console.error('MongoDB shutdown error:', error.message));
  process.exit(0);
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));

startServer().catch((error) => {
  console.error('Failed to start API:', error.message);
  process.exit(1);
});
