import { useMemo } from 'react';
import { SlidersHorizontal, X, PackageSearch, LayoutGrid, FileX, Magnet, Package, Layers, Box } from 'lucide-react';
import { CATEGORIES, BRANDS, DIN_LEVELS } from '@/data/catalog';
import type { CategoryId } from '@/data/catalog';
import { ProductCard } from './ProductCard';
import { useAdminProducts } from '@/context/AdminContext';

interface ProductCatalogProps {
  searchQuery: string;
  selectedCategory: CategoryId | 'all';
  selectedBrand: string | null;
  onCategorySelect: (id: CategoryId | 'all') => void;
  onBrandSelect: (brand: string | null) => void;
  onProductClick?: (id: string) => void;
  onNavigate?: (page: string) => void;
}

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  all: LayoutGrid,
  destructeurs: FileX,
  demagnetiseur: Magnet,
  'presse-balles': Package,
  matelasseur: Layers,
  consommables: Box,
};

const DEDICATED_PAGES: Record<CategoryId, string> = {
  destructeurs: 'destructeurs',
  demagnetiseur: 'demagnetiseur',
  'presse-balles': 'presse-a-balles',
  matelasseur: 'matelasseur',
  consommables: 'consommables',
};

export function ProductCatalog({
  searchQuery,
  selectedCategory,
  selectedBrand,
  onCategorySelect,
  onBrandSelect,
  onProductClick,
  onNavigate,
}: ProductCatalogProps) {
  const allProducts = useAdminProducts();

  const filtered = useMemo(() => {
    return allProducts.filter((p) => {
      if (selectedCategory !== 'all' && p.categoryId !== selectedCategory) return false;
      if (selectedBrand && p.brand !== selectedBrand) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const haystack = `${p.name} ${p.brand} ${p.description} ${p.dinLevel} ${p.cutType}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [allProducts, searchQuery, selectedCategory, selectedBrand]);

  const activeFiltersCount =
    (selectedCategory !== 'all' ? 1 : 0) + (selectedBrand ? 1 : 0) + (searchQuery ? 1 : 0);

  const categoryLabel = selectedCategory === 'all'
    ? 'Tous les produits'
    : CATEGORIES.find((c) => c.id === selectedCategory)?.label || 'Produits';

  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    counts.set('all', allProducts.length);
    for (const cat of CATEGORIES) {
      counts.set(cat.id, allProducts.filter((p) => p.categoryId === cat.id).length);
    }
    return counts;
  }, [allProducts]);

  const handleCategoryClick = (id: CategoryId | 'all') => {
    if (id === 'all') {
      onCategorySelect('all');
      return;
    }
    const dedicatedPage = DEDICATED_PAGES[id];
    if (dedicatedPage && onNavigate) {
      onNavigate(dedicatedPage);
    } else {
      onCategorySelect(id);
    }
  };

  return (
    <section id="catalogue" className="py-16 bg-surface scroll-mt-32">
      <div className="container-x">
        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-action-600 mb-2">
              <SlidersHorizontal className="w-5 h-5" />
              <span className="text-sm font-semibold uppercase tracking-wide">Catalogue</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-950">
              {selectedBrand ? `${selectedBrand} — ` : ''}
              {categoryLabel}
            </h2>
            <p className="mt-1 text-slate-500 text-sm">
              {filtered.length} produit{filtered.length > 1 ? 's' : ''} disponible{filtered.length > 1 ? 's' : ''}
            </p>
          </div>

          {activeFiltersCount > 0 && (
            <button
              onClick={() => {
                onCategorySelect('all');
                onBrandSelect(null);
              }}
              className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-action-600 transition-colors"
            >
              <X className="w-4 h-4" />
              Effacer les filtres ({activeFiltersCount})
            </button>
          )}
        </div>

        <div className="flex gap-6">
          {/* Left sidebar - Category menu */}
          <aside className="hidden lg:block w-[240px] shrink-0">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 sticky top-44">
              <span className="flex items-center gap-2 text-sm font-bold text-navy-900 mb-4">
                <LayoutGrid className="w-4 h-4 text-action-600" />
                Catégories
              </span>
              <nav className="space-y-1">
                <button
                  onClick={() => handleCategoryClick('all')}
                  className={`flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    selectedCategory === 'all'
                      ? 'bg-action-50 text-action-700 border border-action-200'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-navy-900 border border-transparent'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <LayoutGrid className="w-4 h-4" />
                    Tous les produits
                  </span>
                  <span className="text-xs text-slate-400 font-medium">{categoryCounts.get('all')}</span>
                </button>
                {CATEGORIES.map((cat) => {
                  const Icon = CATEGORY_ICONS[cat.id] || Box;
                  const isActive = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => handleCategoryClick(cat.id)}
                      className={`flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-action-50 text-action-700 border border-action-200'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-navy-900 border border-transparent'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4" />
                        {cat.label}
                      </span>
                      <span className="text-xs text-slate-400 font-medium">{categoryCounts.get(cat.id) || 0}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* Main content */}
          <div className="flex-1 min-w-0">
            {/* Quick filters bar */}
            <div className="flex flex-wrap gap-2 mb-8">
              {DIN_LEVELS.map((level) => {
                const count = filtered.filter((p) => p.dinLevel === level).length;
                if (count === 0) return null;
                return (
                  <span
                    key={level}
                    className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-mono font-bold text-navy-700"
                  >
                    {level} ({count})
                  </span>
                );
              })}
            </div>

            {/* Products grid */}
            {filtered.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filtered.map((product) => (
                  <ProductCard key={product.id} product={product} onProductClick={onProductClick} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <PackageSearch className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-navy-900 mb-2">Aucun produit trouvé</h3>
                <p className="text-slate-500 mb-6">
                  Essayez de modifier vos critères de recherche ou de filtrage.
                </p>
                <button
                  onClick={() => {
                    onCategorySelect('all');
                    onBrandSelect(null);
                  }}
                  className="px-6 py-3 bg-action-600 hover:bg-action-700 text-white font-semibold rounded-xl transition-colors"
                >
                  Voir tous les produits
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
