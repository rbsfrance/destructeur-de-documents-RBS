import { ShoppingCart, Check, Layers, Gauge, Trash2, GitCompare } from 'lucide-react';
import type { Product, StockStatus } from '@/data/catalog';
import { DIN_DESCRIPTIONS } from '@/data/catalog';
import { useCart } from '@/context/CartContext';
import { useCompare } from '@/context/CompareContext';
import { usePriceMode } from '@/context/PriceModeContext';
import { formatPrice, getDinColor } from '@/utils/format';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
  onProductClick?: (id: string) => void;
}

export function ProductCard({ product, onProductClick }: ProductCardProps) {
  const { addItem } = useCart();
  const { toggleItem, isComparing, count, maxItems } = useCompare();
  const { mode } = usePriceMode();
  const [added, setAdded] = useState(false);

  const comparing = isComparing(product.id);
  const compareDisabled = !comparing && count >= maxItems;
  const stockStatus: StockStatus = product.stockStatus ?? (product.inStock ? 'En stock' : 'Sur commande');
  const isRupture = stockStatus === 'Rupture';

  const handleAdd = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleCompareToggle = () => {
    if (compareDisabled) return;
    toggleItem(product);
  };

  return (
    <article className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl hover:border-navy-200 transition-all duration-300 flex flex-col">
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-slate-100">
        <button
          onClick={() => onProductClick?.(product.id)}
          className="block w-full h-full"
          aria-label={`Voir le produit ${product.name}`}
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </button>
        {product.badge && (
          <span className="absolute top-3 left-3 px-3 py-1 bg-navy-950 text-white text-xs font-bold rounded-full shadow-md">
            {product.badge}
          </span>
        )}
        <span className={`absolute top-3 right-3 px-2.5 py-1 text-xs font-bold rounded-full shadow-sm ${getDinColor(product.dinLevel)}`}>
          {product.dinLevel}
        </span>

        {/* Stock status badge */}
        <span className={`absolute bottom-3 right-3 px-2.5 py-1 text-xs font-bold rounded-full shadow-sm ${
          stockStatus === 'En stock' ? 'bg-emerald-100 text-emerald-700' :
          stockStatus === 'Sur commande' ? 'bg-amber-100 text-amber-700' :
          'bg-red-100 text-red-700'
        }`}>
          {stockStatus}
        </span>

        {/* Compare toggle */}
        <button
          onClick={handleCompareToggle}
          disabled={compareDisabled}
          className={`absolute bottom-3 left-3 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all backdrop-blur-sm ${
            comparing
              ? 'bg-action-600 text-white shadow-md'
              : compareDisabled
                ? 'bg-white/60 text-slate-400 cursor-not-allowed'
                : 'bg-white/90 text-navy-800 hover:bg-white shadow-sm opacity-0 group-hover:opacity-100'
          }`}
        >
          <GitCompare className="w-3.5 h-3.5" />
          {comparing ? 'Sélectionné' : 'Comparer'}
        </button>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs font-semibold text-action-600 uppercase tracking-wide">{product.brand}</span>
          {product.sku && (
            <span className="text-xs font-mono text-slate-400">Réf. {product.sku}</span>
          )}
        </div>

        <h3 className="text-base font-bold text-navy-950 leading-snug mb-2 line-clamp-2">
          <button
            onClick={() => onProductClick?.(product.id)}
            className="text-left hover:text-action-600 transition-colors"
          >
            {product.name}
          </button>
        </h3>

        <p className="text-sm text-slate-500 leading-relaxed mb-4 line-clamp-2">
          {product.description}
        </p>

        {/* Specs */}
        <div className="grid grid-cols-3 gap-2 mb-4 pb-4 border-b border-slate-100">
          <div className="text-center">
            <Layers className="w-4 h-4 text-slate-400 mx-auto mb-1" />
            <span className="block text-xs text-slate-400">Capacité</span>
            <span className="text-xs font-bold text-navy-900">
              {product.capacitySheets > 0 ? `${product.capacitySheets} f.` : '—'}
            </span>
          </div>
          <div className="text-center">
            <Gauge className="w-4 h-4 text-slate-400 mx-auto mb-1" />
            <span className="block text-xs text-slate-400">Corbeille</span>
            <span className="text-xs font-bold text-navy-900">
              {product.binLiters > 0 ? `${product.binLiters} L` : '—'}
            </span>
          </div>
          <div className="text-center">
            <Trash2 className="w-4 h-4 text-slate-400 mx-auto mb-1" />
            <span className="block text-xs text-slate-400">Coupe</span>
            <span className="text-xs font-bold text-navy-900 truncate" title={product.cutType}>
              {product.cutType}
            </span>
          </div>
        </div>

        {/* DIN description */}
        <p className="text-xs text-slate-400 mb-3">
          {DIN_DESCRIPTIONS[product.dinLevel]}
        </p>

        {/* Price + CTA */}
        <div className="mt-auto flex items-end justify-between gap-3">
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-extrabold text-navy-950">
                {formatPrice(product.priceHT, mode)}
              </span>
              <span className="text-sm font-medium text-slate-400">{mode}</span>
            </div>
            {mode === 'HT' && (
              <span className="text-xs text-slate-400">
                {formatPrice(product.priceHT, 'TTC')}€ TTC
              </span>
            )}
            {mode === 'TTC' && (
              <span className="text-xs text-slate-400">
                {formatPrice(product.priceHT, 'HT')}€ HT
              </span>
            )}
          </div>

          <button
            onClick={handleAdd}
            disabled={isRupture}
            className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all shrink-0 ${
              isRupture
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                : added
                  ? 'bg-emerald-600 text-white'
                  : 'bg-action-600 hover:bg-action-700 text-white hover:scale-105 shadow-md shadow-action-600/20'
            }`}
          >
            {isRupture ? (
              <>
                <ShoppingCart className="w-4 h-4" />
                Indisponible
              </>
            ) : added ? (
              <>
                <Check className="w-4 h-4" />
                Ajouté
              </>
            ) : (
              <>
                <ShoppingCart className="w-4 h-4" />
                Ajouter
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
