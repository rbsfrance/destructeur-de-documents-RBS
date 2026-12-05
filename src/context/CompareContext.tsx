import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from 'react';
import type { Product } from '@/data/catalog';

const MAX_COMPARE = 4;

interface CompareContextValue {
  items: Product[];
  isModalOpen: boolean;
  toggleItem: (product: Product) => void;
  isComparing: (productId: string) => boolean;
  removeItem: (productId: string) => void;
  clearCompare: () => void;
  openModal: () => void;
  closeModal: () => void;
  count: number;
  maxItems: number;
}

const CompareContext = createContext<CompareContextValue | null>(null);

export function CompareProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Product[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const toggleItem = useCallback((product: Product) => {
    setItems((prev) => {
      const existing = prev.find((p) => p.id === product.id);
      if (existing) {
        return prev.filter((p) => p.id !== product.id);
      }
      if (prev.length >= MAX_COMPARE) return prev;
      return [...prev, product];
    });
  }, []);

  const isComparing = useCallback(
    (productId: string) => items.some((p) => p.id === productId),
    [items]
  );

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => prev.filter((p) => p.id !== productId));
  }, []);

  const clearCompare = useCallback(() => {
    setItems([]);
    setIsModalOpen(false);
  }, []);

  const openModal = useCallback(() => {
    if (items.length >= 2) setIsModalOpen(true);
  }, [items.length]);

  const closeModal = useCallback(() => setIsModalOpen(false), []);

  const value: CompareContextValue = {
    items,
    isModalOpen,
    toggleItem,
    isComparing,
    removeItem,
    clearCompare,
    openModal,
    closeModal,
    count: items.length,
    maxItems: MAX_COMPARE,
  };

  return (
    <CompareContext.Provider value={value}>
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  const ctx = useContext(CompareContext);
  if (!ctx) throw new Error('useCompare must be used within CompareProvider');
  return ctx;
}
