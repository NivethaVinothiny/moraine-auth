import { Router } from 'express';
import jwt from 'jsonwebtoken';
import { config } from '../config/env.js';
import { findUserByEmail, toPublicUser } from '../config/users.js';
import { requireAuth } from '../middleware/requireAuth.js';

const router = Router();

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_PASSWORD_LENGTH = 8;

router.post('/login', (req, res) => {
  const { email, password } = req.body || {};
  const errors = {};

  if (!email || !String(email).trim()) errors.email = 'Email is required.';
  else if (!EMAIL_PATTERN.test(String(email).trim())) errors.email = 'Enter a valid email address.';

  if (!password) errors.password = 'Password is required.';
  else if (String(password).length < MIN_PASSWORD_LENGTH)
    errors.password = `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`;

  if (Object.keys(errors).length) {
    return res.status(400).json({ message: 'Please fix the highlighted fields.', errors });
  }

  const user = findUserByEmail(email);

  if (!user) {
    return res.status(401).json({ message: 'No account found for that email address.', field: 'email' });
  }

  if (user.password !== password) {
    return res.status(401).json({ message: 'Incorrect password. Please try again.', field: 'password' });
  }

  const token = jwt.sign({ sub: user.id, email: user.email }, config.jwtSecret, {
    expiresIn: config.jwtExpiresIn,
  });

  return res.json({ message: 'Signed in successfully.', token, user: toPublicUser(user) });
});

router.get('/me', requireAuth, (req, res) => {
  res.json({ user: req.user });
});

// Stateless JWT: the client discards the token. Endpoint kept so the frontend
// has a single, explicit logout call to make.
router.post('/logout', (_req, res) => {
  res.json({ message: 'Signed out.' });
});

export default router;
