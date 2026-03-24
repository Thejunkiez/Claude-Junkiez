import { useState } from 'react';
import {
  Plus, Search, MapPin, Clock, Users, Truck, DollarSign,
  CheckCircle2, AlertCircle, ChevronDown, Building2, Home,
  Calendar, Filter, Eye, Phone,
} from 'lucide-react';
import clsx from 'clsx';
import { mockJobs, mockCrew, SERVICE_LABELS } from '../data/mockData';
import type { Job, JobStatus } from '../types';

const STATUS_CONFIG: Record<JobStatus, { label: string; badge: string; dot: string }> = {
  scheduled: { label: 'Scheduled', badge: 'badge-yellow', dot: 'bg-yellow-400' },
  en_route: { label: 'En Route', badge: 'badge-purple', dot: 'bg-purple-400 animate-pulse' },
  in_progress: { label: 'In Progress', badge: 'badge-blue', dot: 'bg-blue-400 animate-pulse' },
  completed: { label: 'Completed', badge: 'badge-green', dot: 'bg-brand-green' },
  cancelled: { label: 'Cancelled', badge: 'badge-red', dot: 'bg-red-400' },
};

const PRIORITY_CONFIG = {
  low: { label: 'Low', color: 'text-slate-400' },
  medium: { label: 'Medium', color: 'text-yellow-400' },
  high: { label: 'High', color: 'text-orange-400' },
  urgent: { label: 'URGENT', color: 'text-red-400' },
};

const FILTERS: { id: JobStatus | 'all'; label: string }[] = [
  { id: 'all', label: 'All Jobs' },
  { id: 'in_progress', label: 'In Progress' },
  { id: 'scheduled', label: 'Scheduled' },
  { id: 'completed', label: 'Completed' },
];

