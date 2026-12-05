import { useState } from 'react';
import { ShieldCheck, FileText, HelpCircle, Building2, ChevronDown, ArrowLeft, CheckCircle2 } from 'lucide-react';

interface InfoPageProps {
  onNavigate: (page: string) => void;
}

export function QuiSommesNousPage({ onNavigate }: InfoPageProps) {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <button
        onClick={() => onNavigate('home')}
        className="inline-flex items-center gap-2 text-sm text-navy-600 hover:text-action-600 mb-6 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Retour à l'accueil
      </button>

      <div className="bg-white rounded-2xl shadow-sm border border-navy-100 p-8">
        <div className="flex items-center gap-3 mb-4">
          <Building2 className="w-8 h-8 text-action-600" />
          <h1 className="text-3xl font-bold text-navy-900">Qui sommes-nous ?</h1>
        </div>

        <p className="text-navy-700 leading-relaxed mb-6">
          <strong>Destructeur-de-documents.fr</strong> est le spécialiste français de la destruction sécurisée des données papier et numériques pour les entreprises, administrations, professions libérales et collectivités.
        </p>

        <div className="grid md:grid-cols-2 gap-6 my-8">
          <div className="bg-surface p-5 rounded-xl border border-navy-100">
            <h2 className="font-semibold text-navy-900 mb-2">Les plus grandes marques européennes</h2>
            <p className="text-sm text-navy-600">
              Nous sélectionnons des équipements robustes et durables reconnus pour leur fiabilité : <strong>Dahle, HSM, IDEAL, Intimus et Fellowes</strong>.
            </p>
          </div>
          <div className="bg-surface p-5 rounded-xl border border-navy-100">
            <h2 className="font-semibold text-navy-900 mb-2">Accompagnement & Conseil B2B</h2>
            <p className="text-sm text-navy-600">
              Du destructeur de bureau individuel aux systèmes industriels haute capacité (presses à balles, démagnétiseurs, matelasseurs), notre équipe basée à Vallerois-le-Bois (70) vous aide à choisir le matériel adapté à vos volumes.
            </p>
          </div>
        </div>

        <h2 className="text-xl font-semibold text-navy-900 mb-3">Nos engagements</h2>
        <ul className="space-y-2 text-navy-700 text-sm">
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-action-600 shrink-0" />
            Matériel conforme aux exigences de sécurité DIN 66399 et RGPD
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-action-600 shrink-0" />
            Devis personnalisé rapide pour les entreprises et administrations (mandats administratifs)
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-action-600 shrink-0" />
            Suivi complet des consommables : sacs, huiles de lubrification et pièces d'entretien
          </li>
        </ul>
      </div>
    </div>
  );
}

