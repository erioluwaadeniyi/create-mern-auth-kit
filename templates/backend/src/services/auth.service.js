import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { User } from '../models/user.model.js';
import { ApiError } from '../utils/apiError.js';
import { signToken } from '../utils/token.js';

const SALT_ROUNDS = 12;
// Compared against when an email is unknown, so response time does not reveal which emails exist.
const DUMMY_HASH = bcrypt.hashSync('timing-protection-only', SALT_ROUNDS);

const toPublicUser = (user) => ({
  id: String(user._id),
  name: user.name,
  email: user.email,
  createdAt: user.createdAt,
});

const emailTaken = () => new ApiError(409, 'An account with this email already exists');

export async function registerUser({ name, email, password }) {
  name = name.trim();
  email = email.trim().toLowerCase();
  if (await User.exists({ email })) throw emailTaken();
  const hash = await bcrypt.hash(password, SALT_ROUNDS);
  try {
    const user = await User.create({ name, email, password: hash });
    return { user: toPublicUser(user), token: signToken(user._id) };
  } catch (error) {
    if (error.code === 11000) throw emailTaken(); // two sign-ups raced each other
    throw error;
  }
}

export async function loginUser({ email, password }) {
  email = email.trim().toLowerCase();
  const user = await User.findOne({ email }).select('+password');
  const matches = await bcrypt.compare(password, user?.password ?? DUMMY_HASH);
  if (!user || !matches) throw new ApiError(401, 'Invalid email or password');
  return { user: toPublicUser(user), token: signToken(user._id) };
}

export async function getUserById(id) {
  if (!mongoose.isObjectIdOrHexString(id)) return null;
  const user = await User.findById(id);
  return user ? toPublicUser(user) : null;
}
