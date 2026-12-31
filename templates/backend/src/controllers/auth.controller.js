import { env } from '../config/env.js';
import * as authService from '../services/auth.service.js';
import { getTokenExpiry } from '../utils/token.js';

export const COOKIE_NAME = 'token';
const cookieOptions = { httpOnly: true, sameSite: 'strict', secure: env.isProduction, path: '/' };

function sendSession(res, status, { user, token }) {
  res
    .status(status)
    .cookie(COOKIE_NAME, token, { ...cookieOptions, expires: getTokenExpiry(token) })
    .json({ user });
}

export async function register(req, res) {
  sendSession(res, 201, await authService.registerUser(req.body));
}

export async function login(req, res) {
  sendSession(res, 200, await authService.loginUser(req.body));
}

export function logout(req, res) {
  res.clearCookie(COOKIE_NAME, cookieOptions).status(204).end();
}

export function me(req, res) {
  res.json({ user: req.user });
}
