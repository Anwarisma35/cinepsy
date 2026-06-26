import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ACCENT, ACCENT_DARK, ACCENT_LIGHT, COLOR_BG, theme } from '../../config/theme';
import { T } from '../../i18n/strings';
import { MOCK_SERVICES } from '../../data/mockData';
import { useIsMobile } from '../../hooks/useIsMobile';
import { usePersistentState } from '../../hooks/usePersistentState';
import { MOCK_RDVS } from '../../data/mockData';

const TESTIMONIALS = [
  { name: 'Amina B.', text: 'Les séances de psychodrame m\'ont aidée à exprimer des émotions enfouies depuis des années. Je me sens tellement libérée.', stars: 5 },
  { name: 'Yacine M.', text: 'L\'atelier collectif m\'a appris à comprendre mes réactions émotionnelles dans un cadre bienveillant et sécurisé.', stars: 5 },
  { name: 'Fatima H.', text: 'Grâce à Cinépsy, j\'ai pu surmonter un traumatisme et retrouver confiance en moi. Merci à toute l\'équipe.', stars: 5 },
];

const STATS = [
  { value: '200+', label: 'Patients accompagnés' },
  { value: '5',    label: 'Spécialistes certifiés' },
  { value: '3',    label: 'Types de thérapie' },
  { value: '100%', label: 'Confidentialité garantie' },
];

