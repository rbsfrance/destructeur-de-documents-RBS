import type { PriceMode } from '@/context/PriceModeContext';
import { TVA_RATE } from '@/data/catalog';

export function formatPrice(priceHT: number, mode: PriceMode): string {
  const price = mode === 'HT' ? priceHT : priceHT * (1 + TVA_RATE);
  return price.toLocaleString('fr-FR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function formatHT(priceHT: number): string {
  return priceHT.toLocaleString('fr-FR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function getDinColor(din: string): string {
  const colors: Record<string, string> = {
    'P-1': 'bg-slate-100 text-slate-700',
    'P-2': 'bg-sky-100 text-sky-700',
    'P-3': 'bg-cyan-100 text-cyan-700',
    'P-4': 'bg-emerald-100 text-emerald-700',
    'P-5': 'bg-amber-100 text-amber-700',
    'P-6': 'bg-orange-100 text-orange-700',
    'P-7': 'bg-red-100 text-red-700',
  };
  return colors[din] || 'bg-slate-100 text-slate-700';
}
