import { Link, useLocation } from 'react-router';
import AuthLayout from '../components/layout/AuthLayout.jsx';
import LoginForm from '../features/auth/components/LoginForm.jsx';

export default function LoginPage() {
  const { state } = useLocation();
  return (
    <AuthLayout
      title="Log in"
      footer={<>New here? <Link to="/register" state={state} className="font-medium underline">Create an account</Link></>}
    >
      <LoginForm />
    </AuthLayout>
  );
}
