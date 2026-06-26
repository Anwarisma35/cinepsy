import React, { useState, useEffect } from 'react';
import { ACCENT, ACCENT_DARK, ACCENT_LIGHT } from './config/theme';
import { T } from './i18n/strings';

const ROLES = [
  'Admin',
  'Spécialiste en psychodrame',
  'Psychologue clinicien',
  'Spécialiste en arts expressifs',
  'Animateur d\'ateliers',
];

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Admin');
  const [error, setError] = useState('');

  useEffect(() => {
    if (window.lucide) window.lucide.createIcons();
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Veuillez remplir tous les champs.');
      return;
    }
    onLogin({ role, name: email.split('@')[0] });
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: `linear-gradient(135deg, ${ACCENT_DARK} 0%, ${ACCENT} 50%, #7C75CC 100%)`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      fontFamily: "'Inter', sans-serif",
    }}>
      {/* Decorative circles */}
      <div style={{ position: 'fixed', top: '-80px', insetInlineEnd: '-80px', width: 300, height: 300, borderRadius: '50%', background: 'rgba(255,255,255,0.06)', pointerEvents: 'none' }} />
      <div style={{ position: 'fixed', bottom: '-60px', insetInlineStart: '-60px', width: 250, height: 250, borderRadius: '50%', background: 'rgba(255,255,255,0.04)', pointerEvents: 'none' }} />

      <div className="pop-in" style={{
        background: '#fff',
        borderRadius: 20,
        padding: '48px 40px',
        width: '100%',
        maxWidth: 420,
        boxShadow: '0 24px 60px rgba(0,0,0,0.2)',
      }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <img
            src="./Cinepsy.JPG"
            alt="Cinépsy"
            style={{ height: 72, objectFit: 'contain', borderRadius: 12, marginBottom: 16 }}
            onError={(e) => {
              e.target.style.display = 'none';
              document.getElementById('logo-fallback').style.display = 'flex';
            }}
          />
          <div id="logo-fallback" style={{
            display: 'none', alignItems: 'center', justifyContent: 'center',
            width: 72, height: 72, borderRadius: 16, background: ACCENT,
            color: '#fff', fontSize: 32, fontWeight: 700, margin: '0 auto 16px',
            fontFamily: "'Playfair Display', serif",
          }}>C</div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: '#1a1a2e', fontFamily: "'Playfair Display', serif" }}>
            Cinépsy
          </h1>
          <p style={{ fontSize: 13, color: '#6b7280', marginTop: 4, fontStyle: 'italic' }}>
            {T.loginSubtitle}
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Role */}
          <div style={{ marginBottom: 18 }}>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#374151', marginBottom: 6 }}>
              {T.selectRole}
            </label>
            <select
              value={role}
              onChange={e => setRole(e.target.value)}
              style={{
                width: '100%', padding: '10px 14px', border: `1.5px solid #e5e7eb`,
                borderRadius: 10, fontSize: 14, background: '#f9f9fb', outline: 'none',
                color: '#1a1a2e', cursor: 'pointer',
              }}
            >
              {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>

          {/* Email */}
          <div style={{ marginBottom: 18 }}>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#374151', marginBottom: 6 }}>
              {T.email}
            </label>
            <div style={{ position: 'relative' }}>
              <i data-lucide="mail" style={{ position: 'absolute', insetInlineStart: 12, top: '50%', transform: 'translateY(-50%)', width: 16, height: 16, color: '#9ca3af' }}></i>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="votre@email.dz"
                style={{
                  width: '100%', padding: '10px 14px 10px 38px', border: `1.5px solid #e5e7eb`,
                  borderRadius: 10, fontSize: 14, background: '#f9f9fb', outline: 'none',
                  transition: 'border-color .2s',
                }}
                onFocus={e => e.target.style.borderColor = ACCENT}
                onBlur={e => e.target.style.borderColor = '#e5e7eb'}
              />
            </div>
          </div>

          {/* Password */}
          <div style={{ marginBottom: 24 }}>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#374151', marginBottom: 6 }}>
              {T.password}
            </label>
            <div style={{ position: 'relative' }}>
              <i data-lucide="lock" style={{ position: 'absolute', insetInlineStart: 12, top: '50%', transform: 'translateY(-50%)', width: 16, height: 16, color: '#9ca3af' }}></i>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                style={{
                  width: '100%', padding: '10px 14px 10px 38px', border: `1.5px solid #e5e7eb`,
                  borderRadius: 10, fontSize: 14, background: '#f9f9fb', outline: 'none',
                  transition: 'border-color .2s',
                }}
                onFocus={e => e.target.style.borderColor = ACCENT}
                onBlur={e => e.target.style.borderColor = '#e5e7eb'}
              />
            </div>
          </div>

          {error && (
            <div style={{ background: '#FEE2E2', color: '#B91C1C', borderRadius: 8, padding: '10px 14px', fontSize: 13, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
              <i data-lucide="x-circle" style={{ width: 16, height: 16, flexShrink: 0 }}></i>
              {error}
            </div>
          )}

          <button
            type="submit"
            style={{
              width: '100%', padding: '12px', background: ACCENT, color: '#fff',
              border: 'none', borderRadius: 10, fontSize: 15, fontWeight: 600,
              cursor: 'pointer', transition: 'background .2s', letterSpacing: '.3px',
            }}
            onMouseEnter={e => e.target.style.background = ACCENT_DARK}
            onMouseLeave={e => e.target.style.background = ACCENT}
          >
            {T.loginBtn}
          </button>
        </form>

        <p style={{ textAlign: 'center', fontSize: 12, color: '#9ca3af', marginTop: 24 }}>
          Accès démo — aucun identifiant réel requis
        </p>
      </div>
    </div>
  );
}
