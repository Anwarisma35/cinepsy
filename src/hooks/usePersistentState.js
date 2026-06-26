import { useState, useEffect } from 'react';
import { load, save } from '../lib/storage';

export function usePersistentState(key, seed) {
  const [s, set] = useState(() => load(key, seed));
  useEffect(() => save(key, s), [key, s]);
  return [s, set];
}
