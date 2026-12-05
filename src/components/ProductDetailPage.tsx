import { useState } from 'react';
import {
  ChevronRight,
  ShoppingCart,
  Check,
  GitCompare,
  Minus,
  Plus,
  Truck,
  ShieldCheck,
  RotateCcw,
  Package,
  ChevronLeft,
  FileText,
} from 'lucide-react';
import type { Product, StockStatus } from '@/data/catalog';
import { DIN_DESCRIPTIONS } from '@/data/catalog';
import { useAdminProducts } from '@/context/AdminContext';
import { useCart } from '@/context/CartContext';
import { useCompare } from '@/context/CompareContext';
import { usePriceMode } from '@/context/PriceModeContext';
import { formatPrice, getDinColor } from '@/utils/format';
import { JsonLd } from '@/components/JsonLd';
import { ContactModal } from '@/components/ContactModal';
import { BASE_URL } from '@/hooks/useSEO';

interface ProductDetailPageProps {
  product: Product;
  onNavigate: (page: string) => void;
  onProductSelect: (id: string) => void;
}

type Tab = 'description' | 'fiche' | 'options';

export function ProductDetailPage({ product, onNavigate, onProductSelect }: ProductDetailPageProps) {
  const { mode } = usePriceMode();
  const { addItem } = useCart();
  const { toggleItem, isComparing, count, maxItems } = useCompare();
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>('description');
  const [devisOpen, setDevisOpen] = useState(false);

  const comparing = isComparing(product.id);
  const compareDisabled = !comparing && count >= maxItems;
  const stockStatus: StockStatus = product.stockStatus ?? (product.inStock ? 'En stock' : 'Sur commande');
  const isRupture = stockStatus === 'Rupture';

  const handleAdd = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(product);
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleCompareToggle = () => {
    if (compareDisabled) return;
    toggleItem(product);
  };

  const images = product.images.length > 0 ? product.images : [product.image];

  const specRows: { label: string; value: string }[] = [
    { label: 'Référence', value: product.sku ?? product.id },
    { label: 'Marque', value: product.brand },
    { label: 'Niveau de sécurité DIN', value: `${product.dinLevel} — ${DIN_DESCRIPTIONS[product.dinLevel]}` },
    { label: 'Type de coupe', value: product.cutType },
    { label: 'Taille des particules', value: product.particleSizeMm },
    { label: 'Capacité de passage', value: product.capacitySheets > 0 ? `${product.capacitySheets} feuilles` : 'N/A' },
    { label: 'Volume de la corbeille', value: product.binLiters > 0 ? `${product.binLiters} L` : 'N/A' },
    { label: 'Niveau sonore', value: `${product.noiseLevelDb} dB` },
    { label: 'Matériaux acceptés', value: product.canDestroy.length > 0 ? product.canDestroy.join(', ') : 'N/A' },
    { label: 'Options incluses', value: product.options.length > 0 ? product.options.join(', ') : 'Aucune' },
    { label: 'Dimensions (L × P × H)', value: `${product.dimensionsCm} cm` },
    { label: 'Poids', value: `${product.weightKg} kg` },
    { label: 'Garantie', value: product.warranty },
  ];

  const allProducts = useAdminProducts();

  const relatedProducts = (() => {
    const all = product.categoryId === 'destructeurs'
      ? allProducts.filter((p) => p.categoryId === 'destructeurs' && p.id !== product.id)
      : allProducts.filter((p) => p.categoryId === product.categoryId && p.id !== product.id);
    return all.slice(0, 4);
  })();

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    brand: {
      '@type': 'Brand',
      name: product.brand,
    },
    sku: product.sku ?? product.id,
    category: 'Destructeur de documents',
    image: product.image.startsWith('http') ? product.image : `${BASE_URL}${product.image}`,
    description: product.detailedDescription || product.description,
    offers: {
      '@type': 'Offer',
      priceCurrency: 'EUR',
      price: product.priceHT,
      availability: stockStatus === 'En stock'
        ? 'https://schema.org/InStock'
        : stockStatus === 'Sur commande'
          ? 'https://schema.org/BackOrder'
          : 'https://schema.org/OutOfStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: {
        '@type': 'Organization',
        name: 'Destructeur-de-documents.fr',
      },
    },
    additionalProperty: [
      {
        '@type': 'PropertyValue',
        name: 'Niveau de sécurité DIN',
        value: product.dinLevel,
      },
      {
        '@type': 'PropertyValue',
        name: 'Type de coupe',
        value: product.cutType,
      },
      {
        '@type': 'PropertyValue',
        name: 'Capacité de passage',
        value: `${product.capacitySheets} feuilles`,
      },
    ],
  };

  return (
    <section className="py-8 bg-surface min-h-screen">
      <JsonLd data={productSchema} id="jsonld-product" />
      <div className="container-x">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-slate-400 mb-6 flex-wrap">
          <button onClick={() => onNavigate('home')} className="hover:text-action-600 transition-colors">
            Accueil
          </button>
          <ChevronRight className="w-3 h-3" />
          <button onClick={() => onNavigate('destructeurs')} className="hover:text-action-600 transition-colors">
            Destructeur de documents
          </button>
          <ChevronRight className="w-3 h-3" />
          <button
            onClick={() => onNavigate('destructeurs')}
            className="hover:text-action-600 transition-colors"
          >
            {product.brand}
          </button>
          <ChevronRight className="w-3 h-3" />
          <span className="text-navy-700 font-medium truncate max-w-[200px]">{product.name}</span>
        </nav>

        {/* Top 2-column section */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Left: Image gallery */}
          <div className="lg:sticky lg:top-44 lg:self-start">
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden mb-4">
              <div className="relative aspect-square overflow-hidden bg-slate-100">
                <img
                  src={images[activeImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {product.badge && (
                  <span className="absolute top-4 left-4 px-3 py-1 bg-navy-950 text-white text-xs font-bold rounded-full shadow-md">
                    {product.badge}
                  </span>
                )}
                <span className={`absolute top-4 right-4 px-3 py-1 text-xs font-bold rounded-full shadow-sm ${getDinColor(product.dinLevel)}`}>
                  {product.dinLevel}
                </span>
              </div>
            </div>
            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-3">
              {images.slice(0, 4).map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                    activeImage === i
                      ? 'border-action-600 ring-2 ring-action-200'
                      : 'border-slate-200 hover:border-navy-300'
                  }`}
                >
                  <img src={img} alt={`${product.name} vue ${i + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Purchase box */}
          <div className="flex flex-col">
            {/* Brand badge */}
            <span className="text-sm font-semibold text-action-600 uppercase tracking-wide mb-2">
              {product.brand}
            </span>

            {/* Title */}
            <h1 className="text-2xl sm:text-3xl font-extrabold text-navy-950 leading-tight mb-3">
              {product.name}
            </h1>

            {/* Security level badge */}
            <div className="flex items-center gap-2 mb-4">
              <span className={`px-3 py-1 text-sm font-bold rounded-full ${getDinColor(product.dinLevel)}`}>
                {product.dinLevel}
              </span>
              <span className="text-sm text-slate-500">{DIN_DESCRIPTIONS[product.dinLevel]}</span>
            </div>

            {/* Short description */}
            <p className="text-slate-600 leading-relaxed mb-6">{product.description}</p>

            {/* Price */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-6">
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-extrabold text-navy-950">
                  {formatPrice(product.priceHT, mode)}€
                </span>
                <span className="text-sm font-medium text-slate-400">{mode}</span>
                {product.promotion && product.originalPriceHT && (
                  <span className="text-lg text-slate-400 line-through">
                    {formatPrice(product.originalPriceHT, mode)}€
                  </span>
                )}
              </div>
              {product.promotion && product.originalPriceHT && (
                <span className="inline-block mt-2 px-2.5 py-1 bg-action-50 text-action-700 text-xs font-bold rounded-lg">
                  Économie de {formatPrice(product.originalPriceHT - product.priceHT, mode)}€ {mode}
                </span>
              )}
              <div className="mt-3 text-sm text-slate-400">
                {mode === 'HT' && <span>{formatPrice(product.priceHT, 'TTC')}€ TTC</span>}
                {mode === 'TTC' && <span>{formatPrice(product.priceHT, 'HT')}€ HT</span>}
              </div>

              {/* Stock status */}
              <div className="mt-4 pt-4 border-t border-slate-100">
                <div className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${
                    stockStatus === 'En stock' ? 'bg-emerald-500' :
                    stockStatus === 'Sur commande' ? 'bg-amber-500' :
                    'bg-red-500'
                  }`} />
                  <span className={`text-sm font-medium ${
                    stockStatus === 'En stock' ? 'text-emerald-600' :
                    stockStatus === 'Sur commande' ? 'text-amber-600' :
                    'text-red-600'
                  }`}>
                    {stockStatus === 'En stock' ? 'En stock' :
                     stockStatus === 'Sur commande' ? 'Sur commande — expédition sous 5 à 10 jours' :
                     'Rupture de stock'}
                  </span>
                </div>
              </div>

              {/* Quantity + Add to cart */}
              <div className="mt-4 flex items-center gap-3">
                <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-3 py-2.5 text-slate-500 hover:bg-slate-50 transition-colors"
                    aria-label="Diminuer la quantité"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 py-2.5 text-sm font-bold text-navy-950 min-w-[3rem] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                    className="px-3 py-2.5 text-slate-500 hover:bg-slate-50 transition-colors"
                    aria-label="Augmenter la quantité"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <button
                  onClick={handleAdd}
                  disabled={isRupture}
                  className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all ${
                    isRupture
                      ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                      : added
                        ? 'bg-emerald-600 text-white'
                        : 'bg-action-600 hover:bg-action-700 text-white hover:scale-[1.02] shadow-md shadow-action-600/20'
                  }`}
                >
                  {isRupture ? (
                    <>
                      <ShoppingCart className="w-5 h-5" />
                      Indisponible
                    </>
                  ) : added ? (
                    <>
                      <Check className="w-5 h-5" />
                      Ajouté au panier
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="w-5 h-5" />
                      Ajouter au panier
                    </>
                  )}
                </button>
              </div>

              {/* Add to compare */}
              <button
                onClick={handleCompareToggle}
                disabled={compareDisabled}
                className={`w-full mt-3 flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold border transition-all ${
                  comparing
                    ? 'border-action-600 bg-action-50 text-action-700'
                    : compareDisabled
                      ? 'border-slate-200 text-slate-400 cursor-not-allowed'
                      : 'border-slate-200 text-navy-800 hover:border-navy-300 hover:bg-slate-50'
                }`}
              >
                <GitCompare className="w-4 h-4" />
                {comparing ? 'Retirer du comparateur' : 'Ajouter au comparateur'}
              </button>

              {/* Demander un devis */}
              <button
                onClick={() => setDevisOpen(true)}
                className="w-full mt-3 flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-navy-950 hover:bg-navy-900 text-white transition-all shadow-md"
              >
                <FileText className="w-4 h-4" />
                Demander un devis
              </button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3">
              <div className="flex flex-col items-center text-center gap-1.5 p-4 bg-white rounded-xl border border-slate-200">
                <Truck className="w-5 h-5 text-action-600" />
                <span className="text-xs font-medium text-navy-900">Livraison 24/48h</span>
              </div>
              <div className="flex flex-col items-center text-center gap-1.5 p-4 bg-white rounded-xl border border-slate-200">
                <ShieldCheck className="w-5 h-5 text-action-600" />
                <span className="text-xs font-medium text-navy-900">Garantie {product.warranty}</span>
              </div>
              <div className="flex flex-col items-center text-center gap-1.5 p-4 bg-white rounded-xl border border-slate-200">
                <RotateCcw className="w-5 h-5 text-action-600" />
                <span className="text-xs font-medium text-navy-900">Retour 14 jours</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom: Description & Specs */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden mb-12">
          {/* Tab buttons */}
          <div className="flex border-b border-slate-200">
            <button
              onClick={() => setActiveTab('description')}
              className={`px-6 py-4 text-sm font-bold transition-colors relative ${
                activeTab === 'description' ? 'text-action-600' : 'text-slate-500 hover:text-navy-900'
              }`}
            >
              Description détaillée
              {activeTab === 'description' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-action-600" />
              )}
            </button>
            <button
              onClick={() => setActiveTab('fiche')}
              className={`px-6 py-4 text-sm font-bold transition-colors relative ${
                activeTab === 'fiche' ? 'text-action-600' : 'text-slate-500 hover:text-navy-900'
              }`}
            >
              Fiche technique
              {activeTab === 'fiche' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-action-600" />
              )}
            </button>
            <button
              onClick={() => setActiveTab('options')}
              className={`px-6 py-4 text-sm font-bold transition-colors relative ${
                activeTab === 'options' ? 'text-action-600' : 'text-slate-500 hover:text-navy-900'
              }`}
            >
              Options
              {activeTab === 'options' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-action-600" />
              )}
            </button>
          </div>

          {/* Tab content */}
          <div className="p-6 sm:p-8">
            {activeTab === 'description' ? (
              <div className="prose prose-slate max-w-none">
                <p className="text-slate-600 leading-relaxed text-sm sm:text-base whitespace-pre-line">
                  {product.detailedDescription}
                </p>
                {/* Features list */}
                <div className="mt-6">
                  <h3 className="text-sm font-bold text-navy-900 mb-3">Points forts</h3>
                  <ul className="grid sm:grid-cols-2 gap-2">
                    {product.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-slate-600">
                        <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                {/* Can destroy */}
                {product.canDestroy.length > 0 && (
                  <div className="mt-6">
                    <h3 className="text-sm font-bold text-navy-900 mb-3">Matériaux acceptés</h3>
                    <div className="flex flex-wrap gap-2">
                      {product.canDestroy.map((item) => (
                        <span
                          key={item}
                          className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium text-navy-700"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : activeTab === 'fiche' ? (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <tbody>
                    {specRows.map((row, i) => (
                      <tr
                        key={i}
                        className={i % 2 === 0 ? 'bg-slate-50/50' : 'bg-white'}
                      >
                        <td className="px-4 py-3 font-medium text-navy-900 w-1/3 align-top">
                          {row.label}
                        </td>
                        <td className="px-4 py-3 text-slate-600 align-top">
                          {row.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div>
                {/* Caractéristiques optionnelles */}
                <div className="mb-6">
                  <h3 className="text-sm font-bold text-navy-900 mb-3">Caractéristiques optionnelles</h3>
                  {(product.optionalFeatures ?? []).length > 0 ? (
                    <div className="grid sm:grid-cols-2 gap-2">
                      {(product.optionalFeatures ?? []).map((feat, i) => (
                        <div key={i} className="flex items-center gap-2 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl">
                          <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                          <span className="text-sm font-medium text-navy-800">{feat}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-slate-500">Aucune caractéristique optionnelle renseignée.</p>
                  )}
                </div>

                {/* Options incluses */}
                <div className="mb-6">
                  <h3 className="text-sm font-bold text-navy-900 mb-3">Options incluses</h3>
                  {product.options.length > 0 ? (
                    <div className="grid sm:grid-cols-2 gap-2">
                      {product.options.map((opt) => (
                        <div key={opt} className="flex items-center gap-2 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl">
                          <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                          <span className="text-sm font-medium text-navy-800">{opt}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-slate-500">Aucune option incluse.</p>
                  )}
                </div>

                {/* Matériaux acceptés */}
                <div className="mb-6">
                  <h3 className="text-sm font-bold text-navy-900 mb-3">Matériaux acceptés</h3>
                  {product.canDestroy.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {product.canDestroy.map((item) => (
                        <span
                          key={item}
                          className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium text-navy-700"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-slate-500">Aucun matériau spécifié.</p>
                  )}
                </div>

                {/* Points forts */}
                {product.features.length > 0 && (
                  <div>
                    <h3 className="text-sm font-bold text-navy-900 mb-3">Points forts</h3>
                    <ul className="grid sm:grid-cols-2 gap-2">
                      {product.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-slate-600">
                          <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Related products */}
        {relatedProducts.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-6">
              <Package className="w-5 h-5 text-action-600" />
              <h2 className="text-xl font-extrabold text-navy-950">Produits similaires</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((rp) => {
                const rpImages = rp.images.length > 0 ? rp.images : [rp.image];
                return (
                  <button
                    key={rp.id}
                    onClick={() => {
                      onProductSelect(rp.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl hover:border-navy-200 transition-all duration-300 text-left flex flex-col"
                  >
                    <div className="relative aspect-square overflow-hidden bg-slate-100">
                      <img
                        src={rpImages[0]}
                        alt={rp.name}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className={`absolute top-3 right-3 px-2.5 py-1 text-xs font-bold rounded-full shadow-sm ${getDinColor(rp.dinLevel)}`}>
                        {rp.dinLevel}
                      </span>
                    </div>
                    <div className="p-4 flex flex-col flex-1">
                      <span className="text-xs font-semibold text-action-600 uppercase tracking-wide mb-1">{rp.brand}</span>
                      <h3 className="text-sm font-bold text-navy-950 leading-snug mb-2 line-clamp-2">{rp.name}</h3>
                      <div className="mt-auto flex items-center justify-between">
                        <span className="text-lg font-extrabold text-navy-950">
                          {formatPrice(rp.priceHT, mode)}€
                        </span>
                        <span className="text-xs text-slate-400">{mode}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Back button */}
        <button
          onClick={() => onNavigate('destructeurs')}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-action-600 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          Retour au catalogue
        </button>
      </div>
      <ContactModal isOpen={devisOpen} onClose={() => setDevisOpen(false)} product={product} />
    </section>
  );
}
