import React from 'react'
import { getAuthHeader } from '../utils/getAuthHeader';

const ProtectedRoute = ({children}) => {
  const authData = JSON.parse(localStorage.getItem("authData") || "{}");
  const role = authData?.response?.role;
  const token = getAuthHeader();
  if(!token){
    return <Navigate to="/" replace/>
   }

  
  return children;
  
}

export default ProtectedRoute