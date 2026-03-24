import { useState } from 'react';
import {
  Plus, Search, Filter, Phone, Mail, MapPin, Clock,
  DollarSign, ChevronRight, Building2, TrendingUp, Star,
  ArrowRight, X, Tag, RefreshCw,
} from 'lucide-react';
import clsx from 'clsx';
import { mockLeads, SERVICE_LABELS } from '../data/mockData';
import type { Lead, LeadStage } from '../types';

const STAGES: { id: LeadStage; label: string; color: string; border: string }[] = [
  { id: 'new', label: 'New', color: 'text-yellow-400', border: 'border-yellow-500/30' },
  { id: 'contacted', label: 'Contacted', color: 'text-blue-400', border: 'border-blue-500/30' },
  { id: 'quote_sent', label: 'Quote Sent', color: 'text-purple-400', border: 'border-purple-500/30' },
  { id: 'negotiating', label: 'Negotiating', color: 'text-orange-400', border: 'border-orange-500/30' },
  { id: 'won', label: 'Won', color: 'text-brand-green-light', border: 'border-brand-green/30' },
  { id: 'lost', label: 'Lost', color: 'text-red-400', border: 'border-red-500/30' },
];

const SOURCE_LABELS: Record<string, string> = {
  website: 'Website', referral: 'Referral', google: 'Google', yelp: 'Yelp',
  cold_outreach: 'Cold Outreach', repeat: 'Repeat Client',
};

