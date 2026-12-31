import { useState } from 'react';
import Navbar from '../components/layout/Navbar.jsx';
import Button from '../components/ui/Button.jsx';
import { useAuth } from '../features/auth/hooks/useAuth.js';
import { getErrorMessage } from '../lib/axios.js';

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function handleLogout() {
    setBusy(true);
    setError('');
    try {
      await logout();
    } catch (err) {
      setError(getErrorMessage(err));
      setBusy(false);
    }
  }

  return (
    <>
      <Navbar>
        <Button onClick={handleLogout} loading={busy} className="border border-white/40">Log out</Button>
      </Navbar>
      <main className="mx-auto max-w-2xl px-6 py-10">
        {error && <p role="alert" className="mb-4 text-red-700">{error}</p>}
        <h1 className="text-2xl font-bold">Welcome, {user.name}</h1>
        <dl className="mt-6 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white px-4">
          {[
            ['Email', user.email],
            ['User ID', user.id],
            ['Member since', new Date(user.createdAt).toLocaleDateString()],
          ].map(([label, value]) => (
            <div key={label} className="flex flex-wrap justify-between gap-2 py-3">
              <dt className="text-slate-600">{label}</dt>
              <dd className="break-all font-medium">{value}</dd>
            </div>
          ))}
        </dl>
      </main>
    </>
  );
}
