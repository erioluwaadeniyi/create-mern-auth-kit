import { Link, useLocation } from 'react-router';
import AuthLayout from '../components/layout/AuthLayout.jsx';
import RegisterForm from '../features/auth/components/RegisterForm.jsx';

export default function RegisterPage() {
  const { state } = useLocation();
  return (
    <AuthLayout
      title="Create your account"
      footer={<>Already registered? <Link to="/login" state={state} className="font-medium underline">Log in</Link></>}
    >
      <RegisterForm />
    </AuthLayout>
  );
}
