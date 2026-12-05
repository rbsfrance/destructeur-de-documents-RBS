import { useState } from 'react';
import { Plus, Minus, ShoppingCart, Check, Package } from 'lucide-react';
import { CONSUMABLE_TABS } from '@/data/consumables';
import type { ConsumableTab, ConsumableItem } from '@/data/consumables';
import { useConsumables } from '@/context/ConsumablesContext';
import { useCart } from '@/context/CartContext';
import type { Product } from '@/data/catalog';

interface ConsommablesPageProps {
  onNavigate?: (page: string) => void;
}

function toProduct(item: ConsumableItem): Product {
  return {
    id: `cons-${item.ref}`,
    name: item.name,
    brand: 'Consommable',
    categoryId: 'consommables',
    dinLevel: 'P-1',
    capacitySheets: 0,
    cutType: 'N/A',
    binLiters: 0,
    priceHT: item.priceHT,
    promotion: false,
    noiseLevelDb: 0,
    options: [],
    canDestroy: [],
    description: `${item.detail} — ${item.conditionnement}`,
    detailedDescription: `${item.name}. Compatible avec : ${item.compatibleWith.join(', ')}.`,
    features: [],
    particleSizeMm: 'N/A',
    dimensionsCm: 'N/A',
    weightKg: 0,
    warranty: 'N/A',
    inStock: true,
    stockCount: 99,
    imageQuery: '',
    image: item.image,
    images: [item.image],
  };
}

function QuantitySelector({
  quantity,
  onDecrement,
  onIncrement,
}: {
  quantity: number;
  onDecrement: () => void;
  onIncrement: () => void;
}) {
  return (
    <div className="inline-flex items-center border border-slate-200 rounded-lg overflow-hidden">
      <button
        onClick={onDecrement}
        className="w-8 h-8 flex items-center justify-center text-slate-500 hover:bg-slate-50 transition-colors"
        aria-label="Diminuer la quantité"
      >
        <Minus className="w-3.5 h-3.5" />
      </button>
      <span className="w-10 text-center text-sm font-bold text-navy-950">{quantity}</span>
      <button
        onClick={onIncrement}
        className="w-8 h-8 flex items-center justify-center text-slate-500 hover:bg-slate-50 transition-colors"
        aria-label="Augmenter la quantité"
      >
        <Plus className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}

function AddButton({
  item,
  quantity,
  onAdded,
}: {
  item: ConsumableItem;
  quantity: number;
  onAdded: () => void;
}) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    const product = toProduct(item);
    for (let i = 0; i < quantity; i++) {
      addItem(product);
    }
    setAdded(true);
    onAdded();
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <button
      onClick={handleAdd}
      className={`inline-flex items-center gap-1.5 px-3 py-2 text-sm font-semibold rounded-lg transition-all ${
        added
          ? 'bg-emerald-600 text-white'
          : 'bg-action-600 hover:bg-action-700 text-white'
      }`}
    >
      {added ? (
        <>
          <Check className="w-4 h-4" />
          Ajouté
        </>
      ) : (
        <>
          <ShoppingCart className="w-4 h-4" />
          Ajouter
        </>
      )}
    </button>
  );
}

