'use client';
import { createContext, useContext } from 'react';
import { TESTI } from '@/lib/testi';

const Contesto = createContext('it');

export function LinguaProvider({ l, children }) {
  return <Contesto.Provider value={l}>{children}</Contesto.Provider>;
}

/** [codice lingua, testi] */
export function useLingua() {
  const l = useContext(Contesto);
  return [l, TESTI[l]];
}
