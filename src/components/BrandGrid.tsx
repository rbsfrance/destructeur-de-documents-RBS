import { Check } from 'lucide-react';
import { BRANDS } from '@/data/catalog';

interface BrandGridProps {
  selectedBrand: string | null;
  onBrandSelect: (brand: string | null) => void;
}

const BRAND_LOGOS: Record<string, string> = {
  Dahle: 'https://rbs-france.fr/destruc-doc-fr/logos/dahle.png',
  Rexel: 'https://rbs-france.fr/destruc-doc-fr/logos/rexel.png',
  Intimus: 'https://rbs-france.fr/destruc-doc-fr/logos/intimus.png',
  Fellowes: 'https://rbs-france.fr/destruc-doc-fr/logos/fellowes.png',
  IDEAL: 'https://rbs-france.fr/destruc-doc-fr/logos/ideal.png',
  HSM: 'https://rbs-france.fr/destruc-doc-fr/logos/hsm.png',
  Leitz: 'https://rbs-france.fr/destruc-doc-fr/logos/leitz.png',
};

export function BrandGrid({ selectedBrand, onBrandSelect }: BrandGridProps) {
  return (
    <section className="py-16 bg-white border-y border-slate-100">
      <div className="container-x">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-950">
            Nos marques de référence
          </h2>
          <p className="mt-2 text-slate-500">
            Sélectionnez une marque pour filtrer le catalogue
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 max-w-4xl mx-auto gap-4">

          {BRANDS.map((brand) => {
            const isActive = selectedBrand === brand;
            return (
              <button
                key={brand}
                onClick={() => onBrandSelect(isActive ? null : brand)}
                className={`group relative flex flex-col items-center justify-center gap-3 p-6 rounded-2xl border-2 transition-all ${
                  isActive
                    ? 'border-action-600 bg-action-50 scale-105 shadow-lg'
                    : 'border-slate-200 bg-white hover:border-navy-300 hover:shadow-md'
                }`}
              >
                <img
                  src={BRAND_LOGOS[brand]}
                  alt={brand}
                  className="h-8 w-auto max-w-[110px] object-contain mx-auto group-hover:scale-110 transition-transform"
                />
                <span className={`text-sm font-bold ${isActive ? 'text-action-700' : 'text-navy-900'}`}>
                  {brand}
                </span>
                {isActive && (
                  <span className="absolute top-2 right-2 w-5 h-5 bg-action-600 rounded-full flex items-center justify-center">
                    <Check className="w-3 h-3 text-white" />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {selectedBrand && (
          <div className="mt-6 text-center animate-fade-in">
            <button
              onClick={() => onBrandSelect(null)}
              className="text-sm text-slate-500 hover:text-action-600 transition-colors"
            >
              Réinitialiser le filtre marque
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
