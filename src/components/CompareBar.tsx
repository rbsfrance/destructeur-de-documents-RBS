import { X, GitCompare, Trash2, Eye } from 'lucide-react';
import { useCompare } from '@/context/CompareContext';
import { getDinColor } from '@/utils/format';

export function CompareBar() {
  const { items, count, maxItems, removeItem, clearCompare, openModal } = useCompare();

  if (count === 0) return null;

  const canCompare = count >= 2;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 animate-slide-up">
      <div className="bg-navy-950 border-t-2 border-action-600 shadow-2xl">
        <div className="container-x py-3">
          <div className="flex items-center gap-4">
            {/* Label */}
            <div className="hidden sm:flex items-center gap-2 shrink-0">
              <GitCompare className="w-5 h-5 text-action-400" />
              <span className="text-sm font-semibold text-white">
                Comparateur
              </span>
              <span className="text-xs text-navy-400">
                ({count}/{maxItems})
              </span>
            </div>

            {/* Selected products */}
            <div className="flex-1 flex items-center gap-2 overflow-x-auto">
              {items.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center gap-2 bg-navy-800 rounded-lg pl-1.5 pr-2 py-1.5 shrink-0 group"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-8 h-8 rounded-md object-cover bg-slate-700"
                  />
                  <div className="hidden md:block max-w-[140px]">
                    <p className="text-xs text-navy-300 truncate">{product.brand}</p>
                    <p className="text-xs font-semibold text-white truncate">{product.name}</p>
                  </div>
                  <span className={`px-1.5 py-0.5 text-[10px] font-bold rounded ${getDinColor(product.dinLevel)} shrink-0`}>
                    {product.dinLevel}
                  </span>
                  <button
                    onClick={() => removeItem(product.id)}
                    className="text-navy-400 hover:text-red-400 transition-colors"
                    aria-label="Retirer du comparateur"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}

              {/* Empty slots */}
              {Array.from({ length: maxItems - count }).map((_, i) => (
                <div
                  key={`empty-${i}`}
                  className="hidden sm:flex items-center justify-center w-10 h-10 border-2 border-dashed border-navy-700 rounded-lg shrink-0"
                >
                  <span className="text-navy-600 text-xs">+</span>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={clearCompare}
                className="hidden sm:inline-flex items-center gap-1.5 text-navy-400 hover:text-white text-sm font-medium transition-colors px-2 py-1.5"
              >
                <Trash2 className="w-4 h-4" />
                Vider
              </button>
              <button
                onClick={openModal}
                disabled={!canCompare}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${
                  canCompare
                    ? 'bg-action-600 hover:bg-action-700 text-white hover:scale-105 shadow-lg shadow-action-600/20'
                    : 'bg-navy-800 text-navy-500 cursor-not-allowed'
                }`}
                title={canCompare ? 'Comparer les produits' : 'Sélectionnez au moins 2 produits'}
              >
                <Eye className="w-4 h-4" />
                {canCompare ? 'Comparer' : `Encore ${2 - count}`}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
