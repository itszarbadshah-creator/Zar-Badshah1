import React, { useEffect, useMemo, useState } from 'react';
import { Lock, RefreshCw, Search, MessageSquare, ChevronDown, ChevronUp, Package, Banknote, CalendarDays } from 'lucide-react';
import { formatPKR } from '../data/products';
import Logo from './Logo';
import { API_BASE } from '../api';

interface OrderRow {
  id: number;
  order_id: string;
  customer_name: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  items: string;
  subtotal: number;
  discount: number;
  total: number;
  payment_method: string;
  status: string;
  created_at: string;
}

const STATUSES = ['Order Received', 'Confirmed', 'Dispatched', 'Delivered', 'Cancelled'];

const statusColor = (s: string) =>
  s === 'Delivered' ? 'text-emerald-400 border-emerald-400/40 bg-emerald-400/10'
  : s === 'Cancelled' ? 'text-red-400 border-red-400/40 bg-red-400/10'
  : s === 'Dispatched' ? 'text-sky-300 border-sky-300/40 bg-sky-300/10'
  : s === 'Confirmed' ? 'text-gold-300 border-gold-400/40 bg-gold-400/10'
  : 'text-gray-300 border-gray-400/30 bg-gray-400/10';

export default function AdminOrdersView() {
  const [key, setKey] = useState(() => sessionStorage.getItem('zarbadshah-admin-key') || '');
  const [keyInput, setKeyInput] = useState('');
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [stock, setStock] = useState<Record<string, boolean>>({});
  const STOCK_PRODUCTS = [
    { id: 'majnu', name: 'Majnu' },
    { id: 'laila', name: 'Laila' },
    { id: 'dream', name: 'Dream' },
    { id: 'royal-trio-combo', name: 'Royal Trio Combo' },
    { id: 'tester-5ml', name: '5ml Tester' }
  ];
  const loadStock = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/stock`);
      const d = await res.json();
      if (d.ok) setStock(d.stock || {});
    } catch { /* ignore */ }
  };
  const toggleStock = async (productId: string) => {
    const next = !(stock[productId] !== false);
    setStock(prev => ({ ...prev, [productId]: next }));
    try {
      await fetch(`${API_BASE}/api/stock`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', 'x-admin-key': key },
        body: JSON.stringify({ productId, inStock: next })
      });
    } catch { /* ignore */ }
  };
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [openId, setOpenId] = useState<number | null>(null);

  const load = async (k: string) => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${API_BASE}/api/orders?after=0`, { headers: { 'x-admin-key': k } });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error('unauthorized');
      const sorted = [...data.orders].sort((a: OrderRow, b: OrderRow) => b.id - a.id);
      setOrders(sorted);
      loadStock();
      sessionStorage.setItem('zarbadshah-admin-key', k);
      setKey(k);
    } catch {
      setError('Password ghalat hai ya server se rabta nahi hua. Dobara koshish karen.');
      sessionStorage.removeItem('zarbadshah-admin-key');
      setKey('');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (key) load(key);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const changeStatus = async (order: OrderRow, status: string) => {
    setOrders(prev => prev.map(o => (o.id === order.id ? { ...o, status } : o)));
    try {
      await fetch(`${API_BASE}/api/order-status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', 'x-admin-key': key },
        body: JSON.stringify({ orderId: order.order_id, status })
      });
    } catch {
      load(key);
    }
  };

  const filtered = useMemo(() => {
    return orders.filter(o => {
      if (statusFilter !== 'all' && o.status !== statusFilter) return false;
      const q = search.trim().toLowerCase();
      if (!q) return true;
      return (
        o.order_id.toLowerCase().includes(q) ||
        o.customer_name.toLowerCase().includes(q) ||
        o.phone.includes(q) ||
        o.city.toLowerCase().includes(q)
      );
    });
  }, [orders, search, statusFilter]);

  const stats = useMemo(() => {
    const valid = orders.filter(o => o.status !== 'Cancelled');
    const today = new Date().toISOString().slice(0, 10);
    return {
      total: orders.length,
      revenue: valid.reduce((a, o) => a + Number(o.total || 0), 0),
      todayCount: orders.filter(o => (o.created_at || '').startsWith(today)).length,
      pending: orders.filter(o => o.status === 'Order Received').length
    };
  }, [orders]);

  if (!key) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 animate-in fade-in duration-300" id="admin-orders-login">
        <div className="border border-gold-400/20 bg-[#0d0510] p-8 text-center">
          <div className="flex justify-center mb-4"><Logo variant="emblem" size="md" glow={true} /></div>
          <Lock className="w-8 h-8 text-gold-400 mx-auto" />
          <h1 className="text-2xl font-display font-bold text-white mt-4">Orders Admin</h1>
          <p className="text-gray-400 text-sm mt-2">Saare orders dekhne ke liye admin password likhen.</p>
          <input
            type="password"
            value={keyInput}
            onChange={e => setKeyInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && load(keyInput.trim())}
            placeholder="Admin password"
            className="w-full mt-6 bg-black/60 border border-gold-400/25 text-white px-4 py-3 text-sm outline-none focus:border-gold-400"
          />
          {error && <p className="text-red-400 text-xs mt-3">{error}</p>}
          <button
            onClick={() => load(keyInput.trim())}
            disabled={loading || !keyInput.trim()}
            className="w-full mt-4 px-8 py-3.5 gold-gradient-bg text-black text-xs font-bold uppercase tracking-[0.2em] disabled:opacity-50 cursor-pointer"
          >
            {loading ? 'Check ho raha hai...' : 'Orders Dekhen'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-in fade-in duration-300" id="admin-orders-view">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gold-400/10 pb-6">
        <div>
          <span className="text-[10px] text-gold-400 font-bold uppercase tracking-[0.35em] block">Zarbadshah Backend</span>
          <h1 className="text-3xl font-display font-bold text-white tracking-wider mt-1">Saare Orders</h1>
        </div>
        <button
          onClick={() => load(key)}
          disabled={loading}
          className="inline-flex items-center gap-2 px-5 py-2.5 border border-gold-400/40 text-gold-300 text-xs font-bold uppercase tracking-[0.15em] hover:text-white cursor-pointer disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} /> Refresh
        </button>
      </div>

            {/* Stock management (checklist item 28) */}
      <div className="border border-gold-400/25 bg-[#150510] p-5 mb-8">
        <h2 className="text-white font-display font-bold text-lg">Stock — In Stock / Out of Stock</h2>
        <p className="text-gray-300 text-sm mt-1">Jo perfume khatam ho jaye use Out of Stock kar dein — website par us ki kharidari band ho jayegi.</p>
        <div className="flex flex-wrap gap-2 mt-4">
          {STOCK_PRODUCTS.map(p => {
            const inStock = stock[p.id] !== false;
            return (
              <button key={p.id} onClick={() => toggleStock(p.id)} className={`px-4 py-3 min-h-[44px] border text-sm font-bold cursor-pointer ${inStock ? 'border-emerald-500/50 text-emerald-300' : 'border-rose-500/50 text-rose-300'}`}>
                {p.name}: {inStock ? 'In Stock' : 'Out of Stock'}
              </button>
            );
          })}
        </div>
      </div>

<div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
        <div className="border border-gold-400/15 bg-[#0d0510] p-5">
          <Package className="w-5 h-5 text-gold-400" />
          <p className="text-2xl font-bold text-white mt-2">{stats.total}</p>
          <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 mt-1">Total Orders</p>
        </div>
        <div className="border border-gold-400/15 bg-[#0d0510] p-5">
          <Banknote className="w-5 h-5 text-gold-400" />
          <p className="text-2xl font-bold text-white mt-2">{formatPKR(stats.revenue)}</p>
          <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 mt-1">Total Sales</p>
        </div>
        <div className="border border-gold-400/15 bg-[#0d0510] p-5">
          <CalendarDays className="w-5 h-5 text-gold-400" />
          <p className="text-2xl font-bold text-white mt-2">{stats.todayCount}</p>
          <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 mt-1">Aaj Ke Orders</p>
        </div>
        <div className="border border-gold-400/15 bg-[#0d0510] p-5">
          <Package className="w-5 h-5 text-amber-400" />
          <p className="text-2xl font-bold text-white mt-2">{stats.pending}</p>
          <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 mt-1">Confirm Baqi</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mt-8">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Order number, naam, phone ya sheher likhen..."
            className="w-full bg-black/60 border border-gold-400/25 text-white pl-10 pr-4 py-3 text-sm outline-none focus:border-gold-400"
          />
        </div>
        <select
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
          className="bg-black/60 border border-gold-400/25 text-white px-4 py-3 text-sm outline-none cursor-pointer"
        >
          <option value="all">Saare Status</option>
          {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div className="mt-6 space-y-3">
        {filtered.length === 0 && (
          <p className="text-center text-gray-500 text-sm py-10">Koi order nahi mila.</p>
        )}
        {filtered.map(o => {
          let items: any[] = [];
          try { items = JSON.parse(o.items); } catch { items = []; }
          const open = openId === o.id;
          return (
            <div key={o.id} className="border border-gold-400/15 bg-[#0d0510]">
              <button onClick={() => setOpenId(open ? null : o.id)} className="w-full text-left px-5 py-4 flex flex-wrap items-center gap-x-5 gap-y-2 cursor-pointer">
                <span className="font-mono font-bold text-gold-300">{o.order_id}</span>
                <span className="text-white text-sm font-semibold">{o.customer_name}</span>
                <span className="text-gray-400 text-sm">{o.phone}</span>
                <span className="text-gray-400 text-sm">{items.map((i: any) => `${i.name} x${i.quantity}`).join(', ')}</span>
                <span className="text-white font-bold text-sm ml-auto">{formatPKR(o.total)}</span>
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 border ${statusColor(o.status)}`}>{o.status}</span>
                {open ? <ChevronUp className="w-4 h-4 text-gray-500" /> : <ChevronDown className="w-4 h-4 text-gray-500" />}
              </button>
              {open && (
                <div className="px-5 pb-5 pt-1 border-t border-gold-400/10 grid grid-cols-1 md:grid-cols-2 gap-5 text-sm">
                  <div className="space-y-1.5 text-gray-300">
                    <p><span className="text-gray-500">Waqt:</span> {o.created_at} (UTC)</p>
                    <p><span className="text-gray-500">Phone:</span> {o.phone}</p>
                    {o.email && <p><span className="text-gray-500">Email:</span> {o.email}</p>}
                    <p><span className="text-gray-500">Address:</span> {o.address}, {o.city}</p>
                    <p><span className="text-gray-500">Payment:</span> {o.payment_method === 'easypaisa' ? 'EasyPaisa' : 'Cash on Delivery'}</p>
                    <a
                      href={`https://wa.me/92${o.phone.replace(/^0/, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 mt-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold uppercase tracking-wider"
                    >
                      <MessageSquare className="w-3.5 h-3.5" /> Customer ko WhatsApp karen
                    </a>
                  </div>
                  <div>
                    <div className="space-y-1.5">
                      {items.map((i: any, idx: number) => (
                        <div key={idx} className="flex justify-between text-gray-300">
                          <span>{i.name} ({i.size}) x{i.quantity}</span>
                          <span className="text-white">{formatPKR(i.price * i.quantity)}</span>
                        </div>
                      ))}
                      <div className="flex justify-between text-gray-400 border-t border-gold-400/10 pt-2"><span>Subtotal</span><span>{formatPKR(o.subtotal)}</span></div>
                      {o.discount > 0 && <div className="flex justify-between text-emerald-400"><span>Discount</span><span>-{formatPKR(o.discount)}</span></div>}
                      <div className="flex justify-between font-bold text-white"><span>Total</span><span className="text-gold-300">{formatPKR(o.total)}</span></div>
                    </div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-gray-500 mt-4 mb-1.5">Status badlen</label>
                    <select
                      value={o.status}
                      onChange={e => changeStatus(o, e.target.value)}
                      className="w-full bg-black/60 border border-gold-400/25 text-white px-3 py-2.5 text-sm outline-none cursor-pointer"
                    >
                      {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
