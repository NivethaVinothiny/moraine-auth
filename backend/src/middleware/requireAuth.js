import jwt from 'jsonwebtoken';
import { config } from '../config/env.js';
import { findUserById, toPublicUser } from '../config/users.js';

export const requireAuth = (req, res, next) => {
  const header = req.headers.authorization || '';
  const [scheme, token] = header.split(' ');

  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ message: 'Authentication required.' });
  }

  try {
    const payload = jwt.verify(token, config.jwtSecret);
    const user = findUserById(payload.sub);
    if (!user) return res.status(401).json({ message: 'Account no longer exists.' });
    req.user = toPublicUser(user);
    return next();
  } catch (err) {
    const message = err.name === 'TokenExpiredError' ? 'Your session has expired. Please sign in again.' : 'Invalid session token.';
    return res.status(401).json({ message });
  }
};
