import { useState, useMemo } from 'react';
import {
  ArrowLeft,
  Package,
  ShoppingBag,
  Search,
  Plus,
  Pencil,
  Trash2,
  X,
  TrendingUp,
  Clock,
  Boxes,
  Save,
  Euro,
  Lock,
  Mail,
  LogOut,
  AlertCircle,
  Droplet,
} from 'lucide-react';
import { useAdmin, getBrandLogo } from '@/context/AdminContext';
import type { OrderStatus, Order } from '@/context/AdminContext';
import { useConsumables } from '@/context/ConsumablesContext';
import type { AdminConsumableItem } from '@/context/ConsumablesContext';
import { CONSUMABLE_TABS } from '@/data/consumables';
import type { ConsumableTab } from '@/data/consumables';
import {
  BRANDS,
  CATEGORIES,
  DIN_LEVELS,
  CUT_TYPES,
  OPTIONS,
  CAN_DESTROY,
} from '@/data/catalog';
import type { Product, CategoryId, DinLevel, StockStatus } from '@/data/catalog';
import { getDinColor, formatPrice } from '@/utils/format';
import { ProductCsvImporter } from '@/components/ProductCsvImporter';
import { ConsumableCsvImporter } from '@/components/ConsumableCsvImporter';

interface AdminPageProps {
  onNavigate: (page: string) => void;
}

type Tab = 'products' | 'orders' | 'consumables';

const STOCK_STATUSES: StockStatus[] = ['En stock', 'Sur commande', 'Rupture'];

const STOCK_STATUS_COLORS: Record<StockStatus, string> = {
  'En stock': 'bg-emerald-100 text-emerald-700',
  'Sur commande': 'bg-amber-100 text-amber-700',
  'Rupture': 'bg-red-100 text-red-700',
};

const STOCK_STATUS_DOT: Record<StockStatus, string> = {
  'En stock': 'bg-emerald-500',
  'Sur commande': 'bg-amber-500',
  'Rupture': 'bg-red-500',
};

const ADMIN_EMAIL = 'admin@destructeur-documents.fr';
const ADMIN_PASSWORD = 'Admin2026!';
const SESSION_KEY = 'admin_session';

const ORDER_STATUSES: OrderStatus[] = ['En attente', 'En préparation', 'Expédiée', 'Livrée'];

const STATUS_COLORS: Record<OrderStatus, string> = {
  'En attente': 'bg-amber-100 text-amber-700',
  'En préparation': 'bg-sky-100 text-sky-700',
  'Expédiée': 'bg-indigo-100 text-indigo-700',
  'Livrée': 'bg-emerald-100 text-emerald-700',
};

const BRAND_LOGOS: Record<string, string> = {
  Dahle: '/logos/dahle.png',
  Rexel: '/logos/rexel.png',
  Intimus: '/logos/intimus.png',
  Fellowes: '/logos/fellowes.png',
  IDEAL: '/logos/ideal.png',
  HSM: '/logos/hsm.png',
  Leitz: '/logos/leitz.png',
};

function isLoggedIn(): boolean {
  try {
    return sessionStorage.getItem(SESSION_KEY) === 'true';
  } catch {
    return false;
  }
}

function setSession(loggedIn: boolean) {
  try {
    if (loggedIn) {
      sessionStorage.setItem(SESSION_KEY, 'true');
    } else {
      sessionStorage.removeItem(SESSION_KEY);
    }
  } catch {
    // ignore
  }
}

