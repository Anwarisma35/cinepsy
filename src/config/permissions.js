// Role-based access control
// Each role lists the admin page slugs it can access.
// '' = Dashboard (always shown to anyone who can access admin)

export const ROLE_PAGES = {
  'Admin': ['', 'clients', 'services', 'rdvs', 'partenaires', 'rapports'],
  'Spécialiste en psychodrame': ['rdvs', 'clients'],
  'Psychologue clinicien':      ['rdvs', 'clients'],
  'Spécialiste en arts expressifs': ['rdvs'],
  'Animateur d\'ateliers':      ['rdvs'],
};

// Only Admin can reach the /admin panel at all
export const ADMIN_ROLES = ['Admin'];

// These roles get a limited panel
export const STAFF_ROLES = [
  'Spécialiste en psychodrame',
  'Psychologue clinicien',
  'Spécialiste en arts expressifs',
  'Animateur d\'ateliers',
];

export const canAccess = (role, slug) => {
  const pages = ROLE_PAGES[role] || [];
  return pages.includes(slug);
};

// Map each role to the service keywords it handles.
// RDVs whose service name includes any of these keywords are shown to that role.
// Admin sees everything (no filter).
export const ROLE_SERVICE_FILTER = {
  'Spécialiste en psychodrame':     ['psychodrame'],
  'Psychologue clinicien':          ['psychologique', 'accompagnement'],
  'Spécialiste en arts expressifs': ['expression', 'arts', 'atelier'],
  'Animateur d\'ateliers':          ['atelier', 'collectif'],
};

/**
 * Filter an array of RDV objects based on the logged-in role.
 * Admin gets everything. Staff get only RDVs whose service matches their keywords.
 */
export const filterRdvsByRole = (rdvs, role) => {
  if (role === 'Admin') return rdvs;
  const keywords = ROLE_SERVICE_FILTER[role] || [];
  if (keywords.length === 0) return rdvs; // fallback: show all
  return rdvs.filter(r =>
    keywords.some(kw => (r.service || '').toLowerCase().includes(kw.toLowerCase()))
  );
};
