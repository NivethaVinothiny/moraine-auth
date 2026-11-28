const DEFAULT_ORIGINS = ['http://localhost:5173', 'http://127.0.0.1:5173', 'http://localhost:4173'];

// CLIENT_ORIGIN accepts a comma-separated list, e.g.
// "https://moraine-login.netlify.app,http://localhost:5173"
const parseOrigins = (value) =>
  value
    ? value
        .split(',')
        .map((origin) => origin.trim().replace(/\/+$/, ''))
        .filter(Boolean)
    : DEFAULT_ORIGINS;

const isProduction = process.env.NODE_ENV === 'production';

if (isProduction && !process.env.JWT_SECRET) {
  console.warn('[warn] JWT_SECRET is not set. Set it in your hosting environment variables.');
}

export const config = {
  port: Number(process.env.PORT) || 5000,
  jwtSecret: process.env.JWT_SECRET || 'local-dev-secret-change-me',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '2h',
  allowedOrigins: parseOrigins(process.env.CLIENT_ORIGIN),
};
