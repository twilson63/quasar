'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { 
  LayoutGrid, 
  MonitorPlay, 
  ListTodo, 
  DollarSign, 
  AlertTriangle 
} from 'lucide-react';

const navItems = [
  { href: '/', label: 'FLEET', icon: LayoutGrid },
  { href: '/observe', label: 'OBSERVE', icon: MonitorPlay },
  { href: '/tasks', label: 'TASKS', icon: ListTodo },
  { href: '/budget', label: 'BUDGET', icon: DollarSign },
  { href: '/alerts', label: 'ALERTS', icon: AlertTriangle },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="flex flex-col h-full w-56 bg-surface-800 border-r border-border">
      {/* Logo */}
      <div className="px-4 py-6">
        <h1 className="text-xl font-bold text-violet-light tracking-tight">QUASAR</h1>
        <p className="text-xs text-muted mt-1">AI Agent Fleet Observatory</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || 
              (item.href !== '/' && pathname.startsWith(item.href));
            
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-violet-500/20 text-violet-light border-l-2 border-violet-500'
                      : 'text-muted hover:bg-surface-700 hover:text-foreground'
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Status */}
      <div className="px-4 py-4 border-t border-border">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-mint animate-pulse" />
          <span className="text-xs text-muted">Fleet Online</span>
        </div>
      </div>
    </div>
  );
}