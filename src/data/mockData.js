export const MOCK_CLIENTS = [
  { id: 'c001', nom_c: 'Benali', prenom_c: 'Karim', type_c: 'individu', email: 'karim.benali@email.dz', phone: '0551234567' },
  { id: 'c002', nom_c: 'Hamidou', prenom_c: 'Sara', type_c: 'individu', email: 'sara.h@email.dz', phone: '0661234567' },
  { id: 'c003', nom_c: 'Lycée El Idrissi', prenom_c: '—', type_c: 'institution', email: 'contact@elidrissi.dz', phone: '021123456' },
  { id: 'c004', nom_c: 'Meziane', prenom_c: 'Riad', type_c: 'individu', email: 'riad.m@email.dz', phone: '0771234567' },
  { id: 'c005', nom_c: 'EPSP Bab El Oued', prenom_c: '—', type_c: 'institution', email: 'info@epsp.dz', phone: '021654321' },
  { id: 'c006', nom_c: 'Takouk', prenom_c: 'Nadia', type_c: 'individu', email: 'nadia.t@email.dz', phone: '0551122334' },
];

export const MOCK_SERVICES = [
  { id: 's001', nom_s: 'Psychodrame individuel', description: 'Séance individuelle de psychodrame avec mise en scène et jeux de rôle.', tarif: '3500 DA' },
  { id: 's002', nom_s: 'Théâtre thérapeutique collectif', description: 'Atelier collectif de théâtre comme outil thérapeutique.', tarif: '2000 DA' },
  { id: 's003', nom_s: 'Atelier expression émotionnelle', description: 'Atelier dédié à l\'expression libre des émotions à travers les arts.', tarif: '1800 DA' },
  { id: 's004', nom_s: 'Accompagnement psychologique', description: 'Suivi thérapeutique régulier assuré par un psychologue clinicien.', tarif: '4000 DA' },
  { id: 's005', nom_s: 'Programme institutionnel B2B', description: 'Programme sur mesure pour institutions (écoles, entreprises).', tarif: 'Sur devis' },
];

export const MOCK_RDVS = [
  { id: 'r001', client: 'Benali Karim', service: 'Psychodrame individuel', dates_heurs: '2026-07-05 10:00', statuts: 'confirme' },
  { id: 'r002', client: 'Hamidou Sara', service: 'Atelier expression émotionnelle', dates_heurs: '2026-07-06 14:00', statuts: 'enAttente' },
  { id: 'r003', client: 'Lycée El Idrissi', service: 'Programme institutionnel B2B', dates_heurs: '2026-07-08 09:00', statuts: 'confirme' },
  { id: 'r004', client: 'Meziane Riad', service: 'Théâtre thérapeutique collectif', dates_heurs: '2026-07-09 15:30', statuts: 'enAttente' },
  { id: 'r005', client: 'Takouk Nadia', service: 'Accompagnement psychologique', dates_heurs: '2026-07-10 11:00', statuts: 'confirme' },
  { id: 'r006', client: 'EPSP Bab El Oued', service: 'Programme institutionnel B2B', dates_heurs: '2026-07-12 10:00', statuts: 'enAttente' },
];

export const MOCK_PARTENAIRES = [
  { id: 'p001', nom_p: 'Association Nour', type_p: 'Violence conjugale', contact: 'nour@asso.dz' },
  { id: 'p002', nom_p: 'Centre d\'Écoute Jeunesse', type_p: 'Pressions scolaires', contact: 'ecoute@cejdz.org' },
  { id: 'p003', nom_p: 'Réseau Santé Mentale Algérie', type_p: 'Colère & Gestion émotionnelle', contact: 'contact@rsma.dz' },
];

export const MOCK_NOTIFICATIONS = [
  { id: 'n1', text: 'Nouveau RDV confirmé — Benali Karim', time: 'Il y a 5 min', read: false },
  { id: 'n2', text: 'Rappel : Atelier collectif demain à 14h', time: 'Il y a 1h', read: false },
  { id: 'n3', text: 'Message de Hamidou Sara', time: 'Il y a 3h', read: true },
];

export const MOCK_MESSAGES = [
  { id: 'm1', from: 'Benali Karim', text: 'Bonjour, est-ce que ma séance de jeudi est bien confirmée ?', time: '10:23', read: false },
  { id: 'm2', from: 'Centre d\'Écoute Jeunesse', text: 'Partenariat — programme septembre 2026 à discuter.', time: 'Hier', read: true },
  { id: 'm3', from: 'Meziane Riad', text: 'Merci pour la séance, ça m\'a vraiment aidé.', time: 'Lun', read: true },
];
