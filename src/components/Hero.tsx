import { ShieldCheck, Truck, Award, Lock, ArrowRight } from 'lucide-react';
import { CATEGORIES } from '@/data/catalog';
import type { CategoryId } from '@/data/catalog';

interface HeroProps {
  onCategorySelect: (id: CategoryId) => void;
  onNavigate?: (page: string) => void;
}

export function Hero({ onCategorySelect, onNavigate }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-navy-950 text-white">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 right-0 w-96 h-96 bg-action-600 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-navy-700 rounded-full blur-[120px]" />
      </div>

      <div className="container-x relative py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <div className="animate-fade-up">
            <div className="inline-flex items-center gap-2 bg-action-600/20 border border-action-600/30 rounded-full px-4 py-1.5 mb-6">
              <ShieldCheck className="w-4 h-4 text-action-400" />
              <span className="text-sm font-medium text-action-300">Conformité RGPD garantie</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight">
              Protégez vos données.<br />
              <span className="text-action-500">Détruisez en toute sécurité.</span>
            </h1>

            <p className="mt-6 text-lg text-navy-200 leading-relaxed max-w-xl">
              La référence française du destructeur de documents pour particuliers et professionnels.
              Du niveau P-1 au P-7, trouvez l'équipement adapté à vos exigences de confidentialité.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                onClick={() => {
                  const el = document.getElementById('catalogue');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-action-600 hover:bg-action-700 text-white font-semibold rounded-xl transition-all hover:scale-[1.02] shadow-lg shadow-action-600/20"
              >
                Découvrir le catalogue
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => onNavigate?.('destructeurs')}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold rounded-xl transition-all backdrop-blur-sm"
              >
                <ShieldCheck className="w-5 h-5" />
                Haute sécurité
              </button>
            </div>

            {/* Trust indicators */}
            <div className="mt-12 grid grid-cols-3 gap-4 max-w-lg">
              <div className="flex flex-col gap-1">
                <Truck className="w-6 h-6 text-action-400 mb-1" />
                <span className="text-sm font-semibold">Livraison 24/48h</span>
                <span className="text-xs text-navy-400">Dès 225€ HT</span>
              </div>
              <div className="flex flex-col gap-1">
                <Award className="w-6 h-6 text-action-400 mb-1" />
                <span className="text-sm font-semibold">7 marques</span>
                <span className="text-xs text-navy-400">Sélection pro</span>
              </div>
              <div className="flex flex-col gap-1">
                <Lock className="w-6 h-6 text-action-400 mb-1" />
                <span className="text-sm font-semibold">Normes DIN</span>
                <span className="text-xs text-navy-400">P-1 à P-7</span>
              </div>
            </div>
          </div>

          {/* Right: Security levels visual */}
          <div className="hidden lg:block animate-fade-up">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm">
              <h3 className="text-sm font-semibold text-navy-200 uppercase tracking-wider mb-4">
                Niveaux de sécurité DIN 66399
              </h3>
              <div className="space-y-2">
                {[
                  { level: 'P-1', label: 'Générique', desc: 'Destruction simple', color: 'from-slate-400 to-slate-500', w: '40%' },
                  { level: 'P-2', label: 'Normale', desc: 'Documents internes', color: 'from-sky-400 to-sky-500', w: '55%' },
                  { level: 'P-3', label: 'Confidentielle', desc: 'Données clients', color: 'from-cyan-400 to-cyan-500', w: '70%' },
                  { level: 'P-4', label: 'Confidentielle', desc: 'Données bancaires', color: 'from-emerald-400 to-emerald-500', w: '80%' },
                  { level: 'P-5', label: 'Très confidentielle', desc: 'Données sensibles', color: 'from-amber-400 to-amber-500', w: '90%' },
                  { level: 'P-6', label: 'Très haute sécurité', desc: 'Documents secrets', color: 'from-orange-500 to-orange-600', w: '95%' },
                  { level: 'P-7', label: 'Niveau secret', desc: 'Classification défense', color: 'from-red-500 to-red-600', w: '100%' },
                ].map((item) => (
                  <div key={item.level} className="group">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold text-white w-8">{item.level}</span>
                        <span className="text-xs text-navy-200">{item.label}</span>
                      </div>
                      <span className="text-[10px] text-navy-400">{item.desc}</span>
                    </div>
                    <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div className={`h-full bg-gradient-to-r ${item.color} rounded-full transition-all duration-500`} style={{ width: item.w }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
