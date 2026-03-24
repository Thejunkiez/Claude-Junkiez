import { useState } from 'react';
import {
  Plus, Trash2, Send, FileText, CheckCircle2, Clock, DollarSign,
  Building2, User, ChevronDown, Copy, Download, Eye,
} from 'lucide-react';
import clsx from 'clsx';
import { mockQuotes, SERVICE_LABELS } from '../data/mockData';
import type { Quote, QuoteItem, ServiceType } from '../types';

// Base pricing matrix
const BASE_PRICES: Record<ServiceType, { base: number; perUnit?: number; label: string; description: string }> = {
  full_cleanout: { base: 1800, label: 'Full Cleanout', description: 'Complete property cleanout, all items included' },
  furniture_removal: { base: 350, perUnit: 75, label: 'Furniture Removal', description: 'Per item or minimum load pricing' },
  appliance_removal: { base: 200, perUnit: 100, label: 'Appliance Removal', description: 'Refrigerators, washers, HVAC units' },
  construction_debris: { base: 850, label: 'Construction Debris (per load)', description: 'Concrete, drywall, lumber, tile, rebar' },
  office_cleanout: { base: 1400, label: 'Office Cleanout', description: 'Desks, chairs, electronics, filing cabinets' },
  estate_cleanout: { base: 2200, label: 'Estate Cleanout', description: 'Full estate / house contents — sensitive care' },
  hoarding_cleanout: { base: 2800, label: 'Hoarding Cleanout', description: 'Specialized multi-crew service' },
  retail_cleanout: { base: 1600, label: 'Retail Cleanout', description: 'Fixtures, shelving, inventory, signage' },
  warehouse_cleanout: { base: 1200, label: 'Warehouse Cleanout', description: 'Industrial equipment, pallets, racking' },
  recurring_dumpster: { base: 400, label: 'Recurring Dumpster Service (monthly)', description: 'Monthly dumpster pickup and swap' },
};

const QUOTE_STATUS_CONFIG = {
  draft: { label: 'Draft', badge: 'badge-yellow' },
  sent: { label: 'Sent', badge: 'badge-blue' },
  accepted: { label: 'Accepted', badge: 'badge-green' },
  declined: { label: 'Declined', badge: 'badge-red' },
  expired: { label: 'Expired', badge: 'badge-red' },
};

let itemCounter = 100;

