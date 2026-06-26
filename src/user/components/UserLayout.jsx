import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate, useLocation } from 'react-router-dom';
import { T } from '../../i18n/strings';
import { ACCENT, ACCENT_LIGHT, ACCENT_DARK, theme } from '../../config/theme';
import { useIsMobile } from '../../hooks/useIsMobile';
import { ADMIN_ROLES, STAFF_ROLES } from '../../config/permissions';

const NAV_LINKS = [
  { label: T.home,     path: '/',           icon: 'home' },
  { label: T.profile,  path: '/profil',     icon: 'user' },
  { label: T.settings, path: '/parametres', icon: 'settings' },
];

export default function UserLayout({ auth, onLogout, children }) {
  const isMobile = useIsMobile();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (window.lucide) window.lucide.createIcons();
  });

  const isActive = (path) => path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  const goTo = (path) => { navigate(path); setMenuOpen(false); };

  const isAdmin = ADMIN_ROLES.includes(auth?.role);
  const isStaff = STAFF_ROLES.includes(auth?.role);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Top navbar */}
      <header style={{
        position: 'sticky', top: 0, zIndex: 200,
        background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(10px)',
        borderBottom: `1px solid ${theme.border}`,
        padding: '0 24px', height: 64,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        boxShadow: '0 2px 8px rgba(0,0,0,.04)',
      }}>
        {/* Logo */}
        <button onClick={() => goTo('/')} style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'none', border: 'none', cursor: 'pointer' }}>
          <img src="./Cinepsy.JPG" alt="Cinépsy" style={{ height: 38, borderRadius: 8, objectFit: 'contain' }}
            onError={e => { e.target.style.display = 'none'; }} />
          <span style={{ fontWeight: 700, fontSize: 18, color: ACCENT, fontFamily: "'Playfair Display', serif" }}>Cinépsy</span>
        </button>

        {/* Desktop nav */}
        {!isMobile && (
          <nav style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            {NAV_LINKS.map(link => (
              <button key={link.path} onClick={() => goTo(link.path)} style={{
                padding: '8px 16px', borderRadius: 10, border: 'none', cursor: 'pointer', fontSize: 14, fontWeight: isActive(link.path) ? 600 : 400,
                background: isActive(link.path) ? ACCENT_LIGHT : 'transparent',
                color: isActive(link.path) ? ACCENT : theme.text,
                transition: 'all .15s',
              }}>
                {link.label}
              </button>
            ))}
            {isAdmin && (
              <button onClick={() => { window.location.hash = '/admin'; }} style={{
                padding: '8px 16px', borderRadius: 10, border: `1px solid ${ACCENT}`, cursor: 'pointer',
                fontSize: 14, background: 'transparent', color: ACCENT, fontWeight: 500, marginInlineStart: 8,
              }}>
                Administration
              </button>
            )}
            {isStaff && (
              <button onClick={() => { window.location.hash = '/staff'; }} style={{
                padding: '8px 16px', borderRadius: 10, border: `1px solid ${ACCENT}`, cursor: 'pointer',
                fontSize: 14, background: 'transparent', color: ACCENT, fontWeight: 500, marginInlineStart: 8,
              }}>
                Mon Espace Équipe
              </button>
            )}
            <button onClick={onLogout} style={{
              padding: '8px 16px', borderRadius: 10, border: 'none', cursor: 'pointer', fontSize: 14,
              background: '#fee2e2', color: '#ef4444', fontWeight: 500, display: 'flex', alignItems: 'center', gap: 6,
              marginInlineStart: 4,
            }}>
              <i data-lucide="log-out" style={{ width: 14, height: 14 }}></i>
              {T.logout}
            </button>
          </nav>
        )}

        {/* Mobile hamburger */}
        {isMobile && (
          <button onClick={() => setMenuOpen(o => !o)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <i data-lucide={menuOpen ? 'x' : 'menu'} style={{ width: 24, height: 24, color: theme.text }}></i>
          </button>
        )}
      </header>

      {/* Mobile menu portal */}
      {isMobile && menuOpen && createPortal(
        <div dir="ltr" style={{ position: 'fixed', inset: 0, zIndex: 3000 }}>
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)' }} onClick={() => setMenuOpen(false)} />
          <div className="pop-in" style={{
            position: 'absolute', top: 64, insetInlineEnd: 0, insetInlineStart: 0,
            background: '#fff', padding: '16px', borderBottom: `1px solid ${theme.border}`,
            boxShadow: '0 8px 24px rgba(0,0,0,.12)',
          }}>
            {NAV_LINKS.map(link => (
              <button key={link.path} onClick={() => goTo(link.path)} style={{
                width: '100%', padding: '14px 16px', borderRadius: 10, border: 'none', cursor: 'pointer',
                fontSize: 15, fontWeight: 500, textAlign: 'start', marginBottom: 4,
                background: isActive(link.path) ? ACCENT_LIGHT : 'transparent',
                color: isActive(link.path) ? ACCENT : theme.text,
                display: 'flex', alignItems: 'center', gap: 12,
              }}>
                <i data-lucide={link.icon} style={{ width: 18, height: 18 }}></i>
                {link.label}
              </button>
            ))}
            {isAdmin && (
              <button onClick={() => { window.location.hash = '/admin'; setMenuOpen(false); }} style={{
                width: '100%', padding: '14px 16px', borderRadius: 10, border: `1px solid ${ACCENT}`, cursor: 'pointer',
                fontSize: 15, background: 'transparent', color: ACCENT, fontWeight: 500, marginBottom: 4,
                display: 'flex', alignItems: 'center', gap: 12,
              }}>
                <i data-lucide="layout-dashboard" style={{ width: 18, height: 18 }}></i>
                Administration
              </button>
            )}
            {isStaff && (
              <button onClick={() => { window.location.hash = '/staff'; setMenuOpen(false); }} style={{
                width: '100%', padding: '14px 16px', borderRadius: 10, border: `1px solid ${ACCENT}`, cursor: 'pointer',
                fontSize: 15, background: 'transparent', color: ACCENT, fontWeight: 500, marginBottom: 4,
                display: 'flex', alignItems: 'center', gap: 12,
              }}>
                <i data-lucide="briefcase" style={{ width: 18, height: 18 }}></i>
                Mon Espace Équipe
              </button>
            )}
            <button onClick={onLogout} style={{
              width: '100%', padding: '14px 16px', borderRadius: 10, border: 'none', cursor: 'pointer',
              fontSize: 15, background: '#fee2e2', color: '#ef4444', fontWeight: 500,
              display: 'flex', alignItems: 'center', gap: 12,
            }}>
              <i data-lucide="log-out" style={{ width: 18, height: 18 }}></i>
              {T.logout}
            </button>
          </div>
        </div>,
        document.body
      )}

      {/* Content */}
      <main style={{ flex: 1 }}>
        {children}
      </main>

      {/* Footer */}
      <footer style={{
        background: '#1a1a2e', color: '#fff', padding: '40px 24px',
        textAlign: 'center',
      }}>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 10, marginBottom: 12 }}>
          <img src="./Cinepsy.JPG" alt="Cinépsy" style={{ height: 32, borderRadius: 6, objectFit: 'contain' }} onError={e => e.target.style.display = 'none'} />
          <span style={{ fontWeight: 700, fontSize: 18, fontFamily: "'Playfair Display', serif", color: '#a89ff5' }}>Cinépsy</span>
        </div>
        <p style={{ fontSize: 13, color: '#a89ff5', fontStyle: 'italic', marginBottom: 16 }}>{T.footerSlogan}</p>
        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>{T.footerRights}</p>
      </footer>
    </div>
  );
}
