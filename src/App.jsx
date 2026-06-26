import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './Login';
import AdminApp from './admin/AdminApp';
import StaffApp from './staff/StaffApp';
import UserApp from './user/UserApp';
import { ADMIN_ROLES, STAFF_ROLES } from './config/permissions';

export default function App() {
  const [auth, setAuth] = useState(null);

  if (!auth) {
    return <Login onLogin={setAuth} />;
  }

  const isAdmin = ADMIN_ROLES.includes(auth.role);
  const isStaff = STAFF_ROLES.includes(auth.role);

  return (
    <Routes>
      {/* Admin-only panel */}
      {isAdmin && (
        <Route
          path="/admin/*"
          element={<AdminApp auth={auth} onLogout={() => setAuth(null)} />}
        />
      )}

      {/* Staff-only panel — rendered as a top-level route so /* in UserApp never conflicts */}
      {isStaff && (
        <Route
          path="/staff/*"
          element={<StaffApp auth={auth} onLogout={() => setAuth(null)} />}
        />
      )}

      {/* Public site — all roles */}
      <Route path="/*" element={<UserApp auth={auth} onLogout={() => setAuth(null)} />} />
    </Routes>
  );
}
