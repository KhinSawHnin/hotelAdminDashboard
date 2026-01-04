import React from 'react'
import { useSelector } from 'react-redux';
import LoginPage from '../auth/pages/LoginPage';
import { Navigate } from 'react-router-dom';
import { Outlet } from 'react-router-dom';
const AuthRoute = () => {
  const accessToken = useSelector(
    (state) => state.auth.authData?.accessToken
  );

  if (accessToken) {
    return <Navigate to="/dashboard" replace />;
  }

  return <LoginPage />;
};

export default AuthRoute