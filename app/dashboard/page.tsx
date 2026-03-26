'use client'

import { useState } from 'react'
import { NuShell } from '@/components/nu-shell'
import { KpiTile } from '@/components/kpi-tile'
import { DonutChart } from '@/components/donut-chart'
import { NuLineChart } from '@/components/line-chart'
import { DataTable } from '@/components/data-table'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import {
  getTotalSpentThisMonth,
  getMonthOverMonthPercentage,
  getTransactionCountThisMonth,
  getWeeklySpendData,
  getCategoryBreakdown,
  getRecentTransactions,
} from '@/lib/mockData'

const filterPeriods = [
  { id: 'thisMonth', label: 'This Month' },
  { id: 'lastMonth', label: 'Last Month' },
  { id: 'qtd', label: 'QTD' },
  { id: 'ytd', label: 'YTD' },
]

export default function DashboardPage() {
  const [selectedPeriod, setSelectedPeriod] = useState('thisMonth')

  const totalSpent = getTotalSpentThisMonth()
  const momPercentage = getMonthOverMonthPercentage()
  const transactionCount = getTransactionCountThisMonth()
  const weeklyData = getWeeklySpendData()
  const categoryData = getCategoryBreakdown()
  const recentTransactions = getRecentTransactions()

  return (
    <NuShell>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white">Dashboard</h1>
            <p className="text-muted-foreground">
              Executive overview of your spending patterns
            </p>
          </div>
          
          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {filterPeriods.map((period) => (
              <Button
                key={period.id}
                variant={selectedPeriod === period.id ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedPeriod(period.id)}
                className={cn(
                  'transition-all',
                  selectedPeriod === period.id
                    ? 'bg-primary text-white'
                    : 'bg-white/5 text-muted-foreground hover:bg-white/10'
                )}
              >
                {period.label}
              </Button>
            ))}
          </div>
        </div>

        {/* KPI Tiles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <KpiTile
            title="Total Spend (This Month)"
            value={totalSpent}
            trend={{
              value: momPercentage,
              isPositive: momPercentage > 0,
            }}
            subtitle="vs. last month"
            delay={0}
          />
          <KpiTile
            title="Month over Month"
            value={`${momPercentage > 0 ? '+' : ''}${momPercentage.toFixed(1)}%`}
            subtitle="spending change"
            delay={100}
          />
          <KpiTile
            title="# Transactions"
            value={transactionCount}
            subtitle="this month"
            delay={200}
          />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <DonutChart
            data={categoryData}
            title="Spend by Category"
          />
          <NuLineChart
            data={weeklyData}
            title="Weekly Spend Trend"
          />
        </div>

        {/* Recent Transactions */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <DataTable 
              transactions={recentTransactions}
              showPagination={false}
            />
          </CardContent>
        </Card>
      </div>
    </NuShell>
  )
}
