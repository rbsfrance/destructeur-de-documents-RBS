import { useState } from 'react';
import {
  Phone,
  Search,
  ShoppingCart,
  Menu,
  X,
  Truck,
  Magnet,
  Package,
  Layers,
  Box,
  FileX,
  Lock,
  Mail,
} from 'lucide-react';
import { CATEGORIES, CONTACT_PHONE, FREE_SHIPPING_THRESHOLD_HT } from '@/data/catalog';
import { Logo } from '@/components/Logo';
import type { CategoryId } from '@/data/catalog';
import { usePriceMode } from '@/context/PriceModeContext';
import { useCart } from '@/context/CartContext';
import { ContactModal } from '@/components/ContactModal';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  FileX,
  Magnet,
  Package,
  Layers,
  Box,
};

const CATEGORY_ROUTES: Record<CategoryId, string> = {
  destructeurs: 'destructeurs',
  demagnetiseur: 'demagnetiseur',
  'presse-balles': 'presse-a-balles',
  matelasseur: 'matelasseur',
  consommables: 'consommables',
};

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSearchSubmit: () => void;
  selectedCategory: CategoryId | 'all';
  onCategorySelect: (id: CategoryId | 'all') => void;
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Header({
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  selectedCategory,
  onCategorySelect,
  currentPage,
  onNavigate,
}: HeaderProps) {
  const { mode, toggle } = usePriceMode();
  const { totalItems, openCart } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  const goDestructeurs = () => {
    onNavigate('destructeurs');
    setMobileMenuOpen(false);
  };

  const goHome = () => {
    onNavigate('home');
    onCategorySelect('all');
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40">
      {/* Top bar */}
      <div className="bg-navy-950 text-white text-sm">
        <div className="container-x flex items-center justify-between h-10">
          <div className="flex items-center gap-2">
            <Phone className="w-3.5 h-3.5 text-action-400" />
            <a href={`tel:${CONTACT_PHONE.replace(/\s/g, '')}`} className="hover:text-action-400 transition-colors font-medium">
              {CONTACT_PHONE}
            </a>
            <span className="text-navy-700 hidden sm:inline">| Lun-Ven 8h45-17h</span>
          </div>

          <div className="flex items-center gap-4">
            {/* HT/TTC toggle */}
            <div className="flex items-center gap-2">
              <span className="text-navy-300 text-xs hidden sm:inline">Prix affichés :</span>
              <button
                onClick={toggle}
                className="flex items-center bg-navy-800 rounded-full p-0.5 transition-colors"
                aria-label="Basculer entre HT et TTC"
              >
                <span className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${mode === 'HT' ? 'bg-action-600 text-white' : 'text-navy-300'}`}>
                  HT
                </span>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${mode === 'TTC' ? 'bg-action-600 text-white' : 'text-navy-300'}`}>
                  TTC
                </span>
              </button>
            </div>

            <div className="hidden md:flex items-center gap-1 text-navy-300">
              <Lock className="w-3.5 h-3.5" />
              <span className="text-xs">Paiement sécurisé</span>
            </div>
            <button
              onClick={() => setContactOpen(true)}
              className="flex items-center gap-1.5 text-navy-300 hover:text-action-400 transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span className="text-xs font-semibold">Contact</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div className="bg-white border-b border-slate-200 shadow-sm">
        <div className="container-x">
          <div className="flex items-center justify-between gap-4 h-20">
            {/* Logo */}
            <button
              onClick={goHome}
              className="shrink-0 group"
            >
              <Logo variant="dark" />
            </button>

            {/* Search */}
            <form
              onSubmit={(e) => { e.preventDefault(); onSearchSubmit(); }}
              className="flex-1 max-w-2xl hidden md:block"
            >
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Rechercher un destructeur, une marque, une référence..."
                  className="w-full pl-12 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-action-500 focus:border-transparent transition-all"
                />
                <button
                  type="submit"
                  aria-label="Rechercher"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center justify-center w-9 h-9 bg-action-600 hover:bg-action-700 text-white rounded-lg transition-colors"
                >
                  <Search className="w-4 h-4" />
                </button>
              </div>
            </form>

            {/* Cart */}
            <button
              onClick={openCart}
              className="relative flex items-center gap-2 px-4 py-2.5 bg-navy-950 hover:bg-navy-900 text-white rounded-xl transition-colors shrink-0"
            >
              <ShoppingCart className="w-5 h-5" />
              <span className="hidden sm:inline text-sm font-semibold">Panier</span>
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-action-600 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center animate-fade-in">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-navy-950"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile search */}
          <form
            onSubmit={(e) => { e.preventDefault(); onSearchSubmit(); }}
            className="md:hidden pb-3"
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Rechercher..."
                className="w-full pl-12 pr-12 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-action-500"
              />
              <button
                type="submit"
                aria-label="Rechercher"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center justify-center w-9 h-9 bg-action-600 hover:bg-action-700 text-white rounded-lg transition-colors"
              >
                <Search className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>

        {/* Delivery banner */}
        <div className="bg-gradient-to-r from-action-600 to-action-500 text-white">
          <div className="container-x flex items-center justify-center h-9 gap-2">
            <Truck className="w-4 h-4 shrink-0" />
            <span className="text-xs sm:text-sm font-semibold text-center">
              Livraison offerte dès {FREE_SHIPPING_THRESHOLD_HT}€ HT d'achat — Expédition sous 24/48h
            </span>
          </div>
        </div>

        {/* Category nav - desktop */}
        <nav className="hidden lg:block border-t border-slate-100">
          <div className="container-x">
            <ul className="flex items-center gap-1 h-12">
              <li>
                <button
                  onClick={goHome}
                  className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${currentPage === 'home' ? 'text-action-600 bg-action-50' : 'text-navy-800 hover:bg-slate-50'}`}
                >
                  Accueil
                </button>
              </li>
              <li>
                <button
                  onClick={goDestructeurs}
                  className={`flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${currentPage === 'destructeurs' ? 'text-action-600 bg-action-50' : 'text-navy-800 hover:bg-slate-50'}`}
                >
                  <FileX className="w-4 h-4" />
                  Destructeur de documents
                </button>
              </li>
              {CATEGORIES.filter((c) => c.id !== 'destructeurs').map((cat) => {
                const Icon = ICON_MAP[cat.icon] || Box;
                const route = CATEGORY_ROUTES[cat.id];
                const isActive = currentPage === route;
                return (
                  <li key={cat.id}>
                    <button
                      onClick={() => { onNavigate(route); setMobileMenuOpen(false); }}
                      className={`flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${isActive ? 'text-action-600 bg-action-50' : 'text-navy-800 hover:bg-slate-50'}`}
                    >
                      <Icon className="w-4 h-4" />
                      {cat.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>

        {/* Category nav - mobile dropdown */}
        {mobileMenuOpen && (
          <nav className="lg:hidden border-t border-slate-100 bg-white animate-fade-in">
            <div className="container-x py-3 space-y-1">
              <button
                onClick={goHome}
                className={`w-full text-left px-3 py-2.5 text-sm font-medium rounded-lg ${currentPage === 'home' ? 'text-action-600 bg-action-50' : 'text-navy-800 hover:bg-slate-50'}`}
              >
                Accueil
              </button>
              <button
                onClick={goDestructeurs}
                className={`w-full flex items-center gap-2 px-3 py-2.5 text-sm font-medium rounded-lg ${currentPage === 'destructeurs' ? 'text-action-600 bg-action-50' : 'text-navy-800 hover:bg-slate-50'}`}
              >
                <FileX className="w-4 h-4" />
                Destructeur de documents
              </button>
              {CATEGORIES.filter((c) => c.id !== 'destructeurs').map((cat) => {
                const Icon = ICON_MAP[cat.icon] || Box;
                const route = CATEGORY_ROUTES[cat.id];
                const isActive = currentPage === route;
                return (
                  <button
                    key={cat.id}
                    onClick={() => { onNavigate(route); setMobileMenuOpen(false); }}
                    className={`w-full flex items-center gap-2 px-3 py-2.5 text-sm font-medium rounded-lg ${isActive ? 'text-action-600 bg-action-50' : 'text-navy-800 hover:bg-slate-50'}`}
                  >
                    <Icon className="w-4 h-4" />
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </nav>
        )}
      </div>
      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </header>
  );
}