export function AdminPage({ onNavigate }: AdminPageProps) {
  const [loggedIn, setLoggedIn] = useState<boolean>(isLoggedIn());
  const [activeTab, setActiveTab] = useState<Tab>('products');

  const handleLogout = () => {
    setSession(false);
    setLoggedIn(false);
  };

  if (!loggedIn) {
    return <AdminLogin onSuccess={() => setLoggedIn(true)} onNavigate={onNavigate} />;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Admin header */}
      <header className="bg-navy-950 text-white sticky top-0 z-30 shadow-lg">
        <div className="container-x py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-action-600 rounded-lg flex items-center justify-center">
                <Package className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-extrabold leading-tight">Administration</h1>
                <p className="text-xs text-navy-400">Destructeur-de-documents.fr</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onNavigate('home')}
                className="inline-flex items-center gap-2 px-4 py-2 bg-navy-800 hover:bg-navy-700 text-white text-sm font-semibold rounded-lg transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Retour à la boutique
              </button>
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-2 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 hover:text-red-200 text-sm font-semibold rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Déconnexion
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 mt-4 -mb-4">
            <button
              onClick={() => setActiveTab('products')}
              className={`flex items-center gap-2 px-5 py-3 text-sm font-bold rounded-t-lg transition-colors ${
                activeTab === 'products'
                  ? 'bg-slate-50 text-navy-950'
                  : 'text-navy-300 hover:text-white hover:bg-navy-800'
              }`}
            >
              <Package className="w-4 h-4" />
              Gestion des Produits
            </button>
            <button
              onClick={() => setActiveTab('orders')}
              className={`flex items-center gap-2 px-5 py-3 text-sm font-bold rounded-t-lg transition-colors ${
                activeTab === 'orders'
                  ? 'bg-slate-50 text-navy-950'
                  : 'text-navy-300 hover:text-white hover:bg-navy-800'
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              Commandes & E-commerce
            </button>
            <button
              onClick={() => setActiveTab('consumables')}
              className={`flex items-center gap-2 px-5 py-3 text-sm font-bold rounded-t-lg transition-colors ${
                activeTab === 'consumables'
                  ? 'bg-slate-50 text-navy-950'
                  : 'text-navy-300 hover:text-white hover:bg-navy-800'
              }`}
            >
              <Droplet className="w-4 h-4" />
              Gestion des Consommables
            </button>
          </div>
        </div>
      </header>

      <main className="container-x py-8">
        {activeTab === 'products' ? <ProductsTab /> : activeTab === 'orders' ? <OrdersTab /> : <ConsumablesTab />}
      </main>
    </div>
  );
}

/* ============ LOGIN SCREEN ============ */

function AdminLogin({ onSuccess, onNavigate }: { onSuccess: () => void; onNavigate: (page: string) => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      setSession(true);
      setError('');
      onSuccess();
    } else {
      setError('Email ou mot de passe incorrect.');
    }
  };

  return (
    <div className="min-h-screen bg-navy-950 flex flex-col items-center justify-center px-4">
      {/* Back link */}
      <button
        onClick={() => onNavigate('home')}
        className="absolute top-6 left-6 inline-flex items-center gap-2 text-sm text-navy-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Retour à la boutique
      </button>

      <div className="w-full max-w-md">
        {/* Logo area */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-action-600 rounded-2xl shadow-lg mb-4">
            <Lock className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-extrabold text-white">Espace Administration</h1>
          <p className="text-sm text-navy-400 mt-1">Connectez-vous pour accéder au back-office</p>
        </div>

        {/* Login card */}
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-2xl p-8 space-y-5">
          <div>
            <label className="block text-xs font-bold text-navy-900 mb-1.5">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 text-sm border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-action-500 focus:border-transparent"
                placeholder="admin@destructeur-documents.fr"
                autoFocus
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-navy-900 mb-1.5">Mot de passe</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-12 py-3 text-sm border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-action-500 focus:border-transparent"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400 hover:text-action-600 transition-colors"
              >
                {showPassword ? 'Cacher' : 'Voir'}
              </button>
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 px-4 py-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 py-3.5 bg-action-600 hover:bg-action-700 text-white font-bold rounded-xl transition-all hover:scale-[1.01] shadow-lg shadow-action-600/20"
          >
            <Lock className="w-5 h-5" />
            Se connecter
          </button>
        </form>

        <p className="text-center text-xs text-navy-500 mt-6">
          Accès réservé à l'administrateur · Destructeur-de-documents.fr
        </p>
      </div>
    </div>
  );
}

/* ============ STOCK STATUS PILL (inline dropdown) ============ */

function StockStatusPill({ product }: { product: Product }) {
  const { updateStockStatus } = useAdmin();
  const status = product.stockStatus ?? (product.inStock ? 'En stock' : 'Sur commande');
  return (
    <select
      value={status}
      onChange={(e) => updateStockStatus(product.id, e.target.value as StockStatus)}
      className={`px-3 py-1.5 text-xs font-bold rounded-full border-0 cursor-pointer outline-none ${STOCK_STATUS_COLORS[status] ?? 'bg-slate-100 text-slate-600'}`}
    >
      {STOCK_STATUSES.map((s) => (
        <option key={s} value={s}>{s}</option>
      ))}
    </select>
  );
}

/* ============ PRODUCTS TAB ============ */

function ProductsTab() {
  const { products, deleteProduct } = useAdmin();
  const [search, setSearch] = useState('');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const filtered = useMemo(() => {
    if (!search.trim()) return products;
    const q = search.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.categoryId.toLowerCase().includes(q)
    );
  }, [products, search]);

  const openAdd = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  const openEdit = (product: Product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    deleteProduct(id);
    setDeleteConfirm(null);
  };

  const categoryLabel = (id: CategoryId) =>
    CATEGORIES.find((c) => c.id === id)?.label || id;

  return (
    <div>
      <ProductCsvImporter />
      {/* Action bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher un produit..."
            className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-action-500"
          />
        </div>
        <button
          onClick={openAdd}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-action-600 hover:bg-action-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-md shadow-action-600/20"
        >
          <Plus className="w-4 h-4" />
          Ajouter un produit
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-left">
              <th className="px-4 py-3 font-bold text-navy-900 whitespace-nowrap">Image</th>
              <th className="px-4 py-3 font-bold text-navy-900 whitespace-nowrap max-w-[90px]">Réf.</th>
              <th className="px-4 py-3 font-bold text-navy-900 whitespace-nowrap">Produit</th>
              <th className="px-4 py-3 font-bold text-navy-900 whitespace-nowrap">Marque</th>
              <th className="px-4 py-3 font-bold text-navy-900 whitespace-nowrap">Catégorie</th>
              <th className="px-4 py-3 font-bold text-navy-900 whitespace-nowrap">Prix HT</th>
              <th className="px-4 py-3 font-bold text-navy-900 whitespace-nowrap">Promo</th>
              <th className="px-4 py-3 font-bold text-navy-900 whitespace-nowrap">DIN</th>
              <th className="px-4 py-3 font-bold text-navy-900 whitespace-nowrap">Stock</th>
              <th className="px-4 py-3 font-bold text-navy-900 whitespace-nowrap text-right sticky right-0 bg-slate-50 z-10">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((product) => (
              <tr key={product.id} className="group border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                <td className="px-4 py-3">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-12 h-12 rounded-lg object-cover bg-slate-100"
                  />
                </td>
                <td className="px-4 py-3 max-w-[90px]">
                  <span className="font-mono text-xs font-semibold text-slate-600 break-all leading-tight">{product.sku ?? product.id}</span>
                </td>
                <td className="px-4 py-3">
                  <span className="font-semibold text-navy-900 line-clamp-1">{product.name}</span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <img
                      src={BRAND_LOGOS[product.brand] || ''}
                      alt={product.brand}
                      className="h-5 w-auto max-w-[60px] object-contain"
                    />
                  </div>
                </td>
                <td className="px-4 py-3 text-slate-600 whitespace-nowrap">
                  {categoryLabel(product.categoryId)}
                </td>
                <td className="px-4 py-3 font-bold text-navy-900 whitespace-nowrap">
                  {product.priceHT.toLocaleString('fr-FR')} €
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  {product.promotion && product.originalPriceHT ? (
                    <span className="text-slate-400 line-through">
                      {product.originalPriceHT.toLocaleString('fr-FR')} €
                    </span>
                  ) : (
                    <span className="text-slate-300">—</span>
                  )}
                </td>
                <td className="px-4 py-3">
                  <span className={`inline-block px-2 py-0.5 text-xs font-bold rounded-full ${getDinColor(product.dinLevel)}`}>
                    {product.dinLevel}
                  </span>
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <StockStatusPill product={product} />
                </td>
                <td className="px-4 py-3 sticky right-0 bg-white z-10 group-hover:bg-slate-50/50">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => openEdit(product)}
                      className="p-2 text-navy-600 hover:bg-action-50 hover:text-action-600 rounded-lg transition-colors"
                      aria-label="Modifier"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setDeleteConfirm(product.id)}
                      className="p-2 text-slate-400 hover:bg-red-50 hover:text-red-500 rounded-lg transition-colors"
                      aria-label="Supprimer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="text-center py-16">
            <Package className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-500 font-medium">Aucun produit trouvé</p>
          </div>
        )}
      </div>

      {/* Product modal */}
      {isModalOpen && (
        <ProductModal
          product={editingProduct}
          onClose={() => setIsModalOpen(false)}
        />
      )}

      {/* Delete confirmation */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-navy-950/50" onClick={() => setDeleteConfirm(null)} />
          <div className="relative bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <Trash2 className="w-5 h-5 text-red-500" />
              </div>
              <h3 className="text-lg font-bold text-navy-950">Supprimer le produit ?</h3>
            </div>
            <p className="text-sm text-slate-500 mb-6">
              Cette action est irréversible. Le produit sera immédiatement retiré du catalogue.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 px-4 py-2.5 text-sm font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
              >
                Annuler
              </button>
              <button
                onClick={() => handleDelete(deleteConfirm)}
                className="flex-1 px-4 py-2.5 text-sm font-semibold text-white bg-red-500 hover:bg-red-600 rounded-xl transition-colors"
              >
                Supprimer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============ PRODUCT MODAL (Add/Edit) ============ */

function ProductModal({ product, onClose }: { product: Product | null; onClose: () => void }) {
  const { addProduct, updateProduct } = useAdmin();
  const isEdit = product !== null;

  const [form, setForm] = useState<Product>(
    product ?? {
      id: `product-${Date.now()}`,
      name: '',
      brand: 'Dahle',
      categoryId: 'destructeurs',
      dinLevel: 'P-3',
      capacitySheets: 0,
      cutType: 'Coupe croisée / particules',
      binLiters: 0,
      priceHT: 0,
      originalPriceHT: undefined,
      promotion: false,
      noiseLevelDb: 55,
      options: [],
      canDestroy: [],
      description: '',
      detailedDescription: '',
      features: [],
      optionalFeatures: [],
      particleSizeMm: '',
      dimensionsCm: '',
      weightKg: 0,
      warranty: '2 ans',
      stockStatus: 'En stock',
      inStock: true,
      stockCount: 0,
      imageQuery: '',
      image: '',
      images: [],
    }
  );

  const [imageInputs, setImageInputs] = useState<string[]>(() => {
    const imgs = product?.images ?? [];
    return [imgs[0] ?? '', imgs[1] ?? '', imgs[2] ?? '', imgs[3] ?? ''];
  });

  const update = <K extends keyof Product>(key: K, value: Product[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
  };

  const toggleArrayItem = (key: 'options' | 'canDestroy', item: string) => {
    setForm((f) => {
      const arr = f[key];
      return {
        ...f,
        [key]: arr.includes(item) ? arr.filter((i) => i !== item) : [...arr, item],
      };
    });
  };

  const handleSave = () => {
    const filledImages = imageInputs.filter((u) => u.trim() !== '');
    const finalProduct: Product = {
      ...form,
      image: filledImages[0] || form.image || '',
      images: filledImages,
      promotion: form.originalPriceHT != null && form.originalPriceHT > 0 && form.originalPriceHT > form.priceHT,
      originalPriceHT: form.originalPriceHT && form.originalPriceHT > 0 ? form.originalPriceHT : undefined,
    };
    if (isEdit) {
      updateProduct(form.id, finalProduct);
    } else {
      addProduct(finalProduct);
    }
    onClose();
  };

  const inputClass =
    'w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-action-500';
  const labelClass = 'block text-xs font-bold text-navy-900 mb-1.5';

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 overflow-y-auto">
      <div className="absolute inset-0 bg-navy-950/50" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-3xl w-full my-8">
        {/* Modal header */}
        <div className="sticky top-0 flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-white rounded-t-2xl z-10">
          <h2 className="text-lg font-extrabold text-navy-950">
            {isEdit ? 'Modifier le produit' : 'Ajouter un produit'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:bg-slate-100 hover:text-navy-900 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal body */}
        <div className="px-6 py-5 space-y-6">
          {/* General info */}
          <section>
            <h3 className="text-sm font-bold text-action-600 uppercase tracking-wide mb-4">Informations générales</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className={labelClass}>Nom du produit</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => update('name', e.target.value)}
                  className={inputClass}
                  placeholder="Destructeur..."
                />
              </div>
              <div>
                <label className={labelClass}>Référence (SKU)</label>
                <input
                  type="text"
                  value={form.sku ?? ''}
                  onChange={(e) => update('sku', e.target.value)}
                  className={inputClass}
                  placeholder="ex: DAHLE-12-PLUS"
                />
              </div>
              <div>
                <label className={labelClass}>Marque</label>
                <select
                  value={form.brand}
                  onChange={(e) => update('brand', e.target.value)}
                  className={inputClass}
                >
                  {BRANDS.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelClass}>Catégorie</label>
                <select
                  value={form.categoryId}
                  onChange={(e) => update('categoryId', e.target.value as CategoryId)}
                  className={inputClass}
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>{c.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelClass}>Description courte</label>
                <input
                  type="text"
                  value={form.description}
                  onChange={(e) => update('description', e.target.value)}
                  className={inputClass}
                  placeholder="Description affichée sur la carte"
                />
              </div>
              <div>
                <label className={labelClass}>Badge (optionnel)</label>
                <input
                  type="text"
                  value={form.badge ?? ''}
                  onChange={(e) => update('badge', e.target.value || undefined)}
                  className={inputClass}
                  placeholder="Nouveau, Promo, etc."
                />
              </div>
            </div>
          </section>

          {/* Pricing */}
          <section>
            <h3 className="text-sm font-bold text-action-600 uppercase tracking-wide mb-4">Tarification & Stock</h3>
            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <label className={labelClass}>Prix HT (€)</label>
                <input
                  type="number"
                  value={form.priceHT}
                  onChange={(e) => update('priceHT', Number(e.target.value) || 0)}
                  className={inputClass}
                  min={0}
                />
              </div>
              <div>
                <label className={labelClass}>Prix promo HT (€)</label>
                <input
                  type="number"
                  value={form.originalPriceHT ?? ''}
                  onChange={(e) =>
                    update('originalPriceHT', e.target.value ? Number(e.target.value) : undefined)
                  }
                  className={inputClass}
                  min={0}
                  placeholder="—"
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass}>Statut du stock</label>
                <select
                  value={form.stockStatus}
                  onChange={(e) => update('stockStatus', e.target.value as StockStatus)}
                  className={inputClass}
                >
                  {STOCK_STATUSES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          {/* Technical specs */}
          <section>
            <h3 className="text-sm font-bold text-action-600 uppercase tracking-wide mb-4">Spécifications techniques</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Niveau de sécurité DIN</label>
                <select
                  value={form.dinLevel}
                  onChange={(e) => update('dinLevel', e.target.value as DinLevel)}
                  className={inputClass}
                >
                  {DIN_LEVELS.map((l) => (
                    <option key={l} value={l}>{l}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelClass}>Type de coupe</label>
                <select
                  value={form.cutType}
                  onChange={(e) => update('cutType', e.target.value)}
                  className={inputClass}
                >
                  {CUT_TYPES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelClass}>Taille des particules (mm)</label>
                <input
                  type="text"
                  value={form.particleSizeMm}
                  onChange={(e) => update('particleSizeMm', e.target.value)}
                  className={inputClass}
                  placeholder="ex: 4 × 40 mm"
                />
              </div>
              <div>
                <label className={labelClass}>Capacité (feuilles)</label>
                <input
                  type="number"
                  value={form.capacitySheets}
                  onChange={(e) => update('capacitySheets', Number(e.target.value) || 0)}
                  className={inputClass}
                  min={0}
                />
              </div>
              <div>
                <label className={labelClass}>Volume corbeille (L)</label>
                <input
                  type="number"
                  value={form.binLiters}
                  onChange={(e) => update('binLiters', Number(e.target.value) || 0)}
                  className={inputClass}
                  min={0}
                />
              </div>
              <div>
                <label className={labelClass}>Niveau sonore (dB)</label>
                <input
                  type="number"
                  value={form.noiseLevelDb}
                  onChange={(e) => update('noiseLevelDb', Number(e.target.value) || 0)}
                  className={inputClass}
                  min={0}
                />
              </div>
              <div>
                <label className={labelClass}>Dimensions (L × P × H en cm)</label>
                <input
                  type="text"
                  value={form.dimensionsCm}
                  onChange={(e) => update('dimensionsCm', e.target.value)}
                  className={inputClass}
                  placeholder="ex: 40 × 28 × 60"
                />
              </div>
              <div>
                <label className={labelClass}>Poids (kg)</label>
                <input
                  type="number"
                  value={form.weightKg}
                  onChange={(e) => update('weightKg', Number(e.target.value) || 0)}
                  className={inputClass}
                  min={0}
                  step={0.1}
                />
              </div>
              <div>
                <label className={labelClass}>Garantie</label>
                <input
                  type="text"
                  value={form.warranty}
                  onChange={(e) => update('warranty', e.target.value)}
                  className={inputClass}
                  placeholder="ex: 2 ans"
                />
              </div>
            </div>
          </section>

          {/* Checkboxes: Options & Materials */}
          <section>
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-bold text-action-600 uppercase tracking-wide mb-3">Options incluses</h3>
                <div className="space-y-2">
                  {OPTIONS.map((opt) => (
                    <label key={opt} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.options.includes(opt)}
                        onChange={() => toggleArrayItem('options', opt)}
                        className="w-4 h-4 rounded border-slate-300 text-action-600 focus:ring-action-500"
                      />
                      <span className="text-sm text-slate-700">{opt}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-sm font-bold text-action-600 uppercase tracking-wide mb-3">Matériaux acceptés</h3>
                <div className="space-y-2">
                  {CAN_DESTROY.map((item) => (
                    <label key={item} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.canDestroy.includes(item)}
                        onChange={() => toggleArrayItem('canDestroy', item)}
                        className="w-4 h-4 rounded border-slate-300 text-action-600 focus:ring-action-500"
                      />
                      <span className="text-sm text-slate-700">{item}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Optional features */}
          <section>
            <h3 className="text-sm font-bold text-action-600 uppercase tracking-wide mb-4">Caractéristiques optionnelles</h3>
            <label className={labelClass}>Une caractéristique par ligne (affichées dans l'onglet Options)</label>
            <textarea
              value={(form.optionalFeatures ?? []).join('\n')}
              onChange={(e) => update('optionalFeatures', e.target.value.split('\n').map((s) => s.trim()).filter(Boolean))}
              className={`${inputClass} min-h-[100px] resize-y`}
              placeholder="Capteur de proximité&#10;Écran LCD&#10;Connectivité réseau"
            />
          </section>

          {/* Images */}
          <section>
            <h3 className="text-sm font-bold text-action-600 uppercase tracking-wide mb-4">Images (URLs)</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {imageInputs.map((url, i) => (
                <div key={i}>
                  <label className={labelClass}>Image {i + 1}{i === 0 ? ' (principale)' : ''}</label>
                  <input
                    type="text"
                    value={url}
                    onChange={(e) => {
                      const next = [...imageInputs];
                      next[i] = e.target.value;
                      setImageInputs(next);
                    }}
                    className={inputClass}
                    placeholder="https://..."
                  />
                </div>
              ))}
            </div>
          </section>

          {/* Detailed description */}
          <section>
            <label className={labelClass}>Description détaillée</label>
            <textarea
              value={form.detailedDescription}
              onChange={(e) => update('detailedDescription', e.target.value)}
              className={`${inputClass} min-h-[100px] resize-y`}
              placeholder="Description complète du produit..."
            />
          </section>
        </div>

        {/* Modal footer */}
        <div className="sticky bottom-0 flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-200 bg-white rounded-b-2xl">
          <button
            onClick={onClose}
            className="px-5 py-2.5 text-sm font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
          >
            Annuler
          </button>
          <button
            onClick={handleSave}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-action-600 hover:bg-action-700 rounded-xl transition-colors shadow-md shadow-action-600/20"
          >
            <Save className="w-4 h-4" />
            {isEdit ? 'Enregistrer' : 'Créer le produit'}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============ ORDERS TAB ============ */

function OrdersTab() {
  const { orders, updateOrderStatus, deleteOrder } = useAdmin();
  const { products } = useAdmin();

  const totalRevenue = useMemo(
    () => orders.filter((o) => o.status === 'Livrée').reduce((sum, o) => sum + o.totalHT, 0),
    [orders]
  );
  const pendingOrders = useMemo(
    () => orders.filter((o) => o.status === 'En attente' || o.status === 'En préparation').length,
    [orders]
  );

  return (
    <div>
      {/* KPI cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
              <Euro className="w-5 h-5 text-emerald-600" />
            </div>
            <TrendingUp className="w-5 h-5 text-slate-300" />
          </div>
          <p className="text-xs text-slate-400 font-medium uppercase tracking-wide mb-1">Chiffre d'affaires total</p>
          <p className="text-2xl font-extrabold text-navy-950">
            {totalRevenue.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} € HT
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
              <Clock className="w-5 h-5 text-amber-600" />
            </div>
            <ShoppingBag className="w-5 h-5 text-slate-300" />
          </div>
          <p className="text-xs text-slate-400 font-medium uppercase tracking-wide mb-1">Commandes en cours</p>
          <p className="text-2xl font-extrabold text-navy-950">{pendingOrders}</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-action-100 rounded-lg flex items-center justify-center">
              <Boxes className="w-5 h-5 text-action-600" />
            </div>
            <Package className="w-5 h-5 text-slate-300" />
          </div>
          <p className="text-xs text-slate-400 font-medium uppercase tracking-wide mb-1">Produits actifs</p>
          <p className="text-2xl font-extrabold text-navy-950">{products.length}</p>
        </div>
      </div>

      {/* Orders table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-left">
              <th className="px-4 py-3 font-bold text-navy-900 whitespace-nowrap">Commande</th>
              <th className="px-4 py-3 font-bold text-navy-900 whitespace-nowrap">Date</th>
              <th className="px-4 py-3 font-bold text-navy-900 whitespace-nowrap">Client</th>
              <th className="px-4 py-3 font-bold text-navy-900 whitespace-nowrap">Articles</th>
              <th className="px-4 py-3 font-bold text-navy-900 whitespace-nowrap">Total HT</th>
              <th className="px-4 py-3 font-bold text-navy-900 whitespace-nowrap">Statut</th>
              <th className="px-4 py-3 font-bold text-navy-900 whitespace-nowrap text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                <td className="px-4 py-3">
                  <span className="font-mono font-bold text-navy-900">{order.id}</span>
                </td>
                <td className="px-4 py-3 text-slate-600 whitespace-nowrap">
                  {new Date(order.date).toLocaleDateString('fr-FR')}
                </td>
                <td className="px-4 py-3">
                  <div>
                    <p className="font-medium text-navy-900">{order.customerName}</p>
                    <p className="text-xs text-slate-400">{order.customerEmail}</p>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="space-y-0.5">
                    {order.items.map((item, i) => (
                      <div key={i} className="text-xs text-slate-600">
                        <span className="font-semibold">{item.quantity}×</span> {item.name}
                      </div>
                    ))}
                  </div>
                </td>
                <td className="px-4 py-3 font-bold text-navy-900 whitespace-nowrap">
                  {order.totalHT.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} €
                </td>
                <td className="px-4 py-3">
                  <select
                    value={order.status}
                    onChange={(e) => updateOrderStatus(order.id, e.target.value as OrderStatus)}
                    className={`px-3 py-1.5 text-xs font-bold rounded-lg border-0 cursor-pointer focus:outline-none focus:ring-2 focus:ring-action-400 ${STATUS_COLORS[order.status]}`}
                  >
                    {ORDER_STATUSES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => deleteOrder(order.id)}
                    className="p-2 text-slate-400 hover:bg-red-50 hover:text-red-500 rounded-lg transition-colors"
                    aria-label="Supprimer la commande"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {orders.length === 0 && (
          <div className="text-center py-16">
            <ShoppingBag className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-500 font-medium">Aucune commande pour le moment</p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ============ CONSUMABLES TAB ============ */

const CONSUMABLE_FILTERS: { id: 'all' | ConsumableTab; label: string }[] = [
  { id: 'all', label: 'Tous' },
  { id: 'sac', label: 'Sac' },
  { id: 'lubrifiant', label: 'Lubrifiant' },
  { id: 'container', label: 'Container' },
  { id: 'filtres', label: 'Filtres & Fils' },
];

const TAB_LABELS: Record<ConsumableTab, string> = {
  sac: 'Sac',
  lubrifiant: 'Lubrifiant',
  container: 'Container',
  filtres: 'Filtres & Fils',
};

const DETAIL_LABELS: Record<ConsumableTab, string> = {
  sac: 'Litrage',
  lubrifiant: 'Contenu mL',
  container: 'Volume',
  filtres: 'Désignation',
};

function ConsumablesTab() {
  const { allItems, deleteConsumable } = useConsumables();
  const [filter, setFilter] = useState<'all' | ConsumableTab>('all');
  const [editingItem, setEditingItem] = useState<AdminConsumableItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const filtered = useMemo(() => {
    if (filter === 'all') return allItems;
    return allItems.filter((c) => c.tab === filter);
  }, [allItems, filter]);

  const openAdd = () => {
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const openEdit = (item: AdminConsumableItem) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const handleDelete = (ref: string) => {
    deleteConsumable(ref);
    setDeleteConfirm(null);
  };

  return (
    <div>
      <ConsumableCsvImporter />
      {/* Action bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-6">
        <div className="flex flex-wrap gap-2">
          {CONSUMABLE_FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors ${
                filter === f.id
                  ? 'bg-action-600 text-white'
                  : 'bg-white border border-slate-200 text-navy-700 hover:bg-slate-50'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <button
          onClick={openAdd}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-action-600 hover:bg-action-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-md shadow-action-600/20"
        >
          <Plus className="w-4 h-4" />
          Ajouter un consommable
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-left">
              <th className="px-4 py-3 font-bold text-navy-900 whitespace-nowrap">Photo</th>
              <th className="px-4 py-3 font-bold text-navy-900 whitespace-nowrap">Catégorie</th>
              <th className="px-4 py-3 font-bold text-navy-900 whitespace-nowrap">Réf</th>
              <th className="px-4 py-3 font-bold text-navy-900 whitespace-nowrap">Détail spécifique</th>
              <th className="px-4 py-3 font-bold text-navy-900 whitespace-nowrap">Compatible avec</th>
              <th className="px-4 py-3 font-bold text-navy-900 whitespace-nowrap">Cdt</th>
              <th className="px-4 py-3 font-bold text-navy-900 whitespace-nowrap">Prix HT</th>
              <th className="px-4 py-3 font-bold text-navy-900 whitespace-nowrap text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => (
              <tr key={item.ref} className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                <td className="px-4 py-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 rounded-lg object-cover bg-slate-100"
                  />
                </td>
                <td className="px-4 py-3">
                  <span className="inline-block px-2.5 py-1 text-xs font-bold rounded-full bg-action-50 text-action-700">
                    {TAB_LABELS[item.tab]}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="font-mono font-bold text-navy-900">{item.ref}</span>
                </td>
                <td className="px-4 py-3 text-slate-700 font-medium whitespace-nowrap">
                  {item.detail}
                </td>
                <td className="px-4 py-3">
                  <div className="space-y-0.5">
                    {item.compatibleWith.map((c, i) => (
                      <div key={i} className="text-xs text-slate-600">{c}</div>
                    ))}
                  </div>
                </td>
                <td className="px-4 py-3 text-slate-700 font-medium whitespace-nowrap">
                  {item.conditionnement}
                </td>
                <td className="px-4 py-3 font-bold text-navy-900 whitespace-nowrap">
                  {item.priceHT.toLocaleString('fr-FR')} €
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => openEdit(item)}
                      className="p-2 text-navy-600 hover:bg-action-50 hover:text-action-600 rounded-lg transition-colors"
                      aria-label="Modifier"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setDeleteConfirm(item.ref)}
                      className="p-2 text-slate-400 hover:bg-red-50 hover:text-red-500 rounded-lg transition-colors"
                      aria-label="Supprimer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="text-center py-16">
            <Droplet className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-500 font-medium">Aucun consommable trouvé</p>
          </div>
        )}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <ConsumableModal
          item={editingItem}
          onClose={() => setIsModalOpen(false)}
        />
      )}

      {/* Delete confirmation */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-navy-950/50" onClick={() => setDeleteConfirm(null)} />
          <div className="relative bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <Trash2 className="w-5 h-5 text-red-500" />
              </div>
              <h3 className="text-lg font-bold text-navy-950">Supprimer le consommable ?</h3>
            </div>
            <p className="text-sm text-slate-500 mb-6">
              Cette action est irréversible. Le consommable sera immédiatement retiré de la page publique.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 px-4 py-2.5 text-sm font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
              >
                Annuler
              </button>
              <button
                onClick={() => handleDelete(deleteConfirm)}
                className="flex-1 px-4 py-2.5 text-sm font-semibold text-white bg-red-500 hover:bg-red-600 rounded-xl transition-colors"
              >
                Supprimer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============ CONSUMABLE MODAL (Add/Edit) ============ */

function ConsumableModal({ item, onClose }: { item: AdminConsumableItem | null; onClose: () => void }) {
  const { addConsumable, updateConsumable } = useConsumables();
  const isEdit = item !== null;

  const [tab, setTab] = useState<ConsumableTab>(item?.tab ?? 'sac');
  const [ref, setRef] = useState(item?.ref ?? '');
  const [name, setName] = useState(item?.name ?? '');
  const [detail, setDetail] = useState(item?.detail ?? '');
  const [image, setImage] = useState(item?.image ?? '');
  const [compatibleInput, setCompatibleInput] = useState(item?.compatibleWith.join(', ') ?? '');
  const [conditionnement, setConditionnement] = useState(item?.conditionnement ?? '');
  const [priceHT, setPriceHT] = useState(item?.priceHT ?? 0);

  const handleSave = () => {
    const compatibleWith = compatibleInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const finalItem: AdminConsumableItem = {
      tab,
      ref: ref.trim() || `CONS-${Date.now()}`,
      name: name.trim() || `${TAB_LABELS[tab]} ${detail}`.trim(),
      image: image.trim() || 'https://images.pexels.com/photos/6913203/pexels-photo-6913203.jpeg?auto=compress&cs=tinysrgb&h=120&w=120',
      compatibleWith,
      conditionnement: conditionnement.trim() || '1 unité',
      priceHT: Number(priceHT) || 0,
      detail: detail.trim(),
    };

    if (isEdit) {
      updateConsumable(item.ref, finalItem);
    } else {
      addConsumable(finalItem);
    }
    onClose();
  };

  const inputClass = 'w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-action-500';
  const labelClass = 'block text-xs font-bold text-navy-900 mb-1.5';

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 overflow-y-auto">
      <div className="absolute inset-0 bg-navy-950/50" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full my-8">
        {/* Modal header */}
        <div className="sticky top-0 flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-white rounded-t-2xl z-10">
          <h2 className="text-lg font-extrabold text-navy-950">
            {isEdit ? 'Modifier le consommable' : 'Ajouter un consommable'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:bg-slate-100 hover:text-navy-900 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal body */}
        <div className="px-6 py-5 space-y-6">
          {/* Type selector */}
          <section>
            <h3 className="text-sm font-bold text-action-600 uppercase tracking-wide mb-4">Type de consommable</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {CONSUMABLE_TABS.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`px-4 py-3 text-sm font-bold rounded-xl border-2 transition-all ${
                    tab === t.id
                      ? 'border-action-600 bg-action-50 text-action-700'
                      : 'border-slate-200 bg-white text-navy-700 hover:border-slate-300'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </section>

          {/* General fields */}
          <section>
            <h3 className="text-sm font-bold text-action-600 uppercase tracking-wide mb-4">Informations</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Réf</label>
                <input
                  type="text"
                  value={ref}
                  onChange={(e) => setRef(e.target.value)}
                  className={inputClass}
                  placeholder="ex: SAC-20-P"
                />
              </div>
              <div>
                <label className={labelClass}>{DETAIL_LABELS[tab]}</label>
                <input
                  type="text"
                  value={detail}
                  onChange={(e) => setDetail(e.target.value)}
                  className={inputClass}
                  placeholder={tab === 'sac' ? 'ex: 20 litres' : tab === 'lubrifiant' ? 'ex: 250 mL' : tab === 'container' ? 'ex: 145 litres' : 'ex: 1000 fils de ligaturage'}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass}>Nom (optionnel)</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={inputClass}
                  placeholder="Laissez vide pour auto-générer"
                />
              </div>
            </div>
          </section>

          {/* Photo */}
          <section>
            <h3 className="text-sm font-bold text-action-600 uppercase tracking-wide mb-4">Photo</h3>
            <div className="flex items-start gap-4">
              <div className="shrink-0">
                {image ? (
                  <img
                    src={image}
                    alt="Aperçu"
                    className="w-20 h-20 rounded-xl object-cover border border-slate-200 bg-slate-100"
                  />
                ) : (
                  <div className="w-20 h-20 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 flex items-center justify-center">
                    <Package className="w-8 h-8 text-slate-300" />
                  </div>
                )}
              </div>
              <div className="flex-1">
                <label className={labelClass}>URL de la photo</label>
                <input
                  type="text"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  className={inputClass}
                  placeholder="/consumables/nom-image.png"
                />
              </div>
            </div>
          </section>

          {/* Compatibility & pricing */}
          <section>
            <h3 className="text-sm font-bold text-action-600 uppercase tracking-wide mb-4">Compatibilité & Tarification</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className={labelClass}>Compatible avec (séparé par des virgules)</label>
                <input
                  type="text"
                  value={compatibleInput}
                  onChange={(e) => setCompatibleInput(e.target.value)}
                  className={inputClass}
                  placeholder="Dahle 12 Plus, Rexel RUKX60, ..."
                />
                {compatibleInput && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {compatibleInput.split(',').map((s, i) => s.trim() && (
                      <span key={i} className="px-2 py-1 bg-slate-100 rounded text-xs font-medium text-navy-700">
                        {s.trim()}
                      </span>
                    )).filter(Boolean)}
                  </div>
                )}
              </div>
              <div>
                <label className={labelClass}>Cdt (conditionnement)</label>
                <input
                  type="text"
                  value={conditionnement}
                  onChange={(e) => setConditionnement(e.target.value)}
                  className={inputClass}
                  placeholder="ex: Lot de 50, 1 flacon"
                />
              </div>
              <div>
                <label className={labelClass}>Prix HT (€)</label>
                <input
                  type="number"
                  value={priceHT}
                  onChange={(e) => setPriceHT(Number(e.target.value) || 0)}
                  className={inputClass}
                  min={0}
                />
              </div>
            </div>
          </section>
        </div>

        {/* Modal footer */}
        <div className="sticky bottom-0 flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-200 bg-white rounded-b-2xl">
          <button
            onClick={onClose}
            className="px-5 py-2.5 text-sm font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
          >
            Annuler
          </button>
          <button
            onClick={handleSave}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-action-600 hover:bg-action-700 rounded-xl transition-colors shadow-md shadow-action-600/20"
          >
            <Save className="w-4 h-4" />
            {isEdit ? 'Enregistrer' : 'Créer le consommable'}
          </button>
        </div>
      </div>
    </div>
  );
}
