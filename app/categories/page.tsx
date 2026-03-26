'use client'

import Link from 'next/link'
import { NuShell } from '@/components/nu-shell'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CategoryChip } from '@/components/category-chip'
import { Badge } from '@/components/ui/badge'
import { TrendingUp, TrendingDown } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'
import { categories } from '@/lib/mockData'

export default function CategoriesPage() {
  return (
    <NuShell>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-white">Categories</h1>
          <p className="text-muted-foreground">
            Browse spending by category
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => {
            const budgetUsed = (category.spent / category.budget) * 100
            const isOverBudget = budgetUsed > 100
            const remaining = category.budget - category.spent
            const trendValue = Math.random() * 20 - 10 // Random trend for demo
            const isPositiveTrend = trendValue > 0

            return (
              <Link key={category.slug} href={`/categories/${category.slug}`}>
                <Card className="hover:bg-white/10 transition-colors cursor-pointer">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{category.icon}</span>
                      <CardTitle className="text-lg">{category.name}</CardTitle>
                    </div>
                    <CategoryChip
                      category={category.name}
                      color={category.color}
                      size="sm"
                    />
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Budget Progress */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Spent</span>
                        <span className="font-medium">
                          {formatCurrency(category.spent)} / {formatCurrency(category.budget)}
                        </span>
                      </div>
                      <div className="w-full bg-white/10 rounded-full h-2">
                        <div
                          className="h-2 rounded-full transition-all"
                          style={{
                            width: `${Math.min(budgetUsed, 100)}%`,
                            backgroundColor: isOverBudget ? '#ef4444' : category.color,
                          }}
                        />
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-muted-foreground">
                          {remaining > 0 ? 'Remaining:' : 'Over budget:'}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className={`text-xs font-medium ${
                            remaining > 0 ? 'text-green-400' : 'text-red-400'
                          }`}>
                            {formatCurrency(Math.abs(remaining))}
                          </span>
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
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      </div>
    </NuShell>
  )
}
