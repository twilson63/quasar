// QUASAR Mock Data - AI Agent Fleet Observatory

export type AgentStatus = 'active' | 'warning' | 'error' | 'idle';

export interface Agent {
  id: string;
  name: string;
  model: string;
  status: AgentStatus;
  throughput: number; // tokens/sec
  latency: number; // P50 in ms
  cost: number; // daily cost in $
  sparkline: number[]; // 24 data points
  lastTask: string;
}

export interface Task {
  id: string;
  agentId: string;
  agentName: string;
  name: string;
  status: 'running' | 'completed' | 'failed' | 'queued';
  duration: number; // in seconds
  tokens: number;
  startedAt: Date;
}

export interface Alert {
  id: string;
  type: 'critical' | 'warning' | 'info' | 'resolved';
  title: string;
  agentId: string;
  agentName: string;
  message: string;
  timestamp: Date;
  cta?: string;
}

export interface DailySpend {
  date: string;
  tokens: number;
  cost: number;
}

// Generate sparkline data
const generateSparkline = (trend: 'up' | 'down' | 'stable' | 'volatile'): number[] => {
  const base = 50 + Math.random() * 30;
  const points: number[] = [];
  
  for (let i = 0; i < 24; i++) {
    let delta: number;
    switch (trend) {
      case 'up':
        delta = Math.random() * 8 + (i > 12 ? 2 : -1);
        break;
      case 'down':
        delta = Math.random() * 8 - (i > 12 ? 2 : 1);
        break;
      case 'volatile':
        delta = (Math.random() - 0.5) * 20;
        break;
      default:
        delta = (Math.random() - 0.5) * 6;
    }
    points.push(Math.max(10, Math.min(100, base + delta)));
  }
  
  return points;
};

// Agent mock data
export const agents: Agent[] = [
  {
    id: 'fig-001',
    name: 'FIG-001',
    model: 'claude-sonnet-4',
    status: 'active',
    throughput: 12450,
    latency: 127,
    cost: 3.42,
    sparkline: generateSparkline('up'),
    lastTask: 'Refactoring auth module',
  },
  {
    id: 'fig-002',
    name: 'FIG-002',
    model: 'claude-sonnet-4',
    status: 'active',
    throughput: 8920,
    latency: 98,
    cost: 2.18,
    sparkline: generateSparkline('stable'),
    lastTask: 'Writing unit tests',
  },
  {
    id: 'fig-003',
    name: 'FIG-003',
    model: 'claude-opus-4',
    status: 'warning',
    throughput: 5600,
    latency: 245,
    cost: 4.87,
    sparkline: generateSparkline('volatile'),
    lastTask: 'Complex refactoring',
  },
  {
    id: 'fig-004',
    name: 'FIG-004',
    model: 'claude-sonnet-4',
    status: 'active',
    throughput: 15200,
    latency: 89,
    cost: 1.95,
    sparkline: generateSparkline('up'),
    lastTask: 'Documentation update',
  },
  {
    id: 'fig-005',
    name: 'FIG-005',
    model: 'claude-haiku-3.5',
    status: 'idle',
    throughput: 0,
    latency: 0,
    cost: 0.12,
    sparkline: generateSparkline('down'),
    lastTask: 'Waiting for task',
  },
  {
    id: 'gpt-001',
    name: 'GPT-001',
    model: 'gpt-4o',
    status: 'error',
    throughput: 1200,
    latency: 320,
    cost: 0.89,
    sparkline: generateSparkline('down'),
    lastTask: 'API rate limit exceeded',
  },
  {
    id: 'claude-001',
    name: 'CLAUDE-001',
    model: 'claude-sonnet-4',
    status: 'active',
    throughput: 9800,
    latency: 156,
    cost: 2.75,
    sparkline: generateSparkline('stable'),
    lastTask: 'Code review',
  },
];

