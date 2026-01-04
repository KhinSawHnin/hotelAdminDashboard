import React from 'react'
import { getAuthHeader } from '../utils/getAuthHeader';
import { isTokenExpired } from '../utils/tokenCheck';
import { Navigate } from 'react-router-dom';
const ProtectedRoute = ({children}) => {
  const authData = JSON.parse(localStorage.getItem("authData") || "{}");
  const token = authData?.response?.accessToken;
 
  if (!token || isTokenExpired(token)) {
    localStorage.removeItem("authData"); // logout
    return <Navigate to="/" replace />;
  }

  return children;
  
}

export default ProtectedRoute