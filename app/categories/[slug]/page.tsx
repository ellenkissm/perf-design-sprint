'use client'

import { notFound } from 'next/navigation'
import { NuShell } from '@/components/nu-shell'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CategoryChip } from '@/components/category-chip'
import { Badge } from '@/components/ui/badge'
import { Sparkline } from '@/components/sparkline'
import { TrendingUp, TrendingDown, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { formatCurrency, getInitials } from '@/lib/utils'
import { 
  categories, 
  getTopMerchantsByCategory, 
  getCategorySparklineData 
} from '@/lib/mockData'

interface CategoryPageProps {
  params: {
    slug: string
  }
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const category = categories.find(c => c.slug === params.slug)
  
  if (!category) {
    notFound()
  }

  const topMerchants = getTopMerchantsByCategory(category.slug)
  const sparklineData = getCategorySparklineData(category.slug)
  
  const budgetUsed = (category.spent / category.budget) * 100
  const isOverBudget = budgetUsed > 100
  const remaining = category.budget - category.spent
  const remainingPercentage = ((category.budget - category.spent) / category.budget) * 100
  
  // Mock trend data for demo
  const trendValue = Math.random() * 20 - 10
  const isPositiveTrend = trendValue > 0

  return (
    <NuShell>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Link href="/categories">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div className="flex items-center gap-3">
            <span className="text-3xl">{category.icon}</span>
            <div>
              <h1 className="text-3xl font-bold text-white">{category.name}</h1>
              <p className="text-muted-foreground">Category spending details</p>
            </div>
          </div>
          <CategoryChip
            category={category.name}
            color={category.color}
          />
        </div>

        {/* Budget Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Budget vs. Actual</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Budget Bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Budget</span>
                <span className="font-medium">{formatCurrency(category.budget)}</span>
              </div>
              <div className="relative w-full bg-white/10 rounded-full h-4">
                <div
                  className="h-4 rounded-full transition-all relative"
                  style={{
                    width: `${Math.min(budgetUsed, 100)}%`,
                    backgroundColor: category.color,
                  }}
                >
                  {/* White divider line for budget limit */}
                  {budgetUsed < 100 && (
                    <div 
                      className="absolute top-0 right-0 w-0.5 h-4 bg-white"
                      style={{ transform: 'translateX(50%)' }}
                    />
                  )}
                </div>
                {/* Overflow indicator */}
                {isOverBudget && (
                  <div
                    className="absolute top-0 h-4 bg-red-500 rounded-r-full"
                    style={{
                      left: '100%',
                      width: `${Math.min((budgetUsed - 100), 50)}%`,
                    }}
                  />
                )}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 rounded-lg bg-white/5">
                <p className="text-2xl font-bold">{formatCurrency(category.spent)}</p>
                <p className="text-sm text-muted-foreground">Spent</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-white/5">
                <p className={`text-2xl font-bold ${remaining > 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {remaining > 0 ? formatCurrency(remaining) : formatCurrency(Math.abs(remaining))}
                </p>
                <p className="text-sm text-muted-foreground">
                  {remaining > 0 ? 'Remaining' : 'Over Budget'}
                </p>
              </div>
              <div className="text-center p-4 rounded-lg bg-white/5">
                <div className="flex items-center justify-center gap-2">
                  <p className="text-2xl font-bold">{remainingPercentage.toFixed(0)}%</p>
                  <Badge
                    variant={isPositiveTrend ? 'destructive' : 'default'}
                    className={`flex items-center gap-1 ${
                      isPositiveTrend 
                        ? 'bg-red-500/20 text-red-400 border-red-500/30' 
                        : 'bg-green-500/20 text-green-400 border-green-500/30'
                    }`}
                  >
                    {isPositiveTrend ? (
                      <TrendingUp className="h-3 w-3" />
                    ) : (
                      <TrendingDown className="h-3 w-3" />
                    )}
                    {Math.abs(trendValue).toFixed(1)}%
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">Budget Left</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Top Merchants */}
          <Card>
            <CardHeader>
              <CardTitle>Top Merchants</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {topMerchants.map((merchant, index) => (
                  <div key={merchant.merchant} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center">
                        <span className="text-xs font-medium text-primary-foreground">
                          {getInitials(merchant.merchant)}
                        </span>
                      </div>
                      <span className="font-medium">{merchant.merchant}</span>
                    </div>
                    <span className="font-semibold">{formatCurrency(merchant.total)}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Spending Trend */}
          <Card>
            <CardHeader>
              <CardTitle>8-Week Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-32">
                <Sparkline 
                  data={sparklineData}
                  color={category.color}
                  height={128}
                />
              </div>
              <p className="text-sm text-muted-foreground mt-4">
                Weekly spending pattern for the last 8 weeks
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </NuShell>
  )
}
