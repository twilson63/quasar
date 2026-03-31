'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { StatusBadge } from '@/components/ui/metrics';
import { tasks, agents, type Task } from '@/lib/mock-data';
import { Badge } from '@/components/ui/badge';

type TaskStatus = 'all' | 'running' | 'completed' | 'failed' | 'queued';

export default function TasksPage() {
  const [statusFilter, setStatusFilter] = useState<TaskStatus>('all');
  const [agentFilter, setAgentFilter] = useState<string>('all');

  const filteredTasks = tasks.filter(task => {
    const statusMatch = statusFilter === 'all' || task.status === statusFilter;
    const agentMatch = agentFilter === 'all' || task.agentId === agentFilter;
    return statusMatch && agentMatch;
  });

  const formatDuration = (seconds: number): string => {
    if (seconds < 60) return `${seconds}s`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ${seconds % 60}s`;
    return `${Math.floor(seconds / 3600)}h ${Math.floor((seconds % 3600) / 60)}m`;
  };

  const formatTime = (date: Date): string => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Task Stream</h1>
          <p className="text-muted text-sm mt-1">Real-time view of all agent tasks</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4">
        <div className="flex items-center gap-2">
          <label className="text-sm text-muted">Status:</label>
          <select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as TaskStatus)}
            className="bg-surface-800 border border-border rounded-lg px-3 py-1.5 text-sm text-foreground focus:border-violet-500 focus:outline-none"
          >
            <option value="all">All</option>
            <option value="running">Running</option>
            <option value="completed">Completed</option>
            <option value="failed">Failed</option>
            <option value="queued">Queued</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <label className="text-sm text-muted">Agent:</label>
          <select 
            value={agentFilter}
            onChange={(e) => setAgentFilter(e.target.value)}
            className="bg-surface-800 border border-border rounded-lg px-3 py-1.5 text-sm text-foreground focus:border-violet-500 focus:outline-none"
          >
            <option value="all">All Agents</option>
            {agents.map(agent => (
              <option key={agent.id} value={agent.id}>{agent.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Task List */}
      <div className="space-y-2">
        {filteredTasks.map(task => (
          <TaskCard key={task.id} task={task} formatDuration={formatDuration} formatTime={formatTime} />
        ))}

        {filteredTasks.length === 0 && (
          <Card className="p-8 text-center">
            <p className="text-muted">No tasks match the current filters</p>
          </Card>
        )}
      </div>
    </div>
  );
}

interface TaskCardProps {
  task: Task;
  formatDuration: (s: number) => string;
  formatTime: (d: Date) => string;
}

function TaskCard({ task, formatDuration, formatTime }: TaskCardProps) {
  const statusColors: Record<string, string> = {
    running: 'bg-violet-500/20 text-violet-400 border-violet-500/30',
    completed: 'status-active',
    failed: 'status-error',
    queued: 'status-idle',
  };

  return (
    <Card className="p-4 hover:border-violet-500/30 transition-colors">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-2">
            <span className={`px-2 py-0.5 text-xs font-medium rounded-full border ${statusColors[task.status]}`}>
              {task.status}
            </span>
            <span className="text-xs font-mono text-muted">{task.id}</span>
          </div>
          
          <h3 className="font-medium text-foreground truncate">{task.name}</h3>
          
          <div className="flex items-center gap-4 mt-2 text-xs text-muted">
            <span>Agent: <span className="text-foreground font-mono">{task.agentName}</span></span>
            <span>•</span>
            <span>Duration: <span className="text-foreground font-mono">{formatDuration(task.duration)}</span></span>
            <span>•</span>
            <span>Tokens: <span className="text-foreground font-mono">{task.tokens.toLocaleString()}</span></span>
          </div>
        </div>

        <div className="text-right">
          <p className="text-xs text-muted">Started</p>
          <p className="text-sm font-mono">{formatTime(task.startedAt)}</p>
        </div>
      </div>
    </Card>
  );
}