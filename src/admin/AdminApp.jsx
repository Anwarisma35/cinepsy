import React from 'react';
import { Routes, Route } from 'react-router-dom';
import AdminLayout from './components/AdminLayout';
import AdminDashboard from './pages/AdminDashboard';
import AdminClients from './pages/AdminClients';
import AdminServices from './pages/AdminServices';
import AdminRdvs from './pages/AdminRdvs';
import AdminPartenaires from './pages/AdminPartenaires';
import AdminRapports from './pages/AdminRapports';

export default function AdminApp({ auth, onLogout }) {
  return (
    <AdminLayout auth={auth} onLogout={onLogout}>
      <Routes>
        <Route index element={<AdminDashboard auth={auth} />} />
        <Route path="clients" element={<AdminClients />} />
        <Route path="services" element={<AdminServices />} />
        <Route path="rdvs" element={<AdminRdvs auth={auth} />} />
        <Route path="partenaires" element={<AdminPartenaires />} />
        <Route path="rapports" element={<AdminRapports auth={auth} />} />
      </Routes>
    </AdminLayout>
  );
}
