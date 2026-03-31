'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { alerts, type Alert } from '@/lib/mock-data';

type AlertType = 'all' | 'critical' | 'warning' | 'info' | 'resolved';

export default function AlertsPage() {
  const [filter, setFilter] = useState<AlertType>('all');

  const filteredAlerts = alerts.filter(alert => 
    filter === 'all' || alert.type === filter
  );

  const alertCounts = {
    all: alerts.length,
    critical: alerts.filter(a => a.type === 'critical').length,
    warning: alerts.filter(a => a.type === 'warning').length,
    info: alerts.filter(a => a.type === 'info').length,
    resolved: alerts.filter(a => a.type === 'resolved').length,
  };

  const formatTime = (date: Date): string => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Alerts</h1>
          <p className="text-muted text-sm mt-1">Monitor anomalies and system events</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {(['all', 'critical', 'warning', 'info', 'resolved'] as AlertType[]).map(type => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              filter === type 
                ? 'bg-violet-500 text-white' 
                : 'bg-surface-800 text-muted hover:bg-surface-700'
            }`}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
            <span className="ml-2 opacity-60">{alertCounts[type]}</span>
          </button>
        ))}
      </div>

      {/* Alert Cards */}
      <div className="space-y-4">
        {filteredAlerts.map(alert => (
          <AlertCard key={alert.id} alert={alert} formatTime={formatTime} />
        ))}

        {filteredAlerts.length === 0 && (
          <Card className="p-8 text-center">
            <p className="text-muted">No alerts match the current filter</p>
          </Card>
        )}
      </div>
    </div>
  );
}

interface AlertCardProps {
  alert: Alert;
  formatTime: (d: Date) => string;
}

function AlertCard({ alert, formatTime }: AlertCardProps) {
  const typeConfig = {
    critical: {
      bg: 'bg-red/10',
      border: 'border-red/30',
      icon: '🔴',
      label: 'Critical',
    },
    warning: {
      bg: 'bg-amber/10',
      border: 'border-amber/30',
      icon: '🟡',
      label: 'Warning',
    },
    info: {
      bg: 'bg-violet-500/10',
      border: 'border-violet-500/30',
      icon: '🔵',
      label: 'Info',
    },
    resolved: {
      bg: 'bg-mint/10',
      border: 'border-mint/30',
      icon: '✅',
      label: 'Resolved',
    },
  };

  const config = typeConfig[alert.type];

  return (
    <Card className={`border ${config.border} ${config.bg}`}>
      <CardContent className="pt-4">
        <div className="flex items-start gap-4">
          <span className="text-2xl" role="img" aria-label={config.label}>
            {config.icon}
          </span>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-1">
              <h3 className="font-medium text-foreground">{alert.title}</h3>
              <span className={`text-xs px-2 py-0.5 rounded-full ${config.border} border`}>
                {config.label}
              </span>
            </div>
            
            <p className="text-sm text-muted mb-2">{alert.message}</p>
            
            <div className="flex items-center gap-4 text-xs text-muted">
              <span>Agent: <span className="text-foreground font-mono">{alert.agentName}</span></span>
              <span>•</span>
              <span>{formatTime(alert.timestamp)}</span>
            </div>
          </div>

          {alert.cta && (
            <button className="px-3 py-1.5 bg-violet-500/20 border border-violet-500/30 rounded-lg text-sm text-violet-light hover:bg-violet-500/30 transition-colors">
              {alert.cta}
            </button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}