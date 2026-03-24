import {
  AreaChart, Area, BarChart, Bar, LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell,
  RadialBarChart, RadialBar, Legend,
} from 'recharts';
import {
  TrendingUp, DollarSign, Briefcase, Target, ArrowUpRight,
  ArrowDownRight, Users, Truck, Star, Building2,
} from 'lucide-react';
import clsx from 'clsx';
import {
  revenueChartData, leadFunnelData, serviceBreakdownData, weeklyJobsData,
} from '../data/mockData';

const monthlyGoalData = [
  { name: 'Revenue', value: 79, fill: '#22c55e' },
  { name: 'Jobs', value: 65, fill: '#3b82f6' },
  { name: 'Leads', value: 88, fill: '#f97316' },
];

const growthKPIs = [
  { label: 'Revenue MoM', value: '+22%', sub: '$47.8k this month', positive: true },
  { label: 'Commercial Mix', value: '78%', sub: 'Of total revenue', positive: true },
  { label: 'Avg Job Value', value: '$1,991', sub: 'Up $210 from Feb', positive: true },
  { label: 'Lead Conversion', value: '68%', sub: 'Lead to job close', positive: true },
  { label: 'Repeat Clients', value: '42%', sub: 'Of this month jobs', positive: true },
  { label: 'Crew Utilization', value: '72%', sub: '3.6 of 5 FTE daily', positive: false },
];

const acquisitionData = [
  { source: 'Referral', leads: 12, revenue: 48000, color: '#22c55e' },
  { source: 'Google', leads: 9, revenue: 28000, color: '#3b82f6' },
  { source: 'Yelp', leads: 5, revenue: 14000, color: '#f97316' },
  { source: 'Website', leads: 7, revenue: 22000, color: '#a855f7' },
  { source: 'Cold Outreach', leads: 3, revenue: 18000, color: '#eab308' },
  { source: 'Repeat', leads: 8, revenue: 35000, color: '#06b6d4' },
];

const projectionData = [
  { month: 'Apr', conservative: 52000, target: 58000, stretch: 65000 },
  { month: 'May', conservative: 57000, target: 64000, stretch: 72000 },
  { month: 'Jun', conservative: 61000, target: 70000, stretch: 81000 },
  { month: 'Jul', conservative: 65000, target: 76000, stretch: 88000 },
  { month: 'Aug', conservative: 70000, target: 83000, stretch: 96000 },
  { month: 'Sep', conservative: 75000, target: 90000, stretch: 105000 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="card border border-surface-500 px-3 py-2 text-sm shadow-xl">
      <p className="text-slate-300 font-semibold mb-1">{label}</p>
      {payload.map((p: any) => (
        <p key={p.name} style={{ color: p.color }} className="text-xs">
          {p.name}: <span className="font-bold">{typeof p.value === 'number' ? `$${p.value.toLocaleString()}` : p.value}</span>
        </p>
      ))}
    </div>
  );
};

