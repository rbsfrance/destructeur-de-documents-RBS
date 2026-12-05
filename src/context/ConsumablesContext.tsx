import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react';
import type { ConsumableTab, ConsumableItem } from '@/data/consumables';
import { CONSUMABLES as SEED_CONSUMABLES } from '@/data/consumables';
import { supabase } from '@/lib/supabase';
import {
  rowToConsumableItem,
  rowToConsumableTab,
  consumableTabToType,
  type ConsumableRow,
} from '@/lib/mappers';

export interface AdminConsumableItem extends ConsumableItem {
  tab: ConsumableTab;
  id?: string;
}

interface ConsumablesContextValue {
  consumables: Record<ConsumableTab, ConsumableItem[]>;
  allItems: AdminConsumableItem[];
  loading: boolean;
  addConsumable: (item: AdminConsumableItem) => void;
  updateConsumable: (ref: string, item: AdminConsumableItem) => void;
  deleteConsumable: (ref: string) => void;
  setAllItems: React.Dispatch<React.SetStateAction<AdminConsumableItem[]>>;
}

const ConsumablesContext = createContext<ConsumablesContextValue | null>(null);

async function seedConsumablesIfEmpty() {
  const { count } = await supabase.from('consumables').select('*', { count: 'exact', head: true });
  if (count === 0) {
    const rows: Array<Record<string, unknown>> = [];
    (Object.keys(SEED_CONSUMABLES) as ConsumableTab[]).forEach((tab) => {
      const type = consumableTabToType(tab);
      SEED_CONSUMABLES[tab].forEach((item) => {
        rows.push({
          type,
          ref: item.ref,
          name: item.name,
          spec_detail: item.detail,
          photo_url: item.image,
          compatible_with: item.compatibleWith,
          cdt: item.conditionnement,
          price_ht: item.priceHT,
        });
      });
    });
    const { error } = await supabase.from('consumables').insert(rows as unknown as ConsumableRow[]);
    if (error) console.error('Seed consumables failed:', error.message);
  }
}

export function ConsumablesProvider({ children }: { children: ReactNode }) {
  const [allItems, setAllItems] = useState<AdminConsumableItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      await seedConsumablesIfEmpty();

      const { data, error } = await supabase
        .from('consumables')
        .select('*')
        .order('created_at', { ascending: true });
      if (!cancelled && !error && data) {
        const items = (data as ConsumableRow[]).map((row) => ({
          ...rowToConsumableItem(row),
          tab: rowToConsumableTab(row),
          id: row.id,
        }));
        setAllItems(items);
      }

      if (!cancelled) setLoading(false);
    })();

    return () => { cancelled = true; };
  }, []);

  const addConsumable = useCallback(async (item: AdminConsumableItem) => {
    setAllItems((prev) => [...prev, item]);
    const { error } = await supabase.from('consumables').insert({
      type: consumableTabToType(item.tab),
      ref: item.ref,
      name: item.name,
      spec_detail: item.detail,
      photo_url: item.image,
      compatible_with: item.compatibleWith,
      cdt: item.conditionnement,
      price_ht: item.priceHT,
    });
    if (error) console.error('Add consumable failed:', error.message);
  }, []);

  const updateConsumable = useCallback(async (ref: string, item: AdminConsumableItem) => {
    setAllItems((prev) => prev.map((c) => (c.ref === ref ? item : c)));
    const { error } = await supabase
      .from('consumables')
      .update({
        type: consumableTabToType(item.tab),
        ref: item.ref,
        name: item.name,
        spec_detail: item.detail,
        photo_url: item.image,
        compatible_with: item.compatibleWith,
        cdt: item.conditionnement,
        price_ht: item.priceHT,
      })
      .eq('ref', ref);
    if (error) console.error('Update consumable failed:', error.message);
  }, []);

  const deleteConsumable = useCallback(async (ref: string) => {
    setAllItems((prev) => prev.filter((c) => c.ref !== ref));
    const { error } = await supabase.from('consumables').delete().eq('ref', ref);
    if (error) console.error('Delete consumable failed:', error.message);
  }, []);

  const consumables = useCallback((): Record<ConsumableTab, ConsumableItem[]> => {
    const result: Record<ConsumableTab, ConsumableItem[]> = {
      sac: [],
      lubrifiant: [],
      container: [],
      filtres: [],
    };
    allItems.forEach((item) => {
      const { tab, ...rest } = item;
      result[tab].push(rest);
    });
    return result;
  }, [allItems]);

  const value: ConsumablesContextValue = {
    consumables: consumables(),
    allItems,
    loading,
    addConsumable,
    updateConsumable,
    deleteConsumable,
    setAllItems,
  };

  return <ConsumablesContext.Provider value={value}>{children}</ConsumablesContext.Provider>;
}

export function useConsumables() {
  const ctx = useContext(ConsumablesContext);
  if (!ctx) throw new Error('useConsumables must be used within ConsumablesProvider');
  return ctx;
}
