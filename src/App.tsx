import { useState, useEffect } from 'react';
import { CartProvider } from '@/context/CartContext';
import { PriceModeProvider } from '@/context/PriceModeContext';
import { CompareProvider } from '@/context/CompareContext';
import { AdminProvider } from '@/context/AdminContext';
import { ConsumablesProvider } from '@/context/ConsumablesContext';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { BrandGrid } from '@/components/BrandGrid';
import { ProductCatalog } from '@/components/ProductCatalog';
import { DestructeursPage } from '@/components/DestructeursPage';
import { SimpleCategoryPage } from '@/components/SimpleCategoryPage';
import { ConsommablesPage } from '@/components/ConsommablesPage';
import { ProductDetailPage } from '@/components/ProductDetailPage';
import { AdminPage } from '@/components/AdminPage';
import { QuiSommesNousPage, NormesDinPage, RgpdPage, FaqPage } from '@/components/InfoPages';
import { CartSidebar } from '@/components/CartSidebar';
import { CompareBar } from '@/components/CompareBar';
import { CompareModal } from '@/components/CompareModal';
import { Footer } from '@/components/Footer';
import { ScrollArrows } from '@/components/ScrollArrows';
import { useAdminProducts } from '@/context/AdminContext';
import { useSEO, BASE_URL, DEFAULT_TITLE, DEFAULT_DESCRIPTION } from '@/hooks/useSEO';
import { JsonLd } from '@/components/JsonLd';
import { loadConsent, applyConsent, trackPageView } from '@/lib/analytics';
import type { CategoryId } from '@/data/catalog';

type Page = 'home' | 'destructeurs' | 'demagnetiseur' | 'presse-a-balles' | 'matelasseur' | 'consommables' | 'produit' | 'admin' | 'qui-sommes-nous' | 'normes-din' | 'rgpd' | 'faq';