function JobCard({ job }: { job: Job }) {
  const [open, setOpen] = useState(false);
  const sc = STATUS_CONFIG[job.status];
  const pc = PRIORITY_CONFIG[job.priority];
  const crew = mockCrew.filter(c => job.crewIds.includes(c.id));

  return (
    <div
      className={clsx(
        'card border-l-2 p-4 transition-all cursor-pointer hover:bg-surface-700/50',
        job.status === 'in_progress' ? 'border-blue-500/60' :
        job.status === 'completed' ? 'border-brand-green/60' :
        job.priority === 'urgent' ? 'border-red-500/60' : 'border-surface-500'
      )}
      onClick={() => setOpen(o => !o)}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className={clsx('w-2.5 h-2.5 rounded-full shrink-0 mt-1', sc.dot)} />
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-slate-500 text-xs font-mono">{job.jobNumber}</span>
              {job.customerType === 'commercial' ? (
                <Building2 size={12} className="text-brand-green shrink-0" />
              ) : (
                <Home size={12} className="text-blue-400 shrink-0" />
              )}
              <span className="text-white font-semibold text-sm">{job.customerName}</span>
              {job.priority === 'urgent' && (
                <span className="text-xs bg-red-500/20 text-red-400 border border-red-500/30 px-1.5 py-0.5 rounded font-bold uppercase">Urgent</span>
              )}
            </div>
            <div className="flex items-center gap-1 text-slate-500 text-xs mt-0.5">
              <MapPin size={10} />
              {job.address}, {job.city}
            </div>
            <div className="flex items-center gap-3 mt-1 text-xs text-slate-500">
              <span className="flex items-center gap-1"><Calendar size={10} />{job.scheduledDate}</span>
              <span className="flex items-center gap-1"><Clock size={10} />{job.scheduledTime}</span>
              <span className="text-slate-600">~{job.estimatedDuration}h</span>
            </div>
          </div>
        </div>
        <div className="text-right shrink-0">
          <div className="text-brand-green font-black text-base">
            ${(job.finalValue ?? job.estimatedValue).toLocaleString()}
          </div>
          <div className={clsx('text-xs mt-0.5', sc.badge.replace('badge-', 'text-').replace('green', 'brand-green-light').replace('blue', 'blue-400').replace('yellow', 'yellow-400').replace('purple', 'purple-400').replace('red', 'red-400'))}>
            <span className={sc.badge}>{sc.label}</span>
          </div>
        </div>
      </div>

      {/* Crew preview */}
      <div className="flex items-center gap-2 mt-3">
        <div className="flex -space-x-1">
          {crew.slice(0, 3).map(c => (
            <div key={c.id} className="w-6 h-6 rounded-full bg-brand-green/20 border border-brand-green/30 flex items-center justify-center text-brand-green text-xs font-bold">
              {c.name.charAt(0)}
            </div>
          ))}
        </div>
        <span className="text-slate-600 text-xs">{crew.length} crew · {SERVICE_LABELS[job.serviceType]}</span>
      </div>

      {open && (
        <div className="mt-3 pt-3 border-t border-surface-600 space-y-3" onClick={e => e.stopPropagation()}>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <span className="label">Service Type</span>
              <span className="text-slate-300">{SERVICE_LABELS[job.serviceType]}</span>
            </div>
            <div>
              <span className="label">Priority</span>
              <span className={pc.color}>{pc.label}</span>
            </div>
            <div className="col-span-2">
              <span className="label">Notes</span>
              <span className="text-slate-300 leading-relaxed">{job.notes}</span>
            </div>
          </div>

          {/* Items */}
          <div>
            <span className="label">Items to Remove</span>
            <div className="flex flex-wrap gap-1 mt-1">
              {job.items.map(item => (
                <span key={item} className="text-xs bg-surface-600 text-slate-400 px-2 py-0.5 rounded-full border border-surface-500">{item}</span>
              ))}
            </div>
          </div>

          {/* Full crew */}
          <div>
            <span className="label">Assigned Crew</span>
            <div className="grid grid-cols-2 gap-2 mt-1">
              {crew.map(c => (
                <div key={c.id} className="flex items-center gap-2 p-2 bg-surface-700 rounded-lg">
                  <div className="w-7 h-7 rounded-full bg-brand-green/20 border border-brand-green/30 flex items-center justify-center text-brand-green text-xs font-bold">
                    {c.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-slate-200 text-xs font-semibold">{c.name}</div>
                    <div className="text-slate-500 text-xs capitalize">{c.role} · ⭐{c.rating}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {job.status !== 'completed' && (
            <div className="flex gap-2 flex-wrap">
              <button className="btn-secondary text-xs py-1.5 gap-1">
                <Eye size={12} /> View Details
              </button>
              <button className="btn-primary text-xs py-1.5 gap-1">
                <CheckCircle2 size={12} /> Mark Complete
              </button>
            </div>
          )}

          {job.status === 'completed' && (
            <div className="flex items-center gap-2 p-2 bg-brand-green/10 border border-brand-green/20 rounded-lg">
              <CheckCircle2 size={14} className="text-brand-green" />
              <span className="text-brand-green text-xs font-semibold">
                Completed {job.completedAt ? new Date(job.completedAt).toLocaleString() : ''}
              </span>
              {job.finalValue && job.finalValue > job.estimatedValue && (
                <span className="text-xs text-orange-400 ml-auto">+${(job.finalValue - job.estimatedValue).toLocaleString()} overage</span>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function Jobs() {
  const [filter, setFilter] = useState<JobStatus | 'all'>('all');
  const [search, setSearch] = useState('');
  const [jobs] = useState(mockJobs);

  const filtered = jobs.filter(j => {
    if (filter !== 'all' && j.status !== filter) return false;
    if (search && !j.customerName.toLowerCase().includes(search.toLowerCase()) &&
      !j.jobNumber.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const active = jobs.filter(j => j.status === 'in_progress').length;
  const scheduled = jobs.filter(j => j.status === 'scheduled').length;
  const completed = jobs.filter(j => j.status === 'completed').length;
  const totalValue = jobs.filter(j => j.status !== 'cancelled')
    .reduce((s, j) => s + (j.finalValue ?? j.estimatedValue), 0);

  // Group by date for the scheduled view
  const byDate: Record<string, Job[]> = {};
  filtered.filter(j => j.status !== 'completed').forEach(j => {
    if (!byDate[j.scheduledDate]) byDate[j.scheduledDate] = [];
    byDate[j.scheduledDate].push(j);
  });
  const completedJobs = filtered.filter(j => j.status === 'completed');

  return (
    <div className="space-y-5">
      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <SumCard icon={Truck} label="Active Now" value={active.toString()} sub="Jobs in progress" color="blue" />
        <SumCard icon={Calendar} label="Scheduled" value={scheduled.toString()} sub="Upcoming jobs" color="yellow" />
        <SumCard icon={CheckCircle2} label="Completed" value={completed.toString()} sub="This week" color="green" />
        <SumCard icon={DollarSign} label="Total Value" value={`$${(totalValue / 1000).toFixed(1)}k`} sub="All current jobs" color="green" />
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-48">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input className="input pl-9" placeholder="Search jobs..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="flex rounded-lg overflow-hidden border border-surface-500">
          {FILTERS.map(f => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={clsx('px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap', filter === f.id ? 'bg-brand-green text-white' : 'bg-surface-700 text-slate-400 hover:text-white')}
            >
              {f.label}
            </button>
          ))}
        </div>
        <button className="btn-primary">
          <Plus size={15} /> New Job
        </button>
      </div>

      {/* Job Groups */}
      {Object.entries(byDate).sort().map(([date, dateJobs]) => (
        <div key={date}>
          <div className="flex items-center gap-3 mb-3">
            <h3 className="text-slate-400 text-sm font-semibold">{
              date === '2026-03-24' ? 'Today — ' + date : date
            }</h3>
            <span className="badge-yellow">{dateJobs.length} jobs</span>
            <span className="text-brand-green text-xs font-semibold">
              ${dateJobs.reduce((s, j) => s + j.estimatedValue, 0).toLocaleString()}
            </span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            {dateJobs.map(job => <JobCard key={job.id} job={job} />)}
          </div>
        </div>
      ))}

      {completedJobs.length > 0 && (filter === 'all' || filter === 'completed') && (
        <div>
          <div className="flex items-center gap-3 mb-3">
            <h3 className="text-slate-400 text-sm font-semibold">Completed</h3>
            <span className="badge-green">{completedJobs.length} jobs</span>
            <span className="text-brand-green text-xs font-semibold">
              ${completedJobs.reduce((s, j) => s + (j.finalValue ?? j.estimatedValue), 0).toLocaleString()} earned
            </span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            {completedJobs.map(job => <JobCard key={job.id} job={job} />)}
          </div>
        </div>
      )}
    </div>
  );
}

function SumCard({ icon: Icon, label, value, sub, color }: any) {
  const colors: Record<string, string> = { green: 'text-brand-green bg-green-500/10', blue: 'text-blue-400 bg-blue-500/10', yellow: 'text-yellow-400 bg-yellow-500/10' };
  const [iconColor, bg] = (colors[color] || 'text-slate-400 bg-surface-700').split(' ');
  return (
    <div className="card p-4 flex items-center gap-3">
      <div className={clsx('w-10 h-10 rounded-xl flex items-center justify-center shrink-0', bg)}>
        <Icon size={20} className={iconColor} />
      </div>
      <div>
        <div className={clsx('font-black text-xl', iconColor)}>{value}</div>
        <div className="text-white text-xs font-semibold">{label}</div>
        <div className="text-slate-500 text-xs">{sub}</div>
      </div>
    </div>
  );
}
