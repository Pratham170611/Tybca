import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import helmet from 'helmet';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { connectToDatabase } from './config/db.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Core middleware
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// Static for uploaded resources
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Health
app.get('/health', (_req, res) => res.json({ ok: true }));

// Routes
import publicRouter from './routes/public.routes.js';
import adminRouter from './routes/admin.routes.js';
app.use('/api', publicRouter);
app.use('/api/admin', adminRouter);

// Start
const PORT = process.env.PORT || 5000;
connectToDatabase().then(() => {
  app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
});


