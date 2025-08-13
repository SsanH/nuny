const express = require('express');
const cors = require('cors');
const cluster = require('cluster');
const os = require('os');
const mongoose = require('mongoose');
require('dotenv').config();
const userRoutes = require('./routes/userRoutes');
const mailRoutes = require('./routes/mailRoutes');
const labelRoutes = require('./routes/labelRoutes');
const blacklistRoutes = require('./routes/blacklistRoutes');

const app = express();
const PORT = process.env.PORT || 3000;
const numCPUs = os.cpus().length;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/users', userRoutes);
app.use('/api/mails', mailRoutes);
app.use('/api/labels', labelRoutes);
app.use('/api/blacklist', blacklistRoutes);

// Special route for tokens (authentication)
app.use('/api/tokens', require('./routes/tokenRoutes'));

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Gmail Replica Server is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Clustered server: each worker creates its own MongoDB connection
if (cluster.isMaster) {
  console.log(`Master ${process.pid} is running`);
  for (let i = 0; i < numCPUs; i++) {
    cluster.fork();
  }
  cluster.on('exit', (worker) => {
    console.log(`Worker ${worker.process.pid} died`);
    cluster.fork();
  });
} else {
  (async () => {
    try {
      const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/gmail';
      mongoose.set('strictQuery', true);
      await mongoose.connect(mongoUri, { dbName: process.env.MONGO_DB || 'gmail' });
      console.log(`Worker ${process.pid} connected to MongoDB`);
      app.listen(PORT, () => {
        console.log(`Worker ${process.pid} started on port ${PORT}`);
      });
    } catch (err) {
      console.error(`Worker ${process.pid} failed to connect to MongoDB:`, err);
      process.exit(1);
    }
  })();
}

module.exports = app;