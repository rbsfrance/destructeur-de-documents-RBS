import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
  type ReactNode,
} from 'react';
import type { Product } from '@/data/catalog';
import type { StockStatus } from '@/data/catalog';
import { PRODUCTS as SEED_PRODUCTS } from '@/data/catalog';
import { supabase } from '@/lib/supabase';
import { rowToProduct, productToRow, type ProductRow } from '@/lib/mappers';

export interface OrderItem {
  productId: string;
  name: string;
  brand: string;
  priceHT: number;
  quantity: number;
}

export type OrderStatus = 'En attente' | 'En préparation' | 'Expédiée' | 'Livrée';

export interface Order {
  id: string;
  date: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerCompany?: string;
  shippingAddress?: string;
  items: OrderItem[];
  totalHT: number;
  status: OrderStatus;
}

interface AdminContextValue {
  products: Product[];
  orders: Order[];
  loading: boolean;
  addProduct: (product: Product) => void;
  updateProduct: (id: string, product: Product) => void;
  updateStockStatus: (id: string, status: StockStatus) => void;
  deleteProduct: (id: string) => void;
  addOrder: (order: Order) => void;
  updateOrderStatus: (id: string, status: OrderStatus) => void;
  deleteOrder: (id: string) => void;
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
}

const BRAND_LOGOS: Record<string, string> = {
  Dahle: '/logos/dahle.png',
  Rexel: '/logos/rexel.png',
  Intimus: '/logos/intimus.png',
  Fellowes: '/logos/fellowes.png',
  IDEAL: '/logos/ideal.png',
  HSM: '/logos/hsm.png',
  Leitz: '/logos/leitz.png',
};

export function getBrandLogo(brand: string): string {
  return BRAND_LOGOS[brand] || '';
}

const AdminContext = createContext<AdminContextValue | null>(null);

async function seedProductsIfEmpty() {
  const { count } = await supabase.from('products').select('*', { count: 'exact', head: true });
  if (count === 0) {
    const rows = SEED_PRODUCTS.map(productToRow);
    const { error } = await supabase.from('products').insert(rows as unknown as ProductRow[]);
    if (error) console.error('Seed products failed:', error.message);
  }
}

export function AdminProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      await seedProductsIfEmpty();

      const { data: productRows, error: pErr } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: true });
      if (!cancelled && !pErr && productRows) {
        setProducts(productRows.map(rowToProduct));
      }

      const { data: orderRows, error: oErr } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });
      if (!cancelled && !oErr && orderRows) {
        setOrders(
          orderRows.map((r: Record<string, unknown>) => ({
            id: r.id as string,
            date: r.created_at as string,
            customerName: r.customer_name as string,
            customerEmail: r.customer_email as string,
            customerPhone: (r.customer_phone as string) ?? '',
            customerCompany: (r.customer_company as string) ?? undefined,
            shippingAddress: (r.shipping_address as string) ?? undefined,
            items: r.items as OrderItem[],
            totalHT: Number(r.total_ht),
            status: r.status as OrderStatus,
          }))
        );
      }

      if (!cancelled) setLoading(false);
    })();

    return () => { cancelled = true; };
  }, []);

  const addProduct = useCallback(async (product: Product) => {
    const row = productToRow(product);
    setProducts((prev) => [...prev, product]);
    const { error } = await supabase.from('products').insert(row as unknown as ProductRow);
    if (error) console.error('Add product failed:', error.message);
  }, []);

  const updateProduct = useCallback(async (id: string, product: Product) => {
    const row = productToRow(product);
    setProducts((prev) => prev.map((p) => (p.id === id ? product : p)));
    const { error } = await supabase.from('products').update(row as unknown as ProductRow).eq('id', id);
    if (error) console.error('Update product failed:', error.message);
  }, []);

  const updateStockStatus = useCallback(async (id: string, status: StockStatus) => {
    setProducts((prev) => prev.map((p) => p.id === id ? { ...p, stockStatus: status, inStock: status !== 'Rupture' } : p));
    const { error } = await supabase.from('products').update({ stock_status: status, in_stock: status !== 'Rupture' }).eq('id', id);
    if (error) console.error('Update stock status failed:', error.message);
  }, []);

  const deleteProduct = useCallback(async (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    const { error } = await supabase.from('products').delete().eq('id', id);
    if (error) console.error('Delete product failed:', error.message);
  }, []);

  const addOrder = useCallback(async (order: Order) => {
    setOrders((prev) => [order, ...prev]);
    const { error } = await supabase.from('orders').insert({
      order_number: order.id,
      customer_name: order.customerName,
      customer_email: order.customerEmail,
      customer_phone: order.customerPhone,
      customer_company: order.customerCompany ?? null,
      shipping_address: order.shippingAddress ?? null,
      items: order.items,
      total_ht: order.totalHT,
      status: order.status,
    });
    if (error) console.error('Add order failed:', error.message);
  }, []);

  const updateOrderStatus = useCallback(async (id: string, status: OrderStatus) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    const { error } = await supabase.from('orders').update({ status }).eq('id', id);
    if (error) console.error('Update order failed:', error.message);
  }, []);

  const deleteOrder = useCallback(async (id: string) => {
    setOrders((prev) => prev.filter((o) => o.id !== id));
    const { error } = await supabase.from('orders').delete().eq('id', id);
    if (error) console.error('Delete order failed:', error.message);
  }, []);

  const value: AdminContextValue = {
    products,
    orders,
    loading,
    addProduct,
    updateProduct,
    updateStockStatus,
    deleteProduct,
    addOrder,
    updateOrderStatus,
    deleteOrder,
    setProducts,
  };

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error('useAdmin must be used within AdminProvider');
  return ctx;
}

export function useAdminProducts() {
  const { products } = useAdmin();
  return products;
}

export function useAdminStats() {
  const { products, orders } = useAdmin();
  return useMemo(() => {
    const totalRevenue = orders
      .filter((o) => o.status === 'Livrée')
      .reduce((sum, o) => sum + o.totalHT, 0);
    const pendingOrders = orders.filter(
      (o) => o.status === 'En attente' || o.status === 'En préparation'
    ).length;
    const activeProducts = products.length;
    return { totalRevenue, pendingOrders, activeProducts };
  }, [products, orders]);
}
