import {
  X,
  Layers,
  ShieldCheck,
  Scissors,
  Gauge,
  Euro,
  Tag,
  Package,
  Check,
  ShoppingCart,
  Award,
} from 'lucide-react';
import { useCompare } from '@/context/CompareContext';
import { useCart } from '@/context/CartContext';
import { usePriceMode } from '@/context/PriceModeContext';
import { formatPrice, getDinColor } from '@/utils/format';
import { DIN_DESCRIPTIONS, CATEGORIES } from '@/data/catalog';
import type { Product } from '@/data/catalog';

interface CompareRow {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  render: (product: Product) => React.ReactNode;
  highlight?: (product: Product, all: Product[]) => boolean;
}

export function CompareModal() {
  const { items, isModalOpen, closeModal, removeItem, clearCompare } = useCompare();
  const { addItem } = useCart();
  const { mode } = usePriceMode();

  if (!isModalOpen || items.length < 2) return null;

  const rows: CompareRow[] = [
    {
      label: 'Niveau de sécurité DIN',
      icon: ShieldCheck,
      render: (p) => (
        <div className="flex flex-col items-center gap-1">
          <span className={`px-3 py-1 text-sm font-bold rounded-full ${getDinColor(p.dinLevel)}`}>
            {p.dinLevel}
          </span>
          <span className="text-xs text-slate-500">{DIN_DESCRIPTIONS[p.dinLevel]}</span>
        </div>
      ),
      highlight: (p, all) => {
        const max = all.reduce((m, x) => (x.dinLevel > m.dinLevel ? x : m), all[0]);
        return p.id === max.id;
      },
    },
    {
      label: 'Capacité (feuilles)',
      icon: Layers,
      render: (p) => (
        <span className="text-lg font-bold text-navy-900">
          {p.capacitySheets > 0 ? `${p.capacitySheets}` : '—'}
        </span>
      ),
      highlight: (p, all) => {
        const max = all.reduce((m, x) => (x.capacitySheets > m.capacitySheets ? x : m), all[0]);
        return p.id === max.id && max.capacitySheets > 0;
      },
    },
    {
      label: 'Type de coupe',
      icon: Scissors,
      render: (p) => (
        <span className="text-sm font-semibold text-navy-900">{p.cutType}</span>
      ),
    },
    {
      label: 'Volume corbeille',
      icon: Gauge,
      render: (p) => (
        <span className="text-lg font-bold text-navy-900">
          {p.binLiters > 0 ? `${p.binLiters} L` : '—'}
        </span>
      ),
      highlight: (p, all) => {
        const max = all.reduce((m, x) => (x.binLiters > m.binLiters ? x : m), all[0]);
        return p.id === max.id && max.binLiters > 0;
      },
    },
    {
      label: 'Marque',
      icon: Tag,
      render: (p) => (
        <span className="text-sm font-bold text-action-600 uppercase tracking-wide">{p.brand}</span>
      ),
    },
    {
      label: 'Catégorie',
      icon: Package,
      render: (p) => {
        const cat = CATEGORIES.find((c) => c.id === p.categoryId);
        return <span className="text-sm text-navy-700">{cat?.label || '—'}</span>;
      },
    },
    {
      label: `Prix ${mode}`,
      icon: Euro,
      render: (p) => (
        <div className="flex flex-col items-center">
          <span className="text-xl font-extrabold text-navy-950">{formatPrice(p.priceHT, mode)}€</span>
          {mode === 'HT' && (
            <span className="text-xs text-slate-400">{formatPrice(p.priceHT, 'TTC')}€ TTC</span>
          )}
          {mode === 'TTC' && (
            <span className="text-xs text-slate-400">{formatPrice(p.priceHT, 'HT')}€ HT</span>
          )}
        </div>
      ),
      highlight: (p, all) => {
        const min = all.reduce((m, x) => (x.priceHT < m.priceHT ? x : m), all[0]);
        return p.id === min.id;
      },
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
      {/* Overlay */}
      <div className="absolute inset-0 bg-navy-950/70 backdrop-blur-sm" onClick={closeModal} />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-5xl max-h-[90vh] flex flex-col overflow-hidden animate-fade-up">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-navy-950 text-white shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-action-600/20 rounded-lg flex items-center justify-center">
              <Award className="w-5 h-5 text-action-400" />
            </div>
            <div>
              <h2 className="text-lg font-bold">Comparateur de produits</h2>
              <p className="text-xs text-navy-300">
                {items.length} produits comparés — les meilleures valeurs sont surlignées
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={clearCompare}
              className="hidden sm:inline-flex items-center gap-1.5 text-navy-300 hover:text-white text-sm transition-colors px-3 py-2"
            >
              Tout effacer
            </button>
            <button
              onClick={closeModal}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              aria-label="Fermer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Table — horizontally scrollable */}
        <div className="overflow-auto flex-1">
          <table className="w-full">
            {/* Product headers */}
            <thead>
              <tr className="border-b border-slate-200">
                <th className="sticky left-0 z-10 bg-surface w-40 min-w-[160px] p-4 text-left align-bottom">
                  <span className="text-xs font-bold uppercase tracking-wide text-slate-400">
                    Caractéristique
                  </span>
                </th>
                {items.map((product) => (
                  <th key={product.id} className="p-4 min-w-[200px] align-top">
                    <div className="relative">
                      <button
                        onClick={() => removeItem(product.id)}
                        className="absolute -top-1 -right-1 w-6 h-6 bg-slate-100 hover:bg-red-100 text-slate-400 hover:text-red-500 rounded-full flex items-center justify-center transition-colors"
                        aria-label="Retirer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                      <div className="aspect-square rounded-xl overflow-hidden bg-slate-100 mb-3">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="text-xs font-semibold text-action-600 uppercase mb-0.5">
                        {product.brand}
                      </p>
                      <h3 className="text-sm font-bold text-navy-950 leading-snug">
                        {product.name}
                      </h3>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            {/* Comparison rows */}
            <tbody>
              {rows.map((row, rowIdx) => {
                const Icon = row.icon;
                return (
                  <tr
                    key={row.label}
                    className={rowIdx % 2 === 0 ? 'bg-white' : 'bg-surface'}
                  >
                    <td className="sticky left-0 z-10 bg-inherit w-40 min-w-[160px] p-4">
                      <div className="flex items-center gap-2">
                        <Icon className="w-4 h-4 text-slate-400 shrink-0" />
                        <span className="text-xs font-semibold text-navy-700 leading-tight">
                          {row.label}
                        </span>
                      </div>
                    </td>
                    {items.map((product) => {
                      const isBest = row.highlight?.(product, items) ?? false;
                      return (
                        <td
                          key={product.id}
                          className={`p-4 text-center align-middle ${
                            isBest ? 'bg-emerald-50/80' : ''
                          }`}
                        >
                          <div className="flex flex-col items-center gap-1">
                            {isBest && (
                              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 uppercase tracking-wide">
                                <Check className="w-3 h-3" />
                                Meilleur
                              </span>
                            )}
                            {row.render(product)}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                );
              })}

              {/* Description row */}
              <tr className="bg-white">
                <td className="sticky left-0 z-10 bg-white p-4 w-40 min-w-[160px]">
                  <div className="flex items-center gap-2">
                    <Package className="w-4 h-4 text-slate-400 shrink-0" />
                    <span className="text-xs font-semibold text-navy-700">Description</span>
                  </div>
                </td>
                {items.map((product) => (
                  <td key={product.id} className="p-4 text-center align-middle">
                    <p className="text-xs text-slate-500 leading-relaxed text-left">
                      {product.description}
                    </p>
                  </td>
                ))}
              </tr>

              {/* Features row */}
              <tr className="bg-surface">
                <td className="sticky left-0 z-10 bg-surface p-4 w-40 min-w-[160px]">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-slate-400 shrink-0" />
                    <span className="text-xs font-semibold text-navy-700">Fonctionnalités</span>
                  </div>
                </td>
                {items.map((product) => (
                  <td key={product.id} className="p-4 align-middle">
                    <ul className="space-y-1.5">
                      {product.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-1.5 text-xs text-navy-700">
                          <Check className="w-3 h-3 text-emerald-500 mt-0.5 shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>

              {/* Add to cart row */}
              <tr className="bg-white">
                <td className="sticky left-0 z-10 bg-white p-4 w-40 min-w-[160px]">
                  <span className="text-xs font-semibold text-navy-700">Action</span>
                </td>
                {items.map((product) => (
                  <td key={product.id} className="p-4 text-center align-middle">
                    <button
                      onClick={() => addItem(product)}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-action-600 hover:bg-action-700 text-white text-sm font-semibold rounded-xl transition-all hover:scale-105 shadow-md shadow-action-600/20"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      Ajouter
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-3 border-t border-slate-200 bg-surface shrink-0">
          <p className="text-xs text-slate-400">
            Les valeurs optimales pour chaque critère sont surlignées en vert.
          </p>
          <button
            onClick={closeModal}
            className="px-4 py-2 text-sm font-semibold text-navy-700 hover:text-navy-950 transition-colors"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}