// Task mock data
export const tasks: Task[] = [
  {
    id: 'task-001',
    agentId: 'fig-001',
    agentName: 'FIG-001',
    name: 'Refactoring auth module',
    status: 'completed',
    duration: 342,
    tokens: 156000,
    startedAt: new Date(Date.now() - 3600000),
  },
  {
    id: 'task-002',
    agentId: 'fig-001',
    agentName: 'FIG-001',
    name: 'Writing unit tests for API',
    status: 'running',
    duration: 89,
    tokens: 45000,
    startedAt: new Date(Date.now() - 1800000),
  },
  {
    id: 'task-003',
    agentId: 'fig-002',
    agentName: 'FIG-002',
    name: 'Generate REST endpoints',
    status: 'completed',
    duration: 128,
    tokens: 78000,
    startedAt: new Date(Date.now() - 7200000),
  },
  {
    id: 'task-004',
    agentId: 'fig-003',
    agentName: 'FIG-003',
    name: 'Complex state management refactor',
    status: 'running',
    duration: 456,
    tokens: 234000,
    startedAt: new Date(Date.now() - 5400000),
  },
  {
    id: 'task-005',
    agentId: 'fig-004',
    agentName: 'FIG-004',
    name: 'Update documentation',
    status: 'completed',
    duration: 45,
    tokens: 23000,
    startedAt: new Date(Date.now() - 900000),
  },
  {
    id: 'task-006',
    agentId: 'gpt-001',
    agentName: 'GPT-001',
    name: 'Generate migration scripts',
    status: 'failed',
    duration: 67,
    tokens: 34000,
    startedAt: new Date(Date.now() - 1800000),
  },
  {
    id: 'task-007',
    agentId: 'claude-001',
    agentName: 'CLAUDE-001',
    name: 'Code review PR #142',
    status: 'completed',
    duration: 23,
    tokens: 12000,
    startedAt: new Date(Date.now() - 2700000),
  },
  {
    id: 'task-008',
    agentId: 'fig-001',
    agentName: 'FIG-001',
    name: 'Fix TypeScript errors',
    status: 'queued',
    duration: 0,
    tokens: 0,
    startedAt: new Date(Date.now()),
  },
  {
    id: 'task-009',
    agentId: 'fig-002',
    agentName: 'FIG-002',
    name: 'Implement dark mode toggle',
    status: 'running',
    duration: 34,
    tokens: 18000,
    startedAt: new Date(Date.now() - 600000),
  },
  {
    id: 'task-010',
    agentId: 'fig-004',
    agentName: 'FIG-004',
    name: 'Performance optimization',
    status: 'completed',
    duration: 89,
    tokens: 67000,
    startedAt: new Date(Date.now() - 4500000),
  },
];

// Alert mock data
export const alerts: Alert[] = [
  {
    id: 'alert-001',
    type: 'critical',
    title: 'Rate Limit Exceeded',
    agentId: 'gpt-001',
    agentName: 'GPT-001',
    message: 'API rate limit reached. Agent paused until quota resets in 23 minutes.',
    timestamp: new Date(Date.now() - 1800000),
    cta: 'Upgrade API plan',
  },
  {
    id: 'alert-002',
    type: 'warning',
    title: 'High Latency Detected',
    agentId: 'fig-003',
    agentName: 'FIG-003',
    message: 'P50 latency exceeded 200ms threshold. Current: 245ms',
    timestamp: new Date(Date.now() - 3600000),
    cta: 'View metrics',
  },
  {
    id: 'alert-003',
    type: 'info',
    title: 'New Agent Provisioned',
    agentId: 'claude-001',
    agentName: 'CLAUDE-001',
    message: 'Successfully provisioned and connected to the fleet.',
    timestamp: new Date(Date.now() - 86400000),
  },
  {
    id: 'alert-004',
    type: 'warning',
    title: 'Cost Threshold Approaching',
    agentId: 'fig-003',
    agentName: 'FIG-003',
    message: 'Daily cost trending 15% above projected budget for this model type.',
    timestamp: new Date(Date.now() - 7200000),
    cta: 'Adjust budget',
  },
  {
    id: 'alert-005',
    type: 'resolved',
    title: 'Memory Issue Fixed',
    agentId: 'fig-002',
    agentName: 'FIG-002',
    message: 'Memory leak detected and resolved. Agent operating normally.',
    timestamp: new Date(Date.now() - 14400000),
  },
  {
    id: 'alert-006',
    type: 'info',
    title: 'Scheduled Maintenance',
    agentId: 'fig-005',
    agentName: 'FIG-005',
    message: 'Scheduled maintenance window starting at 02:00 UTC.',
    timestamp: new Date(Date.now() - 3600000),
  },
];

// Daily spend data (last 14 days)
export const dailySpend: DailySpend[] = Array.from({ length: 14 }, (_, i) => {
  const date = new Date(Date.now() - (13 - i) * 86400000);
  const tokens = 800000 + Math.random() * 400000 + (i > 10 ? 100000 * (i - 10) : 0);
  return {
    date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    tokens: Math.round(tokens),
    cost: Math.round((tokens * 0.000003) * 100) / 100,
  };
});

// Helper to get agent by ID
export const getAgentById = (id: string): Agent | undefined => 
  agents.find(a => a.id === id || a.name.toLowerCase() === id.toLowerCase());

// Calculate fleet totals
export const fleetStats = {
  totalAgents: agents.length,
  activeAgents: agents.filter(a => a.status === 'active').length,
  totalThroughput: agents.reduce((sum, a) => sum + a.throughput, 0),
  avgLatency: Math.round(agents.filter(a => a.latency > 0).reduce((sum, a) => sum + a.latency, 0) / agents.filter(a => a.latency > 0).length),
  dailyCost: agents.reduce((sum, a) => sum + a.cost, 0),
  monthlyProjected: agents.reduce((sum, a) => sum + a.cost, 0) * 30 * 1.15, // +15% buffer
};