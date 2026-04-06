import React from 'react';
import AuthForm from '../components/auth/AuthForm';

const Register = () => {
  return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <AuthForm type="register" />
    </div>
  );
};

export default Register;
