import { useState, useMemo, useEffect } from 'react';
import {
  SlidersHorizontal,
  Tag,
  PackageSearch,
  ChevronDown,
  Boxes,
} from 'lucide-react';
import { BRANDS } from '@/data/catalog';
import type { CategoryId } from '@/data/catalog';
import { ProductCard } from './ProductCard';
import { useAdminProducts } from '@/context/AdminContext';
import { usePriceMode } from '@/context/PriceModeContext';

type SortMode = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';

interface SimpleCategoryPageProps {
  categoryId: CategoryId;
  title: string;
  onProductClick?: (id: string) => void;
}

const PRICE_MIN = 0;
const PRICE_MAX = 10000;

interface SimpleFilters {
  priceMin: number;
  priceMax: number;
  promoOnly: boolean;
  brands: Set<string>;
}

function createEmptyFilters(maxPrice: number = PRICE_MAX): SimpleFilters {
  return {
    priceMin: PRICE_MIN,
    priceMax: maxPrice,
    promoOnly: false,
    brands: new Set(),
  };
}


function FilterSection({
  title,
  icon: Icon,
  children,
  defaultOpen = true,
}: {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-slate-100 py-4">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full text-left mb-1 group"
      >
        <span className="flex items-center gap-2 text-sm font-bold text-navy-900">
          <Icon className="w-4 h-4 text-action-600" />
          {title}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-slate-400 transition-transform ${open ? '' : '-rotate-90'}`}
        />
      </button>
      {open && <div className="mt-3 space-y-2">{children}</div>}
    </div>
  );
}

function CheckboxItem({
  label,
  checked,
  count,
  onChange,
}: {
  label: string;
  checked: boolean;
  count?: number;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="flex items-center gap-2.5 cursor-pointer group py-0.5">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="w-4 h-4 rounded border-slate-300 text-action-600 focus:ring-action-500 focus:ring-offset-0 cursor-pointer"
      />
      <span className="text-sm text-slate-600 group-hover:text-navy-900 transition-colors flex-1">
        {label}
      </span>
      {count !== undefined && (
        <span className="text-xs text-slate-400 font-medium">{count}</span>
      )}
    </label>
  );
}

export function SimpleCategoryPage({ categoryId, title, onProductClick }: SimpleCategoryPageProps) {
  const { mode } = usePriceMode();
  const allProducts = useAdminProducts();
  const [sortMode, setSortMode] = useState<SortMode>('featured');

  const categoryProducts = useMemo(
    () => allProducts.filter((p) => p.categoryId === categoryId),
    [allProducts, categoryId]
  );

  // Arrondi au multiple de 50 supérieur pour correspondre au step={50} du slider
  const maxCategoryPrice = useMemo(() => {
    if (categoryProducts.length === 0) return PRICE_MAX;
    const highest = Math.max(...categoryProducts.map((p) => p.priceHT || 0));
    return highest > 0 ? Math.ceil(highest / 50) * 50 : PRICE_MAX;
  }, [categoryProducts]);

  const [filters, setFilters] = useState<SimpleFilters>(() => createEmptyFilters(maxCategoryPrice));

  // Réinitialise les filtres avec le bon prix max lors du changement de catégorie ou au chargement
  useEffect(() => {
    setFilters(createEmptyFilters(maxCategoryPrice));
  }, [categoryId, maxCategoryPrice]);


  const filtered = useMemo(() => {
    let result = categoryProducts.filter((p) => {
      if (p.priceHT < filters.priceMin || p.priceHT > filters.priceMax) return false;
      if (filters.promoOnly && !p.promotion) return false;
      if (filters.brands.size > 0 && !filters.brands.has(p.brand)) return false;
      return true;
    });

    switch (sortMode) {
      case 'price-asc':
        result = [...result].sort((a, b) => a.priceHT - b.priceHT);
        break;
      case 'price-desc':
        result = [...result].sort((a, b) => b.priceHT - a.priceHT);
        break;
      case 'name-asc':
        result = [...result].sort((a, b) => a.name.localeCompare(b.name));
        break;
    }
    return result;
  }, [categoryProducts, filters, sortMode]);

  const counts = useMemo(() => {
    const brandCounts = new Map<string, number>();
    let promoCount = 0;
    for (const p of categoryProducts) {
      if (p.promotion) promoCount++;
      brandCounts.set(p.brand, (brandCounts.get(p.brand) || 0) + 1);
    }
    return { brandCounts, promoCount };
  }, [categoryProducts]);

  const toggleBrand = (brand: string) => {
    setFilters((f) => {
      const next = new Set(f.brands);
      if (next.has(brand)) next.delete(brand);
      else next.add(brand);
      return { ...f, brands: next };
    });
  };

  const hasActiveFilters =
    filters.priceMin > PRICE_MIN ||
    filters.priceMax < maxCategoryPrice ||
    filters.promoOnly ||
    filters.brands.size > 0;

  const clearAll = () => setFilters(createEmptyFilters(maxCategoryPrice));

  return (
    <section id="catalogue" className="py-8 bg-surface scroll-mt-32 min-h-screen">
      <div className="container-x">
        {/* Breadcrumb + Title */}
        <div className="mb-6">
          <nav className="text-xs text-slate-400 mb-2">
            <span>Accueil</span>
            <span className="mx-1.5">/</span>
            <span className="text-navy-700 font-medium">{title}</span>
          </nav>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy-950">{title}</h1>
          <p className="mt-1 text-slate-500 text-sm">
            {filtered.length} produit{filtered.length > 1 ? 's' : ''} — Prix en {mode}
          </p>
        </div>

        <div className="flex gap-6">
          {/* Sidebar */}
          <aside className="hidden lg:block w-[260px] shrink-0">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 sticky top-44 max-h-[calc(100vh-12rem)] overflow-y-auto">
              <div className="flex items-center justify-between mb-3">
                <span className="flex items-center gap-2 text-sm font-bold text-navy-900">
                  <SlidersHorizontal className="w-4 h-4 text-action-600" />
                  Filtres
                </span>
                {hasActiveFilters && (
                  <button
                    onClick={clearAll}
                    className="text-xs text-action-600 hover:text-action-700 font-medium"
                  >
                    Tout effacer
                  </button>
                )}
              </div>

              {/* 1. Prix */}
              <FilterSection title="Prix HT" icon={Tag}>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="flex-1">
                      <label className="text-xs text-slate-400">Min (€ HT)</label>
                      <input
                        type="number"
                        min={0}
                        value={filters.priceMin}
                        onChange={(e) =>
                          setFilters((f) => ({ ...f, priceMin: Math.max(0, Number(e.target.value) || 0) }))
                        }
                        className="w-full px-2 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-action-500"
                      />
                    </div>
                    <div className="flex-1">
                      <label className="text-xs text-slate-400">Max (€ HT)</label>
                      <input
                        type="number"
                        value={filters.priceMax}
                        onChange={(e) =>
                          setFilters((f) => ({ ...f, priceMax: Math.max(0, Number(e.target.value) || 0) }))
                        }
                        className="w-full px-2 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-action-500"
                      />
                    </div>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={maxCategoryPrice}
                    step={50}
                    value={filters.priceMax}
                    onChange={(e) => setFilters((f) => ({ ...f, priceMax: Number(e.target.value) }))}
                    className="w-full accent-action-600 range-slider"
                  />

                </div>
              </FilterSection>

              {/* 2. Promotion */}
              <FilterSection title="Promotion" icon={Tag}>
                <CheckboxItem
                  label="Produits en promotion uniquement"
                  checked={filters.promoOnly}
                  count={counts.promoCount}
                  onChange={(checked) => setFilters((f) => ({ ...f, promoOnly: checked }))}
                />
              </FilterSection>

              {/* 3. Marques */}
              <FilterSection title="Marques" icon={Boxes}>
                {BRANDS.map((b) => {
                  const c = counts.brandCounts.get(b);
                  if (!c) return null;
                  return (
                    <CheckboxItem
                      key={b}
                      label={b}
                      checked={filters.brands.has(b)}
                      count={c}
                      onChange={() => toggleBrand(b)}
                    />
                  );
                })}
              </FilterSection>
            </div>
          </aside>

          {/* Main content */}
          <div className="flex-1 min-w-0">
            {/* Sort bar */}
            <div className="flex items-center justify-between gap-4 mb-4 bg-white rounded-xl border border-slate-200 px-4 py-3">
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <PackageSearch className="w-4 h-4" />
                <span className="font-medium text-navy-900">{filtered.length}</span>
                résultat{filtered.length > 1 ? 's' : ''}
              </div>
              <div className="flex items-center gap-2">
                <label className="text-sm text-slate-500 hidden sm:inline">Trier par :</label>
                <select
                  value={sortMode}
                  onChange={(e) => setSortMode(e.target.value as SortMode)}
                  className="px-3 py-1.5 text-sm border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-1 focus:ring-action-500 cursor-pointer"
                >
                  <option value="featured">Mis en avant</option>
                  <option value="price-asc">Prix croissant</option>
                  <option value="price-desc">Prix décroissant</option>
                  <option value="name-asc">Nom (A-Z)</option>
                </select>
              </div>
            </div>

            {/* Product grid */}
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
                  Essayez de modifier vos critères de filtrage.
                </p>
                <button
                  onClick={clearAll}
                  className="px-6 py-3 bg-action-600 hover:bg-action-700 text-white font-semibold rounded-xl transition-colors"
                >
                  Réinitialiser les filtres
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
