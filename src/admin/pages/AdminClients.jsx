import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { T } from '../../i18n/strings';
import { ACCENT, ACCENT_LIGHT, theme } from '../../config/theme';
import { usePersistentState } from '../../hooks/usePersistentState';
import { useIsMobile } from '../../hooks/useIsMobile';
import { MOCK_CLIENTS } from '../../data/mockData';

const COLUMNS = ['nom_c', 'prenom_c', 'type_c', 'email', 'phone'];
const LABELS = { nom_c: 'Nom', prenom_c: 'Prénom', type_c: 'Type', email: 'E-mail', phone: 'Téléphone' };

export default function AdminClients() {
  const isMobile = useIsMobile();
  const [items, setItems] = usePersistentState('admin:clients', MOCK_CLIENTS);
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [formData, setFormData] = useState({});
  const [search, setSearch] = useState('');

  useEffect(() => { if (window.lucide) window.lucide.createIcons(); });

  const filtered = items.filter(it =>
    Object.values(it).some(v => String(v).toLowerCase().includes(search.toLowerCase()))
  );

  const openAdd = () => {
    setEditItem(null);
    setFormData(COLUMNS.reduce((a, c) => ({ ...a, [c]: '' }), {}));
    setShowModal(true);
  };
  const openEdit = (it) => { setEditItem(it); setFormData({ ...it }); setShowModal(true); };
  const remove = (id) => { if (window.confirm(T.confirmDelete)) setItems(p => p.filter(i => i.id !== id)); };
  const save = () => {
    if (editItem) setItems(p => p.map(i => i.id === editItem.id ? { ...i, ...formData } : i));
    else setItems(p => [...p, { ...formData, id: 'c' + Date.now() }]);
    setShowModal(false);
  };

  return (
    <div className="page-enter">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, color: theme.text, fontFamily: "'Playfair Display', serif" }}>{T.clients}</h2>
        <button onClick={openAdd} style={{ display: 'flex', alignItems: 'center', gap: 8, background: ACCENT, color: '#fff', border: 'none', borderRadius: 10, padding: '9px 18px', fontSize: 14, fontWeight: 500, cursor: 'pointer' }}>
          <i data-lucide="plus" style={{ width: 16, height: 16 }}></i> {T.add}
        </button>
      </div>

      {/* Search */}
      <div style={{ position: 'relative', marginBottom: 16, maxWidth: 360 }}>
        <i data-lucide="search" style={{ position: 'absolute', insetInlineStart: 12, top: '50%', transform: 'translateY(-50%)', width: 15, height: 15, color: theme.textLight }}></i>
        <input
          value={search} onChange={e => setSearch(e.target.value)} placeholder={T.search}
          style={{ width: '100%', padding: '9px 12px 9px 36px', border: `1.5px solid ${theme.border}`, borderRadius: 10, fontSize: 14, outline: 'none', background: theme.inputBg }}
        />
      </div>

      {isMobile ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {filtered.map((it, i) => (
            <div key={it.id} className="slide-left" style={{ background: theme.card, borderRadius: 12, padding: 16, boxShadow: '0 2px 8px rgba(0,0,0,.05)', animationDelay: `${i*0.05}s` }}>
              {COLUMNS.map(c => (
                <div key={c} style={{ display: 'flex', gap: 8, marginBottom: 4 }}>
                  <span style={{ fontSize: 12, color: theme.textLight, minWidth: 80 }}>{LABELS[c]}</span>
                  <span style={{ fontSize: 13, fontWeight: 500 }}>{it[c]}</span>
                </div>
              ))}
              <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                <button onClick={() => openEdit(it)} style={{ flex: 1, padding: '7px', background: ACCENT_LIGHT, color: ACCENT, border: 'none', borderRadius: 8, fontSize: 13, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                  <i data-lucide="pencil" style={{ width: 13, height: 13 }}></i> {T.edit}
                </button>
                <button onClick={() => remove(it.id)} style={{ flex: 1, padding: '7px', background: '#fee2e2', color: '#ef4444', border: 'none', borderRadius: 8, fontSize: 13, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                  <i data-lucide="trash-2" style={{ width: 13, height: 13 }}></i> {T.delete}
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ background: theme.card, borderRadius: 14, boxShadow: '0 2px 12px rgba(0,0,0,.06)', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#f9fafb' }}>
                {COLUMNS.map(c => (
                  <th key={c} style={{ padding: '12px 16px', textAlign: 'start', fontSize: 12, fontWeight: 600, color: theme.textLight, textTransform: 'uppercase', letterSpacing: '.5px' }}>{LABELS[c]}</th>
                ))}
                <th style={{ padding: '12px 16px', textAlign: 'end', fontSize: 12, fontWeight: 600, color: theme.textLight, textTransform: 'uppercase', letterSpacing: '.5px' }}>{T.actions}</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((it, i) => (
                <tr key={it.id} className="slide-left" style={{ borderTop: `1px solid ${theme.border}`, animationDelay: `${i*0.04}s` }}
                  onMouseEnter={e => e.currentTarget.style.background = '#fafafa'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  {COLUMNS.map(c => (
                    <td key={c} style={{ padding: '12px 16px', fontSize: 14, color: theme.text }}>
                      {c === 'type_c' ? (
                        <span style={{ fontSize: 12, padding: '3px 10px', borderRadius: 20, background: it[c] === 'individu' ? ACCENT_LIGHT : '#e0f2fe', color: it[c] === 'individu' ? ACCENT : '#0369a1', fontWeight: 500 }}>
                          {it[c] === 'individu' ? T.individu : T.institution}
                        </span>
                      ) : it[c]}
                    </td>
                  ))}
                  <td style={{ padding: '12px 16px', textAlign: 'end' }}>
                    <button onClick={() => openEdit(it)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: ACCENT, marginInlineEnd: 8 }} title={T.edit}>
                      <i data-lucide="pencil" style={{ width: 16, height: 16 }}></i>
                    </button>
                    <button onClick={() => remove(it.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444' }} title={T.delete}>
                      <i data-lucide="trash-2" style={{ width: 16, height: 16 }}></i>
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={COLUMNS.length + 1} style={{ padding: 32, textAlign: 'center', color: theme.textLight, fontSize: 14 }}>{T.empty}</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal */}
      {showModal && createPortal(
        <div dir="ltr" style={{ position: 'fixed', inset: 0, zIndex: 3000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)' }} onClick={() => setShowModal(false)} />
          <div className="pop-in" style={{ background: '#fff', borderRadius: 16, padding: 28, width: '100%', maxWidth: 500, position: 'relative', boxShadow: '0 20px 60px rgba(0,0,0,.2)' }}>
            <h3 style={{ marginBottom: 20, fontSize: 17, fontWeight: 700 }}>{editItem ? T.edit : T.add} — {T.clients}</h3>
            {COLUMNS.map(c => (
              <div key={c} style={{ marginBottom: 14 }}>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 500, marginBottom: 5, color: '#374151' }}>{LABELS[c]}</label>
                {c === 'type_c' ? (
                  <select value={formData[c] || ''} onChange={e => setFormData(p => ({ ...p, [c]: e.target.value }))}
                    style={{ width: '100%', padding: '9px 12px', border: `1.5px solid ${theme.border}`, borderRadius: 8, fontSize: 14, background: theme.inputBg, outline: 'none' }}>
                    <option value="individu">{T.individu}</option>
                    <option value="institution">{T.institution}</option>
                  </select>
                ) : (
                  <input value={formData[c] || ''} onChange={e => setFormData(p => ({ ...p, [c]: e.target.value }))}
                    style={{ width: '100%', padding: '9px 12px', border: `1.5px solid ${theme.border}`, borderRadius: 8, fontSize: 14, background: theme.inputBg, outline: 'none' }} />
                )}
              </div>
            ))}
            <div style={{ display: 'flex', gap: 10, marginTop: 20, justifyContent: 'flex-end' }}>
              <button onClick={() => setShowModal(false)} style={{ padding: '9px 20px', background: '#f3f4f6', border: 'none', borderRadius: 8, fontSize: 14, cursor: 'pointer' }}>{T.cancel}</button>
              <button onClick={save} style={{ padding: '9px 20px', background: ACCENT, color: '#fff', border: 'none', borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>{T.save}</button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
