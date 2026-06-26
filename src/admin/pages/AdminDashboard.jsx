import React, { useEffect } from 'react';
import { ACCENT, ACCENT_LIGHT, ACCENT_DARK, STATUS_COLORS, theme } from '../../config/theme';
import { T } from '../../i18n/strings';
import { MOCK_CLIENTS, MOCK_RDVS, MOCK_SERVICES, MOCK_PARTENAIRES } from '../../data/mockData';
import { filterRdvsByRole } from '../../config/permissions';
import { load } from '../../lib/storage';

const StatCard = ({ icon, label, value, color, delay }) => {
  useEffect(() => { if (window.lucide) window.lucide.createIcons(); });
  return (
    <div className="pop-in" style={{
      background: theme.card, borderRadius: 16, padding: '20px 24px',
      boxShadow: '0 2px 12px rgba(0,0,0,.06)', borderTop: `3px solid ${color}`,
      animationDelay: `${delay}s`, display: 'flex', alignItems: 'center', gap: 16,
    }}>
      <div style={{ width: 48, height: 48, borderRadius: 12, background: color + '18', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <i data-lucide={icon} style={{ width: 22, height: 22, color }}></i>
      </div>
      <div>
        <div style={{ fontSize: 28, fontWeight: 700, color: theme.text }}>{value}</div>
        <div style={{ fontSize: 13, color: theme.textLight }}>{label}</div>
      </div>
    </div>
  );
};

export default function AdminDashboard({ auth }) {
  useEffect(() => { if (window.lucide) window.lucide.createIcons(); }, []);

  // Load persisted RDVs (same key used by usePersistentState), fall back to mock
  const allRdvs = load('admin:rdvs', MOCK_RDVS);
  const rdvs = filterRdvsByRole(allRdvs, auth?.role || 'Admin');
  const isAdmin = auth?.role === 'Admin';

  const confirmed = rdvs.filter(r => r.statuts === 'confirme').length;
  const pending = rdvs.filter(r => r.statuts === 'enAttente').length;

  const barData = [
    { label: 'Jan', v: 3 }, { label: 'Fév', v: 5 }, { label: 'Mar', v: 7 },
    { label: 'Avr', v: 4 }, { label: 'Mai', v: 9 }, { label: 'Jun', v: 6 },
    { label: 'Jul', v: MOCK_RDVS.length },
  ];
  const maxBar = Math.max(...barData.map(b => b.v));

  return (
    <div className="page-enter">
      <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 24, color: theme.text, fontFamily: "'Playfair Display', serif" }}>
        {T.dashboard}
      </h2>

      {/* Stat cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16, marginBottom: 28 }}>
        {isAdmin && <StatCard icon="user-check"      label={T.totalClients}     value={MOCK_CLIENTS.length}     color={ACCENT}                   delay={0} />}
        <StatCard             icon="calendar"        label={T.totalRdvs}        value={rdvs.length}             color="#008046"                  delay={0.05} />
        {isAdmin && <StatCard icon="heart-handshake" label={T.totalServices}    value={MOCK_SERVICES.length}    color="#7C75CC"                  delay={0.1} />}
        {isAdmin && <StatCard icon="handshake"       label={T.totalPartenaires} value={MOCK_PARTENAIRES.length} color="#F59E0B"                  delay={0.15} />}
        <StatCard             icon="check-circle"    label={T.confirmedRdv}     value={confirmed}               color={STATUS_COLORS.confirme}  delay={0.2} />
        <StatCard             icon="clock"           label={T.pendingRdv}       value={pending}                 color={STATUS_COLORS.enAttente} delay={0.25} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 20 }}>
        {/* Bar chart — RDVs per month */}
        <div style={{ background: theme.card, borderRadius: 16, padding: 24, boxShadow: '0 2px 12px rgba(0,0,0,.06)' }}>
          <div style={{ fontWeight: 600, marginBottom: 20, fontSize: 15, display: 'flex', alignItems: 'center', gap: 8 }}>
            <i data-lucide="bar-chart-2" style={{ width: 18, height: 18, color: ACCENT }}></i>
            Rendez-vous par mois
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 120 }}>
            {barData.map((b, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <div style={{
                  width: '100%', background: ACCENT, borderRadius: '4px 4px 0 0',
                  '--target-width': '100%',
                  height: `${(b.v / maxBar) * 100}px`,
                  animation: `growBar .8s ease ${i * 0.08}s both`,
                  minHeight: 4,
                }}></div>
                <span style={{ fontSize: 10, color: theme.textLight }}>{b.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent RDVs */}
        <div style={{ background: theme.card, borderRadius: 16, padding: 24, boxShadow: '0 2px 12px rgba(0,0,0,.06)' }}>
          <div style={{ fontWeight: 600, marginBottom: 16, fontSize: 15, display: 'flex', alignItems: 'center', gap: 8 }}>
            <i data-lucide="calendar" style={{ width: 18, height: 18, color: ACCENT }}></i>
            Prochains rendez-vous
          </div>
          {rdvs.slice(0, 4).map((r, i) => (
            <div key={r.id} className="slide-left" style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: '10px 0', borderBottom: i < 3 ? `1px solid ${theme.border}` : 'none',
              animationDelay: `${i * 0.07}s`,
            }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 500 }}>{r.client}</div>
                <div style={{ fontSize: 11, color: theme.textLight }}>{r.dates_heurs}</div>
              </div>
              <span style={{
                fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 20,
                background: r.statuts === 'confirme' ? '#dcfce7' : '#fef3c7',
                color: r.statuts === 'confirme' ? '#166534' : '#92400e',
              }}>
                {r.statuts === 'confirme' ? T.confirme : T.enAttente}
              </span>
            </div>
          ))}
        </div>

        {/* RDV donut-style breakdown */}
        <div style={{ background: theme.card, borderRadius: 16, padding: 24, boxShadow: '0 2px 12px rgba(0,0,0,.06)' }}>
          <div style={{ fontWeight: 600, marginBottom: 16, fontSize: 15, display: 'flex', alignItems: 'center', gap: 8 }}>
            <i data-lucide="pie-chart" style={{ width: 18, height: 18, color: ACCENT }}></i>
            Statut des RDV
          </div>
          {[
            { label: T.confirme, value: confirmed, color: STATUS_COLORS.confirme, total: rdvs.length },
            { label: T.enAttente, value: pending, color: STATUS_COLORS.enAttente, total: rdvs.length },
          ].map((item, i) => (
            <div key={i} style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ fontSize: 13 }}>{item.label}</span>
                <span style={{ fontSize: 13, fontWeight: 600 }}>{item.value} / {item.total}</span>
              </div>
              <div style={{ height: 8, background: '#f3f4f6', borderRadius: 4, overflow: 'hidden' }}>
                <div style={{
                  height: '100%', background: item.color, borderRadius: 4,
                  '--target-width': `${(item.value / item.total) * 100}%`,
                  animation: `growBar .9s ease ${i * 0.15}s both`,
                }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
