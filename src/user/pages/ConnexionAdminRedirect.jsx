import React from 'react';
import { Navigate } from 'react-router-dom';

export default function ConnexionAdminRedirect() {
  return <Navigate to="/admin" replace />;
}
