import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Target, Briefcase, Users, FileText,
  BarChart3, Truck, Settings, Phone, TrendingUp, Menu, X,
} from 'lucide-react';
import { useState } from 'react';
import clsx from 'clsx';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard', exact: true },
  { to: '/leads', icon: Target, label: 'Commercial Leads' },
  { to: '/jobs', icon: Briefcase, label: 'Jobs & Schedule' },
  { to: '/quotes', icon: FileText, label: 'Quote Builder' },
  { to: '/customers', icon: Users, label: 'Customers' },
  { to: '/analytics', icon: BarChart3, label: 'Analytics' },
  { to: '/dispatch', icon: Truck, label: 'Dispatch' },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export default function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const location = useLocation();

  return (
    <aside
      className={clsx(
        'flex flex-col bg-surface-800 border-r border-surface-600 transition-all duration-300 h-full z-30 shrink-0',
        collapsed ? 'w-16' : 'w-60'
      )}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-surface-600">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-green to-brand-green-dark flex items-center justify-center shrink-0 shadow-glow-green">
          <span className="text-white font-black text-sm">J</span>
        </div>
        {!collapsed && (
          <div className="overflow-hidden">
            <div className="text-white font-black text-sm leading-tight whitespace-nowrap">THE JUNKIEZ</div>
            <div className="text-brand-green text-xs font-semibold whitespace-nowrap">Ops Center</div>
          </div>
        )}
        <button
          onClick={onToggle}
          className="ml-auto text-slate-500 hover:text-slate-300 transition-colors shrink-0"
          aria-label="Toggle sidebar"
        >
          {collapsed ? <Menu size={16} /> : <X size={16} />}
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
        {navItems.map(({ to, icon: Icon, label, exact }) => {
          const isActive = exact ? location.pathname === to : location.pathname.startsWith(to);
          return (
            <NavLink
              key={to}
              to={to}
              className={clsx(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-150 group',
                isActive
                  ? 'bg-brand-green/15 text-brand-green-light border border-brand-green/25'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-surface-700'
              )}
              title={collapsed ? label : undefined}
            >
              <Icon size={18} className={clsx('shrink-0', isActive ? 'text-brand-green-light' : 'text-slate-500 group-hover:text-slate-300')} />
              {!collapsed && (
                <span className="text-sm font-medium whitespace-nowrap">{label}</span>
              )}
              {!collapsed && isActive && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-brand-green" />
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="px-2 py-4 border-t border-surface-600 space-y-1">
        <NavLink
          to="/settings"
          className={clsx(
            'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-150',
            'text-slate-400 hover:text-slate-200 hover:bg-surface-700'
          )}
          title={collapsed ? 'Settings' : undefined}
        >
          <Settings size={18} className="shrink-0 text-slate-500" />
          {!collapsed && <span className="text-sm font-medium">Settings</span>}
        </NavLink>

        {!collapsed && (
          <div className="mx-1 mt-3 p-3 bg-brand-green/10 border border-brand-green/20 rounded-lg">
            <div className="flex items-center gap-2 text-brand-green-light mb-1">
              <Phone size={13} />
              <span className="text-xs font-bold">Hotline</span>
            </div>
            <div className="text-white text-sm font-semibold">(323) 547-5879</div>
            <div className="text-slate-500 text-xs mt-0.5">LA · OC · San Diego</div>
          </div>
        )}
      </div>
    </aside>
  );
}
