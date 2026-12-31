import { COOKIE_NAME } from '../controllers/auth.controller.js';
import { getUserById } from '../services/auth.service.js';
import { ApiError } from '../utils/apiError.js';
import { verifyToken } from '../utils/token.js';

export async function requireAuth(req, res, next) {
  const token = req.cookies?.[COOKIE_NAME];
  if (!token) throw new ApiError(401, 'Not authenticated');

  let payload;
  try {
    payload = verifyToken(token);
  } catch {
    throw new ApiError(401, 'Session is invalid or has expired');
  }

  const user = await getUserById(payload.sub);
  if (!user) throw new ApiError(401, 'This account no longer exists');
  req.user = user;
  next();
}
