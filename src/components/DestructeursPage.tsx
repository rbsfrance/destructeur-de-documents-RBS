import { useEffect, useMemo, useState } from 'react';
import {
  SlidersHorizontal,
  X,
  PackageSearch,
  ChevronDown,
  Tag,
  FileX,
  Volume2,
  Boxes,
  Wrench,
  Scissors,
  Layers,
  Gauge,
  HelpCircle,
} from 'lucide-react';
import {
  BRANDS,
  DIN_LEVELS,
  CUT_TYPES,
  BIN_RANGES,
  NOISE_RANGES,
  OPTIONS,
  CAN_DESTROY,
} from '@/data/catalog';
import type { DinLevel } from '@/data/catalog';
import { ProductCard } from './ProductCard';
import { usePriceMode } from '@/context/PriceModeContext';
import { useAdminProducts } from '@/context/AdminContext';
import { JsonLd } from '@/components/JsonLd';

type SortMode = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';

interface DestructeursPageProps {
  onProductClick?: (id: string) => void;
}

interface FilterState {
  priceMin: number;
  priceMax: number;
  promoOnly: boolean;
  dinLevels: Set<DinLevel>;
  cutTypes: Set<string>;
  binRanges: Set<string>;
  noiseRanges: Set<string>;
  brands: Set<string>;
  options: Set<string>;
  canDestroy: Set<string>;
}

const PRICE_MIN = 0;
const PRICE_MAX = 10000;

const BRAND_LOGOS: Record<string, string> = {
  Dahle: 'https://rbs-france.fr/destruc-doc-fr/logos/dahle.png',
  Rexel: 'https://rbs-france.fr/destruc-doc-fr/logos/rexel.png',
  Intimus: 'https://rbs-france.fr/destruc-doc-fr/logos/intimus.png',
  Fellowes: 'https://rbs-france.fr/destruc-doc-fr/logos/fellowes.png',
  IDEAL: 'https://rbs-france.fr/destruc-doc-fr/logos/ideal.png',
  HSM: 'https://rbs-france.fr/destruc-doc-fr/logos/hsm.png',
  Leitz: 'https://rbs-france.fr/destruc-doc-fr/logos/leitz.png',
};


function createEmptyFilters(maxPrice: number = PRICE_MAX): FilterState {
  return {
    priceMin: PRICE_MIN,
    priceMax: maxPrice,
    promoOnly: false,
    dinLevels: new Set(),
    cutTypes: new Set(),
    binRanges: new Set(),
    noiseRanges: new Set(),
    brands: new Set(),
    options: new Set(),
    canDestroy: new Set(),
  };
}

interface FilterSectionProps {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

function FilterSection({ title, icon: Icon, children, defaultOpen = true }: FilterSectionProps) {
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

interface CheckboxItemProps {
  label: string;
  checked: boolean;
  count?: number;
  logo?: string;
  onChange: (checked: boolean) => void;
}

function CheckboxItem({ label, checked, count, logo, onChange }: CheckboxItemProps) {
  return (
    <label className="flex items-center gap-3 cursor-pointer group py-1">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="w-4 h-4 rounded border-slate-300 text-action-600 focus:ring-action-500 focus:ring-offset-0 cursor-pointer shrink-0"
      />
      {logo ? (
        <div className="flex-1 flex items-center">
          <img
            src={logo}
            alt={label}
            className="h-6 w-20 object-contain object-left"
          />
          <span className="sr-only">{label}</span>
        </div>
      ) : (
        <span className="text-sm text-slate-600 group-hover:text-navy-900 transition-colors flex-1">
          {label}
        </span>
      )}
      {count !== undefined && (
        <span className="text-xs text-slate-400 font-medium">{count}</span>
      )}
    </label>
  );
}


interface ActiveTagProps {
  label: string;
  onRemove: () => void;
}

function ActiveTag({ label, onRemove }: ActiveTagProps) {
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-action-50 border border-action-200 rounded-lg text-xs font-medium text-action-700 animate-fade-in">
      {label}
      <button onClick={onRemove} className="hover:text-action-900 transition-colors">
        <X className="w-3 h-3" />
      </button>
    </span>
  );
}

const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'Quel niveau DIN choisir pour la conformité RGPD ?',
    answer: 'Pour la conformité au RGPD, les niveaux DIN P-4 et P-5 sont recommandés. Le P-4 convient pour les données bancaires et les documents confidentiels, tandis que le P-5 est requis pour les données personnelles sensibles. Les entreprises traitant des données de classification defense doivent opter pour P-6 ou P-7.',
  },
  {
    question: 'Qu\'est-ce qu\'un huileur automatique sur un destructeur ?',
    answer: 'Un huileur automatique lubrifie en continu les lames du destructeur, réduisant l\'usure et prolongeant la durée de vie de l\'appareil. Cette fonction est essentielle sur les modèles professionnels utilisés quotidiennement, car elle garantit une coupe fluide et évite les bourrages.',
  },
  {
    question: 'Quelle capacité de coupe choisir pour mon entreprise ?',
    answer: 'La capacité de coupe dépend de votre volume quotidien. Pour un usage occasionnel, 10-15 feuilles suffisent. Pour un bureau actif, optez pour 20-30 feuilles. Pour les centres d\'archivage ou les gros volumes, les destructeurs industriels acceptent 40 feuilles et plus par passage.',
  },
  {
    question: 'Faut-il une coupe droite ou croisée pour détruire des documents confidentiels ?',
    answer: 'La coupe croisée (particules) est indispensable pour les documents confidentiels. Elle produit des confetti impossibles à reconstituer, contrairement à la coupe droite qui produit des bandes exploitables. Les normes DIN P-3 et supérieures exigent une coupe croisée.',
  },
  {
    question: 'Quelle est la durée de vie d\'un destructeur professionnel ?',
    answer: 'Un destructeur professionnel de qualité a une durée de vie de 7 à 10 ans avec un entretien régulier. L\'utilisation de sacs adaptés, la lubrification périodique des lames et le respect de la capacité maximale de passage sont essentiels pour préserver les performances de l\'appareil.',
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_ITEMS.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};

