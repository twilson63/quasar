import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Sparkline, StatusBadge } from '@/components/ui/metrics';
import { agents, fleetStats } from '@/lib/mock-data';
import Link from 'next/link';

export default function FleetPage() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Fleet Overview</h1>
          <p className="text-muted text-sm mt-1">Monitor all AI agents in your infrastructure</p>
        </div>
        <div className="flex items-center gap-2 text-muted">
          <div className="w-2 h-2 rounded-full bg-mint animate-pulse" />
          <span className="text-sm">All systems operational</span>
        </div>
      </div>

      {/* Fleet Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-card border border-border">
          <p className="text-xs text-muted uppercase tracking-wide">Total Agents</p>
          <p className="text-3xl font-bold text-foreground font-mono mt-1">
            {fleetStats.totalAgents}
          </p>
          <p className="text-xs text-mint mt-1">{fleetStats.activeAgents} active</p>
        </div>
        
        <div className="p-4 rounded-xl bg-card border border-border">
          <p className="text-xs text-muted uppercase tracking-wide">Throughput</p>
          <p className="text-3xl font-bold text-foreground font-mono mt-1">
            {(fleetStats.totalThroughput / 1000).toFixed(1)}k
          </p>
          <p className="text-xs text-muted mt-1">tokens/sec</p>
        </div>
        
        <div className="p-4 rounded-xl bg-card border border-border">
          <p className="text-xs text-muted uppercase tracking-wide">Avg Latency</p>
          <p className="text-3xl font-bold text-foreground font-mono mt-1">
            {fleetStats.avgLatency}
          </p>
          <p className="text-xs text-muted mt-1">ms P50</p>
        </div>
        
        <div className="p-4 rounded-xl bg-card border border-border">
          <p className="text-xs text-muted uppercase tracking-wide">Daily Cost</p>
          <p className="text-3xl font-bold text-foreground font-mono mt-1">
            ${fleetStats.dailyCost.toFixed(2)}
          </p>
          <p className="text-xs text-violet-light mt-1">${fleetStats.monthlyProjected.toFixed(0)}/mo projected</p>
        </div>
      </div>

      {/* Agent Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {agents.map((agent) => (
          <Link key={agent.id} href={`/observe/${agent.id}`}>
            <Card className="hover:border-violet-500/50 transition-colors cursor-pointer">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base font-mono">{agent.name}</CardTitle>
                  <StatusBadge status={agent.status} />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted mb-3">{agent.model}</p>
                
                {/* Metrics */}
                <div className="grid grid-cols-3 gap-2 mb-3">
                  <div>
                    <p className="text-xs text-muted">Throughput</p>
                    <p className="text-sm font-mono font-medium">
                      {(agent.throughput / 1000).toFixed(1)}k
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted">Latency</p>
                    <p className="text-sm font-mono font-medium">{agent.latency}ms</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted">Cost</p>
                    <p className="text-sm font-mono font-medium">${agent.cost.toFixed(2)}</p>
                  </div>
                </div>

                {/* Sparkline */}
                <div className="flex items-center gap-2">
                  <Sparkline data={agent.sparkline} width={100} height={20} />
                  <span className="text-xs text-muted">24h</span>
                </div>

                {/* Last Task */}
                <div className="mt-3 pt-3 border-t border-border">
                  <p className="text-xs text-muted">Last task:</p>
                  <p className="text-xs text-foreground truncate">{agent.lastTask}</p>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}