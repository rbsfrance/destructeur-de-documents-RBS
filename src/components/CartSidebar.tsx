import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingCart,
  Truck,
  Lock,
  ArrowRight,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useAdmin } from '@/context/AdminContext';
import { usePriceMode } from '@/context/PriceModeContext';
import { formatPrice } from '@/utils/format';
import { FREE_SHIPPING_THRESHOLD_HT, TVA_RATE } from '@/data/catalog';

export function CartSidebar() {
  const {
    items,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    totalItems,
    totalHT,
    totalTTC,
    clearCart,
  } = useCart();
  const { mode } = usePriceMode();
  const { addOrder } = useAdmin();

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD_HT - totalHT);
  const freeShippingProgress = Math.min(100, (totalHT / FREE_SHIPPING_THRESHOLD_HT) * 100);

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-navy-950/50 z-50 animate-fade-in"
          onClick={closeCart}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white z-50 shadow-2xl flex flex-col transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-200 bg-navy-950 text-white">
          <div className="flex items-center gap-3">
            <ShoppingCart className="w-5 h-5 text-action-400" />
            <div>
              <h2 className="font-bold text-lg">Panier</h2>
              <p className="text-xs text-navy-300">
                {totalItems} article{totalItems > 1 ? 's' : ''}
              </p>
            </div>
          </div>
          <button
            onClick={closeCart}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            aria-label="Fermer le panier"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4">
              <ShoppingCart className="w-10 h-10 text-slate-300" />
            </div>
            <h3 className="text-lg font-bold text-navy-900 mb-2">Votre panier est vide</h3>
            <p className="text-slate-500 text-sm mb-6">
              Parcourez notre catalogue et ajoutez des produits pour commencer votre commande.
            </p>
            <button
              onClick={closeCart}
              className="px-6 py-3 bg-action-600 hover:bg-action-700 text-white font-semibold rounded-xl transition-colors"
            >
              Voir le catalogue
            </button>
          </div>
        ) : (
          <>
            {/* Free shipping progress */}
            <div className="px-5 py-4 bg-slate-50 border-b border-slate-200">
              <div className="flex items-center gap-2 mb-2">
                <Truck className="w-4 h-4 text-action-600 shrink-0" />
                {remainingForFreeShipping > 0 ? (
                  <p className="text-sm text-navy-800">
                    Plus que <span className="font-bold text-action-600">{formatPrice(remainingForFreeShipping, 'HT')}€ HT</span> pour la livraison offerte
                  </p>
                ) : (
                  <p className="text-sm font-semibold text-emerald-700">
                    Livraison offerte débloquée
                  </p>
                )}
              </div>
              <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-action-500 to-action-600 rounded-full transition-all duration-500"
                  style={{ width: `${freeShippingProgress}%` }}
                />
              </div>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {items.map((item) => (
                <div
                  key={item.product.id}
                  className="flex gap-3 pb-4 border-b border-slate-100 last:border-0"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-20 h-20 rounded-lg object-cover bg-slate-100 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs font-semibold text-action-600 uppercase">{item.product.brand}</p>
                        <h4 className="text-sm font-bold text-navy-900 leading-snug line-clamp-2">
                          {item.product.name}
                        </h4>
                        <span className="inline-block mt-1 text-xs font-mono bg-slate-100 px-2 py-0.5 rounded text-navy-600">
                          {item.product.dinLevel}
                        </span>
                      </div>
                      <button
                        onClick={() => removeItem(item.product.id)}
                        className="text-slate-400 hover:text-red-500 transition-colors shrink-0"
                        aria-label="Retirer du panier"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      {/* Quantity controls */}
                      <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-0.5">
                        <button
                          onClick={() => updateQuantity(item.product.id, -1)}
                          className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-white transition-colors"
                          aria-label="Diminuer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-sm font-bold text-navy-900">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product.id, 1)}
                          className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-white transition-colors"
                          aria-label="Augmenter"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="text-sm font-extrabold text-navy-950">
                          {formatPrice(item.product.priceHT * item.quantity, mode)}€
                        </p>
                        <p className="text-xs text-slate-400">{mode}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer / Summary */}
            <div className="border-t border-slate-200 p-5 bg-white space-y-3">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-slate-600">
                  <span>Sous-total HT</span>
                  <span className="font-semibold">{formatPrice(totalHT, 'HT')}€</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>TVA (20%)</span>
                  <span className="font-semibold">{formatPrice(totalHT * TVA_RATE, 'HT')}€</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Livraison</span>
                  {remainingForFreeShipping > 0 ? (
                    <span className="font-semibold">Calculée à l'étape suivante</span>
                  ) : (
                    <span className="font-semibold text-emerald-600">Offerte</span>
                  )}
                </div>
                <div className="flex justify-between text-base font-extrabold text-navy-950 pt-2 border-t border-slate-100">
                  <span>Total {mode}</span>
                  <span>{formatPrice(mode === 'HT' ? totalHT : totalTTC, mode)}€</span>
                </div>
              </div>

              <button
                onClick={() => {
                  if (items.length === 0) return;
                  const orderId = `CMD-${new Date().getFullYear()}-${String(Date.now()).slice(-6)}`;
                  addOrder({
                    id: orderId,
                    date: new Date().toISOString().split('T')[0],
                    customerName: 'Client boutique',
                    customerEmail: 'client@boutique.fr',
                    customerPhone: '',
                    items: items.map((i) => ({
                      productId: i.product.id,
                      name: i.product.name,
                      brand: i.product.brand,
                      priceHT: i.product.priceHT,
                      quantity: i.quantity,
                    })),
                    totalHT,
                    status: 'En attente',
                  });
                  clearCart();
                  closeCart();
                }}
                className="w-full flex items-center justify-center gap-2 py-3.5 bg-action-600 hover:bg-action-700 text-white font-bold rounded-xl transition-all hover:scale-[1.02] shadow-lg shadow-action-600/20"
              >
                Passer la commande
                <ArrowRight className="w-5 h-5" />
              </button>

              <div className="flex items-center justify-center gap-2 text-xs text-slate-400">
                <Lock className="w-3.5 h-3.5" />
                Paiement 100% sécurisé
              </div>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