export default function Quotes() {
  const [quotes, setQuotes] = useState<Quote[]>(mockQuotes);
  const [view, setView] = useState<'list' | 'builder'>('list');
  const [selectedQuote, setSelectedQuote] = useState<Quote | null>(null);

  // Builder state
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [isCommercial, setIsCommercial] = useState(true);
  const [serviceType, setServiceType] = useState<ServiceType>('office_cleanout');
  const [items, setItems] = useState<QuoteItem[]>([]);
  const [notes, setNotes] = useState('');
  const [discount, setDiscount] = useState(0);

  const addItem = (type?: ServiceType) => {
    const t = type || serviceType;
    const price = BASE_PRICES[t];
    const newItem: QuoteItem = {
      id: String(++itemCounter),
      description: price.label,
      quantity: 1,
      unitPrice: price.base,
      total: price.base,
    };
    setItems(prev => [...prev, newItem]);
  };

  const updateItem = (id: string, field: keyof QuoteItem, value: string | number) => {
    setItems(prev => prev.map(item => {
      if (item.id !== id) return item;
      const updated = { ...item, [field]: value };
      if (field === 'quantity' || field === 'unitPrice') {
        updated.total = Number(updated.quantity) * Number(updated.unitPrice);
      }
      return updated;
    }));
  };

  const removeItem = (id: string) => setItems(prev => prev.filter(i => i.id !== id));

  const subtotal = items.reduce((s, i) => s + i.total, 0);
  const total = subtotal - discount;

  const saveQuote = () => {
    const newQuote: Quote = {
      id: `q${Date.now()}`,
      quoteNumber: `QT-2026-${String(quotes.length + 45).padStart(4, '0')}`,
      customerName,
      email,
      phone,
      serviceType,
      items,
      subtotal,
      discount,
      total,
      status: 'draft',
      validUntil: new Date(Date.now() + 14 * 86400000).toISOString().split('T')[0],
      notes,
      createdAt: new Date().toISOString().split('T')[0],
      isCommercial,
    };
    setQuotes(prev => [newQuote, ...prev]);
    setView('list');
    // Reset
    setCustomerName(''); setEmail(''); setPhone(''); setItems([]); setNotes(''); setDiscount(0);
  };

  const pendingValue = quotes.filter(q => q.status === 'sent').reduce((s, q) => s + q.total, 0);
  const acceptedValue = quotes.filter(q => q.status === 'accepted').reduce((s, q) => s + q.total, 0);

  return (
    <div className="space-y-5">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Total Quotes" value={quotes.length.toString()} sub="All time" color="slate" />
        <StatCard label="Pending" value={`$${(pendingValue / 1000).toFixed(1)}k`} sub={`${quotes.filter(q => q.status === 'sent').length} quotes sent`} color="blue" />
        <StatCard label="Accepted" value={`$${(acceptedValue / 1000).toFixed(1)}k`} sub={`${quotes.filter(q => q.status === 'accepted').length} closed`} color="green" />
        <StatCard label="Win Rate" value="68%" sub="Quotes to jobs" color="green" />
      </div>

      {/* Controls */}
      <div className="flex items-center gap-3">
        <div className="flex rounded-lg overflow-hidden border border-surface-500">
          <button
            onClick={() => setView('list')}
            className={clsx('px-4 py-2 text-sm font-medium transition-colors', view === 'list' ? 'bg-brand-green text-white' : 'bg-surface-700 text-slate-400 hover:text-white')}
          >
            All Quotes
          </button>
          <button
            onClick={() => { setView('builder'); setItems([]); }}
            className={clsx('px-4 py-2 text-sm font-medium transition-colors', view === 'builder' ? 'bg-brand-green text-white' : 'bg-surface-700 text-slate-400 hover:text-white')}
          >
            + Build Quote
          </button>
        </div>
      </div>

      {/* Quote List */}
      {view === 'list' && (
        <div className="space-y-3">
          {quotes.map(quote => {
            const sc = QUOTE_STATUS_CONFIG[quote.status];
            return (
              <div
                key={quote.id}
                className="card-hover p-4 flex items-center justify-between gap-4 cursor-pointer"
                onClick={() => setSelectedQuote(selectedQuote?.id === quote.id ? null : quote)}
              >
                <div className="flex items-center gap-4 min-w-0 flex-1">
                  <div className={clsx(
                    'w-10 h-10 rounded-xl flex items-center justify-center shrink-0',
                    quote.isCommercial ? 'bg-brand-green/15' : 'bg-blue-500/15'
                  )}>
                    {quote.isCommercial ? <Building2 size={18} className="text-brand-green" /> : <User size={18} className="text-blue-400" />}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-white font-semibold text-sm">{quote.customerName}</span>
                      <span className={sc.badge}>{sc.label}</span>
                      {quote.isCommercial && <span className="badge-green">Commercial</span>}
                    </div>
                    <div className="text-slate-500 text-xs mt-0.5">
                      {quote.quoteNumber} · {SERVICE_LABELS[quote.serviceType]} · Expires {quote.validUntil}
                    </div>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-brand-green font-black text-lg">${quote.total.toLocaleString()}</div>
                  {quote.discount > 0 && (
                    <div className="text-slate-500 text-xs line-through">${quote.subtotal.toLocaleString()}</div>
                  )}
                </div>
              </div>
            );
          })}

          {/* Expanded quote detail */}
          {selectedQuote && (
            <div className="card border border-brand-green/20 p-6 space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-white font-bold text-lg">{selectedQuote.quoteNumber}</h3>
                  <p className="text-slate-500 text-sm">{selectedQuote.customerName} · {selectedQuote.email}</p>
                </div>
                <span className={QUOTE_STATUS_CONFIG[selectedQuote.status].badge + ' text-sm px-3 py-1'}>
                  {QUOTE_STATUS_CONFIG[selectedQuote.status].label}
                </span>
              </div>

              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-surface-600">
                    <th className="text-left text-slate-500 text-xs font-semibold py-2 uppercase">Description</th>
                    <th className="text-right text-slate-500 text-xs font-semibold py-2 uppercase">Qty</th>
                    <th className="text-right text-slate-500 text-xs font-semibold py-2 uppercase">Unit Price</th>
                    <th className="text-right text-slate-500 text-xs font-semibold py-2 uppercase">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-600">
                  {selectedQuote.items.map(item => (
                    <tr key={item.id}>
                      <td className="py-2 text-slate-200">{item.description}</td>
                      <td className="py-2 text-right text-slate-400">{item.quantity}</td>
                      <td className="py-2 text-right text-slate-400">${item.unitPrice.toLocaleString()}</td>
                      <td className="py-2 text-right text-white font-semibold">${item.total.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t border-surface-500">
                    <td colSpan={3} className="py-2 text-right text-slate-500 text-xs">Subtotal</td>
                    <td className="py-2 text-right text-slate-300">${selectedQuote.subtotal.toLocaleString()}</td>
                  </tr>
                  {selectedQuote.discount > 0 && (
                    <tr>
                      <td colSpan={3} className="py-1 text-right text-green-400 text-xs">Discount</td>
                      <td className="py-1 text-right text-green-400">-${selectedQuote.discount.toLocaleString()}</td>
                    </tr>
                  )}
                  <tr>
                    <td colSpan={3} className="py-2 text-right text-white font-bold">Total</td>
                    <td className="py-2 text-right text-brand-green font-black text-lg">${selectedQuote.total.toLocaleString()}</td>
                  </tr>
                </tfoot>
              </table>

              {selectedQuote.notes && (
                <div className="p-3 bg-surface-700 rounded-lg text-slate-400 text-xs leading-relaxed">
                  <span className="text-slate-300 font-semibold block mb-1">Notes</span>
                  {selectedQuote.notes}
                </div>
              )}

              <div className="flex gap-2">
                {selectedQuote.status === 'draft' && (
                  <button className="btn-primary gap-1.5">
                    <Send size={14} /> Send to Client
                  </button>
                )}
                <button className="btn-secondary gap-1.5">
                  <Copy size={14} /> Duplicate
                </button>
                <button className="btn-secondary gap-1.5">
                  <Download size={14} /> Download PDF
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Quote Builder */}
      {view === 'builder' && (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
          {/* Left: Form */}
          <div className="lg:col-span-3 space-y-4">
            <div className="card p-5 space-y-4">
              <h3 className="section-title">Client Information</h3>
              <div className="flex gap-3">
                <button
                  onClick={() => setIsCommercial(true)}
                  className={clsx('flex-1 py-2.5 rounded-lg border text-sm font-semibold transition-colors flex items-center justify-center gap-2',
                    isCommercial ? 'bg-brand-green/15 border-brand-green/40 text-brand-green' : 'bg-surface-700 border-surface-500 text-slate-400')}
                >
                  <Building2 size={15} /> Commercial
                </button>
                <button
                  onClick={() => setIsCommercial(false)}
                  className={clsx('flex-1 py-2.5 rounded-lg border text-sm font-semibold transition-colors flex items-center justify-center gap-2',
                    !isCommercial ? 'bg-blue-500/15 border-blue-500/40 text-blue-400' : 'bg-surface-700 border-surface-500 text-slate-400')}
                >
                  <User size={15} /> Residential
                </button>
              </div>
              <div className="grid grid-cols-1 gap-3">
                <div>
                  <label className="label">Company / Customer Name</label>
                  <input className="input" placeholder="e.g. Acme Properties LLC" value={customerName} onChange={e => setCustomerName(e.target.value)} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="label">Email</label>
                    <input className="input" type="email" placeholder="email@company.com" value={email} onChange={e => setEmail(e.target.value)} />
                  </div>
                  <div>
                    <label className="label">Phone</label>
                    <input className="input" type="tel" placeholder="(310) 555-0000" value={phone} onChange={e => setPhone(e.target.value)} />
                  </div>
                </div>
              </div>
            </div>

            <div className="card p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="section-title">Services & Items</h3>
                <div className="flex items-center gap-2">
                  <select
                    className="input w-auto text-xs py-1.5"
                    value={serviceType}
                    onChange={e => setServiceType(e.target.value as ServiceType)}
                  >
                    {Object.entries(BASE_PRICES).map(([k, v]) => (
                      <option key={k} value={k}>{v.label}</option>
                    ))}
                  </select>
                  <button onClick={() => addItem()} className="btn-primary text-xs py-1.5">
                    <Plus size={13} /> Add
                  </button>
                </div>
              </div>

              {/* Quick add buttons */}
              <div className="flex flex-wrap gap-2">
                {Object.entries(BASE_PRICES).slice(0, 5).map(([k, v]) => (
                  <button
                    key={k}
                    onClick={() => addItem(k as ServiceType)}
                    className="text-xs bg-surface-700 hover:bg-surface-600 border border-surface-500 hover:border-brand-green/30 text-slate-400 hover:text-brand-green px-2.5 py-1 rounded-lg transition-colors"
                  >
                    + {v.label}
                  </button>
                ))}
              </div>

              {items.length === 0 && (
                <div className="text-center py-8 text-slate-600 text-sm border-2 border-dashed border-surface-500 rounded-xl">
                  Add services above to build your quote
                </div>
              )}

              {items.map(item => (
                <div key={item.id} className="grid grid-cols-12 gap-2 items-center bg-surface-700 rounded-lg p-3">
                  <div className="col-span-5">
                    <input
                      className="input text-xs py-1.5"
                      value={item.description}
                      onChange={e => updateItem(item.id, 'description', e.target.value)}
                    />
                  </div>
                  <div className="col-span-2">
                    <input
                      className="input text-xs py-1.5 text-center"
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={e => updateItem(item.id, 'quantity', Number(e.target.value))}
                    />
                  </div>
                  <div className="col-span-3">
                    <div className="relative">
                      <span className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-500 text-xs">$</span>
                      <input
                        className="input text-xs py-1.5 pl-5"
                        type="number"
                        value={item.unitPrice}
                        onChange={e => updateItem(item.id, 'unitPrice', Number(e.target.value))}
                      />
                    </div>
                  </div>
                  <div className="col-span-1 text-right text-brand-green font-semibold text-xs">
                    ${item.total.toLocaleString()}
                  </div>
                  <button onClick={() => removeItem(item.id)} className="col-span-1 text-slate-600 hover:text-red-400 transition-colors ml-auto">
                    <Trash2 size={13} />
                  </button>
                </div>
              ))}

              {items.length > 0 && (
                <div className="space-y-1 pt-2 border-t border-surface-600">
                  <div className="flex justify-between text-sm text-slate-400">
                    <span>Subtotal</span>
                    <span>${subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <span className="text-slate-400">Discount</span>
                      <div className="relative">
                        <span className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-500 text-xs">$</span>
                        <input
                          className="input text-xs py-1 pl-5 w-24"
                          type="number"
                          min="0"
                          value={discount}
                          onChange={e => setDiscount(Number(e.target.value))}
                        />
                      </div>
                    </div>
                    <span className="text-green-400">-${discount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-lg font-black text-white pt-1">
                    <span>TOTAL</span>
                    <span className="text-brand-green">${total.toLocaleString()}</span>
                  </div>
                </div>
              )}
            </div>

            <div className="card p-5">
              <label className="label">Internal Notes / Client-Facing Terms</label>
              <textarea
                className="input resize-none"
                rows={3}
                placeholder="Add notes, special conditions, or terms for the client..."
                value={notes}
                onChange={e => setNotes(e.target.value)}
              />
            </div>
          </div>

          {/* Right: Preview + actions */}
          <div className="lg:col-span-2 space-y-4">
            <div className="card p-5 sticky top-24 space-y-4">
              <h3 className="section-title">Quote Preview</h3>

              <div className="p-4 bg-surface-700 rounded-xl border border-surface-500 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-white font-bold">{customerName || 'Client Name'}</div>
                    <div className="text-slate-500 text-xs">{email || 'email@example.com'}</div>
                  </div>
                  <div className={clsx('text-xs font-bold px-2 py-1 rounded', isCommercial ? 'bg-brand-green/20 text-brand-green' : 'bg-blue-500/20 text-blue-400')}>
                    {isCommercial ? 'COMMERCIAL' : 'RESIDENTIAL'}
                  </div>
                </div>

                <div className="divider" />

                <div className="space-y-1">
                  {items.map(item => (
                    <div key={item.id} className="flex justify-between text-xs">
                      <span className="text-slate-400 truncate flex-1">{item.description}</span>
                      <span className="text-slate-300 ml-2 shrink-0">${item.total.toLocaleString()}</span>
                    </div>
                  ))}
                </div>

                {items.length > 0 && (
                  <>
                    <div className="divider" />
                    <div className="flex justify-between text-lg font-black">
                      <span className="text-slate-300">Total</span>
                      <span className="text-brand-green">${total.toLocaleString()}</span>
                    </div>
                  </>
                )}

                {items.length === 0 && (
                  <div className="text-center text-slate-600 text-xs py-4">Add items to see preview</div>
                )}
              </div>

              <div className="space-y-2">
                <button
                  onClick={saveQuote}
                  disabled={!customerName || items.length === 0}
                  className="btn-primary w-full justify-center disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <FileText size={15} /> Save as Draft
                </button>
                <button
                  disabled={!customerName || items.length === 0}
                  className="btn-orange w-full justify-center disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Send size={15} /> Send to Client
                </button>
              </div>

              {/* Pricing guide */}
              <div className="border-t border-surface-600 pt-4">
                <h4 className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-3">Base Price Guide</h4>
                <div className="space-y-1.5">
                  {Object.values(BASE_PRICES).map(p => (
                    <div key={p.label} className="flex justify-between text-xs">
                      <span className="text-slate-500 truncate flex-1">{p.label}</span>
                      <span className="text-slate-400 ml-2">${p.base.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ label, value, sub, color }: any) {
  const c: Record<string, string> = { green: 'text-brand-green', blue: 'text-blue-400', slate: 'text-slate-300' };
  return (
    <div className="card p-4">
      <div className={clsx('text-2xl font-black', c[color] || 'text-white')}>{value}</div>
      <div className="text-white text-sm font-semibold mt-0.5">{label}</div>
      <div className="text-slate-500 text-xs mt-0.5">{sub}</div>
    </div>
  );
}