export default function Analytics() {
  return (
    <div className="space-y-5">
      {/* Growth KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {growthKPIs.map(kpi => (
          <div key={kpi.label} className="card p-4">
            <div className={clsx('text-xl font-black', kpi.positive ? 'text-brand-green' : 'text-yellow-400')}>
              {kpi.value}
            </div>
            <div className="text-white text-xs font-semibold mt-0.5">{kpi.label}</div>
            <div className="text-slate-500 text-xs mt-0.5">{kpi.sub}</div>
            <div className={clsx('flex items-center gap-0.5 text-xs mt-1', kpi.positive ? 'text-brand-green' : 'text-yellow-400')}>
              {kpi.positive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
              <span>{kpi.positive ? 'Trending up' : 'Needs attention'}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Revenue + Funnel */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="card p-5 xl:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="section-title">Revenue Growth (6 months)</h3>
              <p className="text-slate-500 text-xs mt-0.5">Commercial-first scaling trajectory</p>
            </div>
            <div className="text-right">
              <div className="text-white font-black text-xl">$208k</div>
              <div className="text-brand-green text-xs">6-month total</div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={revenueChartData}>
              <defs>
                <linearGradient id="agComm" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22c55e" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="agRes" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a2d4a" />
              <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v / 1000}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="commercial" name="Commercial" stroke="#22c55e" strokeWidth={2.5} fill="url(#agComm)" />
              <Area type="monotone" dataKey="residential" name="Residential" stroke="#3b82f6" strokeWidth={2} fill="url(#agRes)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Lead funnel */}
        <div className="card p-5">
          <h3 className="section-title mb-1">Lead Funnel</h3>
          <p className="text-slate-500 text-xs mb-4">Commercial pipeline conversion</p>
          <div className="space-y-2">
            {leadFunnelData.map((stage, i) => {
              const pct = Math.round(stage.count / leadFunnelData[0].count * 100);
              const colors = ['#f97316', '#3b82f6', '#a855f7', '#eab308', '#22c55e'];
              return (
                <div key={stage.stage}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-400">{stage.stage}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-slate-500">{stage.count}</span>
                      <span className="font-semibold" style={{ color: colors[i] }}>${(stage.value / 1000).toFixed(0)}k</span>
                    </div>
                  </div>
                  <div className="h-2 bg-surface-700 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${pct}%`, backgroundColor: colors[i] }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-4 p-3 bg-brand-green/10 border border-brand-green/20 rounded-lg">
            <div className="text-brand-green font-bold text-sm">68% Win Rate</div>
            <div className="text-slate-400 text-xs mt-0.5">Well above 50% industry avg</div>
          </div>
        </div>
      </div>

      {/* Service mix + Acquisition */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Service mix bar */}
        <div className="card p-5">
          <h3 className="section-title mb-1">Revenue by Service Type</h3>
          <p className="text-slate-500 text-xs mb-4">This month — commercial breakdown</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={serviceBreakdownData} layout="vertical" margin={{ left: 10, right: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a2d4a" horizontal={false} />
              <XAxis type="number" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} />
              <YAxis type="category" dataKey="name" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} width={130} />
              <Tooltip formatter={(v: any) => `${v}%`} contentStyle={{ background: '#111f35', border: '1px solid #1a2d4a', borderRadius: 8, fontSize: 12 }} />
              <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                {serviceBreakdownData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Lead acquisition */}
        <div className="card p-5">
          <h3 className="section-title mb-1">Lead Acquisition Sources</h3>
          <p className="text-slate-500 text-xs mb-4">Leads & revenue by channel</p>
          <div className="space-y-2">
            {acquisitionData.sort((a, b) => b.revenue - a.revenue).map(src => (
              <div key={src.source} className="flex items-center gap-3">
                <span className="text-slate-400 text-xs w-24 shrink-0">{src.source}</span>
                <div className="flex-1 h-2 bg-surface-700 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${src.revenue / 48000 * 100}%`, backgroundColor: src.color }}
                  />
                </div>
                <div className="text-right shrink-0 w-20">
                  <span className="text-white text-xs font-semibold">${(src.revenue / 1000).toFixed(0)}k</span>
                  <span className="text-slate-600 text-xs"> · {src.leads}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 p-3 bg-surface-700 rounded-lg">
            <p className="text-slate-400 text-xs leading-relaxed">
              <strong className="text-white">Insight:</strong> Referrals generate the highest-value leads.
              Invest in a referral incentive program to accelerate growth.
            </p>
          </div>
        </div>
      </div>

      {/* Revenue Projection */}
      <div className="card p-5">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="section-title">6-Month Revenue Projection</h3>
            <p className="text-slate-500 text-xs mt-0.5">Conservative · Target · Stretch scenarios</p>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1.5"><span className="w-3 h-1 rounded bg-slate-500 inline-block" />Conservative</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-1 rounded bg-brand-green inline-block" />Target</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-1 rounded bg-brand-orange inline-block" />Stretch</span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={projectionData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1a2d4a" />
            <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v / 1000}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Line type="monotone" dataKey="conservative" name="Conservative" stroke="#64748b" strokeWidth={2} strokeDasharray="4 4" dot={false} />
            <Line type="monotone" dataKey="target" name="Target" stroke="#22c55e" strokeWidth={2.5} dot={{ fill: '#22c55e', r: 4 }} />
            <Line type="monotone" dataKey="stretch" name="Stretch" stroke="#f97316" strokeWidth={2} strokeDasharray="6 2" dot={false} />
          </LineChart>
        </ResponsiveContainer>
        <div className="grid grid-cols-3 gap-3 mt-4">
          <div className="p-3 bg-surface-700 rounded-lg text-center">
            <div className="text-slate-400 font-bold text-lg">$380k</div>
            <div className="text-slate-500 text-xs">Conservative</div>
            <div className="text-slate-600 text-xs">Maintain current pace</div>
          </div>
          <div className="p-3 bg-brand-green/10 border border-brand-green/20 rounded-lg text-center">
            <div className="text-brand-green font-bold text-lg">$481k</div>
            <div className="text-slate-400 text-xs">Target</div>
            <div className="text-slate-500 text-xs">+2 commercial accts/mo</div>
          </div>
          <div className="p-3 bg-orange-500/10 border border-orange-500/20 rounded-lg text-center">
            <div className="text-orange-400 font-bold text-lg">$607k</div>
            <div className="text-slate-400 text-xs">Stretch</div>
            <div className="text-slate-500 text-xs">Land 2-3 whale accounts</div>
          </div>
        </div>
      </div>

      {/* Scale playbook */}
      <div className="card p-5 border-brand-green/20">
        <div className="flex items-center gap-3 mb-4">
          <TrendingUp size={20} className="text-brand-green" />
          <h3 className="section-title">Commercial Scale Playbook</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {[
            {
              title: 'Target Property Managers',
              desc: 'Pitch recurring monthly contracts to PM companies managing 10+ properties. One account = consistent $2k-8k/month.',
              roi: '$24k-96k/yr per account',
              color: 'green',
            },
            {
              title: 'Partner with Construction Companies',
              desc: 'Become the preferred debris removal partner for 3-5 local GCs. Ongoing project flow with no marketing cost.',
              roi: '$4k-12k per GC monthly',
              color: 'blue',
            },
            {
              title: 'HOA Service Agreements',
              desc: 'Quarterly HOA contracts are low-competition and sticky. 1 agreement = 4 guaranteed jobs per year.',
              roi: '$5k-20k/yr per HOA',
              color: 'purple',
            },
            {
              title: 'Storage Facility Partnerships',
              desc: 'Exclusive preferred vendor agreements with self-storage facilities for abandoned unit cleanouts.',
              roi: '$800-2k per facility monthly',
              color: 'yellow',
            },
            {
              title: 'Hotel & Hospitality',
              desc: 'Hotel renovations are massive one-time jobs. One hotel = $15k-50k. Target boutique hotel groups directly.',
              roi: '$15k-50k per project',
              color: 'orange',
            },
            {
              title: 'Corporate Office Relocations',
              desc: 'Partner with commercial moving companies and office furniture dealers for referral flow.',
              roi: '$2k-15k per office',
              color: 'green',
            },
          ].map(item => (
            <div key={item.title} className={clsx(
              'p-4 rounded-xl border',
              item.color === 'green' ? 'bg-green-500/8 border-green-500/20' :
              item.color === 'blue' ? 'bg-blue-500/8 border-blue-500/20' :
              item.color === 'purple' ? 'bg-purple-500/8 border-purple-500/20' :
              item.color === 'yellow' ? 'bg-yellow-500/8 border-yellow-500/20' :
              'bg-orange-500/8 border-orange-500/20'
            )}>
              <h4 className="text-white font-bold text-sm">{item.title}</h4>
              <p className="text-slate-400 text-xs mt-1.5 leading-relaxed">{item.desc}</p>
              <div className={clsx(
                'text-xs font-bold mt-2',
                item.color === 'green' ? 'text-brand-green' :
                item.color === 'blue' ? 'text-blue-400' :
                item.color === 'purple' ? 'text-purple-400' :
                item.color === 'yellow' ? 'text-yellow-400' : 'text-orange-400'
              )}>
                {item.roi}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