export function NormesDinPage({ onNavigate }: InfoPageProps) {
  const levels = [
    { level: 'P-1', cut: 'Bandes ≤ 12 mm', usage: 'Documents généraux internes sans caractère confidentiel.' },
    { level: 'P-2', cut: 'Bandes ≤ 6 mm', usage: 'Documents internes courants (notes, catalogues, brouillons).' },
    { level: 'P-3', cut: 'Particules ≤ 320 mm²', usage: 'Données sensibles (factures, bons de commande, correspondances).' },
    { level: 'P-4', cut: 'Particules ≤ 160 mm² (4 x 40 mm)', usage: 'Données personnelles et confidentielles (recommandé pour le RGPD, dossiers RH, comptabilité).' },
    { level: 'P-5', cut: 'Particules ≤ 30 mm² (2 x 15 mm)', usage: 'Données hautement confidentielles (brevets, bilans stratégiques, dossiers médicaux ou juridiques).' },
    { level: 'P-6', cut: 'Micro-particules ≤ 10 mm²', usage: 'Documents secrets exigeant une sécurité maximale (R&D, défense, finance).' },
    { level: 'P-7', cut: 'Micro-particules ≤ 5 mm² (1 x 5 mm)', usage: 'Données top secrètes gouvernementales et militaires (reconstitution impossible).' },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <button
        onClick={() => onNavigate('home')}
        className="inline-flex items-center gap-2 text-sm text-navy-600 hover:text-action-600 mb-6 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Retour à l'accueil
      </button>

      <div className="bg-white rounded-2xl shadow-sm border border-navy-100 p-8">
        <div className="flex items-center gap-3 mb-4">
          <FileText className="w-8 h-8 text-action-600" />
          <h1 className="text-3xl font-bold text-navy-900">Guide des normes DIN 66399</h1>
        </div>

        <p className="text-navy-700 leading-relaxed mb-6">
          La norme internationale <strong>DIN 66399</strong> classe les destructeurs de documents selon la taille des particules après broyage. Plus le chiffre est élevé (de <strong>P-1 à P-7</strong> pour le papier), plus les confettis sont fins et impossibles à reconstituer.
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-navy-200 bg-surface text-navy-900 text-sm">
                <th className="p-3 font-semibold">Niveau</th>
                <th className="p-3 font-semibold">Taille de coupe</th>
                <th className="p-3 font-semibold">Types de documents recommandés</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-100 text-sm text-navy-700">
              {levels.map((item) => (
                <tr key={item.level} className="hover:bg-surface/60">
                  <td className="p-3 font-bold text-action-600 whitespace-nowrap">{item.level}</td>
                  <td className="p-3 whitespace-nowrap">{item.cut}</td>
                  <td className="p-3">{item.usage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function RgpdPage({ onNavigate }: InfoPageProps) {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <button
        onClick={() => onNavigate('home')}
        className="inline-flex items-center gap-2 text-sm text-navy-600 hover:text-action-600 mb-6 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Retour à l'accueil
      </button>

      <div className="bg-white rounded-2xl shadow-sm border border-navy-100 p-8">
        <div className="flex items-center gap-3 mb-4">
          <ShieldCheck className="w-8 h-8 text-action-600" />
          <h1 className="text-3xl font-bold text-navy-900">Conformité RGPD</h1>
        </div>

        <p className="text-navy-700 leading-relaxed mb-6">
          Le <strong>Règlement Général sur la Protection des Données (RGPD)</strong> impose à toute organisation de protéger les données personnelles de ses clients, salariés et partenaires tout au long de leur cycle de vie — y compris lors de leur destruction sur support papier ou numérique.
        </p>

        <div className="space-y-6 text-navy-700">
          <div>
            <h2 className="text-lg font-semibold text-navy-900 mb-2">1. Quels documents sont concernés ?</h2>
            <p className="text-sm leading-relaxed">
              Contrats de travail, bulletins de paie, CV, dossiers clients, devis signés, factures nominatives, dossiers médicaux ou copies de pièces d'identité ne doivent jamais être jetés entiers dans une corbeille classique.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-navy-900 mb-2">2. Quel niveau de sécurité choisir pour être conforme ?</h2>
            <p className="text-sm leading-relaxed">
              Pour respecter l'obligation de confidentialité du RGPD, un destructeur à <strong>coupe croisée de niveau P-4 minimum</strong> (particules ≤ 160 mm²) est recommandé pour la majorité des documents administratifs et RH, et <strong>P-5</strong> pour les données particulièrement sensibles.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-navy-900 mb-2">3. Destruction en interne vs prestataire externe</h2>
            <p className="text-sm leading-relaxed">
              Équiper vos bureaux d'un destructeur de documents permet de détruire les données immédiatement sur place, sans stockage intermédiaire risqué ni transfert vers un tiers.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function FaqPage({ onNavigate }: InfoPageProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Quelle différence entre coupe droite et coupe croisée (particules) ?',
      a: 'La coupe droite (niveaux P-1 et P-2) découpe la feuille en longues bandes verticales. La coupe croisée (niveaux P-3 à P-7) découpe le papier dans les deux sens pour produire de petits confettis illisibles, indispensables pour la conformité RGPD.',
    },
    {
      q: 'Faut-il huiler régulièrement son destructeur de documents ?',
      a: 'Oui. Les destructeurs à coupe croisée et micro-coupe (à partir de P-3/P-4) nécessitent une lubrification régulière des cylindres de coupe (environ à chaque vidage de bac ou toutes les 30 minutes d’utilisation) pour éviter les bourrages et prolonger la durée de vie de l’appareil.',
    },
    {
      q: 'Les destructeurs acceptent-ils les agrafes, trombones et cartes bancaires ?',
      a: 'La majorité des destructeurs professionnels (niveaux P-1 à P-5) acceptent les agrafes et petits trombones standards, et beaucoup disposent d’une fente dédiée aux cartes magnétiques ou CD. Vérifiez la fiche technique de chaque modèle pour les capacités exactes.',
    },
    {
      q: 'Comment obtenir un devis pour une entreprise ou une administration ?',
      a: 'Sur chaque fiche produit ou via le bouton Contact, vous pouvez envoyer une demande de devis précise. Notre équipe vous répond sous 24h ouvrées avec les tarifs dégressifs et les délais de livraison.',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <button
        onClick={() => onNavigate('home')}
        className="inline-flex items-center gap-2 text-sm text-navy-600 hover:text-action-600 mb-6 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Retour à l'accueil
      </button>

      <div className="bg-white rounded-2xl shadow-sm border border-navy-100 p-8">
        <div className="flex items-center gap-3 mb-6">
          <HelpCircle className="w-8 h-8 text-action-600" />
          <h1 className="text-3xl font-bold text-navy-900">Foire aux questions (FAQ)</h1>
        </div>

        <div className="divide-y divide-navy-100">
          {faqs.map((item, idx) => (
            <div key={idx} className="py-4">
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full flex items-center justify-between text-left font-semibold text-navy-900 hover:text-action-600 cursor-pointer gap-4"
              >
                <span>{item.q}</span>
                <ChevronDown
                  className={'w-5 h-5 shrink-0 transition-transform ' + (openIndex === idx ? 'rotate-180' : '')}
                />
              </button>
              {openIndex === idx && (
                <p className="mt-3 text-sm text-navy-700 leading-relaxed">{item.a}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
