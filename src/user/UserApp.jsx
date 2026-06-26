import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import UserLayout from './components/UserLayout';
import HomePage from './pages/HomePage';
import ProfilPage from './pages/ProfilPage';
import ParametresPage from './pages/ParametresPage';
import ConnexionAdminRedirect from './pages/ConnexionAdminRedirect';

export default function UserApp({ auth, onLogout }) {
  return (
    <UserLayout auth={auth} onLogout={onLogout}>
      <Routes>
        <Route index element={<HomePage />} />
        <Route path="profil" element={<ProfilPage auth={auth} />} />
        <Route path="parametres" element={<ParametresPage />} />
        <Route path="admin/*" element={<ConnexionAdminRedirect />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </UserLayout>
  );
}