function AppContent() {
  const products = useAdminProducts();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState<Page>(() => {
    const path = window.location.pathname.replace(/^\//, '');
    const validPages: Page[] = ['home', 'destructeurs', 'demagnetiseur', 'presse-a-balles', 'matelasseur', 'consommables', 'admin', 'qui-sommes-nous', 'normes-din', 'rgpd', 'faq'];
    return validPages.includes(path as Page) ? (path as Page) : 'home';
  });
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  const handleCategorySelect = (id: CategoryId | 'all') => {
    setSelectedCategory(id);
    setCurrentPage('home');
    const el = document.getElementById('catalogue');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSearchSubmit = () => {
    setCurrentPage('home');
    setTimeout(() => {
      const el = document.getElementById('catalogue');
      el?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  const handleNavigate = (page: string) => {
    setCurrentPage(page as Page);
    window.scrollTo(0, 0);
  };

  const handleProductSelect = (id: string) => {
    setSelectedProductId(id);
    setCurrentPage('produit');
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  // GA4 : applique le consentement sauvegardé puis envoie chaque page vue (navigation SPA)
  useEffect(() => {
    const consent = loadConsent();
    if (consent) applyConsent(consent.analytics);
  }, []);

  useEffect(() => {
    trackPageView(
      window.location.pathname,
      document.title
    );
  }, [currentPage, selectedProductId]);

  const selectedProduct = selectedProductId
    ? products.find((p) => p.id === selectedProductId) ?? null
    : null;

  const seoConfig = (() => {
    switch (currentPage) {
      case 'home':
        return { title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION, canonicalPath: '/' };
      case 'destructeurs':
        return {
          title: 'Destructeurs de documents — Déchiqueteuses pro | Destructeur-de-documents.fr',
          description: 'Découvrez notre gamme de destructeurs de documents professionnels. Filtres par niveau DIN, marque, capacitÃ© et prix. Conformité RGPD garantie.',
          canonicalPath: '/destructeurs-de-documents',
        };
      case 'demagnetiseur':
        return {
          title: 'Démagnétiseur de disques durs et bandes magnétiques | Destructeur-de-documents.fr',
          description: 'Démagnétiseurs professionnels pour destruction sécurisée de données sur disques durs et bandes magnétiques.',
          canonicalPath: '/demagnetiseur',
        };
      case 'presse-a-balles':
        return {
          title: 'Presse à balles pour carton | Destructeur-de-documents.fr',
          description: 'Presses à balles professionnelles pour compactage et recyclage de cartons.',
          canonicalPath: '/presse-a-balles',
        };
      case 'matelasseur':
        return {
          title: 'Matelasseur de cartons | Destructeur-de-documents.fr',
          description: 'Matelasseurs professionnels pour rÃ©duction de volume de cartons et emballages.',
          canonicalPath: '/matelasseur',
        };
      case 'consommables':
        return {
          title: 'Consommables pour destructeurs â Sacs, lubrifiants, containers | Destructeur-de-documents.fr',
          description: 'Sacs de rÃ©cupÃ©ration, huiles de lubrification, containers et fils de ligaturage pour l\'entretien de vos destructeurs.',
          canonicalPath: '/consommables',
        };
      case 'produit':
        if (selectedProduct) {
          return {
            title: `${selectedProduct.name} ${selectedProduct.brand} - Niveau DIN ${selectedProduct.dinLevel} | Destructeur-de-documents.fr`,
            description: `${selectedProduct.name} par ${selectedProduct.brand}. Niveau de sÃ©curitÃ© ${selectedProduct.dinLevel}, ${selectedProduct.cutType}. ${selectedProduct.description}`.substring(0, 160),
            canonicalPath: '/destructeurs-de-documents',
          };
        }
        return { title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION, canonicalPath: '/' };
      default:
        return { title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION, canonicalPath: '/' };
    }
  })();

  useSEO(seoConfig);

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Destructeur-de-documents.fr',
    url: BASE_URL,
    description: 'SpÃ©cialiste franÃ§ais de la destruction sÃ©curisÃ©e de documents et de donnÃ©es. Destructeurs, dÃ©magnÃ©tiseurs, presses Ã  balles et consommables.',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'FR',
      addressLocality: 'Vallerois-le-Bois',
      postalCode: '70000',
      streetAddress: '9 rue de la gare',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+33-3-84-78-30-30',
      contactType: 'customer service',
      availableLanguage: ['French', 'English'],
    },
  };

  if (currentPage === 'admin') {
    return (
      <AdminPage onNavigate={handleNavigate} />
    );
  }

  return (
    <div className="min-h-screen bg-surface flex flex-col">
            <div className="bg-amber-500 text-slate-950 px-4 py-2.5 text-center text-sm font-medium">
        🚧 Site en cours de construction : le panier et la commande en ligne ne sont pas encore actifs. Pour toute demande ou devis, merci d'utiliser notre formulaire de contact.
      </div>

      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={handleSearchSubmit}
        selectedCategory={selectedCategory}
        onCategorySelect={handleCategorySelect}
        currentPage={currentPage === 'produit' ? 'destructeurs' : currentPage}
        onNavigate={handleNavigate}
      />

      <main className="flex-1">
        {currentPage === 'produit' && selectedProduct ? (
          <ProductDetailPage
            product={selectedProduct}
            onNavigate={handleNavigate}
            onProductSelect={handleProductSelect}
          />
        ) : currentPage === 'destructeurs' ? (
          <DestructeursPage onProductClick={handleProductSelect} />
        ) : currentPage === 'demagnetiseur' ? (
          <SimpleCategoryPage
            categoryId="demagnetiseur"
            title="Démagnétiseur de disque dur et de bandes magnétiques"
            onProductClick={handleProductSelect}
          />
        ) : currentPage === 'presse-a-balles' ? (
          <SimpleCategoryPage
            categoryId="presse-balles"
            title="Presse à balles pour Carton"
            onProductClick={handleProductSelect}
          />
        ) : currentPage === 'matelasseur' ? (
          <SimpleCategoryPage
            categoryId="matelasseur"
            title="Matelasseur de Cartons"
            onProductClick={handleProductSelect}
          />
        ) : currentPage === 'qui-sommes-nous' ? (
           <QuiSommesNousPage onNavigate={handleNavigate} />
        ) : currentPage === 'normes-din' ? (
           <NormesDinPage onNavigate={handleNavigate} />
        ) : currentPage === 'rgpd' ? (
           <RgpdPage onNavigate={handleNavigate} />
        ) : currentPage === 'faq' ? (
           <FaqPage onNavigate={handleNavigate} />

        ) : currentPage === 'consommables' ? (
          <ConsommablesPage />
        ) : (
          <>
            <JsonLd data={organizationSchema} id="jsonld-organization" />
            <Hero onCategorySelect={handleCategorySelect} onNavigate={handleNavigate} />
            <BrandGrid
              selectedBrand={selectedBrand}
              onBrandSelect={setSelectedBrand}
            />
            <ProductCatalog
              searchQuery={searchQuery}
              selectedCategory={selectedCategory}
              selectedBrand={selectedBrand}
              onCategorySelect={setSelectedCategory}
              onBrandSelect={setSelectedBrand}
              onProductClick={handleProductSelect}
              onNavigate={handleNavigate}
            />
          </>
        )}
      </main>

      <Footer onCategorySelect={handleCategorySelect} onNavigate={handleNavigate} />
      <ScrollArrows />
      <CartSidebar />
      <CompareBar />
      <CompareModal />
    </div>
  );
}

function App() {
  return (
    <PriceModeProvider>
      <AdminProvider>
        <ConsumablesProvider>
          <CartProvider>
            <CompareProvider>
              <AppContent />
            </CompareProvider>
          </CartProvider>
        </ConsumablesProvider>
      </AdminProvider>
    </PriceModeProvider>
  );
}

export default App;
