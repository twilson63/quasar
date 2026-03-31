'use client';

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { dailySpend, agents } from '@/lib/mock-data';

export default function BudgetPage() {
  // Calculate totals
  const totalMonthlyBudget = 500;
  const monthToDateSpend = dailySpend.reduce((sum, d) => sum + d.cost, 0);
  const projectedMonthly = monthToDateSpend + (dailySpend[dailySpend.length - 1].cost * 16); // remaining days estimate
  const budgetUtilization = (monthToDateSpend / totalMonthlyBudget) * 100;

  // Agent cost breakdown
  const agentCosts = [...agents]
    .sort((a, b) => b.cost - a.cost)
    .slice(0, 6);

  const maxCost = Math.max(...agentCosts.map(a => a.cost));

  // Bar chart dimensions
  const chartHeight = 200;
  const maxTokens = Math.max(...dailySpend.map(d => d.tokens));

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Budget & Spend</h1>
          <p className="text-muted text-sm mt-1">Track token usage and costs across your fleet</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-4">
            <p className="text-xs text-muted uppercase">Month-to-Date Spend</p>
            <p className="text-3xl font-mono font-bold mt-1">${monthToDateSpend.toFixed(2)}</p>
            <div className="mt-2">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-muted">Budget: ${totalMonthlyBudget}</span>
                <span className="text-muted">{budgetUtilization.toFixed(0)}%</span>
              </div>
              <div className="h-2 bg-surface-700 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-mint rounded-full transition-all"
                  style={{ width: `${Math.min(budgetUtilization, 100)}%` }}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-4">
            <p className="text-xs text-muted uppercase">Projected Monthly</p>
            <p className="text-3xl font-mono font-bold mt-1">${projectedMonthly.toFixed(2)}</p>
            <p className="text-xs mt-2">
              {projectedMonthly > totalMonthlyBudget ? (
                <span className="text-red">⚠ Over budget by ${(projectedMonthly - totalMonthlyBudget).toFixed(0)}</span>
              ) : (
                <span className="text-mint">Within budget</span>
              )}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-4">
            <p className="text-xs text-muted uppercase">Daily Average</p>
            <p className="text-3xl font-mono font-bold mt-1">
              ${(monthToDateSpend / dailySpend.length).toFixed(2)}
            </p>
            <p className="text-xs text-muted mt-2">per day</p>
          </CardContent>
        </Card>
      </div>

      {/* Daily Spend Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Daily Token Spend (14 days)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-end gap-1" style={{ height: `${chartHeight}px` }}>
            {dailySpend.map((day, i) => {
              const height = (day.tokens / maxTokens) * chartHeight;
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div 
                    className="w-full bg-violet-500/80 rounded-t hover:bg-violet-400 transition-colors cursor-pointer"
                    style={{ height: `${height}px`, minHeight: '2px' }}
                    title={`${day.tokens.toLocaleString()} tokens - $${day.cost.toFixed(2)}`}
                  />
                </div>
              );
            })}
          </div>
          <div className="flex justify-between mt-3 text-xs text-muted overflow-hidden">
            {dailySpend.map((day, i) => (
              <span key={i} className="flex-1 text-center truncate">{day.date}</span>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Agent Cost Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>Agent Cost Breakdown</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {agentCosts.map(agent => {
              const percentage = (agent.cost / maxCost) * 100;
              const totalPercentage = (agent.cost / agents.reduce((s, a) => s + a.cost, 0)) * 100;
              
              return (
                <div key={agent.id} className="flex items-center gap-4">
                  <div className="w-24">
                    <p className="font-mono text-sm">{agent.name}</p>
                    <p className="text-xs text-muted">{agent.model.split('-')[0]}</p>
                  </div>
                  
                  <div className="flex-1">
                    <div className="h-6 bg-surface-700 rounded-lg overflow-hidden">
                      <div 
                        className="h-full bg-violet-500 rounded-lg flex items-center justify-end pr-2"
                        style={{ width: `${percentage}%`, minWidth: '40px' }}
                      >
                        <span className="text-xs font-mono text-white">${agent.cost.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="w-16 text-right">
                    <p className="text-sm text-muted">{totalPercentage.toFixed(0)}%</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Total */}
          <div className="mt-6 pt-4 border-t border-border flex justify-between">
            <span className="font-medium">Total Daily Cost</span>
            <span className="font-mono font-bold">
              ${agents.reduce((sum, a) => sum + a.cost, 0).toFixed(2)}
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Budget Alert Threshold */}
      <Card>
        <CardHeader>
          <CardTitle>Budget Thresholds</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm">Alert at 80% budget</p>
                <p className="text-xs text-muted">Receive warning when approaching limit</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted">${(totalMonthlyBudget * 0.8).toFixed(0)}</span>
                <div className="w-10 h-5 bg-mint rounded-full relative">
                  <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full" />
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm">Block at 100% budget</p>
                <p className="text-xs text-muted">Prevent agents from running over budget</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted">${totalMonthlyBudget}</span>
                <div className="w-10 h-5 bg-surface-700 rounded-full relative">
                  <div className="absolute left-0.5 top-0.5 w-4 h-4 bg-muted rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}