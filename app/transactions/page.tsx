'use client'

import { useState } from 'react'
import { NuShell } from '@/components/nu-shell'
import { DataTable } from '@/components/data-table'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Search } from 'lucide-react'
import { cn } from '@/lib/utils'
import { transactions, categories } from '@/lib/mockData'

const filterCategories = [
  { id: 'all', label: 'All' },
  { id: 'dining', label: 'Dining' },
  { id: 'groceries', label: 'Groceries' },
  { id: 'transport', label: 'Transport' },
  { id: 'travel', label: 'Travel' },
]

export default function TransactionsPage() {
  const [selectedFilter, setSelectedFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  // Filter transactions based on selected category
  const filteredTransactions = selectedFilter === 'all' 
    ? transactions 
    : transactions.filter(t => {
        const category = categories.find(c => c.name === t.category)
        return category?.slug === selectedFilter
      })

  // For demo purposes, show empty state when "Travel" is selected
  const showEmptyState = selectedFilter === 'travel'
  const displayTransactions = showEmptyState ? [] : filteredTransactions.slice(0, 20)

  return (
    <NuShell>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-white">Transactions</h1>
          <p className="text-muted-foreground">
            View and filter all your transactions
          </p>
        </div>

        {/* Search and Filters */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search transactions... (demo only)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Filter Chips */}
              <div className="flex flex-wrap gap-2">
                {filterCategories.map((filter) => (
                  <Button
                    key={filter.id}
                    variant={selectedFilter === filter.id ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedFilter(filter.id)}
                    className={cn(
                      'transition-all',
                      selectedFilter === filter.id
                        ? 'bg-primary text-white'
                        : 'bg-white/5 text-muted-foreground hover:bg-white/10'
                    )}
                  >
                    {filter.label}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Transactions Table or Empty State */}
        {showEmptyState ? (
          <Card>
            <CardContent className="p-12 text-center">
              <div className="space-y-4">
                <div className="text-6xl">✈️</div>
                <div>
                  <h3 className="text-xl font-semibold text-white">No travel transactions found</h3>
                  <p className="text-muted-foreground mt-2">
                    You have not made any travel purchases yet. Start planning your next adventure!
                  </p>
                </div>
                <Button 
                  onClick={() => setSelectedFilter('all')}
                  className="mt-4"
                >
                  View All Transactions
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <p className="text-sm text-muted-foreground">
                Showing {displayTransactions.length} of {filteredTransactions.length} transactions
              </p>
            </div>
            <DataTable 
              transactions={displayTransactions}
              showPagination={true}
            />
          </div>
        )}
      </div>
    </NuShell>
  )
}
