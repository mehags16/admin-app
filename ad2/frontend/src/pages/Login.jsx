import React from 'react';
import { useSearchParams } from 'react-router-dom';
import AuthForm from '../components/auth/AuthForm';

const Login = () => {
  const [searchParams] = useSearchParams();
  const initialRole = searchParams.get('role') || 'user';

  return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <AuthForm type="login" initialRole={initialRole} />
    </div>
  );
};

export default Login;
