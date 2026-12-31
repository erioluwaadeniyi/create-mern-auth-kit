import { useState } from 'react';
import Button from '../../../components/ui/Button.jsx';
import Input from '../../../components/ui/Input.jsx';
import { getErrorMessage } from '../../../lib/axios.js';
import { useAuth } from '../hooks/useAuth.js';

export default function LoginForm() {
  const { login } = useAuth();
  const [values, setValues] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const handleChange = ({ target }) => setValues((v) => ({ ...v, [target.name]: target.value }));

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setBusy(true);
    try {
      await login(values); // the guest-only route redirects once the user is set
    } catch (err) {
      setError(getErrorMessage(err));
      setBusy(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <p role="alert" className="rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      <Input label="Email" name="email" type="email" autoComplete="email" required value={values.email} onChange={handleChange} />
      <Input label="Password" name="password" type="password" autoComplete="current-password" required value={values.password} onChange={handleChange} />
      <Button type="submit" loading={busy} className="w-full">Log in</Button>
    </form>
  );
}
