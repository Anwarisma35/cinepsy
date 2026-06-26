import React, { useState, useEffect } from 'react';
import { ACCENT, ACCENT_LIGHT, ACCENT_DARK, theme } from '../../config/theme';
import { T } from '../../i18n/strings';
import { usePersistentState } from '../../hooks/usePersistentState';
import { MOCK_RDVS, MOCK_MESSAGES, MOCK_NOTIFICATIONS } from '../../data/mockData';

const TABS = [
  { key: 'profile', label: T.profile,  icon: 'user' },
  { key: 'history', label: T.history,  icon: 'clock' },
  { key: 'messages', label: T.messages, icon: 'message-square' },
  { key: 'notifs',  label: T.notifs,   icon: 'bell' },
];

export default function ProfilPage({ auth }) {
  const [tab, setTab] = useState('profile');
  const [profile, setProfile] = usePersistentState('user:profile', {
    nom: auth?.name || 'Utilisateur',
    email: auth?.name ? `${auth.name}@cinepsy.dz` : '',
    phone: '',
    role: auth?.role || '',
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => { if (window.lucide) window.lucide.createIcons(); });

  const saveProfile = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div style={{ maxWidth: 860, margin: '0 auto', padding: '32px 20px' }}>
      <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 24, color: theme.text, fontFamily: "'Playfair Display', serif" }}>{T.mySpace}</h1>

      {/* Tab bar */}
      <div style={{ display: 'flex', gap: 4, marginBottom: 28, borderBottom: `1px solid ${theme.border}`, overflowX: 'auto', paddingBottom: 0 }}>
        {TABS.map(t => (
          <button key={t.key} onClick={() => setTab(t.key)} style={{
            padding: '10px 18px', border: 'none', cursor: 'pointer', fontSize: 14, fontWeight: tab === t.key ? 600 : 400,
            background: 'transparent', color: tab === t.key ? ACCENT : theme.textLight,
            borderBottom: tab === t.key ? `2px solid ${ACCENT}` : '2px solid transparent',
            marginBottom: -1, transition: 'all .15s', whiteSpace: 'nowrap',
            display: 'flex', alignItems: 'center', gap: 6,
          }}>
            <i data-lucide={t.icon} style={{ width: 15, height: 15 }}></i>
            {t.label}
          </button>
        ))}
      </div>

      {/* Profile tab */}
      {tab === 'profile' && (
        <div className="page-enter">
          <div style={{ background: '#fff', borderRadius: 16, padding: 28, boxShadow: '0 2px 12px rgba(0,0,0,.06)', maxWidth: 520 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 28 }}>
              <div style={{ width: 64, height: 64, borderRadius: '50%', background: ACCENT, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, color: '#fff', fontWeight: 700 }}>
                {(profile.nom || 'U').charAt(0).toUpperCase()}
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 18 }}>{profile.nom}</div>
                <div style={{ fontSize: 13, color: theme.textLight }}>{profile.role}</div>
              </div>
            </div>

            {saved && (
              <div style={{ background: '#dcfce7', color: '#166534', borderRadius: 8, padding: '10px 14px', marginBottom: 16, fontSize: 13, display: 'flex', alignItems: 'center', gap: 6 }}>
                <i data-lucide="check-circle" style={{ width: 15, height: 15 }}></i>
                Profil mis à jour avec succès.
              </div>
            )}

            {[
              { key: 'nom', label: 'Nom complet' },
              { key: 'email', label: T.email, type: 'email' },
              { key: 'phone', label: 'Téléphone' },
            ].map(f => (
              <div key={f.key} style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 500, marginBottom: 5, color: '#374151' }}>{f.label}</label>
                <input
                  type={f.type || 'text'}
                  value={profile[f.key] || ''}
                  onChange={e => setProfile(p => ({ ...p, [f.key]: e.target.value }))}
                  style={{ width: '100%', padding: '10px 14px', border: `1.5px solid ${theme.border}`, borderRadius: 10, fontSize: 14, outline: 'none', background: theme.inputBg }}
                  onFocus={e => e.target.style.borderColor = ACCENT}
                  onBlur={e => e.target.style.borderColor = theme.border}
                />
              </div>
            ))}
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 500, marginBottom: 5 }}>Rôle</label>
              <input value={profile.role} readOnly style={{ width: '100%', padding: '10px 14px', border: `1.5px solid ${theme.border}`, borderRadius: 10, fontSize: 14, background: '#f3f4f6', color: theme.textLight }} />
            </div>
            <button onClick={saveProfile} style={{ width: '100%', padding: '11px', background: ACCENT, color: '#fff', border: 'none', borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>
              {T.saveProfile}
            </button>
          </div>
        </div>
      )}

      {/* History tab */}
      {tab === 'history' && (
        <div className="page-enter">
          <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>Mes rendez-vous</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {MOCK_RDVS.slice(0, 4).map((r, i) => (
              <div key={r.id} className="slide-left" style={{
                background: '#fff', borderRadius: 12, padding: '14px 18px',
                boxShadow: '0 2px 8px rgba(0,0,0,.05)', borderInlineStart: `4px solid ${r.statuts === 'confirme' ? '#008046' : '#F59E0B'}`,
                animationDelay: `${i * 0.07}s`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8,
              }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{r.service}</div>
                  <div style={{ fontSize: 12, color: theme.textLight, marginTop: 3, display: 'flex', alignItems: 'center', gap: 4 }}>
                    <i data-lucide="clock" style={{ width: 12, height: 12 }}></i>
                    {r.dates_heurs}
                  </div>
                </div>
                <span style={{
                  fontSize: 12, fontWeight: 600, padding: '4px 12px', borderRadius: 20,
                  background: r.statuts === 'confirme' ? '#dcfce7' : '#fef3c7',
                  color: r.statuts === 'confirme' ? '#166534' : '#92400e',
                }}>
                  {r.statuts === 'confirme' ? T.confirme : T.enAttente}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Messages tab */}
      {tab === 'messages' && (
        <div className="page-enter">
          <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>{T.messages}</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {MOCK_MESSAGES.map((m, i) => (
              <div key={m.id} className="slide-left" style={{
                background: m.read ? '#fff' : ACCENT_LIGHT,
                borderRadius: 12, padding: '14px 18px',
                boxShadow: '0 2px 8px rgba(0,0,0,.05)',
                animationDelay: `${i * 0.07}s`, display: 'flex', gap: 12,
              }}>
                <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(m.from)}&background=534AB7&color=fff&size=40`} alt={m.from} style={{ width: 40, height: 40, borderRadius: '50%', flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontWeight: 600, fontSize: 14 }}>{m.from}</span>
                    <span style={{ fontSize: 12, color: theme.textLight }}>{m.time}</span>
                  </div>
                  <div style={{ fontSize: 13, color: theme.textLight, marginTop: 3 }}>{m.text}</div>
                </div>
                {!m.read && <div style={{ width: 8, height: 8, borderRadius: '50%', background: ACCENT, flexShrink: 0, marginTop: 6 }}></div>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Notifs tab */}
      {tab === 'notifs' && (
        <div className="page-enter">
          <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>{T.notifications}</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {MOCK_NOTIFICATIONS.map((n, i) => (
              <div key={n.id} className="slide-left" style={{
                background: n.read ? '#fff' : ACCENT_LIGHT,
                borderRadius: 12, padding: '14px 18px',
                boxShadow: '0 2px 8px rgba(0,0,0,.05)',
                animationDelay: `${i * 0.07}s`, display: 'flex', gap: 12, alignItems: 'flex-start',
              }}>
                <i data-lucide="bell" style={{ width: 18, height: 18, color: ACCENT, marginTop: 2, flexShrink: 0 }}></i>
                <div>
                  <div style={{ fontSize: 14, color: theme.text }}>{n.text}</div>
                  <div style={{ fontSize: 11, color: theme.textLight, marginTop: 3 }}>{n.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
