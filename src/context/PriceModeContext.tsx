import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from 'react';
import { TVA_RATE } from '@/data/catalog';

export type PriceMode = 'HT' | 'TTC';

interface PriceModeContextValue {
  mode: PriceMode;
  toggle: () => void;
  tvaRate: number;
}

const PriceModeContext = createContext<PriceModeContextValue | null>(null);

export function PriceModeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<PriceMode>('HT');

  const toggle = () =>
    setMode((prev) => (prev === 'HT' ? 'TTC' : 'HT'));

  const value: PriceModeContextValue = { mode, toggle, tvaRate: TVA_RATE };

  return (
    <PriceModeContext.Provider value={value}>
      {children}
    </PriceModeContext.Provider>
  );
}

export function usePriceMode() {
  const ctx = useContext(PriceModeContext);
  if (!ctx) throw new Error('usePriceMode must be used within PriceModeProvider');
  return ctx;
}
