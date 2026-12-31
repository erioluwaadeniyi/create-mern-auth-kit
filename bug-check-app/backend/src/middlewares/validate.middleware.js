import { ApiError } from '../utils/apiError.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const text = (value) => (typeof value === 'string' ? value : '');

export const rules = {
  name: (v) => {
    const value = text(v).trim();
    return { value, error: value.length >= 2 && value.length <= 50 ? null : 'Name must be 2 to 50 characters' };
  },
  email: (v) => {
    const value = text(v).trim().toLowerCase();
    return { value, error: value.length <= 254 && EMAIL_PATTERN.test(value) ? null : 'Enter a valid email' };
  },
  newPassword: (v) => {
    const value = text(v);
    // bcrypt ignores everything after 72 bytes.
    const valid = value.length >= 8 && Buffer.byteLength(value) <= 72;
    return { value, error: valid ? null : 'Password must be at least 8 characters and at most 72 bytes' };
  },
  password: (v) => {
    const value = text(v);
    return { value, error: value && Buffer.byteLength(value) <= 72 ? null : 'Enter a valid password' };
  },
};

/** validate({ field: rule }) replaces req.body with only the checked fields. */
export const validate = (schema) => (req, res, next) => {
  const body = {};
  const errors = {};
  for (const [field, rule] of Object.entries(schema)) {
    const { value, error } = rule(req.body?.[field]);
    if (error) errors[field] = error;
    body[field] = value;
  }
  if (Object.keys(errors).length) throw new ApiError(400, Object.values(errors)[0], errors);
  req.body = body;
  next();
};