export default function HomePage() {
  const isMobile = useIsMobile();
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  // Booking modal state
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingService, setBookingService] = useState(null);
  const [bookingForm, setBookingForm] = useState({ nom: '', email: '', phone: '', date: '', time: '', notes: '' });
  const [bookingDone, setBookingDone] = useState(false);
  const [rdvs, setRdvs] = usePersistentState('admin:rdvs', MOCK_RDVS);

  useEffect(() => { if (window.lucide) window.lucide.createIcons(); });

  const scrollToServices = (e) => {
    e.preventDefault();
    document.getElementById('services-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = (e) => {
    e.preventDefault();
    document.getElementById('contact-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  // ── Time-slot logic ──
  // Build a Set of "YYYY-MM-DDTHH:MM" strings that are already taken
  const takenSlots = new Set(
    rdvs
      .filter(r => r.statuts === 'confirme' || r.statuts === 'enAttente')
      .map(r => {
        // Normalise stored value to "YYYY-MM-DDTHH:MM"
        const raw = r.dates_heurs || '';
        // Handle "2026-07-05 10:00" and "2026-07-05T10:00" formats
        return raw.replace(' ', 'T').slice(0, 16);
      })
  );

  const TIME_SLOTS = [
    '08:00','08:30','09:00','09:30','10:00','10:30',
    '11:00','11:30','14:00','14:30','15:00','15:30',
    '16:00','16:30','17:00','17:30',
  ];

  const isSlotTaken = (date, time) => takenSlots.has(`${date}T${time}`);

  // Min date = today
  const todayStr = new Date().toISOString().split('T')[0];

  const openBooking = (service) => {
    setBookingService(service);
    setBookingForm({ nom: '', email: '', phone: '', date: '', time: '', notes: '' });
    setBookingDone(false);
    setBookingOpen(true);
  };

  const submitBooking = (e) => {
    e.preventDefault();
    if (!bookingForm.date || !bookingForm.time) return;
    setRdvs(prev => [...prev, {
      id: 'r' + Date.now(),
      client: bookingForm.nom,
      service: bookingService.nom_s,
      dates_heurs: `${bookingForm.date}T${bookingForm.time}`,
      statuts: 'enAttente',
    }]);
    setBookingDone(true);
  };

  const handleContact = (e) => {
    e.preventDefault();
    setSent(true);
    setContactForm({ name: '', email: '', message: '' });
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <div>
      {/* ── HERO ── */}
      <section style={{
        position: 'relative', minHeight: '90vh',
        background: `linear-gradient(135deg, ${ACCENT_DARK} 0%, ${ACCENT} 60%, #7C75CC 100%)`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        overflow: 'hidden', padding: '60px 24px',
      }}>
        {/* Decorative blobs */}
        <div style={{ position: 'absolute', top: '10%', insetInlineEnd: '5%', width: 300, height: 300, borderRadius: '50%', background: 'rgba(255,255,255,0.05)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '5%', insetInlineStart: '3%', width: 200, height: 200, borderRadius: '50%', background: 'rgba(255,255,255,0.07)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', top: '40%', insetInlineStart: '15%', width: 120, height: 120, borderRadius: '50%', background: 'rgba(255,255,255,0.04)', pointerEvents: 'none' }} />

        <div className="page-enter" style={{ textAlign: 'center', color: '#fff', maxWidth: 680, position: 'relative', zIndex: 1 }}>
          <div style={{ marginBottom: 24 }}>
            <img src="./Cinepsy.JPG" alt="Cinépsy" style={{ height: 90, borderRadius: 18, objectFit: 'contain', boxShadow: '0 12px 40px rgba(0,0,0,0.3)' }}
              onError={e => { e.target.style.display = 'none'; }} />
          </div>
          <h1 style={{ fontSize: isMobile ? 28 : 44, fontWeight: 700, lineHeight: 1.2, marginBottom: 16, fontFamily: "'Playfair Display', serif" }}>
            {T.heroTitle}
          </h1>
          <p style={{ fontSize: isMobile ? 15 : 18, opacity: 0.9, lineHeight: 1.7, marginBottom: 36, maxWidth: 560, margin: '0 auto 36px' }}>
            {T.heroSubtitle}
          </p>
          <button onClick={scrollToServices} style={{
            display: 'inline-block', background: '#fff', color: ACCENT,
            padding: '14px 36px', borderRadius: 50, fontWeight: 700, fontSize: 16,
            boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
            transition: 'transform .2s, box-shadow .2s',
            border: 'none', cursor: 'pointer',
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,0.3)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.2)'; }}
          >
            {T.heroCta}
          </button>
        </div>
      </section>

      {/* ── STATS ── */}
      <section style={{ background: '#1a1a2e', padding: '40px 24px' }}>
        <div style={{
          maxWidth: 900, margin: '0 auto',
          display: 'grid', gridTemplateColumns: `repeat(${isMobile ? 2 : 4}, 1fr)`, gap: 16,
        }}>
          {STATS.map((s, i) => (
            <div key={i} className="pop-in" style={{ textAlign: 'center', animationDelay: `${i * 0.1}s` }}>
              <div style={{ fontSize: isMobile ? 28 : 36, fontWeight: 700, color: '#a89ff5', fontFamily: "'Playfair Display', serif" }}>{s.value}</div>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services-section" style={{ padding: isMobile ? '48px 20px' : '72px 40px', background: '#f9f9fb' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <h2 style={{ fontSize: isMobile ? 24 : 32, fontWeight: 700, color: theme.text, fontFamily: "'Playfair Display', serif" }}>{T.servicesTitle}</h2>
            <div style={{ width: 60, height: 3, background: ACCENT, margin: '14px auto 0', borderRadius: 2 }}></div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fill, minmax(260px, 1fr))', gap: 20 }}>
            {MOCK_SERVICES.map((s, i) => (
              <div key={s.id} className="pop-in" style={{
                background: '#fff', borderRadius: 16, padding: 24,
                boxShadow: '0 2px 12px rgba(0,0,0,.06)', borderTop: `3px solid ${ACCENT}`,
                animationDelay: `${i * 0.08}s`, transition: 'transform .2s, box-shadow .2s',
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,.12)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,.06)'; }}
              >
                <div style={{ width: 44, height: 44, borderRadius: 12, background: ACCENT_LIGHT, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
                  <i data-lucide="heart-handshake" style={{ width: 20, height: 20, color: ACCENT }}></i>
                </div>
                <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 8, color: theme.text }}>{s.nom_s}</h3>
                <p style={{ fontSize: 13, color: theme.textLight, lineHeight: 1.6, marginBottom: 14 }}>{s.description}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 700, color: ACCENT }}>{s.tarif}</span>
                  <button onClick={() => openBooking(s)} style={{
                    fontSize: 13, color: ACCENT, fontWeight: 600,
                    display: 'flex', alignItems: 'center', gap: 4,
                    background: ACCENT_LIGHT, border: 'none', cursor: 'pointer',
                    padding: '6px 14px', borderRadius: 20,
                  }}>
                    Réserver <i data-lucide="arrow-right" style={{ width: 13, height: 13 }}></i>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── À PROPOS ── */}
      <section style={{ padding: isMobile ? '48px 20px' : '72px 40px', background: '#fff' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: 48, alignItems: 'center' }}>
          <div className="slide-left">
            <h2 style={{ fontSize: isMobile ? 24 : 32, fontWeight: 700, color: theme.text, fontFamily: "'Playfair Display', serif", marginBottom: 16 }}>{T.aboutTitle}</h2>
            <div style={{ width: 50, height: 3, background: ACCENT, borderRadius: 2, marginBottom: 20 }}></div>
            <p style={{ fontSize: 15, color: theme.textLight, lineHeight: 1.8, marginBottom: 20 }}>{T.aboutText}</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                'Séances individuelles et collectives',
                'Ateliers de psychodrame et théâtre thérapeutique',
                'Accompagnement par des spécialistes certifiés',
                'Confidentialité totale garantie',
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 22, height: 22, borderRadius: '50%', background: ACCENT_LIGHT, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <i data-lucide="check" style={{ width: 12, height: 12, color: ACCENT }}></i>
                  </div>
                  <span style={{ fontSize: 14, color: theme.text }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ position: 'relative' }}>
            <img
              src="https://picsum.photos/seed/theater-therapy/540/380"
              alt="Thérapie par le théâtre"
              style={{ width: '100%', height: 320, objectFit: 'cover', borderRadius: 20, boxShadow: '0 16px 48px rgba(0,0,0,.12)' }}
              onError={e => e.target.style.display = 'none'}
            />
            <div style={{
              position: 'absolute', bottom: -20, insetInlineEnd: -20,
              background: ACCENT, color: '#fff', borderRadius: 14, padding: '16px 20px',
              boxShadow: '0 8px 24px rgba(83,74,183,0.4)',
            }}>
              <div style={{ fontSize: 24, fontWeight: 700, fontFamily: "'Playfair Display', serif" }}>10+</div>
              <div style={{ fontSize: 12 }}>Années d'expérience</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TÉMOIGNAGES ── */}
      <section style={{ padding: isMobile ? '48px 20px' : '72px 40px', background: '#f9f9fb' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <h2 style={{ fontSize: isMobile ? 24 : 32, fontWeight: 700, color: theme.text, fontFamily: "'Playfair Display', serif" }}>{T.testimonialsTitle}</h2>
            <div style={{ width: 60, height: 3, background: ACCENT, margin: '14px auto 0', borderRadius: 2 }}></div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: 20 }}>
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="pop-in" style={{
                background: '#fff', borderRadius: 16, padding: 24,
                boxShadow: '0 2px 12px rgba(0,0,0,.06)', animationDelay: `${i * 0.1}s`,
              }}>
                <div style={{ display: 'flex', gap: 2, marginBottom: 14 }}>
                  {Array.from({ length: t.stars }).map((_, j) => (
                    <i key={j} data-lucide="star" style={{ width: 16, height: 16, color: '#F59E0B' }}></i>
                  ))}
                </div>
                <p style={{ fontSize: 14, color: theme.textLight, lineHeight: 1.7, marginBottom: 16, fontStyle: 'italic' }}>"{t.text}"</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(t.name)}&background=534AB7&color=fff&size=40`} alt={t.name} style={{ width: 40, height: 40, borderRadius: '50%' }} />
                  <span style={{ fontWeight: 600, fontSize: 14 }}>{t.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact-section" style={{ padding: isMobile ? '48px 20px' : '72px 40px', background: '#fff' }}>
        <div style={{ maxWidth: 760, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <h2 style={{ fontSize: isMobile ? 24 : 32, fontWeight: 700, color: theme.text, fontFamily: "'Playfair Display', serif" }}>{T.contactTitle}</h2>
            <div style={{ width: 60, height: 3, background: ACCENT, margin: '14px auto 0', borderRadius: 2 }}></div>
          </div>

          {sent && (
            <div style={{ background: '#dcfce7', color: '#166534', borderRadius: 10, padding: '14px 18px', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
              <i data-lucide="check-circle" style={{ width: 18, height: 18 }}></i>
              {T.contactSent}
            </div>
          )}

          <form onSubmit={handleContact} style={{ background: '#f9f9fb', borderRadius: 20, padding: isMobile ? 24 : 36 }}>
            <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: 16, marginBottom: 16 }}>
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 500, marginBottom: 6 }}>{T.contactName}</label>
                <input value={contactForm.name} onChange={e => setContactForm(p => ({ ...p, name: e.target.value }))} required
                  style={{ width: '100%', padding: '11px 14px', border: `1.5px solid ${theme.border}`, borderRadius: 10, fontSize: 14, outline: 'none', background: '#fff' }}
                  onFocus={e => e.target.style.borderColor = ACCENT} onBlur={e => e.target.style.borderColor = theme.border} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 500, marginBottom: 6 }}>{T.contactEmail}</label>
                <input type="email" value={contactForm.email} onChange={e => setContactForm(p => ({ ...p, email: e.target.value }))} required
                  style={{ width: '100%', padding: '11px 14px', border: `1.5px solid ${theme.border}`, borderRadius: 10, fontSize: 14, outline: 'none', background: '#fff' }}
                  onFocus={e => e.target.style.borderColor = ACCENT} onBlur={e => e.target.style.borderColor = theme.border} />
              </div>
            </div>
            <div style={{ marginBottom: 20 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 500, marginBottom: 6 }}>{T.contactMessage}</label>
              <textarea value={contactForm.message} onChange={e => setContactForm(p => ({ ...p, message: e.target.value }))} required rows={5}
                style={{ width: '100%', padding: '11px 14px', border: `1.5px solid ${theme.border}`, borderRadius: 10, fontSize: 14, outline: 'none', background: '#fff', resize: 'vertical' }}
                onFocus={e => e.target.style.borderColor = ACCENT} onBlur={e => e.target.style.borderColor = theme.border} />
            </div>
            <button type="submit" style={{
              width: '100%', padding: '13px', background: ACCENT, color: '#fff',
              border: 'none', borderRadius: 10, fontSize: 15, fontWeight: 600, cursor: 'pointer',
              transition: 'background .2s',
            }}
              onMouseEnter={e => e.target.style.background = ACCENT_DARK}
              onMouseLeave={e => e.target.style.background = ACCENT}
            >
              {T.send}
            </button>
          </form>

          {/* Info */}
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: 16, marginTop: 28 }}>
            {[
              { icon: 'phone', text: '0676 31 03 10' },
              { icon: 'mail', text: 'contact@cinepsy.dz' },
              { icon: 'map-pin', text: 'Algérie' },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '14px 16px', background: ACCENT_LIGHT, borderRadius: 10 }}>
                <i data-lucide={item.icon} style={{ width: 18, height: 18, color: ACCENT, flexShrink: 0 }}></i>
                <span style={{ fontSize: 14, color: ACCENT, fontWeight: 500 }}>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* ── BOOKING MODAL ── */}
      {bookingOpen && createPortal(
        <div dir="ltr" style={{ position: 'fixed', inset: 0, zIndex: 3000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.55)' }} onClick={() => setBookingOpen(false)} />
          <div className="pop-in" style={{ background: '#fff', borderRadius: 20, width: '100%', maxWidth: 500, position: 'relative', boxShadow: '0 24px 64px rgba(0,0,0,0.25)', overflow: 'hidden' }}>
            {/* Modal header */}
            <div style={{ background: `linear-gradient(135deg, ${ACCENT_DARK}, ${ACCENT})`, padding: '22px 28px', color: '#fff' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ fontSize: 12, opacity: 0.8, marginBottom: 4, textTransform: 'uppercase', letterSpacing: 1 }}>Prendre rendez-vous</div>
                  <div style={{ fontSize: 18, fontWeight: 700, fontFamily: "'Playfair Display', serif" }}>{bookingService?.nom_s}</div>
                  <div style={{ fontSize: 14, opacity: 0.9, marginTop: 4 }}>{bookingService?.tarif}</div>
                </div>
                <button onClick={() => setBookingOpen(false)} style={{ background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '50%', width: 32, height: 32, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', flexShrink: 0 }}>
                  <i data-lucide="x" style={{ width: 16, height: 16 }}></i>
                </button>
              </div>
            </div>

            {/* Modal body */}
            <div style={{ padding: 28 }}>
              {bookingDone ? (
                <div style={{ textAlign: 'center', padding: '20px 0' }}>
                  <div style={{ width: 64, height: 64, borderRadius: '50%', background: '#dcfce7', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                    <i data-lucide="check-circle" style={{ width: 32, height: 32, color: '#16a34a' }}></i>
                  </div>
                  <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>Demande envoyée !</div>
                  <div style={{ fontSize: 14, color: theme.textLight, lineHeight: 1.6, marginBottom: 24 }}>
                    Votre demande de rendez-vous pour <strong>{bookingService?.nom_s}</strong> a bien été reçue. Notre équipe vous contactera pour confirmation.
                  </div>
                  <button onClick={() => setBookingOpen(false)} style={{ padding: '10px 28px', background: ACCENT, color: '#fff', border: 'none', borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>
                    Fermer
                  </button>
                </div>
              ) : (
                <form onSubmit={submitBooking}>
                  {/* Name / Email / Phone */}
                  {[
                    { key: 'nom',   label: 'Nom complet',    type: 'text',  required: true },
                    { key: 'email', label: 'Adresse e-mail', type: 'email', required: true },
                    { key: 'phone', label: 'Téléphone',      type: 'tel',   required: false },
                  ].map(f => (
                    <div key={f.key} style={{ marginBottom: 14 }}>
                      <label style={{ display: 'block', fontSize: 13, fontWeight: 500, marginBottom: 5, color: '#374151' }}>
                        {f.label} {f.required && <span style={{ color: '#ef4444' }}>*</span>}
                      </label>
                      <input
                        type={f.type}
                        required={f.required}
                        value={bookingForm[f.key]}
                        onChange={e => setBookingForm(p => ({ ...p, [f.key]: e.target.value }))}
                        style={{ width: '100%', padding: '10px 14px', border: `1.5px solid ${theme.border}`, borderRadius: 10, fontSize: 14, outline: 'none', background: theme.inputBg }}
                        onFocus={e => e.target.style.borderColor = ACCENT}
                        onBlur={e => e.target.style.borderColor = theme.border}
                      />
                    </div>
                  ))}

                  {/* Date picker */}
                  <div style={{ marginBottom: 14 }}>
                    <label style={{ display: 'block', fontSize: 13, fontWeight: 500, marginBottom: 5, color: '#374151' }}>
                      Date souhaitée <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <input
                      type="date"
                      required
                      min={todayStr}
                      value={bookingForm.date}
                      onChange={e => setBookingForm(p => ({ ...p, date: e.target.value, time: '' }))}
                      style={{ width: '100%', padding: '10px 14px', border: `1.5px solid ${theme.border}`, borderRadius: 10, fontSize: 14, outline: 'none', background: theme.inputBg }}
                      onFocus={e => e.target.style.borderColor = ACCENT}
                      onBlur={e => e.target.style.borderColor = theme.border}
                    />
                  </div>

                  {/* Time-slot grid — only shown once a date is picked */}
                  {bookingForm.date && (
                    <div style={{ marginBottom: 14 }}>
                      <label style={{ display: 'block', fontSize: 13, fontWeight: 500, marginBottom: 8, color: '#374151' }}>
                        Heure souhaitée <span style={{ color: '#ef4444' }}>*</span>
                      </label>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
                        {TIME_SLOTS.map(slot => {
                          const taken  = isSlotTaken(bookingForm.date, slot);
                          const chosen = bookingForm.time === slot;
                          return (
                            <button
                              key={slot}
                              type="button"
                              disabled={taken}
                              onClick={() => !taken && setBookingForm(p => ({ ...p, time: slot }))}
                              title={taken ? 'Créneau déjà réservé' : ''}
                              style={{
                                padding: '8px 4px', borderRadius: 8, fontSize: 13, fontWeight: 500,
                                border: chosen ? `2px solid ${ACCENT}` : `1.5px solid ${taken ? '#e5e7eb' : theme.border}`,
                                cursor: taken ? 'not-allowed' : 'pointer',
                                background: taken ? '#f3f4f6' : chosen ? ACCENT : '#fff',
                                color: taken ? '#c4c4c4' : chosen ? '#fff' : theme.text,
                                textDecoration: taken ? 'line-through' : 'none',
                                transition: 'all .15s',
                                position: 'relative',
                              }}
                            >
                              {slot}
                              {taken && (
                                <span style={{ display: 'block', fontSize: 9, color: '#c4c4c4', lineHeight: 1 }}>indispo</span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                      {!bookingForm.time && (
                        <div style={{ fontSize: 12, color: '#9ca3af', marginTop: 6 }}>Sélectionnez un créneau disponible</div>
                      )}
                    </div>
                  )}
                  <div style={{ marginBottom: 20 }}>
                    <label style={{ display: 'block', fontSize: 13, fontWeight: 500, marginBottom: 5, color: '#374151' }}>Notes / Remarques</label>
                    <textarea
                      rows={3}
                      value={bookingForm.notes}
                      onChange={e => setBookingForm(p => ({ ...p, notes: e.target.value }))}
                      placeholder="Informations supplémentaires…"
                      style={{ width: '100%', padding: '10px 14px', border: `1.5px solid ${theme.border}`, borderRadius: 10, fontSize: 14, outline: 'none', background: theme.inputBg, resize: 'vertical' }}
                      onFocus={e => e.target.style.borderColor = ACCENT}
                      onBlur={e => e.target.style.borderColor = theme.border}
                    />
                  </div>
                  <div style={{ display: 'flex', gap: 10 }}>
                    <button type="button" onClick={() => setBookingOpen(false)} style={{ flex: 1, padding: '11px', background: '#f3f4f6', border: 'none', borderRadius: 10, fontSize: 14, cursor: 'pointer', fontWeight: 500 }}>
                      Annuler
                    </button>
                    <button type="submit" disabled={!bookingForm.time} style={{ flex: 2, padding: '11px', background: bookingForm.time ? ACCENT : '#d1d5db', color: '#fff', border: 'none', borderRadius: 10, fontSize: 14, fontWeight: 700, cursor: bookingForm.time ? 'pointer' : 'not-allowed' }}>
                      Confirmer la demande
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