function LeadCard({ lead, onStageChange }: { lead: Lead; onStageChange: (id: string, stage: LeadStage) => void }) {
  const [expanded, setExpanded] = useState(false);
  const stage = STAGES.find(s => s.id === lead.stage)!;

  return (
    <div
      className={clsx(
        'card border-l-2 p-4 transition-all hover:bg-surface-700/50 cursor-pointer',
        stage.border
      )}
      onClick={() => setExpanded(e => !e)}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <Building2 size={14} className="text-slate-500 shrink-0" />
            <span className="text-white font-semibold text-sm truncate">{lead.company}</span>
            {lead.tags.includes('whale') && (
              <span className="text-xs bg-orange-500/20 text-orange-400 border border-orange-500/30 px-1.5 py-0.5 rounded font-bold">🐋 WHALE</span>
            )}
            {lead.tags.includes('high-value') && (
              <span className="badge-orange">High Value</span>
            )}
            {lead.tags.includes('recurring') && (
              <span className="badge-green">Recurring</span>
            )}
          </div>
          <div className="text-slate-500 text-xs mt-1">{lead.contactName} · {lead.contactTitle}</div>
          <div className="flex items-center gap-1 text-slate-600 text-xs mt-0.5">
            <MapPin size={10} />{lead.location}
          </div>
        </div>
        <div className="text-right shrink-0">
          <div className="text-brand-green font-black text-base">${lead.value.toLocaleString()}</div>
          <div className="text-slate-500 text-xs">{SERVICE_LABELS[lead.serviceType]}</div>
        </div>
      </div>

      {lead.nextFollowUp && (
        <div className="flex items-center gap-1.5 mt-2 text-xs text-orange-400 bg-orange-500/10 rounded-lg px-2 py-1 w-fit">
          <Clock size={11} />
          Follow up: <strong>{lead.nextFollowUp}</strong>
        </div>
      )}

      {expanded && (
        <div className="mt-3 pt-3 border-t border-surface-600 space-y-3" onClick={e => e.stopPropagation()}>
          <p className="text-slate-400 text-xs leading-relaxed">{lead.notes}</p>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div>
              <span className="text-slate-600">Source: </span>
              <span className="text-slate-300">{SOURCE_LABELS[lead.source]}</span>
            </div>
            <div>
              <span className="text-slate-600">Last contact: </span>
              <span className="text-slate-300">{lead.lastContact}</span>
            </div>
            <div>
              <span className="text-slate-600">Email: </span>
              <a href={`mailto:${lead.email}`} className="text-brand-green hover:underline truncate block">{lead.email}</a>
            </div>
            <div>
              <span className="text-slate-600">Phone: </span>
              <span className="text-slate-300">{lead.phone}</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-1">
            {lead.tags.map(t => (
              <span key={t} className="text-xs bg-surface-600 text-slate-400 px-2 py-0.5 rounded-full border border-surface-500">
                {t}
              </span>
            ))}
          </div>
          {/* Move stage buttons */}
          <div className="flex gap-2 flex-wrap">
            <a href={`tel:${lead.phone}`} className="btn-secondary text-xs py-1.5 gap-1" onClick={e => e.stopPropagation()}>
              <Phone size={12} /> Call
            </a>
            <a href={`mailto:${lead.email}`} className="btn-secondary text-xs py-1.5 gap-1" onClick={e => e.stopPropagation()}>
              <Mail size={12} /> Email
            </a>
            <a href="/quotes" className="btn-primary text-xs py-1.5 gap-1" onClick={e => e.stopPropagation()}>
              <DollarSign size={12} /> Send Quote
            </a>
          </div>
          {/* Stage progression */}
          <div className="flex items-center gap-1 flex-wrap">
            <span className="text-slate-600 text-xs">Move to:</span>
            {STAGES.filter(s => s.id !== lead.stage && s.id !== 'lost').map(s => (
              <button
                key={s.id}
                onClick={e => { e.stopPropagation(); onStageChange(lead.id, s.id); }}
                className={clsx('text-xs px-2 py-0.5 rounded border transition-colors hover:opacity-80', s.border, s.color, 'bg-surface-700')}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function Leads() {
  const [leads, setLeads] = useState<Lead[]>(mockLeads);
  const [view, setView] = useState<'kanban' | 'list'>('kanban');
  const [search, setSearch] = useState('');
  const [filterStage, setFilterStage] = useState<LeadStage | 'all'>('all');

  const handleStageChange = (id: string, stage: LeadStage) => {
    setLeads(ls => ls.map(l => l.id === id ? { ...l, stage } : l));
  };

  const filtered = leads.filter(l => {
    if (search && !l.company.toLowerCase().includes(search.toLowerCase()) &&
      !l.contactName.toLowerCase().includes(search.toLowerCase())) return false;
    if (filterStage !== 'all' && l.stage !== filterStage) return false;
    return true;
  });

  const commercialLeads = leads.filter(l => l.type === 'commercial' && !['won', 'lost'].includes(l.stage));
  const pipeline = commercialLeads.reduce((s, l) => s + l.value, 0);
  const wonThisMonth = leads.filter(l => l.stage === 'won').length;

  return (
    <div className="space-y-5">
      {/* Stats bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <SummaryCard label="Active Pipeline" value={`$${(pipeline / 1000).toFixed(0)}k`} sub={`${commercialLeads.length} commercial leads`} color="green" />
        <SummaryCard label="New Leads" value={leads.filter(l => l.stage === 'new').length.toString()} sub="Needs contact" color="yellow" />
        <SummaryCard label="Quotes Out" value={leads.filter(l => l.stage === 'quote_sent').length.toString()} sub="Awaiting response" color="purple" />
        <SummaryCard label="Won This Month" value={wonThisMonth.toString()} sub={`$${leads.filter(l => l.stage === 'won').reduce((s, l) => s + l.value, 0).toLocaleString()} closed`} color="green" />
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-48">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            className="input pl-9"
            placeholder="Search leads..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <select
          className="input w-auto"
          value={filterStage}
          onChange={e => setFilterStage(e.target.value as any)}
        >
          <option value="all">All Stages</option>
          {STAGES.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
        </select>
        <div className="flex rounded-lg overflow-hidden border border-surface-500">
          <button
            onClick={() => setView('kanban')}
            className={clsx('px-3 py-2 text-sm font-medium transition-colors', view === 'kanban' ? 'bg-brand-green text-white' : 'bg-surface-700 text-slate-400 hover:text-white')}
          >
            Kanban
          </button>
          <button
            onClick={() => setView('list')}
            className={clsx('px-3 py-2 text-sm font-medium transition-colors', view === 'list' ? 'bg-brand-green text-white' : 'bg-surface-700 text-slate-400 hover:text-white')}
          >
            List
          </button>
        </div>
        <button className="btn-primary">
          <Plus size={15} /> Add Lead
        </button>
      </div>

      {/* Kanban View */}
      {view === 'kanban' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3 overflow-x-auto pb-2">
          {STAGES.map(stage => {
            const stageLeads = filtered.filter(l => l.stage === stage.id);
            const stageValue = stageLeads.reduce((s, l) => s + l.value, 0);
            return (
              <div key={stage.id} className="min-w-[250px]">
                <div className={clsx('flex items-center justify-between mb-3 px-1', stage.color)}>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm">{stage.label}</span>
                    <span className="bg-surface-600 text-slate-400 text-xs px-1.5 py-0.5 rounded-full font-semibold">
                      {stageLeads.length}
                    </span>
                  </div>
                  {stageValue > 0 && (
                    <span className="text-xs font-semibold opacity-80">${(stageValue / 1000).toFixed(1)}k</span>
                  )}
                </div>
                <div className="space-y-2">
                  {stageLeads.map(lead => (
                    <LeadCard key={lead.id} lead={lead} onStageChange={handleStageChange} />
                  ))}
                  {stageLeads.length === 0 && (
                    <div className="card border-dashed p-4 text-center text-slate-600 text-sm">
                      No leads
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* List View */}
      {view === 'list' && (
        <div className="card overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-surface-600">
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Company</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider hidden md:table-cell">Contact</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider hidden lg:table-cell">Service</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Stage</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Value</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider hidden lg:table-cell">Follow Up</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-600">
              {filtered.map(lead => {
                const stage = STAGES.find(s => s.id === lead.stage)!;
                return (
                  <tr key={lead.id} className="hover:bg-surface-700/50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        {lead.tags.includes('whale') && <span className="text-orange-400">🐋</span>}
                        <div>
                          <div className="text-white text-sm font-semibold">{lead.company}</div>
                          <div className="text-slate-500 text-xs">{lead.location}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <div className="text-slate-300 text-sm">{lead.contactName}</div>
                      <div className="text-slate-600 text-xs">{lead.contactTitle}</div>
                    </td>
                    <td className="px-4 py-3 hidden lg:table-cell">
                      <span className="text-slate-400 text-xs">{SERVICE_LABELS[lead.serviceType]}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={clsx('text-xs font-semibold', stage.color)}>{stage.label}</span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className="text-brand-green font-bold text-sm">${lead.value.toLocaleString()}</span>
                    </td>
                    <td className="px-4 py-3 text-right hidden lg:table-cell">
                      {lead.nextFollowUp ? (
                        <span className="text-orange-400 text-xs">{lead.nextFollowUp}</span>
                      ) : (
                        <span className="text-slate-600 text-xs">—</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function SummaryCard({ label, value, sub, color }: { label: string; value: string; sub: string; color: string }) {
  const colors: Record<string, string> = {
    green: 'text-brand-green', yellow: 'text-yellow-400', purple: 'text-purple-400', blue: 'text-blue-400',
  };
  return (
    <div className="card p-4">
      <div className={clsx('text-2xl font-black', colors[color] || 'text-white')}>{value}</div>
      <div className="text-white text-sm font-semibold mt-0.5">{label}</div>
      <div className="text-slate-500 text-xs mt-0.5">{sub}</div>
    </div>
  );
}
