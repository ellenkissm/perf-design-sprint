'use client'

import { motion } from 'framer-motion'
import { formatCurrency, formatDate, getInitials } from '@/lib/utils'
import { CategoryChip } from '@/components/category-chip'
import { categories } from '@/lib/mockData'
import type { Transaction } from '@/lib/mockData'

interface DataTableProps {
  transactions: Transaction[]
  showPagination?: boolean
}

export function DataTable({ transactions, showPagination = false }: DataTableProps) {
  return (
    <div className="space-y-4">
      <div className="rounded-2xl glass-card border border-white/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10 bg-white/5">
                <th className="px-6 py-4 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Merchant
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-4 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-4 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Date
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {transactions.map((transaction, index) => {
                const category = categories.find(c => c.name === transaction.category)
                
                return (
                  <motion.tr
                    key={transaction.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="hover:bg-white/5 transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center">
                          <span className="text-xs font-medium text-primary-foreground">
                            {getInitials(transaction.merchant)}
                          </span>
                        </div>
                        <div className="text-sm font-medium text-foreground">
                          {transaction.merchant}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <CategoryChip 
                        category={transaction.category}
                        color={category?.color}
                        size="sm"
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      {formatCurrency(transaction.amount)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-muted-foreground">
                      {formatDate(transaction.date)}
                    </td>
                  </motion.tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
      
      {showPagination && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing {transactions.length} results
          </p>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1 text-sm border border-white/20 rounded-md bg-white/5 text-muted-foreground hover:bg-white/10 transition-colors">
              Previous
            </button>
            <span className="px-3 py-1 text-sm bg-primary text-primary-foreground rounded-md">
              1
            </span>
            <button className="px-3 py-1 text-sm border border-white/20 rounded-md bg-white/5 text-muted-foreground hover:bg-white/10 transition-colors">
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
