import { Bell, Search, Plus, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';

const ROUTE_TITLES: Record<string, { title: string; subtitle: string }> = {
  '/': { title: 'Operations Dashboard', subtitle: 'Real-time overview — The Junkiez' },
  '/leads': { title: 'Commercial Pipeline', subtitle: 'Track and convert commercial leads' },
  '/jobs': { title: 'Jobs & Schedule', subtitle: 'Manage all active and upcoming jobs' },
  '/quotes': { title: 'Quote Builder', subtitle: 'Generate and send professional quotes' },
  '/customers': { title: 'Customers & Accounts', subtitle: 'CRM for residential and commercial' },
  '/analytics': { title: 'Analytics & Growth', subtitle: 'Revenue trends and performance' },
  '/dispatch': { title: 'Crew & Dispatch', subtitle: 'Team availability and vehicle management' },
  '/settings': { title: 'Settings', subtitle: 'Configure your operations center' },
};

const NOTIFICATIONS = [
  { id: 1, text: 'New whale lead: Downtown LA Hotel Group ($22k)', time: '1h ago', unread: true },
  { id: 2, text: 'Quote QT-2026-0044 is ready to send', time: '2h ago', unread: true },
  { id: 3, text: 'Job JK-2026-0089 is currently in progress', time: '3h ago', unread: false },
];

export default function Header() {
  const location = useLocation();
  const info = ROUTE_TITLES[location.pathname] ?? { title: 'Junkiez Ops', subtitle: '' };
  const [showNotif, setShowNotif] = useState(false);
  const unreadCount = NOTIFICATIONS.filter(n => n.unread).length;

  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-surface-600 bg-surface-800/50 backdrop-blur-sm sticky top-0 z-20">
      {/* Left: title */}
      <div>
        <h1 className="text-white font-bold text-xl leading-tight">{info.title}</h1>
        <p className="text-slate-500 text-xs mt-0.5">{info.subtitle}</p>
      </div>

      {/* Right: actions */}
      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="relative hidden sm:block">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Search jobs, leads..."
            className="bg-surface-700 border border-surface-500 rounded-lg pl-8 pr-4 py-2 text-sm text-slate-300 placeholder-slate-600 focus:outline-none focus:border-brand-green/50 w-52"
          />
        </div>

        {/* New Job quick action */}
        <Link to="/jobs" className="btn-primary text-sm py-1.5 hidden md:flex">
          <Plus size={15} />
          New Job
        </Link>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotif(!showNotif)}
            className="relative p-2 rounded-lg bg-surface-700 border border-surface-500 hover:border-slate-500 text-slate-400 hover:text-slate-200 transition-colors"
          >
            <Bell size={16} />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-brand-orange rounded-full text-white text-xs flex items-center justify-center font-bold">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotif && (
            <div className="absolute right-0 top-10 w-80 card border border-surface-500 shadow-xl z-50">
              <div className="px-4 py-3 border-b border-surface-600 flex items-center justify-between">
                <span className="text-white font-semibold text-sm">Notifications</span>
                <span className="badge-orange">{unreadCount} new</span>
              </div>
              {NOTIFICATIONS.map(n => (
                <div
                  key={n.id}
                  className={`px-4 py-3 border-b border-surface-600 last:border-0 ${n.unread ? 'bg-brand-green/5' : ''}`}
                >
                  <p className="text-sm text-slate-200 leading-snug">{n.text}</p>
                  <p className="text-xs text-slate-500 mt-1">{n.time}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* User avatar */}
        <div className="flex items-center gap-2 cursor-pointer group">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-green to-brand-green-dark flex items-center justify-center">
            <span className="text-white text-xs font-bold">TJ</span>
          </div>
          <ChevronDown size={14} className="text-slate-500 group-hover:text-slate-300" />
        </div>
      </div>
    </header>
  );
}
