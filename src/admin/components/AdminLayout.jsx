import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate, useLocation } from 'react-router-dom';
import { T } from '../../i18n/strings';
import { ACCENT, ACCENT_LIGHT, ACCENT_DARK, theme } from '../../config/theme';
import { useIsMobile } from '../../hooks/useIsMobile';
import { usePersistentState } from '../../hooks/usePersistentState';
import { MOCK_NOTIFICATIONS } from '../../data/mockData';

const NAV_ITEMS = [
  { name: T.dashboard, slug: '',        icon: 'layout-dashboard' },
  { name: T.clients,   slug: 'clients', icon: 'user-check' },
  { name: T.services,  slug: 'services',icon: 'heart-handshake' },
  { name: T.rdvs,      slug: 'rdvs',    icon: 'calendar' },
  { name: T.partenaires, slug: 'partenaires', icon: 'handshake' },
  { name: T.reports,   slug: 'rapports',icon: 'bar-chart-2' },
];

export default function AdminLayout({ auth, onLogout, children }) {
  const isMobile = useIsMobile();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifs, setNotifs] = usePersistentState('notifs', MOCK_NOTIFICATIONS);
  const navigate = useNavigate();
  const location = useLocation();

  const unread = notifs.filter(n => !n.read).length;

  useEffect(() => {
    if (window.lucide) window.lucide.createIcons();
  });

  const currentSlug = location.pathname.replace('/admin/', '').replace('/admin', '');

  const handleNav = (slug) => {
    navigate(`/admin/${slug}`);
    setDrawerOpen(false);
  };

  const markAllRead = () => setNotifs(n => n.map(x => ({ ...x, read: true })));

  const SidebarContent = () => (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: theme.sidebarBg, borderInlineEnd: `1px solid ${theme.border}` }}>
      {/* Logo */}
      <div style={{ padding: '24px 20px 20px', borderBottom: `1px solid ${theme.border}` }}>
        <button
          onClick={() => { window.location.hash = '/'; }}
          title="Retour au site"
          style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'none', border: 'none', cursor: 'pointer', padding: 0, width: '100%', borderRadius: 8, transition: 'opacity .15s' }}
          onMouseEnter={e => e.currentTarget.style.opacity = '0.75'}
          onMouseLeave={e => e.currentTarget.style.opacity = '1'}
        >
          <img src="./Cinepsy.JPG" alt="Cinépsy" style={{ height: 40, borderRadius: 8, objectFit: 'contain' }}
            onError={e => { e.target.style.display = 'none'; }}
          />
          <div style={{ textAlign: 'start' }}>
            <div style={{ fontWeight: 700, fontSize: 16, color: ACCENT, fontFamily: "'Playfair Display', serif" }}>Cinépsy</div>
            <div style={{ fontSize: 11, color: theme.textLight }}>Administration</div>
          </div>
        </button>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '16px 12px', overflowY: 'auto' }}>
        {NAV_ITEMS.map(item => {
          const active = currentSlug === item.slug;
          return (
            <button
              key={item.slug}
              onClick={() => handleNav(item.slug)}
              style={{
                width: '100%', display: 'flex', alignItems: 'center', gap: 12,
                padding: '10px 14px', borderRadius: 10, border: 'none', cursor: 'pointer',
                marginBottom: 4, textAlign: 'start', fontSize: 14, fontWeight: active ? 600 : 400,
                background: active ? ACCENT_LIGHT : 'transparent',
                color: active ? ACCENT : theme.text,
                borderInlineStart: active ? `3px solid ${ACCENT}` : '3px solid transparent',
                transition: 'all .15s',
              }}
              onMouseEnter={e => { if (!active) e.currentTarget.style.background = '#f3f4f6'; }}
              onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent'; }}
            >
              <i data-lucide={item.icon} style={{ width: 18, height: 18, flexShrink: 0 }}></i>
              {item.name}
            </button>
          );
        })}
      </nav>

      {/* User info & logout */}
      <div style={{ padding: '16px 20px', borderTop: `1px solid ${theme.border}` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
          <div style={{ width: 34, height: 34, borderRadius: '50%', background: ACCENT_LIGHT, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <i data-lucide="user" style={{ width: 16, height: 16, color: ACCENT }}></i>
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: theme.text }}>{auth.name}</div>
            <div style={{ fontSize: 11, color: theme.textLight }}>{auth.role}</div>
          </div>
        </div>
        <button
          onClick={onLogout}
          style={{
            width: '100%', display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px',
            borderRadius: 8, border: `1px solid #fee2e2`, background: '#fff', color: '#ef4444',
            fontSize: 13, cursor: 'pointer', fontWeight: 500,
          }}
        >
          <i data-lucide="log-out" style={{ width: 15, height: 15 }}></i>
          {T.logout}
        </button>
      </div>
    </div>
  );

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: theme.bg }}>
      {/* Desktop sidebar */}
      {!isMobile && (
        <div style={{ width: 240, flexShrink: 0, position: 'sticky', top: 0, height: '100vh', overflowY: 'auto' }}>
          <SidebarContent />
        </div>
      )}

      {/* Mobile drawer portal */}
      {isMobile && drawerOpen && createPortal(
        <div dir="ltr" style={{ position: 'fixed', inset: 0, zIndex: 3000 }}>
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)' }} onClick={() => setDrawerOpen(false)} />
          <div style={{
            position: 'absolute', insetInlineStart: 0, top: 0, bottom: 0, width: 260,
            animation: 'drawerIn .25s ease',
          }}>
            <SidebarContent />
          </div>
        </div>,
        document.body
      )}

      {/* Main content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        {/* Header */}
        <header style={{
          height: 60, background: theme.navBg, borderBottom: `1px solid ${theme.border}`,
          display: 'flex', alignItems: 'center', paddingInline: 20, gap: 16,
          position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 1px 4px rgba(0,0,0,.04)',
        }}>
          {isMobile && (
            <button onClick={() => setDrawerOpen(true)} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
              <i data-lucide="menu" style={{ width: 22, height: 22, color: theme.text }}></i>
            </button>
          )}
          <span style={{ flex: 1, fontSize: 15, fontWeight: 600, color: theme.text }}>
            {NAV_ITEMS.find(n => n.slug === currentSlug)?.name || T.dashboard}
          </span>

          {/* Notif bell */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setNotifOpen(o => !o)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', position: 'relative', display: 'flex', alignItems: 'center' }}
            >
              <i data-lucide="bell" style={{ width: 20, height: 20, color: theme.textLight }}></i>
              {unread > 0 && (
                <span style={{
                  position: 'absolute', top: -4, insetInlineEnd: -4,
                  background: '#ef4444', color: '#fff', borderRadius: '50%',
                  width: 16, height: 16, fontSize: 10, fontWeight: 700,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>{unread}</span>
              )}
            </button>
          </div>
        </header>

        {/* Notif dropdown portal */}
        {notifOpen && createPortal(
          <div dir="ltr" style={{ position: 'fixed', inset: 0, zIndex: 2000 }} onClick={() => setNotifOpen(false)}>
            <div
              onClick={e => e.stopPropagation()}
              className="pop-in"
              style={{
                position: 'fixed', top: 66, insetInlineEnd: 16, width: 320,
                background: '#fff', borderRadius: 14, boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
                border: `1px solid ${theme.border}`, overflow: 'hidden',
              }}
            >
              <div style={{ padding: '14px 16px', borderBottom: `1px solid ${theme.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 600, fontSize: 14 }}>{T.notifications}</span>
                <button onClick={markAllRead} style={{ fontSize: 12, color: ACCENT, background: 'none', border: 'none', cursor: 'pointer' }}>{T.markRead}</button>
              </div>
              {notifs.map(n => (
                <div key={n.id} style={{
                  padding: '12px 16px', borderBottom: `1px solid ${theme.border}`,
                  background: n.read ? '#fff' : ACCENT_LIGHT,
                  display: 'flex', gap: 10, alignItems: 'flex-start',
                }}>
                  <i data-lucide="bell" style={{ width: 15, height: 15, color: ACCENT, marginTop: 2, flexShrink: 0 }}></i>
                  <div>
                    <div style={{ fontSize: 13, color: theme.text }}>{n.text}</div>
                    <div style={{ fontSize: 11, color: theme.textLight, marginTop: 3 }}>{n.time}</div>
                  </div>
                </div>
              ))}
              {notifs.length === 0 && (
                <div style={{ padding: 20, textAlign: 'center', color: theme.textLight, fontSize: 13 }}>{T.noNotifs}</div>
              )}
            </div>
          </div>,
          document.body
        )}

        {/* Page content */}
        <main style={{ flex: 1, padding: isMobile ? '16px' : '24px', overflowY: 'auto' }}>
          {children}
        </main>
      </div>
    </div>
  );
}
