const P = 'cinepsy:';

export const load = (k, fb) => {
  try {
    const r = localStorage.getItem(P + k);
    return r != null ? JSON.parse(r) : fb;
  } catch {
    return fb;
  }
};

export const save = (k, v) => {
  try {
    localStorage.setItem(P + k, JSON.stringify(v));
  } catch {}
};