function ConsumableTable({
  tab,
  columns,
  items,
}: {
  tab: ConsumableTab;
  columns: { key: string; label: string; render: (item: ConsumableItem) => React.ReactNode }[];
  items: ConsumableItem[];
}) {
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [resetKey, setResetKey] = useState(0);

  const getQty = (ref: string) => quantities[ref] ?? 1;
  const setQty = (ref: string, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [ref]: Math.max(1, (prev[ref] ?? 1) + delta),
    }));
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-200 text-left">
            {columns.map((col) => (
              <th
                key={col.key}
                className="px-4 py-3 font-bold text-navy-900 whitespace-nowrap"
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr
              key={item.ref}
              className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors"
            >
              {columns.map((col) => {
                if (col.key === 'qte') {
                  return (
                    <td key={col.key} className="px-4 py-3 whitespace-nowrap">
                      <QuantitySelector
                        quantity={getQty(item.ref)}
                        onDecrement={() => setQty(item.ref, -1)}
                        onIncrement={() => setQty(item.ref, 1)}
                      />
                    </td>
                  );
                }
                if (col.key === 'action') {
                  return (
                    <td key={col.key} className="px-4 py-3 whitespace-nowrap">
                      <AddButton
                        item={item}
                        quantity={getQty(item.ref)}
                        onAdded={() => {
                          setQuantities((prev) => ({ ...prev, [item.ref]: 1 }));
                          setResetKey((k) => k + 1);
                        }}
                      />
                    </td>
                  );
                }
                return (
                  <td key={col.key} className="px-4 py-3">
                    {col.render(item)}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ConsommablesPage({}: ConsommablesPageProps) {
  const { consumables } = useConsumables();
  const [activeTab, setActiveTab] = useState<ConsumableTab>('sac');

  const sacColumns = [
    {
      key: 'ref',
      label: 'Réf',
      render: (item: ConsumableItem) => (
        <span className="font-mono font-bold text-navy-900">{item.ref}</span>
      ),
    },
    {
      key: 'litrage',
      label: 'Litrage',
      render: (item: ConsumableItem) => (
        <span className="text-slate-700 font-medium">{item.detail}</span>
      ),
    },
    {
      key: 'type',
      label: 'Type',
      render: (item: ConsumableItem) => (
        <div className="flex items-center gap-2">
          <img
            src={item.image}
            alt={item.name}
            className="w-12 h-12 rounded-lg object-cover bg-slate-100 shrink-0"
          />
          <span className="text-xs text-slate-500">
            {item.name.includes('Papier') ? 'Papier' : 'Plastique'}
          </span>
        </div>
      ),
    },
    {
      key: 'compatible',
      label: 'Compatible avec',
      render: (item: ConsumableItem) => (
        <div className="space-y-0.5">
          {item.compatibleWith.map((c, i) => (
            <div key={i} className="text-xs text-slate-600">{c}</div>
          ))}
        </div>
      ),
    },
    {
      key: 'cdt',
      label: 'Cdt',
      render: (item: ConsumableItem) => (
        <span className="text-slate-700 font-medium">{item.conditionnement}</span>
      ),
    },
    {
      key: 'prix',
      label: 'Prix HT',
      render: (item: ConsumableItem) => (
        <span className="font-bold text-navy-900">
          {item.priceHT.toLocaleString('fr-FR')} €
        </span>
      ),
    },
    { key: 'qte', label: 'Qté', render: () => null },
    { key: 'action', label: 'Action', render: () => null },
  ];

  const lubrifiantColumns = [
    {
      key: 'ref',
      label: 'Réf',
      render: (item: ConsumableItem) => (
        <span className="font-mono font-bold text-navy-900">{item.ref}</span>
      ),
    },
    {
      key: 'contenu',
      label: 'Contenu',
      render: (item: ConsumableItem) => (
        <span className="text-slate-700 font-medium">{item.detail}</span>
      ),
    },
    {
      key: 'photo',
      label: 'Photo',
      render: (item: ConsumableItem) => (
        <img
          src={item.image}
          alt={item.name}
          className="w-12 h-12 rounded-lg object-cover bg-slate-100"
        />
      ),
    },
    {
      key: 'compatible',
      label: 'Compatible avec',
      render: (item: ConsumableItem) => (
        <div className="space-y-0.5">
          {item.compatibleWith.map((c, i) => (
            <div key={i} className="text-xs text-slate-600">{c}</div>
          ))}
        </div>
      ),
    },
    {
      key: 'cdt',
      label: 'Cdt',
      render: (item: ConsumableItem) => (
        <span className="text-slate-700 font-medium">{item.conditionnement}</span>
      ),
    },
    {
      key: 'prix',
      label: 'Prix HT',
      render: (item: ConsumableItem) => (
        <span className="font-bold text-navy-900">
          {item.priceHT.toLocaleString('fr-FR')} €
        </span>
      ),
    },
    { key: 'qte', label: 'Qté', render: () => null },
    { key: 'action', label: 'Action', render: () => null },
  ];

  const containerColumns = [
    {
      key: 'ref',
      label: 'Réf',
      render: (item: ConsumableItem) => (
        <span className="font-mono font-bold text-navy-900">{item.ref}</span>
      ),
    },
    {
      key: 'photo',
      label: 'Photo',
      render: (item: ConsumableItem) => (
        <img
          src={item.image}
          alt={item.name}
          className="w-12 h-12 rounded-lg object-cover bg-slate-100"
        />
      ),
    },
    {
      key: 'compatible',
      label: 'Compatible avec',
      render: (item: ConsumableItem) => (
        <div className="space-y-0.5">
          {item.compatibleWith.map((c, i) => (
            <div key={i} className="text-xs text-slate-600">{c}</div>
          ))}
        </div>
      ),
    },
    {
      key: 'cdt',
      label: 'Cdt',
      render: (item: ConsumableItem) => (
        <span className="text-slate-700 font-medium">{item.conditionnement}</span>
      ),
    },
    {
      key: 'prix',
      label: 'Prix HT',
      render: (item: ConsumableItem) => (
        <span className="font-bold text-navy-900">
          {item.priceHT.toLocaleString('fr-FR')} €
        </span>
      ),
    },
    { key: 'qte', label: 'Qté', render: () => null },
    { key: 'action', label: 'Action', render: () => null },
  ];

  const filtresColumns = [
    {
      key: 'ref',
      label: 'Réf',
      render: (item: ConsumableItem) => (
        <span className="font-mono font-bold text-navy-900">{item.ref}</span>
      ),
    },
    {
      key: 'designation',
      label: 'Désignation',
      render: (item: ConsumableItem) => (
        <span className="text-slate-700 font-medium">{item.detail}</span>
      ),
    },
    {
      key: 'photo',
      label: 'Photo',
      render: (item: ConsumableItem) => (
        <img
          src={item.image}
          alt={item.name}
          className="w-12 h-12 rounded-lg object-cover bg-slate-100"
        />
      ),
    },
    {
      key: 'compatible',
      label: 'Compatible avec',
      render: (item: ConsumableItem) => (
        <div className="space-y-0.5">
          {item.compatibleWith.map((c, i) => (
            <div key={i} className="text-xs text-slate-600">{c}</div>
          ))}
        </div>
      ),
    },
    {
      key: 'cdt',
      label: 'Cdt',
      render: (item: ConsumableItem) => (
        <span className="text-slate-700 font-medium">{item.conditionnement}</span>
      ),
    },
    {
      key: 'prix',
      label: 'Prix HT',
      render: (item: ConsumableItem) => (
        <span className="font-bold text-navy-900">
          {item.priceHT.toLocaleString('fr-FR')} €
        </span>
      ),
    },
    { key: 'qte', label: 'Qté', render: () => null },
    { key: 'action', label: 'Action', render: () => null },
  ];

  const tabColumns: Record<ConsumableTab, typeof sacColumns> = {
    sac: sacColumns,
    lubrifiant: lubrifiantColumns,
    container: containerColumns,
    filtres: filtresColumns,
  };

  return (
    <section className="py-8 bg-surface min-h-screen">
      <div className="container-x">
        {/* Breadcrumb + Title */}
        <div className="mb-6">
          <nav className="text-xs text-slate-400 mb-2">
            <span>Accueil</span>
            <span className="mx-1.5">/</span>
            <span className="text-navy-700 font-medium">Consommables</span>
          </nav>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy-950">Consommables</h1>
          <p className="mt-1 text-slate-500 text-sm">
            Sacs, lubrifiants, containers et fils de ligaturage pour l'entretien de vos machines
          </p>
        </div>

        {/* Sub-navigation tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {CONSUMABLE_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold rounded-xl transition-all ${
                activeTab === tab.id
                  ? 'bg-action-600 text-white shadow-md shadow-action-600/20'
                  : 'bg-white border border-slate-200 text-navy-700 hover:border-navy-300 hover:bg-slate-50'
              }`}
            >
              <Package className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Table */}
        <ConsumableTable key={activeTab} tab={activeTab} columns={tabColumns[activeTab]} items={consumables[activeTab]} />
      </div>
    </section>
  );
}
