import { useState } from 'react';
import {
  Search, Building2, Home, Phone, Mail, MapPin, Star, Calendar,
  TrendingUp, RefreshCw, DollarSign, Plus, ChevronRight, Users,
} from 'lucide-react';
import clsx from 'clsx';
import { mockCustomers, SERVICE_LABELS } from '../data/mockData';
import type { Customer } from '../types';

const FREQ_LABELS: Record<string, string> = {
  weekly: 'Weekly', biweekly: 'Bi-weekly', monthly: 'Monthly', quarterly: 'Quarterly',
};

function CustomerCard({ customer }: { customer: Customer }) {
  const [open, setOpen] = useState(false);
  const isCommercial = customer.type === 'commercial';

  return (
    <div
      className={clsx('card-hover p-4 cursor-pointer', open && 'border-brand-green/30')}
      onClick={() => setOpen(o => !o)}
    >
      <div className="flex items-start gap-3">
        <div className={clsx(
          'w-10 h-10 rounded-xl flex items-center justify-center shrink-0 font-bold text-lg',
          isCommercial ? 'bg-brand-green/15 text-brand-green' : 'bg-blue-500/15 text-blue-400'
        )}>
          {customer.name.charAt(0)}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-white font-semibold text-sm">{customer.name}</span>
            {isCommercial ? (
              <span className="badge-green">Commercial</span>
            ) : (
              <span className="badge-blue">Residential</span>
            )}
            {customer.isRecurring && (
              <span className="badge-orange">
                <RefreshCw size={9} className="inline mr-0.5" />
                Recurring
              </span>
            )}
          </div>
          {customer.contactName && (
            <div className="text-slate-500 text-xs mt-0.5">{customer.contactName} · {customer.contactTitle}</div>
          )}
          <div className="flex items-center gap-1 text-slate-600 text-xs mt-0.5">
            <MapPin size={10} />{customer.city}
          </div>
        </div>
        <div className="text-right shrink-0">
          <div className="text-brand-green font-black text-base">${customer.totalRevenue.toLocaleString()}</div>
          <div className="text-slate-500 text-xs">{customer.totalJobs} jobs</div>
        </div>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-3 gap-2 mt-3 text-xs">
        <div className="bg-surface-700 rounded-lg p-2 text-center">
          <div className="text-white font-bold">{customer.totalJobs}</div>
          <div className="text-slate-500">Jobs</div>
        </div>
        <div className="bg-surface-700 rounded-lg p-2 text-center">
          <div className="text-brand-green font-bold">${customer.totalRevenue.toLocaleString()}</div>
          <div className="text-slate-500">Revenue</div>
        </div>
        <div className="bg-surface-700 rounded-lg p-2 text-center">
          <div className="text-white font-bold">
            {customer.totalJobs > 0 ? `$${Math.round(customer.totalRevenue / customer.totalJobs).toLocaleString()}` : 'N/A'}
          </div>
          <div className="text-slate-500">Avg Job</div>
        </div>
      </div>

      {open && (
        <div className="mt-4 pt-4 border-t border-surface-600 space-y-3" onClick={e => e.stopPropagation()}>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <span className="label">Email</span>
              <a href={`mailto:${customer.email}`} className="text-brand-green hover:underline block truncate">{customer.email}</a>
            </div>
            <div>
              <span className="label">Phone</span>
              <span className="text-slate-300">{customer.phone}</span>
            </div>
            {customer.preferredService && (
              <div>
                <span className="label">Preferred Service</span>
                <span className="text-slate-300">{SERVICE_LABELS[customer.preferredService]}</span>
              </div>
            )}
            {customer.isRecurring && customer.recurringFrequency && (
              <div>
                <span className="label">Recurring</span>
                <span className="text-orange-400 font-semibold">{FREQ_LABELS[customer.recurringFrequency]}</span>
              </div>
            )}
            {customer.lastJobDate && (
              <div>
                <span className="label">Last Job</span>
                <span className="text-slate-300">{customer.lastJobDate}</span>
              </div>
            )}
            {customer.nextJobDate && (
              <div>
                <span className="label">Next Job</span>
                <span className="text-brand-green">{customer.nextJobDate}</span>
              </div>
            )}
          </div>

          {customer.notes && (
            <div className="p-2.5 bg-surface-700 rounded-lg text-slate-400 text-xs leading-relaxed">
              {customer.notes}
            </div>
          )}

          {customer.tags.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {customer.tags.map(t => (
                <span key={t} className="text-xs bg-surface-600 text-slate-400 px-2 py-0.5 rounded-full border border-surface-500">{t}</span>
              ))}
            </div>
          )}

          <div className="flex gap-2">
            <a href={`tel:${customer.phone}`} className="btn-secondary text-xs py-1.5 gap-1">
              <Phone size={12} /> Call
            </a>
            <a href={`mailto:${customer.email}`} className="btn-secondary text-xs py-1.5 gap-1">
              <Mail size={12} /> Email
            </a>
            <a href="/quotes" className="btn-primary text-xs py-1.5 gap-1">
              <DollarSign size={12} /> New Quote
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Customers() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | 'commercial' | 'residential'>('all');
  const [recurringOnly, setRecurringOnly] = useState(false);

  const filtered = mockCustomers.filter(c => {
    if (search && !c.name.toLowerCase().includes(search.toLowerCase()) &&
      !c.city.toLowerCase().includes(search.toLowerCase())) return false;
    if (typeFilter !== 'all' && c.type !== typeFilter) return false;
    if (recurringOnly && !c.isRecurring) return false;
    return true;
  }).sort((a, b) => b.totalRevenue - a.totalRevenue);

  const totalRevenue = mockCustomers.reduce((s, c) => s + c.totalRevenue, 0);
  const commercialRevenue = mockCustomers.filter(c => c.type === 'commercial').reduce((s, c) => s + c.totalRevenue, 0);
  const recurringAccounts = mockCustomers.filter(c => c.isRecurring).length;

  return (
    <div className="space-y-5">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard icon={Users} label="Total Accounts" value={mockCustomers.length.toString()} sub={`${mockCustomers.filter(c => c.type === 'commercial').length} commercial`} color="slate" />
        <StatCard icon={DollarSign} label="Total Revenue" value={`$${(totalRevenue / 1000).toFixed(1)}k`} sub="All time from CRM" color="green" />
        <StatCard icon={Building2} label="Commercial Revenue" value={`$${(commercialRevenue / 1000).toFixed(1)}k`} sub={`${Math.round(commercialRevenue / totalRevenue * 100)}% of total`} color="green" />
        <StatCard icon={RefreshCw} label="Recurring Accounts" value={recurringAccounts.toString()} sub="Active service agreements" color="orange" />
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-48">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input className="input pl-9" placeholder="Search customers..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="flex rounded-lg overflow-hidden border border-surface-500">
          {[{id: 'all', label: 'All'}, {id: 'commercial', label: 'Commercial'}, {id: 'residential', label: 'Residential'}].map(f => (
            <button
              key={f.id}
              onClick={() => setTypeFilter(f.id as any)}
              className={clsx('px-3 py-2 text-sm font-medium transition-colors', typeFilter === f.id ? 'bg-brand-green text-white' : 'bg-surface-700 text-slate-400 hover:text-white')}
            >
              {f.label}
            </button>
          ))}
        </div>
        <button
          onClick={() => setRecurringOnly(r => !r)}
          className={clsx('btn-secondary gap-1.5', recurringOnly && 'border-brand-orange/40 text-brand-orange')}
        >
          <RefreshCw size={14} />
          Recurring
        </button>
        <button className="btn-primary">
          <Plus size={15} /> Add Customer
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map(customer => (
          <CustomerCard key={customer.id} customer={customer} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 text-slate-600">
          <Users size={40} className="mx-auto mb-3 opacity-30" />
          <p>No customers match your filters</p>
        </div>
      )}

      {/* Commercial Opportunity Banner */}
      <div className="card p-5 border-brand-orange/20 bg-brand-orange/5">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-brand-orange/20 flex items-center justify-center shrink-0">
            <TrendingUp size={20} className="text-brand-orange" />
          </div>
          <div>
            <h4 className="text-white font-bold text-sm">Commercial Expansion Opportunity</h4>
            <p className="text-slate-400 text-xs mt-1 leading-relaxed">
              You have <strong className="text-orange-400">3 residential customers</strong> who could be upsold to commercial accounts.
              Venice Beach Storage, Pacific Coast Restaurants, and Rodriguez Residence have shown interest in recurring services.
              Consider reaching out with a recurring service agreement proposal.
            </p>
            <button className="btn-orange text-xs mt-3 py-1.5">
              View Upsell Opportunities
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, sub, color }: any) {
  const colors: Record<string, string> = { green: 'text-brand-green bg-green-500/10', orange: 'text-orange-400 bg-orange-500/10', slate: 'text-slate-300 bg-surface-600' };
  const [tc, bg] = (colors[color] || 'text-slate-300 bg-surface-600').split(' ');
  return (
    <div className="card p-4 flex items-center gap-3">
      <div className={clsx('w-10 h-10 rounded-xl flex items-center justify-center shrink-0', bg)}>
        <Icon size={18} className={tc} />
      </div>
      <div>
        <div className={clsx('font-black text-lg', tc)}>{value}</div>
        <div className="text-white text-xs font-semibold">{label}</div>
        <div className="text-slate-500 text-xs">{sub}</div>
      </div>
    </div>
  );
}
