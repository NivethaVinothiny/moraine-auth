import express from 'express';
import cors from 'cors';
import { config } from './config/env.js';
import authRoutes from './routes/auth.js';
import studioRoutes from './routes/studio.js';

export const createApp = () => {
  const app = express();

  // Render sits behind a proxy
  app.set('trust proxy', 1);

  const corsOptions = {
    origin(origin, callback) {
      // Allow non-browser clients (curl, health checks) that send no Origin header
      if (!origin) return callback(null, true);
      const normalized = origin.replace(/\/+$/, '');
      if (config.allowedOrigins.includes(normalized)) return callback(null, true);
      return callback(null, false);
    },
    methods: ['GET', 'POST', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    maxAge: 600,
  };

  app.use(cors(corsOptions));
  app.use(express.json({ limit: '10kb' }));

  app.get('/', (_req, res) => {
    res.json({ name: 'Canvas Diaries Studio API', status: 'ok', docs: '/api/health' });
  });

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', uptime: Math.round(process.uptime()), timestamp: new Date().toISOString() });
  });

  app.use('/api/auth', authRoutes);
  app.use('/api/studio', studioRoutes);

  app.use((_req, res) => {
    res.status(404).json({ message: 'Route not found.' });
  });

  // Malformed JSON and unexpected errors
  // eslint-disable-next-line no-unused-vars
  app.use((err, _req, res, _next) => {
    if (err.type === 'entity.parse.failed') {
      return res.status(400).json({ message: 'Request body must be valid JSON.' });
    }
    console.error(err);
    return res.status(500).json({ message: 'Something went wrong on our side. Please try again.' });
  });

  return app;
};
