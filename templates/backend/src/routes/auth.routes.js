import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import * as authController from '../controllers/auth.controller.js';
import { requireAuth } from '../middlewares/auth.middleware.js';
import { rules, validate } from '../middlewares/validate.middleware.js';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { message: 'Too many attempts. Try again in 15 minutes.' },
});

const router = Router();

router.post(
  '/register',
  limiter,
  validate({ name: rules.name, email: rules.email, password: rules.newPassword }),
  authController.register,
);
router.post('/login', limiter, validate({ email: rules.email, password: rules.password }), authController.login);
router.post('/logout', authController.logout);
router.get('/me', requireAuth, authController.me);

export default router;
