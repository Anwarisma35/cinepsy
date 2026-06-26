import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { ACCENT, ACCENT_LIGHT, ACCENT_DARK, theme } from '../config/theme';
import { T } from '../i18n/strings';
import { canAccess } from '../config/permissions';
import { useIsMobile } from '../hooks/useIsMobile';
import AdminRdvs from '../admin/pages/AdminRdvs';
import AdminClients from '../admin/pages/AdminClients';

const NAV_ITEMS = [
  { name: T.rdvs,    slug: 'rdvs',    icon: 'calendar' },
  { name: T.clients, slug: 'clients', icon: 'user-check' },
];

function StaffLayout({ auth, onLogout, children }) {
  const isMobile = useIsMobile();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => { if (window.lucide) window.lucide.createIcons(); });

  const currentSlug = location.pathname.replace('/staff/', '').replace('/staff', '');
  const allowedItems = NAV_ITEMS.filter(item => canAccess(auth.role, item.slug));

  const handleNav = (slug) => { navigate(`/staff/${slug}`); setDrawerOpen(false); };

  const SidebarContent = () => (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: theme.sidebarBg, borderInlineEnd: `1px solid ${theme.border}` }}>
      <div style={{ padding: '24px 20px 20px', borderBottom: `1px solid ${theme.border}` }}>
        <button
          onClick={() => { window.location.hash = '/'; }}
          title="Retour au site"
          style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'none', border: 'none', cursor: 'pointer', padding: 0, width: '100%', borderRadius: 8, transition: 'opacity .15s' }}
          onMouseEnter={e => e.currentTarget.style.opacity = '0.75'}
          onMouseLeave={e => e.currentTarget.style.opacity = '1'}
        >
          <img src="./Cinepsy.JPG" alt="Cinépsy" style={{ height: 40, borderRadius: 8, objectFit: 'contain' }} onError={e => e.target.style.display='none'} />
          <div style={{ textAlign: 'start' }}>
            <div style={{ fontWeight: 700, fontSize: 15, color: ACCENT, fontFamily: "'Playfair Display', serif" }}>Cinépsy</div>
            <div style={{ fontSize: 11, color: theme.textLight }}>Espace Équipe</div>
          </div>
        </button>
      </div>

      <nav style={{ flex: 1, padding: '16px 12px' }}>
        {allowedItems.map(item => {
          const active = currentSlug === item.slug;
          return (
            <button key={item.slug} onClick={() => handleNav(item.slug)} style={{
              width: '100%', display: 'flex', alignItems: 'center', gap: 12,
              padding: '10px 14px', borderRadius: 10, border: 'none', cursor: 'pointer',
              marginBottom: 4, textAlign: 'start', fontSize: 14, fontWeight: active ? 600 : 400,
              background: active ? ACCENT_LIGHT : 'transparent',
              color: active ? ACCENT : theme.text,
              borderInlineStart: active ? `3px solid ${ACCENT}` : '3px solid transparent',
            }}>
              <i data-lucide={item.icon} style={{ width: 18, height: 18, flexShrink: 0 }}></i>
              {item.name}
            </button>
          );
        })}
      </nav>

      {/* Role badge */}
      <div style={{ padding: '12px 20px', background: ACCENT_LIGHT, margin: '0 12px 12px', borderRadius: 10 }}>
        <div style={{ fontSize: 11, color: theme.textLight, marginBottom: 2 }}>Connecté en tant que</div>
        <div style={{ fontSize: 13, fontWeight: 600, color: ACCENT }}>{auth.role}</div>
        <div style={{ fontSize: 12, color: theme.textLight, marginTop: 2 }}>
          Accès limité aux pages autorisées
        </div>
      </div>

      <div style={{ padding: '12px 20px', borderTop: `1px solid ${theme.border}` }}>
        <button onClick={() => { window.location.hash = '/'; }} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px', borderRadius: 8, border: `1px solid ${theme.border}`, background: '#fff', color: theme.text, fontSize: 13, cursor: 'pointer', marginBottom: 8 }}>
          <i data-lucide="home" style={{ width: 14, height: 14 }}></i>
          Retour au site
        </button>
        <button onClick={onLogout} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px', borderRadius: 8, border: `1px solid #fee2e2`, background: '#fff', color: '#ef4444', fontSize: 13, cursor: 'pointer', fontWeight: 500 }}>
          <i data-lucide="log-out" style={{ width: 14, height: 14 }}></i>
          {T.logout}
        </button>
      </div>
    </div>
  );

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: theme.bg }}>
      {!isMobile && (
        <div style={{ width: 240, flexShrink: 0, position: 'sticky', top: 0, height: '100vh', overflowY: 'auto' }}>
          <SidebarContent />
        </div>
      )}

      {isMobile && drawerOpen && createPortal(
        <div dir="ltr" style={{ position: 'fixed', inset: 0, zIndex: 3000 }}>
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)' }} onClick={() => setDrawerOpen(false)} />
          <div style={{ position: 'absolute', insetInlineStart: 0, top: 0, bottom: 0, width: 260, animation: 'drawerIn .25s ease' }}>
            <SidebarContent />
          </div>
        </div>,
        document.body
      )}

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <header style={{ height: 60, background: theme.navBg, borderBottom: `1px solid ${theme.border}`, display: 'flex', alignItems: 'center', paddingInline: 20, gap: 16, position: 'sticky', top: 0, zIndex: 100 }}>
          {isMobile && (
            <button onClick={() => setDrawerOpen(true)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
              <i data-lucide="menu" style={{ width: 22, height: 22, color: theme.text }}></i>
            </button>
          )}
          <span style={{ flex: 1, fontSize: 15, fontWeight: 600, color: theme.text }}>
            {allowedItems.find(n => n.slug === currentSlug)?.name || 'Espace Équipe'}
          </span>
          <div style={{ fontSize: 12, padding: '4px 12px', borderRadius: 20, background: ACCENT_LIGHT, color: ACCENT, fontWeight: 500 }}>
            {auth.role}
          </div>
        </header>
        <main style={{ flex: 1, padding: isMobile ? '16px' : '24px' }}>
          {children}
        </main>
      </div>
    </div>
  );
}

export default function StaffApp({ auth, onLogout }) {
  const allowedSlugs = ['rdvs', 'clients'].filter(s => canAccess(auth.role, s));
  const defaultSlug = allowedSlugs[0] || 'rdvs';

  return (
    <StaffLayout auth={auth} onLogout={onLogout}>
      <Routes>
        <Route index element={<Navigate to={defaultSlug} replace />} />
        {canAccess(auth.role, 'rdvs')    && <Route path="rdvs"    element={<AdminRdvs auth={auth} />} />}
        {canAccess(auth.role, 'clients') && <Route path="clients" element={<AdminClients />} />}
        <Route path="*" element={<Navigate to={defaultSlug} replace />} />
      </Routes>
    </StaffLayout>
  );
}
