import {
  DollarSign, Briefcase, Target, Users, TrendingUp, Truck,
  ArrowUpRight, Clock, CheckCircle2, AlertCircle, Zap, Star,
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from 'recharts';
import {
  mockMetrics, revenueChartData, serviceBreakdownData,
  weeklyJobsData, mockActivity, mockJobs, mockLeads,
} from '../data/mockData';
import type { ActivityItem } from '../types';
import clsx from 'clsx';

function fmt(n: number) {
  if (n >= 1000) return `$${(n / 1000).toFixed(1)}k`;
  return `$${n.toLocaleString()}`;
}

const ACTIVITY_ICONS: Record<ActivityItem['type'], { icon: typeof CheckCircle2; color: string }> = {
  job_completed: { icon: CheckCircle2, color: 'text-brand-green' },
  job_started: { icon: Truck, color: 'text-blue-400' },
  lead_added: { icon: Target, color: 'text-orange-400' },
  quote_sent: { icon: Briefcase, color: 'text-purple-400' },
  quote_accepted: { icon: Star, color: 'text-yellow-400' },
  payment_received: { icon: DollarSign, color: 'text-brand-green' },
  crew_assigned: { icon: Users, color: 'text-slate-400' },
};

const STATUS_CONFIG = {
  in_progress: { label: 'In Progress', cls: 'badge-blue' },
  scheduled: { label: 'Scheduled', cls: 'badge-yellow' },
  completed: { label: 'Completed', cls: 'badge-green' },
  en_route: { label: 'En Route', cls: 'badge-purple' },
  cancelled: { label: 'Cancelled', cls: 'badge-red' },
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="card border border-surface-500 px-3 py-2 text-sm shadow-xl">
        <p className="text-slate-300 font-semibold mb-1">{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} style={{ color: p.color }} className="text-xs">
            {p.name}: <span className="font-bold">{typeof p.value === 'number' && p.name !== 'jobs' ? fmt(p.value) : p.value}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function Dashboard() {
  const m = mockMetrics;
  const todayJobs = mockJobs.filter(j => j.scheduledDate === '2026-03-24');
  const activeLeads = mockLeads.filter(l => !['won', 'lost'].includes(l.stage));

  return (
    <div className="space-y-6">
      {/* Alert banner */}
      <div className="flex items-center gap-3 p-4 bg-brand-orange/10 border border-brand-orange/30 rounded-xl">
        <Zap size={18} className="text-brand-orange shrink-0" />
        <div>
          <span className="text-brand-orange font-bold text-sm">Whale Alert: </span>
          <span className="text-slate-300 text-sm">Downtown LA Hotel Group — $22,000 quote ready to send. 3 properties, 180 rooms.</span>
        </div>
        <a href="/leads" className="ml-auto btn-orange text-xs py-1.5 whitespace-nowrap">View Lead</a>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          label="Today's Revenue"
          value={fmt(m.todayRevenue)}
          sub="+12% vs last Monday"
          positive
          icon={DollarSign}
          color="green"
        />
        <KpiCard
          label="Month Revenue"
          value={fmt(m.monthRevenue)}
          sub="+22% vs Feb"
          positive
          icon={TrendingUp}
          color="green"
        />
        <KpiCard
          label="Active + Scheduled"
          value={`${m.activeJobs + m.scheduledJobs} jobs`}
          sub={`${m.activeJobs} running now`}
          icon={Briefcase}
          color="blue"
        />
        <KpiCard
          label="Open Commercial Leads"
          value={`${m.openLeads} leads`}
          sub={`$${(activeLeads.reduce((s, l) => s + l.value, 0) / 1000).toFixed(0)}k pipeline`}
          icon={Target}
          color="orange"
        />
      </div>

      {/* Second KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          label="Avg Job Value"
          value={fmt(m.avgJobValue)}
          sub="Up $210 this month"
          positive
          icon={Star}
          color="yellow"
          small
        />
        <KpiCard
          label="Conversion Rate"
          value={`${m.conversionRate}%`}
          sub="Lead → Job close"
          positive
          icon={CheckCircle2}
          color="green"
          small
        />
        <KpiCard
          label="Crew Utilization"
          value={`${m.crewUtilization}%`}
          sub="3 of 5 active"
          icon={Truck}
          color="blue"
          small
        />
        <KpiCard
          label="Pending Quotes"
          value={`${m.pendingQuotes} quotes`}
          sub={`$${((3200 + 3900 + 20000) / 1000).toFixed(0)}k total value`}
          icon={AlertCircle}
          color="orange"
          small
        />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Revenue chart */}
        <div className="card p-5 xl:col-span-2">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="section-title">Revenue Trend</h3>
              <p className="text-slate-500 text-xs mt-0.5">Commercial vs Residential — last 6 months</p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-brand-green inline-block" />Commercial</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-blue-500 inline-block" />Residential</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={revenueChartData} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorComm" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22c55e" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorRes" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a2d4a" />
              <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v / 1000}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="commercial" name="Commercial" stroke="#22c55e" strokeWidth={2} fill="url(#colorComm)" />
              <Area type="monotone" dataKey="residential" name="Residential" stroke="#3b82f6" strokeWidth={2} fill="url(#colorRes)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Service breakdown */}
        <div className="card p-5">
          <h3 className="section-title mb-1">Service Mix</h3>
          <p className="text-slate-500 text-xs mb-4">By job type — this month</p>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={serviceBreakdownData} cx="50%" cy="50%" innerRadius={45} outerRadius={75} dataKey="value" paddingAngle={2}>
                {serviceBreakdownData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(v: any) => `${v}%`} contentStyle={{ background: '#111f35', border: '1px solid #1a2d4a', borderRadius: 8 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {serviceBreakdownData.slice(0, 4).map(s => (
              <div key={s.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: s.color }} />
                  <span className="text-slate-400">{s.name}</span>
                </div>
                <span className="text-slate-300 font-semibold">{s.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Today's jobs */}
        <div className="card p-5 xl:col-span-1">
          <div className="flex items-center justify-between mb-4">
            <h3 className="section-title">Today's Jobs</h3>
            <span className="badge-green">{todayJobs.length} scheduled</span>
          </div>
          <div className="space-y-3">
            {todayJobs.map(job => {
              const sc = STATUS_CONFIG[job.status];
              return (
                <div key={job.id} className="flex items-start gap-3 p-3 bg-surface-700 rounded-lg border border-surface-500">
                  <div className={clsx(
                    'w-2 h-2 rounded-full mt-1.5 shrink-0',
                    job.status === 'in_progress' ? 'bg-blue-400 animate-pulse' : 'bg-yellow-400'
                  )} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-white text-sm font-semibold truncate">{job.customerName}</span>
                      <span className={sc.cls}>{sc.label}</span>
                    </div>
                    <p className="text-slate-500 text-xs mt-0.5 truncate">{job.city} · {job.scheduledTime}</p>
                    <p className="text-brand-green text-xs font-semibold mt-0.5">${job.estimatedValue.toLocaleString()}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Hot leads */}
        <div className="card p-5 xl:col-span-1">
          <div className="flex items-center justify-between mb-4">
            <h3 className="section-title">Hot Commercial Leads</h3>
            <a href="/leads" className="text-brand-green text-xs font-semibold hover:underline flex items-center gap-1">
              View all <ArrowUpRight size={12} />
            </a>
          </div>
          <div className="space-y-3">
            {mockLeads
              .filter(l => l.type === 'commercial' && !['won', 'lost'].includes(l.stage))
              .sort((a, b) => b.value - a.value)
              .slice(0, 4)
              .map(lead => (
                <div key={lead.id} className="flex items-center justify-between p-3 bg-surface-700 rounded-lg border border-surface-500 hover:border-brand-green/30 transition-colors">
                  <div className="min-w-0">
                    <div className="text-white text-sm font-semibold truncate">{lead.company}</div>
                    <div className="text-slate-500 text-xs mt-0.5 truncate">{lead.contactName} · {lead.location}</div>
                    {lead.nextFollowUp && (
                      <div className="flex items-center gap-1 mt-1 text-orange-400 text-xs">
                        <Clock size={10} />
                        Follow up: {lead.nextFollowUp}
                      </div>
                    )}
                  </div>
                  <div className="text-right shrink-0 ml-3">
                    <div className="text-brand-green font-bold text-sm">{fmt(lead.value)}</div>
                    <div className={clsx('text-xs mt-0.5', {
                      'text-yellow-400': lead.stage === 'new',
                      'text-blue-400': lead.stage === 'contacted',
                      'text-purple-400': lead.stage === 'quote_sent',
                      'text-orange-400': lead.stage === 'negotiating',
                    })}>
                      {lead.stage.replace('_', ' ').replace(/\b\w/g, c => c.toUpperCase())}
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* Activity feed */}
        <div className="card p-5 xl:col-span-1">
          <h3 className="section-title mb-4">Live Activity Feed</h3>
          <div className="space-y-3">
            {mockActivity.slice(0, 7).map(item => {
              const cfg = ACTIVITY_ICONS[item.type];
              const Icon = cfg.icon;
              const time = new Date(item.timestamp).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
              return (
                <div key={item.id} className="flex items-start gap-3">
                  <div className={clsx('w-7 h-7 rounded-lg bg-surface-700 flex items-center justify-center shrink-0', cfg.color)}>
                    <Icon size={13} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-slate-300 text-xs leading-snug">{item.message}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-slate-600 text-xs">{time}</span>
                      {item.value && (
                        <span className="text-brand-green text-xs font-semibold">{fmt(item.value)}</span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Weekly bar chart */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="section-title">This Week — Jobs & Revenue</h3>
            <p className="text-slate-500 text-xs mt-0.5">Daily breakdown</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-black text-white">$52,000</div>
            <div className="text-brand-green text-xs font-semibold">+18% vs last week</div>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={160}>
          <BarChart data={weeklyJobsData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1a2d4a" vertical={false} />
            <XAxis dataKey="day" tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v / 1000}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="revenue" name="Revenue" fill="#22c55e" radius={[4, 4, 0, 0]} opacity={0.85} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function KpiCard({
  label, value, sub, icon: Icon, positive, color, small
}: {
  label: string; value: string; sub: string; icon: typeof DollarSign;
  positive?: boolean; color: 'green' | 'blue' | 'orange' | 'yellow'; small?: boolean;
}) {
  const colorMap = {
    green: { bg: 'bg-green-500/10', text: 'text-green-400', border: 'border-green-500/15' },
    blue: { bg: 'bg-blue-500/10', text: 'text-blue-400', border: 'border-blue-500/15' },
    orange: { bg: 'bg-orange-500/10', text: 'text-orange-400', border: 'border-orange-500/15' },
    yellow: { bg: 'bg-yellow-500/10', text: 'text-yellow-400', border: 'border-yellow-500/15' },
  };
  const c = colorMap[color];

  return (
    <div className={`stat-card border ${c.border} hover:border-opacity-40 transition-colors`}>
      <div className="flex items-start justify-between">
        <div className={`w-9 h-9 rounded-lg ${c.bg} flex items-center justify-center`}>
          <Icon size={18} className={c.text} />
        </div>
        {positive !== undefined && (
          <ArrowUpRight size={14} className={positive ? 'text-brand-green' : 'text-red-400'} />
        )}
      </div>
      <div>
        <div className={clsx('font-black text-white', small ? 'text-xl' : 'text-2xl')}>{value}</div>
        <div className="text-slate-500 text-xs mt-0.5">{label}</div>
      </div>
      <div className="text-xs text-slate-500">{sub}</div>
    </div>
  );
}