function FaqItem({ item }: { item: { question: string; answer: string } }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-slate-200 rounded-xl overflow-hidden bg-white">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full text-left px-5 py-4 hover:bg-slate-50 transition-colors"
      >
        <span className="text-sm font-bold text-navy-900 pr-4">{item.question}</span>
        <ChevronDown
          className={`w-5 h-5 text-slate-400 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && (
        <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed">
          {item.answer}
        </div>
      )}
    </div>
  );
}

export function DestructeursPage({ onProductClick }: DestructeursPageProps) {
  const { mode } = usePriceMode();
  const allProducts = useAdminProducts();
  const [sortMode, setSortMode] = useState<SortMode>('featured');

  const destructeurs = useMemo(
    () => allProducts.filter((p) => p.categoryId === 'destructeurs'),
    [allProducts]
  );

  const maxCategoryPrice = useMemo(() => {
    if (destructeurs.length === 0) return PRICE_MAX;
    const highest = Math.max(...destructeurs.map((p) => p.priceHT || 0));
    return highest > 0 ? Math.ceil(highest / 100) * 100 : PRICE_MAX;
  }, [destructeurs]);

  const [filters, setFilters] = useState<FilterState>(() => createEmptyFilters(maxCategoryPrice));

  // Met à jour la limite max quand les produits finissent de charger
  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      priceMax: maxCategoryPrice,
    }));
  }, [maxCategoryPrice]);


  const filtered = useMemo(() => {
    let result = destructeurs.filter((p) => {
      if (p.priceHT < filters.priceMin || p.priceHT > filters.priceMax) return false;
      if (filters.promoOnly && !p.promotion) return false;
      if (filters.dinLevels.size > 0 && !filters.dinLevels.has(p.dinLevel)) return false;
      if (filters.cutTypes.size > 0 && !filters.cutTypes.has(p.cutType)) return false;
      if (filters.binRanges.size > 0) {
        const matches = Array.from(filters.binRanges).some((label) => {
          const range = BIN_RANGES.find((r) => r.label === label);
          return range && p.binLiters >= range.min && p.binLiters <= range.max;
        });
        if (!matches) return false;
      }
      if (filters.noiseRanges.size > 0) {
        const matches = Array.from(filters.noiseRanges).some((label) => {
          const range = NOISE_RANGES.find((r) => r.label === label);
          return range && p.noiseLevelDb >= range.min && p.noiseLevelDb <= range.max;
        });
        if (!matches) return false;
      }
      if (filters.brands.size > 0 && !filters.brands.has(p.brand)) return false;
      if (filters.options.size > 0) {
        const matches = filters.options.size > 0 && Array.from(filters.options).every((opt) => p.options.includes(opt));
        if (!matches) return false;
      }
      if (filters.canDestroy.size > 0) {
        const matches = Array.from(filters.canDestroy).every((item) => p.canDestroy.includes(item));
        if (!matches) return false;
      }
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
  }, [destructeurs, filters, sortMode]);

  // Compute counts per filter value for display
  const counts = useMemo(() => {
    const dinCounts = new Map<DinLevel, number>();
    const cutCounts = new Map<string, number>();
    const binCounts = new Map<string, number>();
    const noiseCounts = new Map<string, number>();
    const brandCounts = new Map<string, number>();
    const optionCounts = new Map<string, number>();
    const canDestroyCounts = new Map<string, number>();
    let promoCount = 0;

    for (const p of destructeurs) {
      dinCounts.set(p.dinLevel, (dinCounts.get(p.dinLevel) || 0) + 1);
      cutCounts.set(p.cutType, (cutCounts.get(p.cutType) || 0) + 1);
      if (p.promotion) promoCount++;
      for (const r of BIN_RANGES) {
        if (p.binLiters >= r.min && p.binLiters <= r.max) {
          binCounts.set(r.label, (binCounts.get(r.label) || 0) + 1);
        }
      }
      for (const r of NOISE_RANGES) {
        if (p.noiseLevelDb >= r.min && p.noiseLevelDb <= r.max) {
          noiseCounts.set(r.label, (noiseCounts.get(r.label) || 0) + 1);
        }
      }
      brandCounts.set(p.brand, (brandCounts.get(p.brand) || 0) + 1);
      for (const opt of p.options) {
        optionCounts.set(opt, (optionCounts.get(opt) || 0) + 1);
      }
      for (const item of p.canDestroy) {
        canDestroyCounts.set(item, (canDestroyCounts.get(item) || 0) + 1);
      }
    }
    return {
      dinCounts,
      cutCounts,
      binCounts,
      noiseCounts,
      brandCounts,
      optionCounts,
      canDestroyCounts,
      promoCount,
    };
  }, [destructeurs]);

  // Active filter tags
  const activeTags: { label: string; onRemove: () => void }[] = [];
  if (filters.priceMin > PRICE_MIN || filters.priceMax < maxCategoryPrice) {
  activeTags.push({
    label: `Prix : ${filters.priceMin}€ — ${filters.priceMax}€ HT`,
    onRemove: () => setFilters((f) => ({ ...f, priceMin: PRICE_MIN, priceMax: maxCategoryPrice })),
  });
}

  if (filters.promoOnly) {
    activeTags.push({ label: 'Promotion uniquement', onRemove: () => setFilters((f) => ({ ...f, promoOnly: false })) });
  }
  for (const level of filters.dinLevels) {
    activeTags.push({
      label: `DIN ${level}`,
      onRemove: () => setFilters((f) => {
        const next = new Set(f.dinLevels);
        next.delete(level);
        return { ...f, dinLevels: next };
      }),
    });
  }
  for (const ct of filters.cutTypes) {
    activeTags.push({
      label: ct,
      onRemove: () => setFilters((f) => {
        const next = new Set(f.cutTypes);
        next.delete(ct);
        return { ...f, cutTypes: next };
      }),
    });
  }
  for (const br of filters.binRanges) {
    activeTags.push({
      label: `Bac ${br}`,
      onRemove: () => setFilters((f) => {
        const next = new Set(f.binRanges);
        next.delete(br);
        return { ...f, binRanges: next };
      }),
    });
  }
  for (const nr of filters.noiseRanges) {
    activeTags.push({
      label: nr,
      onRemove: () => setFilters((f) => {
        const next = new Set(f.noiseRanges);
        next.delete(nr);
        return { ...f, noiseRanges: next };
      }),
    });
  }
  for (const b of filters.brands) {
    activeTags.push({
      label: b,
      onRemove: () => setFilters((f) => {
        const next = new Set(f.brands);
        next.delete(b);
        return { ...f, brands: next };
      }),
    });
  }
  for (const opt of filters.options) {
    activeTags.push({
      label: opt,
      onRemove: () => setFilters((f) => {
        const next = new Set(f.options);
        next.delete(opt);
        return { ...f, options: next };
      }),
    });
  }
  for (const cd of filters.canDestroy) {
    activeTags.push({
      label: cd,
      onRemove: () => setFilters((f) => {
        const next = new Set(f.canDestroy);
        next.delete(cd);
        return { ...f, canDestroy: next };
      }),
    });
  }

  const hasActiveFilters = activeTags.length > 0;
  const clearAll = () => setFilters(createEmptyFilters(maxCategoryPrice));

  const toggleSet = (key: keyof FilterState, value: string) => {
    setFilters((f) => {
      const set = f[key] as Set<string>;
      const next = new Set(set);
      if (next.has(value)) next.delete(value);
      else next.add(value);
      return { ...f, [key]: next };
    });
  };

  return (
    <section id="catalogue" className="py-8 bg-surface scroll-mt-32 min-h-screen">
      <div className="container-x">
        {/* Breadcrumb + Title */}
        <div className="mb-6">
          <nav className="text-xs text-slate-400 mb-2">
            <span>Accueil</span>
            <span className="mx-1.5">/</span>
            <span className="text-navy-700 font-medium">Destructeur de documents</span>
          </nav>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy-950">
            Destructeurs de documents
          </h1>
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
              <FilterSection title="Prix" icon={Tag}>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="flex-1">
                      <label className="text-xs text-slate-400">Min (€ HT)</label>
                      <input
                        type="number"
                        min={0}
                        value={filters.priceMin}
                        onChange={(e) => setFilters((f) => ({ ...f, priceMin: Math.max(0, Number(e.target.value) || 0) }))}
                        className="w-full px-2 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-action-500"
                      />
                    </div>
                    <div className="flex-1">
                      <label className="text-xs text-slate-400">Max (€ HT)</label>
                      <input
                        type="number"
                        value={filters.priceMax}
                        onChange={(e) => setFilters((f) => ({ ...f, priceMax: Math.max(0, Number(e.target.value) || 0) }))}
                        className="w-full px-2 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-action-500"
                      />
                    </div>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={maxCategoryPrice}
                    step={100}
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

              {/* 3. Niveau de sécurité DIN */}
              <FilterSection title="Niveau de sécurité DIN" icon={FileX}>
                {DIN_LEVELS.map((level) => (
                  <CheckboxItem
                    key={level}
                    label={level}
                    checked={filters.dinLevels.has(level)}
                    count={counts.dinCounts.get(level)}
                    onChange={() => toggleSet('dinLevels', level)}
                  />
                ))}
              </FilterSection>

              {/* 4. Type de coupe */}
              <FilterSection title="Type de coupe" icon={Scissors}>
                {CUT_TYPES.map((ct) => (
                  <CheckboxItem
                    key={ct}
                    label={ct}
                    checked={filters.cutTypes.has(ct)}
                    count={counts.cutCounts.get(ct)}
                    onChange={() => toggleSet('cutTypes', ct)}
                  />
                ))}
              </FilterSection>

              {/* 5. Volume du bac */}
              <FilterSection title="Volume du bac" icon={Gauge}>
                {BIN_RANGES.map((r) => (
                  <CheckboxItem
                    key={r.label}
                    label={r.label}
                    checked={filters.binRanges.has(r.label)}
                    count={counts.binCounts.get(r.label)}
                    onChange={() => toggleSet('binRanges', r.label)}
                  />
                ))}
              </FilterSection>

              {/* 6. Niveau sonore */}
              <FilterSection title="Niveau sonore" icon={Volume2}>
                {NOISE_RANGES.map((r) => (
                  <CheckboxItem
                    key={r.label}
                    label={r.label}
                    checked={filters.noiseRanges.has(r.label)}
                    count={counts.noiseCounts.get(r.label)}
                    onChange={() => toggleSet('noiseRanges', r.label)}
                  />
                ))}
              </FilterSection>

              {/* 7. Marques */}
              <FilterSection title="Marques" icon={Boxes}>
                {BRANDS.map((b) => (
                  <CheckboxItem
                    key={b}
                    label={b}
                    logo={BRAND_LOGOS[b]}
                    checked={filters.brands.has(b)}
                    count={counts.brandCounts.get(b)}
                    onChange={() => toggleSet('brands', b)}
                  />
                ))}
              </FilterSection>

              {/* 8. Options */}
              <FilterSection title="Options" icon={Wrench}>
                {OPTIONS.map((opt) => (
                  <CheckboxItem
                    key={opt}
                    label={opt}
                    checked={filters.options.has(opt)}
                    count={counts.optionCounts.get(opt)}
                    onChange={() => toggleSet('options', opt)}
                  />
                ))}
              </FilterSection>

              {/* 9. Peut détruire */}
              <FilterSection title="Peut détruire" icon={Layers}>
                {CAN_DESTROY.map((item) => (
                  <CheckboxItem
                    key={item}
                    label={item}
                    checked={filters.canDestroy.has(item)}
                    count={counts.canDestroyCounts.get(item)}
                    onChange={() => toggleSet('canDestroy', item)}
                  />
                ))}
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

            {/* Active filter tags */}
            {hasActiveFilters && (
              <div className="flex flex-wrap items-center gap-2 mb-4">
                {activeTags.map((tag, i) => (
                  <ActiveTag key={i} label={tag.label} onRemove={tag.onRemove} />
                ))}
                <button
                  onClick={clearAll}
                  className="text-xs text-slate-500 hover:text-action-600 font-medium underline underline-offset-2 ml-1"
                >
                  Tout effacer
                </button>
              </div>
            )}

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

        {/* FAQ / Buying Guide */}
        <div className="mt-12">
          <div className="flex items-center gap-2 mb-6">
            <HelpCircle className="w-5 h-5 text-action-600" />
            <h2 className="text-xl font-extrabold text-navy-950">
              Guide d'achat & Questions fréquentes (Normes DIN / RGPD)
            </h2>
          </div>
          <div className="space-y-3">
            {FAQ_ITEMS.map((item, i) => (
              <FaqItem key={i} item={item} />
            ))}
          </div>
        </div>
      </div>
      <JsonLd data={faqSchema} id="jsonld-faq" />
    </section>
  );
}
