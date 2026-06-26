import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { T } from '../../i18n/strings';
import { ACCENT, ACCENT_LIGHT, theme } from '../../config/theme';
import { usePersistentState } from '../../hooks/usePersistentState';
import { useIsMobile } from '../../hooks/useIsMobile';
import { MOCK_SERVICES } from '../../data/mockData';

const COLUMNS = ['nom_s', 'description', 'tarif'];
const LABELS = { nom_s: 'Nom du service', description: 'Description', tarif: 'Tarif' };

export default function AdminServices() {
  const isMobile = useIsMobile();
  const [items, setItems] = usePersistentState('admin:services', MOCK_SERVICES);
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [formData, setFormData] = useState({});
  const [search, setSearch] = useState('');

  useEffect(() => { if (window.lucide) window.lucide.createIcons(); });

  const filtered = items.filter(it =>
    Object.values(it).some(v => String(v).toLowerCase().includes(search.toLowerCase()))
  );

  const openAdd = () => { setEditItem(null); setFormData(COLUMNS.reduce((a, c) => ({ ...a, [c]: '' }), {})); setShowModal(true); };
  const openEdit = (it) => { setEditItem(it); setFormData({ ...it }); setShowModal(true); };
  const remove = (id) => { if (window.confirm(T.confirmDelete)) setItems(p => p.filter(i => i.id !== id)); };
  const save = () => {
    if (editItem) setItems(p => p.map(i => i.id === editItem.id ? { ...i, ...formData } : i));
    else setItems(p => [...p, { ...formData, id: 's' + Date.now() }]);
    setShowModal(false);
  };

  return (
    <div className="page-enter">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, color: theme.text, fontFamily: "'Playfair Display', serif" }}>{T.services}</h2>
        <button onClick={openAdd} style={{ display: 'flex', alignItems: 'center', gap: 8, background: ACCENT, color: '#fff', border: 'none', borderRadius: 10, padding: '9px 18px', fontSize: 14, fontWeight: 500, cursor: 'pointer' }}>
          <i data-lucide="plus" style={{ width: 16, height: 16 }}></i> {T.add}
        </button>
      </div>

      <div style={{ position: 'relative', marginBottom: 16, maxWidth: 360 }}>
        <i data-lucide="search" style={{ position: 'absolute', insetInlineStart: 12, top: '50%', transform: 'translateY(-50%)', width: 15, height: 15, color: theme.textLight }}></i>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder={T.search}
          style={{ width: '100%', padding: '9px 12px 9px 36px', border: `1.5px solid ${theme.border}`, borderRadius: 10, fontSize: 14, outline: 'none', background: theme.inputBg }} />
      </div>

      {isMobile ? (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 14 }}>
          {filtered.map((it, i) => (
            <div key={it.id} className="pop-in" style={{ background: theme.card, borderRadius: 14, padding: 18, boxShadow: '0 2px 10px rgba(0,0,0,.06)', borderTop: `3px solid ${ACCENT}`, animationDelay: `${i*0.07}s` }}>
              <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 6 }}>{it.nom_s}</div>
              <div style={{ fontSize: 13, color: theme.textLight, marginBottom: 8 }}>{it.description}</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 700, color: ACCENT }}>{it.tarif}</span>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button onClick={() => openEdit(it)} style={{ background: ACCENT_LIGHT, color: ACCENT, border: 'none', borderRadius: 7, padding: '6px 12px', fontSize: 13, cursor: 'pointer' }}>{T.edit}</button>
                  <button onClick={() => remove(it.id)} style={{ background: '#fee2e2', color: '#ef4444', border: 'none', borderRadius: 7, padding: '6px 12px', fontSize: 13, cursor: 'pointer' }}>{T.delete}</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
          {filtered.map((it, i) => (
            <div key={it.id} className="pop-in" style={{ background: theme.card, borderRadius: 16, padding: 22, boxShadow: '0 2px 12px rgba(0,0,0,.06)', borderTop: `3px solid ${ACCENT}`, animationDelay: `${i*0.07}s` }}>
              <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 8, color: theme.text }}>{it.nom_s}</div>
              <div style={{ fontSize: 13, color: theme.textLight, lineHeight: 1.6, marginBottom: 14, minHeight: 50 }}>{it.description}</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 700, color: ACCENT, fontSize: 15 }}>{it.tarif}</span>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button onClick={() => openEdit(it)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: ACCENT }} title={T.edit}>
                    <i data-lucide="pencil" style={{ width: 17, height: 17 }}></i>
                  </button>
                  <button onClick={() => remove(it.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444' }} title={T.delete}>
                    <i data-lucide="trash-2" style={{ width: 17, height: 17 }}></i>
                  </button>
                </div>
              </div>
            </div>
          ))}
          {filtered.length === 0 && <div style={{ padding: 32, textAlign: 'center', color: theme.textLight }}>{T.empty}</div>}
        </div>
      )}

      {showModal && createPortal(
        <div dir="ltr" style={{ position: 'fixed', inset: 0, zIndex: 3000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)' }} onClick={() => setShowModal(false)} />
          <div className="pop-in" style={{ background: '#fff', borderRadius: 16, padding: 28, width: '100%', maxWidth: 500, position: 'relative', boxShadow: '0 20px 60px rgba(0,0,0,.2)' }}>
            <h3 style={{ marginBottom: 20, fontSize: 17, fontWeight: 700 }}>{editItem ? T.edit : T.add} — {T.services}</h3>
            {COLUMNS.map(c => (
              <div key={c} style={{ marginBottom: 14 }}>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 500, marginBottom: 5 }}>{LABELS[c]}</label>
                {c === 'description' ? (
                  <textarea value={formData[c] || ''} onChange={e => setFormData(p => ({ ...p, [c]: e.target.value }))} rows={3}
                    style={{ width: '100%', padding: '9px 12px', border: `1.5px solid ${theme.border}`, borderRadius: 8, fontSize: 14, background: theme.inputBg, outline: 'none', resize: 'vertical' }} />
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
