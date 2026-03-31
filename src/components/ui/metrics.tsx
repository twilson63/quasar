import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

interface MetricCardProps {
  label: string;
  value: string | number;
  unit?: string;
  trend?: 'up' | 'down' | 'stable';
  status?: 'active' | 'warning' | 'error' | 'idle';
  className?: string;
}

export function MetricCard({ label, value, unit, trend, status, className }: MetricCardProps) {
  return (
    <div className={cn('p-4 rounded-xl bg-card border border-border', className)}>
      <p className="text-xs text-muted uppercase tracking-wide mb-1">{label}</p>
      <div className="flex items-baseline gap-1">
        <span className="text-2xl font-bold text-foreground font-mono">{value}</span>
        {unit && <span className="text-sm text-muted">{unit}</span>}
      </div>
      {trend && (
        <div className={cn(
          'text-xs mt-1',
          trend === 'up' && 'text-mint',
          trend === 'down' && 'text-red',
          trend === 'stable' && 'text-muted'
        )}>
          {trend === 'up' && '↑ increasing'}
          {trend === 'down' && '↓ decreasing'}
          {trend === 'stable' && '→ stable'}
        </div>
      )}
      {status && (
        <div className="mt-2">
          <StatusBadge status={status} />
        </div>
      )}
    </div>
  );
}

interface StatusBadgeProps {
  status: 'active' | 'warning' | 'error' | 'idle';
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const statusConfig = {
    active: { label: 'Active', className: 'status-active' },
    warning: { label: 'Warning', className: 'status-warning' },
    error: { label: 'Error', className: 'status-error' },
    idle: { label: 'Idle', className: 'status-idle' },
  };

  const config = statusConfig[status];

  return (
    <span className={cn('px-2 py-0.5 text-xs font-medium rounded-full', config.className, className)}>
      {config.label}
    </span>
  );
}

interface SparklineProps {
  data: number[];
  width?: number;
  height?: number;
  className?: string;
}

export function Sparkline({ data, width = 80, height = 24, className }: SparklineProps) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  
  const points = data.map((v, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - ((v - min) / range) * height;
    return `${x},${y}`;
  }).join(' ');

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className={cn('inline-block', className)}>
      <polyline
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
        className="text-violet-500"
      />
    </svg>
  );
}