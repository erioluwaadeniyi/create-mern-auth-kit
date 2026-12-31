import { api } from '../../../lib/axios.js';

export const register = async (values) => (await api.post('/auth/register', values)).data.user;
export const login = async (values) => (await api.post('/auth/login', values)).data.user;
export const logout = async () => {
  await api.post('/auth/logout');
};
export const getCurrentUser = async () => (await api.get('/auth/me')).data.user;
