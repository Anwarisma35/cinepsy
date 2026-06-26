import React, { useState, useEffect } from 'react';
import { ACCENT, ACCENT_LIGHT, theme } from '../../config/theme';
import { T } from '../../i18n/strings';

export default function ParametresPage() {
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [smsNotifs, setSmsNotifs] = useState(false);
  const [lang, setLang] = useState('fr');
  const [saved, setSaved] = useState(false);

  useEffect(() => { if (window.lucide) window.lucide.createIcons(); });

  const save = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const Toggle = ({ value, onChange }) => (
    <button onClick={() => onChange(!value)} style={{
      width: 46, height: 26, borderRadius: 13, border: 'none', cursor: 'pointer',
      background: value ? ACCENT : '#d1d5db', position: 'relative', transition: 'background .2s',
    }}>
      <div style={{
        width: 20, height: 20, borderRadius: '50%', background: '#fff',
        position: 'absolute', top: 3, insetInlineStart: value ? 23 : 3,
        transition: 'inset-inline-start .2s', boxShadow: '0 1px 4px rgba(0,0,0,.2)',
      }}></div>
    </button>
  );

  return (
    <div style={{ maxWidth: 600, margin: '0 auto', padding: '32px 20px' }}>
      <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 28, color: theme.text, fontFamily: "'Playfair Display', serif" }}>
        {T.settings}
      </h1>

      {saved && (
        <div style={{ background: '#dcfce7', color: '#166534', borderRadius: 10, padding: '12px 16px', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8, fontSize: 14 }}>
          <i data-lucide="check-circle" style={{ width: 16, height: 16 }}></i>
          {T.settingsSaved}
        </div>
      )}

      {/* Account section */}
      <div style={{ background: '#fff', borderRadius: 16, padding: 24, marginBottom: 20, boxShadow: '0 2px 12px rgba(0,0,0,.06)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 18, paddingBottom: 14, borderBottom: `1px solid ${theme.border}` }}>
          <i data-lucide="user" style={{ width: 18, height: 18, color: ACCENT }}></i>
          <span style={{ fontWeight: 600, fontSize: 15 }}>{T.account}</span>
        </div>
        <div style={{ marginBottom: 16 }}>
          <label style={{ display: 'block', fontSize: 13, fontWeight: 500, marginBottom: 6, color: '#374151' }}>Langue de l'interface</label>
          <select value={lang} onChange={e => setLang(e.target.value)} style={{ padding: '9px 12px', border: `1.5px solid ${theme.border}`, borderRadius: 8, fontSize: 14, background: theme.inputBg, outline: 'none', width: '100%' }}>
            <option value="fr">{T.french}</option>
          </select>
        </div>
      </div>

      {/* Notifications section */}
      <div style={{ background: '#fff', borderRadius: 16, padding: 24, marginBottom: 20, boxShadow: '0 2px 12px rgba(0,0,0,.06)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 18, paddingBottom: 14, borderBottom: `1px solid ${theme.border}` }}>
          <i data-lucide="bell" style={{ width: 18, height: 18, color: ACCENT }}></i>
          <span style={{ fontWeight: 600, fontSize: 15 }}>{T.notifications}</span>
        </div>
        {[
          { label: 'Notifications par e-mail', value: emailNotifs, onChange: setEmailNotifs },
          { label: 'Notifications par SMS', value: smsNotifs, onChange: setSmsNotifs },
        ].map((item, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: i === 0 ? 16 : 0 }}>
            <span style={{ fontSize: 14 }}>{item.label}</span>
            <Toggle value={item.value} onChange={item.onChange} />
          </div>
        ))}
      </div>

      {/* Privacy section */}
      <div style={{ background: '#fff', borderRadius: 16, padding: 24, marginBottom: 24, boxShadow: '0 2px 12px rgba(0,0,0,.06)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14, paddingBottom: 14, borderBottom: `1px solid ${theme.border}` }}>
          <i data-lucide="shield" style={{ width: 18, height: 18, color: ACCENT }}></i>
          <span style={{ fontWeight: 600, fontSize: 15 }}>{T.privacy}</span>
        </div>
        <div style={{ fontSize: 14, color: theme.textLight, lineHeight: 1.7 }}>
          Toutes vos données sont traitées avec la plus grande confidentialité. Cinépsy respecte les normes de protection des données personnelles et ne partage aucune information sans votre consentement.
        </div>
        <div style={{ marginTop: 14, display: 'flex', gap: 10 }}>
          <div style={{ padding: '8px 14px', background: ACCENT_LIGHT, borderRadius: 8, fontSize: 13, color: ACCENT, display: 'flex', alignItems: 'center', gap: 6 }}>
            <i data-lucide="lock" style={{ width: 13, height: 13 }}></i>
            Données chiffrées
          </div>
          <div style={{ padding: '8px 14px', background: '#dcfce7', borderRadius: 8, fontSize: 13, color: '#166534', display: 'flex', alignItems: 'center', gap: 6 }}>
            <i data-lucide="check-circle" style={{ width: 13, height: 13 }}></i>
            100% Confidentiel
          </div>
        </div>
      </div>

      <button onClick={save} style={{ width: '100%', padding: '13px', background: ACCENT, color: '#fff', border: 'none', borderRadius: 12, fontSize: 15, fontWeight: 600, cursor: 'pointer' }}>
        {T.save}
      </button>
    </div>
  );
}
