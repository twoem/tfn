import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import galleryRoutes from './routes/gallery.js';
import planRoutes from './routes/plans.js';
import uploadRoutes from './routes/upload.js';
import newsRoutes from './routes/news.js';
import ticketRoutes from './routes/tickets.js';
import authRoutes from './routes/auth.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

console.log('Starting server initialization...');

// Middleware
app.use(helmet({
  crossOriginResourcePolicy: false,
}));
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/gallery', galleryRoutes);
app.use('/api/plans', planRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/news', newsRoutes);
app.use('/api/tickets', ticketRoutes);
app.use('/api/auth', authRoutes);

// Database Connection
console.log('Attempting MongoDB connection...');
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/twoem-fibre')
  .then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
    console.log('Starting server in fallback mode...');
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT} (Fallback Mode)`);
    });
  });

export default app;
