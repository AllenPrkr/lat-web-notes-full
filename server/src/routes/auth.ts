import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { register, login, getProfile } from '../controllers/auth.js';
import { auth } from '../middleware/auth.js';

const router = Router();

const registerLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: true,
  message: {
    success: false,
    data: null,
    error: { message: 'Demasiados intentos de registro. Inténtalo más tarde' },
  },
});

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: true,
  message: {
    success: false,
    data: null,
    error: { message: 'Demasiados intentos de inicio de sesión. Inténtalo más tarde' },
  },
});

router.post('/auth/register', registerLimiter, register);
router.post('/auth/login', loginLimiter, login);
router.get('/auth/me', auth, getProfile);

export default router;
