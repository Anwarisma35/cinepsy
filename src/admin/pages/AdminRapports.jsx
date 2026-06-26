import React, { useEffect } from 'react';
import { ACCENT, ACCENT_LIGHT, STATUS_COLORS, theme } from '../../config/theme';
import { T } from '../../i18n/strings';
import { MOCK_CLIENTS, MOCK_RDVS, MOCK_SERVICES, MOCK_PARTENAIRES } from '../../data/mockData';
import { filterRdvsByRole } from '../../config/permissions';
import { load } from '../../lib/storage';

export default function AdminRapports({ auth }) {
  useEffect(() => { if (window.lucide) window.lucide.createIcons(); }, []);

  const allRdvs = load('admin:rdvs', MOCK_RDVS);
  const rdvs = filterRdvsByRole(allRdvs, auth?.role || 'Admin');

  const confirmed = rdvs.filter(r => r.statuts === 'confirme').length;
  const pending = rdvs.filter(r => r.statuts === 'enAttente').length;
  const individuCount = MOCK_CLIENTS.filter(c => c.type_c === 'individu').length;
  const institutionCount = MOCK_CLIENTS.filter(c => c.type_c === 'institution').length;

  // Monthly RDV data
  const months = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul'];
  const monthlyData = [3, 5, 7, 4, 9, 6, rdvs.length];
  const maxVal = Math.max(...monthlyData);

  // Service popularity (mock)
  const serviceStats = MOCK_SERVICES.map((s, i) => ({ name: s.nom_s, count: [4, 7, 3, 6, 2][i] || 1 }));
  const maxSvc = Math.max(...serviceStats.map(s => s.count));

  return (
    <div className="page-enter">
      <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 24, color: theme.text, fontFamily: "'Playfair Display', serif" }}>
        {T.reports}
      </h2>

      {/* Summary stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 14, marginBottom: 28 }}>
        {[
          { label: T.totalClients, value: MOCK_CLIENTS.length, icon: 'user-check', color: ACCENT },
          { label: T.totalRdvs, value: rdvs.length, icon: 'calendar', color: '#008046' },
          { label: T.confirmedRdv, value: confirmed, icon: 'check-circle', color: STATUS_COLORS.confirme },
          { label: T.pendingRdv, value: pending, icon: 'clock', color: STATUS_COLORS.enAttente },
          { label: T.totalServices, value: MOCK_SERVICES.length, icon: 'heart-handshake', color: '#7C75CC' },
          { label: T.totalPartenaires, value: MOCK_PARTENAIRES.length, icon: 'handshake', color: '#F59E0B' },
        ].map((s, i) => (
          <div key={i} className="pop-in" style={{ background: theme.card, borderRadius: 14, padding: '18px 20px', boxShadow: '0 2px 10px rgba(0,0,0,.06)', animationDelay: `${i * 0.06}s`, textAlign: 'center' }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: s.color + '18', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 10px' }}>
              <i data-lucide={s.icon} style={{ width: 20, height: 20, color: s.color }}></i>
            </div>
            <div style={{ fontSize: 28, fontWeight: 700, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: 12, color: theme.textLight, marginTop: 2 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 20 }}>
        {/* Monthly RDV chart */}
        <div style={{ background: theme.card, borderRadius: 16, padding: 24, boxShadow: '0 2px 12px rgba(0,0,0,.06)' }}>
          <div style={{ fontWeight: 600, marginBottom: 20, fontSize: 15, display: 'flex', alignItems: 'center', gap: 8 }}>
            <i data-lucide="bar-chart-2" style={{ width: 18, height: 18, color: ACCENT }}></i>
            Évolution des RDV (2026)
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 140 }}>
            {monthlyData.map((v, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <span style={{ fontSize: 10, color: theme.textLight }}>{v}</span>
                <div style={{
                  width: '100%', background: `linear-gradient(to top, ${ACCENT}, #7C75CC)`,
                  borderRadius: '4px 4px 0 0',
                  height: `${(v / maxVal) * 110}px`,
                  animation: `growBar .8s ease ${i * 0.08}s both`,
                  minHeight: 4,
                }}></div>
                <span style={{ fontSize: 10, color: theme.textLight }}>{months[i]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Client types */}
        <div style={{ background: theme.card, borderRadius: 16, padding: 24, boxShadow: '0 2px 12px rgba(0,0,0,.06)' }}>
          <div style={{ fontWeight: 600, marginBottom: 20, fontSize: 15, display: 'flex', alignItems: 'center', gap: 8 }}>
            <i data-lucide="users" style={{ width: 18, height: 18, color: ACCENT }}></i>
            Répartition des clients
          </div>
          {[
            { label: 'Individus', value: individuCount, color: ACCENT, total: MOCK_CLIENTS.length },
            { label: 'Institutions (B2B)', value: institutionCount, color: '#008046', total: MOCK_CLIENTS.length },
          ].map((item, i) => (
            <div key={i} style={{ marginBottom: 18 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ fontSize: 14 }}>{item.label}</span>
                <span style={{ fontSize: 14, fontWeight: 600 }}>{item.value} ({Math.round(item.value / item.total * 100)}%)</span>
              </div>
              <div style={{ height: 10, background: '#f3f4f6', borderRadius: 5, overflow: 'hidden' }}>
                <div style={{
                  height: '100%', background: item.color, borderRadius: 5,
                  '--target-width': `${(item.value / item.total) * 100}%`,
                  animation: `growBar 1s ease ${i * 0.2}s both`,
                }}></div>
              </div>
            </div>
          ))}
        </div>

        {/* Services popularity */}
        <div style={{ background: theme.card, borderRadius: 16, padding: 24, boxShadow: '0 2px 12px rgba(0,0,0,.06)', gridColumn: 'span 1' }}>
          <div style={{ fontWeight: 600, marginBottom: 20, fontSize: 15, display: 'flex', alignItems: 'center', gap: 8 }}>
            <i data-lucide="heart-handshake" style={{ width: 18, height: 18, color: ACCENT }}></i>
            Popularité des services
          </div>
          {serviceStats.map((s, i) => (
            <div key={i} style={{ marginBottom: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                <span style={{ fontSize: 13, color: theme.text }}>{s.name}</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: ACCENT }}>{s.count} RDVs</span>
              </div>
              <div style={{ height: 8, background: '#f3f4f6', borderRadius: 4, overflow: 'hidden' }}>
                <div style={{
                  height: '100%', background: ACCENT,
                  opacity: 0.7 + (i * 0.06),
                  borderRadius: 4,
                  '--target-width': `${(s.count / maxSvc) * 100}%`,
                  animation: `growBar 1s ease ${i * 0.12}s both`,
                }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
