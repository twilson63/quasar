import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { StatusBadge } from '@/components/ui/metrics';
import { agents } from '@/lib/mock-data';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

interface PageProps {
  params: Promise<{ agentId: string }>;
}

export default async function ObservePage({ params }: PageProps) {
  const { agentId } = await params;
  const agent = agents.find(a => a.id === agentId || a.name.toLowerCase() === agentId.toLowerCase());
  
  if (!agent) {
    notFound();
  }

  // Generate histogram data for throughput
  const histogramData = agent.sparkline.map((v, i) => ({
    hour: i,
    value: v,
    tokens: Math.round(v * agent.throughput / 50),
  }));

  const maxTokens = Math.max(...histogramData.map(d => d.tokens));

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/" className="p-2 rounded-lg hover:bg-surface-700 transition-colors">
          <ArrowLeft className="w-5 h-5 text-muted" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold font-mono">{agent.name}</h1>
          <p className="text-muted text-sm mt-1">{agent.model}</p>
        </div>
        <div className="ml-auto">
          <StatusBadge status={agent.status} />
        </div>
      </div>

      {/* Agent Selector Dropdown (placeholder for interactivity) */}
      <div className="flex items-center gap-2">
        <label className="text-sm text-muted">Agent:</label>
        <select 
          defaultValue={agent.id}
          className="bg-surface-800 border border-border rounded-lg px-3 py-1.5 text-sm text-foreground focus:border-violet-500 focus:outline-none"
        >
          {agents.map(a => (
            <option key={a.id} value={a.id}>{a.name}</option>
          ))}
        </select>
      </div>

      {/* Throughput Histogram */}
      <Card>
        <CardHeader>
          <CardTitle>Throughput (24h)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-48 flex items-end gap-0.5">
            {histogramData.map((d, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div 
                  className="w-full bg-violet-500/80 rounded-t transition-colors hover:bg-violet-400"
                  style={{ height: `${(d.tokens / maxTokens) * 100}%`, minHeight: '2px' }}
                  title={`${d.tokens.toLocaleString()} tokens`}
                />
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-xs text-muted">
            <span>00:00</span>
            <span>06:00</span>
            <span>12:00</span>
            <span>18:00</span>
            <span>24h</span>
          </div>
        </CardContent>
      </Card>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-4">
            <p className="text-xs text-muted uppercase">Throughput</p>
            <p className="text-2xl font-mono font-bold mt-1">
              {(agent.throughput / 1000).toFixed(1)}k
            </p>
            <p className="text-xs text-muted">tokens/sec</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-4">
            <p className="text-xs text-muted uppercase">Latency</p>
            <p className="text-2xl font-mono font-bold mt-1">{agent.latency}</p>
            <p className="text-xs text-muted">ms P50</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-4">
            <p className="text-xs text-muted uppercase">Tokens Today</p>
            <p className="text-2xl font-mono font-bold mt-1">
              {((agent.throughput * 86400) / 1000000).toFixed(1)}M
            </p>
            <p className="text-xs text-muted">processed</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-4">
            <p className="text-xs text-muted uppercase">Daily Cost</p>
            <p className="text-2xl font-mono font-bold mt-1">${agent.cost.toFixed(2)}</p>
            <p className="text-xs text-muted">estimated</p>
          </CardContent>
        </Card>
      </div>

      {/* Model Info & Latest Task */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Model Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-muted">Model ID</span>
                <span className="font-mono">{agent.model}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Context Window</span>
                <span className="font-mono">200K tokens</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Capabilities</span>
                <span className="text-sm">vision, tools, code</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Provider</span>
                <span className="text-sm">Anthropic</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Latest Task</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div>
                <p className="text-muted text-xs">Task Name</p>
                <p className="font-medium">{agent.lastTask}</p>
              </div>
              <div className="flex justify-between">
                <div>
                  <p className="text-muted text-xs">Status</p>
                  <StatusBadge status={agent.status} />
                </div>
                <div>
                  <p className="text-muted text-xs">Duration</p>
                  <p className="font-mono text-sm">--</p>
                </div>
                <div>
                  <p className="text-muted text-xs">Tokens</p>
                  <p className="font-mono text-sm">--</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}