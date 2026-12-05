import { useState, useEffect } from 'react';
import { X, Mail, Send, Check, FileText } from 'lucide-react';
import type { Product } from '@/data/catalog';
import { CONTACT_EMAIL } from '@/data/catalog';
import { supabase } from '@/lib/supabase';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  product?: Product | null;
}

interface FormState {
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
}

const EMPTY_FORM: FormState = {
  name: '',
  email: '',
  phone: '',
  company: '',
  message: '',
};

export function ContactModal({ isOpen, onClose, product }: ContactModalProps) {
  const isDevis = !!product;
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  useEffect(() => {
    if (isOpen) {
      setForm(EMPTY_FORM);
      setStatus('idle');
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = '';
      };
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setStatus('sending');
    try {
      const { error } = await supabase.from('contact_messages').insert({
        type: isDevis ? 'devis' : 'contact',
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim() || null,
        company: form.company.trim() || null,
        message: form.message.trim(),
        product_id: product?.id ?? null,
        product_name: product?.name ?? null,
        product_image: product?.image ?? null,
      });
      if (error) throw error;
      await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: '60452b4d-321d-4701-8873-2f7e908946f7',
        subject: isDevis
          ? `Nouvelle demande de devis - ${form.name}`
          : `Nouveau message contact - ${form.name}`,
        from_name: 'Destructeur-de-documents.fr',
        replyto: form.email.trim(),
        'FORMULAIRE DE CONTACT - DESTRUCTEUR DE DOCUMENT . FR': '----------------------------------------',
        Nom: form.name.trim(),
        'E-mail': form.email.trim(),
        'Téléphone': form.phone.trim() || 'Non renseigné',
        'Société': form.company.trim() || 'Non renseignée',
        Produit: product?.name ?? 'Aucun',
        Message: form.message.trim(),
      }),
    });
      setStatus('sent');
      setTimeout(() => onClose(), 2000);
    } catch {
      setStatus('error');
    }
  };

  const update = (field: keyof FormState, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const inputClass =
    'w-full px-4 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-action-500 focus:border-transparent transition-all';
  const labelClass = 'block text-xs font-bold text-navy-900 mb-1.5';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-navy-950/60 backdrop-blur-sm" />

      <div
        className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-white rounded-t-2xl">
          <div className="flex items-center gap-2.5">
            {isDevis ? (
              <div className="w-9 h-9 bg-action-50 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-action-600" />
              </div>
            ) : (
              <div className="w-9 h-9 bg-action-50 rounded-lg flex items-center justify-center">
                <Mail className="w-5 h-5 text-action-600" />
              </div>
            )}
            <div>
              <h2 className="text-lg font-extrabold text-navy-950">
                {isDevis ? 'Demander un devis' : 'Nous contacter'}
              </h2>
              <p className="text-xs text-slate-500">
                Réponse sous 24h — {CONTACT_EMAIL}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-navy-900 hover:bg-slate-100 rounded-lg transition-colors"
            aria-label="Fermer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Product preview (devis mode) */}
        {isDevis && product && (
          <div className="px-6 pt-5">
            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200">
              <img
                src={product.image}
                alt={product.name}
                className="w-16 h-16 object-cover rounded-lg shrink-0"
              />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-action-600 uppercase tracking-wide">
                  {product.brand}
                </p>
                <p className="text-sm font-bold text-navy-950 truncate">{product.name}</p>
                <p className="text-xs text-slate-500">Réf. {product.id}</p>
              </div>
            </div>
          </div>
        )}

        {/* Form */}
        {status === 'sent' ? (
          <div className="px-6 py-16 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full mb-4">
              <Check className="w-8 h-8 text-emerald-600" />
            </div>
            <h3 className="text-lg font-bold text-navy-950 mb-2">Message envoyé !</h3>
            <p className="text-sm text-slate-500">
              Nous vous répondrons dans les plus brefs délais à {CONTACT_EMAIL}.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Nom complet *</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => update('name', e.target.value)}
                  className={inputClass}
                  placeholder="Jean Dupont"
                />
              </div>
              <div>
                <label className={labelClass}>Email *</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => update('email', e.target.value)}
                  className={inputClass}
                  placeholder="jean.dupont@entreprise.fr"
                />
              </div>
              <div>
                <label className={labelClass}>Téléphone</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => update('phone', e.target.value)}
                  className={inputClass}
                  placeholder="06 12 34 56 78"
                />
              </div>
              <div>
                <label className={labelClass}>Société</label>
                <input
                  type="text"
                  value={form.company}
                  onChange={(e) => update('company', e.target.value)}
                  className={inputClass}
                  placeholder="Nom de l'entreprise"
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>
                {isDevis ? 'Votre demande de devis *' : 'Votre message *'}
              </label>
              <textarea
                required
                value={form.message}
                onChange={(e) => update('message', e.target.value)}
                className={`${inputClass} min-h-[120px] resize-y`}
                placeholder={
                  isDevis
                    ? 'Précisez la quantité souhaitée, vos contraintes de délai, etc.'
                    : 'Comment pouvons-nous vous aider ?'
                }
              />
            </div>

            {status === 'error' && (
              <div className="px-4 py-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600">
                Une erreur est survenue. Veuillez réessayer ou nous écrire directement à {CONTACT_EMAIL}.
              </div>
            )}

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 text-sm font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
              >
                Annuler
              </button>
              <button
                type="submit"
                disabled={status === 'sending'}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-action-600 hover:bg-action-700 rounded-xl transition-colors shadow-md shadow-action-600/20 disabled:opacity-60"
              >
                <Send className="w-4 h-4" />
                {status === 'sending' ? 'Envoi...' : isDevis ? 'Demander le devis' : 'Envoyer'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
