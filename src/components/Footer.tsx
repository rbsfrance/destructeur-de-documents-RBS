import { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  Truck,
  CreditCard,
  Clock,
  X,
  Lock,
} from 'lucide-react';
import { CONTACT_PHONE, CATEGORIES, BRANDS } from '@/data/catalog';
import { Logo } from '@/components/Logo';
import { ContactModal } from '@/components/ContactModal';
import { acceptAnalyticsCookies, refuseAnalyticsCookies, loadConsent } from '@/lib/analytics';
import type { CategoryId } from '@/data/catalog';

const CATEGORY_ROUTES: Record<CategoryId, string> = {
  destructeurs: 'destructeurs',
  demagnetiseur: 'demagnetiseur',
  'presse-balles': 'presse-a-balles',
  matelasseur: 'matelasseur',
  consommables: 'consommables',
};

interface FooterProps {
  onCategorySelect: (id: CategoryId | 'all') => void;
  onNavigate?: (page: string) => void;
}

export function Footer({ onCategorySelect, onNavigate }: FooterProps) {
  const [showCookies, setShowCookies] = useState(() => loadConsent() === null);
  const [contactOpen, setContactOpen] = useState(false);

  const handleAcceptCookies = () => {
    acceptAnalyticsCookies();
    setShowCookies(false);
  };

  const handleRefuseCookies = () => {
    refuseAnalyticsCookies();
    setShowCookies(false);
  };

  return (
    <>
      {/* Cookie banner */}
      {showCookies && (
        <div className="fixed bottom-0 left-0 right-0 z-40 animate-slide-up">
          <div className="bg-navy-950 text-white border-t border-navy-800 shadow-2xl">
            <div className="container-x py-4">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-start gap-3 flex-1">
                  <ShieldCheck className="w-5 h-5 text-action-400 shrink-0 mt-0.5" />
                  <p className="text-sm text-navy-200">
                    <span className="font-semibold text-white">Confidentialité & RGPD — </span>
                    Nous utilisons des cookies pour améliorer votre expérience, analyser le trafic et personnaliser le contenu.
                    En continuant, vous acceptez notre politique de confidentialité conforme au RGPD.
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button onClick={handleRefuseCookies} className="px-4 py-2 text-sm font-medium text-navy-300 hover:text-white transition-colors">
                    Personnaliser
                  </button>
                  <button
                    onClick={handleAcceptCookies}
                    className="px-4 py-2 bg-action-600 hover:bg-action-700 text-white text-sm font-semibold rounded-lg transition-colors"
                  >
                    Tout accepter
                  </button>
                  <button
                    onClick={handleRefuseCookies}
                    className="p-2 text-navy-400 hover:text-white transition-colors"
                    aria-label="Fermer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <footer className={`bg-navy-950 text-white ${showCookies ? 'pb-32' : 'pb-0'}`}>
        {/* Trust bar */}
        <div className="border-b border-navy-800">
          <div className="container-x grid grid-cols-2 md:grid-cols-4 gap-6 py-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-action-600/20 rounded-lg flex items-center justify-center">
                <Truck className="w-5 h-5 text-action-400" />
              </div>
              <div>
                <p className="text-sm font-semibold">Livraison 24/48h</p>
                <p className="text-xs text-navy-400">Dès 225€ HT</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-action-600/20 rounded-lg flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-action-400" />
              </div>
              <div>
                <p className="text-sm font-semibold">Conformité RGPD</p>
                <p className="text-xs text-navy-400">Normes DIN P-1 à P-7</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-action-600/20 rounded-lg flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-action-400" />
              </div>
              <div>
                <p className="text-sm font-semibold">Paiement sécurisé</p>
                <p className="text-xs text-navy-400">CB / Virement / Mandat</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-action-600/20 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-action-400" />
              </div>
              <div>
                <p className="text-sm font-semibold">SAV réactif</p>
                <p className="text-xs text-navy-400">Lun-Ven 8h45 - 17h</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main footer - 4 columns */}
        <div className="container-x py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Column 1: About */}
            <div>
              <div className="mb-4">
                <Logo variant="light" />
              </div>
              <p className="text-sm text-navy-400 leading-relaxed">
                Spécialiste français de la destruction sécurisée de documents depuis plus de 15 ans.
                Solutions pour particuliers, PME, grandes entreprises et administrations.
              </p>
            </div>

            {/* Column 2: Categories */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-navy-200 mb-4">
                Catégories
              </h4>
              <ul className="space-y-2">
                {CATEGORIES.slice(0, 7).map((cat) => (
                  <li key={cat.id}>
                    <button
                      onClick={() => onNavigate?.(CATEGORY_ROUTES[cat.id])}
                      className="text-sm text-navy-400 hover:text-action-400 transition-colors"
                    >
                      {cat.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Brands + Info */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-navy-200 mb-4">
                Marques & Informations
              </h4>
              <div className="flex flex-wrap gap-2 mb-4">
                {BRANDS.map((brand) => (
                  <span
                    key={brand}
                    className="px-2 py-1 bg-navy-800 rounded text-xs text-navy-300"
                  >
                    {brand}
                  </span>
                ))}
              </div>
              <ul className="space-y-2">
                <li>
                  <button onClick={() => onNavigate('qui-sommes-nous')} className="text-sm text-navy-400 hover:text-action-400 transition-colors cursor-pointer">
                    Qui sommes-nous ?
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('normes-din')} className="text-sm text-navy-400 hover:text-action-400 transition-colors cursor-pointer">
                    Guide des normes DIN
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('rgpd')} className="text-sm text-navy-400 hover:text-action-400 transition-colors cursor-pointer">
                    Conformité RGPD
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('faq')} className="text-sm text-navy-400 hover:text-action-400 transition-colors cursor-pointer">
                    FAQ
                  </button>
                </li>
            </ul>

            </div>

            {/* Column 4: Contact */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-navy-200 mb-4">
                Contact
              </h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-action-400 mt-0.5 shrink-0" />
                  <div>
                    <a href={`tel:${CONTACT_PHONE.replace(/\s/g, '')}`} className="text-sm text-navy-300 hover:text-action-400 transition-colors font-medium">
                      {CONTACT_PHONE}
                    </a>
                    <p className="text-xs text-navy-500">Lun-Ven 8h45 - 17h</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-action-400 mt-0.5 shrink-0" />
                  <button
                    onClick={() => setContactOpen(true)}
                    className="text-sm text-navy-300 hover:text-action-400 transition-colors text-left"
                  >
                    contact@destructeur-de-documents.fr
                  </button>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-action-400 mt-0.5 shrink-0" />
                  <span className="text-sm text-navy-400">
                    9 rue de la gare<br />
                    70000 Vallerois-le-bois, France
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Lock className="w-4 h-4 text-action-400 mt-0.5 shrink-0" />
                  <span className="text-sm text-navy-400">
                    SIRET 351 170 238<br />
                    TVA FR313 511 70 238 00015
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-navy-800">
          <div className="container-x py-5">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-navy-500">
              <p>© {new Date().getFullYear()} Destructeur-de-documents.fr — Tous droits réservés</p>
              <div className="flex flex-wrap items-center gap-4">
                <span className="hover:text-action-400 transition-colors cursor-pointer">Mentions légales</span>
                <span className="hover:text-action-400 transition-colors cursor-pointer">CGV</span>
                <span className="hover:text-action-400 transition-colors cursor-pointer">Politique de confidentialité</span>
                <span className="hover:text-action-400 transition-colors cursor-pointer">Cookies</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
}
