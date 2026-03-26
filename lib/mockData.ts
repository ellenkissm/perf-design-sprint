export const DEMO_MODE = true

export interface Transaction {
  id: string
  merchant: string
  category: string
  amount: number
  date: Date
  description?: string
}

export interface Category {
  slug: string
  name: string
  color: string
  icon: string
  budget: number
  spent: number
}

// Generate dates for the last 8 weeks
const getDateWeeksAgo = (weeks: number) => {
  const date = new Date()
  date.setDate(date.getDate() - (weeks * 7))
  return date
}

const getRandomDateInRange = (start: Date, end: Date) => {
  const startTime = start.getTime()
  const endTime = end.getTime()
  const randomTime = startTime + Math.random() * (endTime - startTime)
  return new Date(randomTime)
}

export const categories: Category[] = [
  {
    slug: 'dining',
    name: 'Dining',
    color: '#8A05BE',
    icon: '🍽️',
    budget: 800,
    spent: 647.32,
  },
  {
    slug: 'groceries',
    name: 'Groceries',
    color: '#6C0399',
    icon: '🛒',
    budget: 600,
    spent: 523.18,
  },
  {
    slug: 'transport',
    name: 'Transport',
    color: '#4C1A60',
    icon: '🚗',
    budget: 400,
    spent: 312.45,
  },
  {
    slug: 'bills',
    name: 'Bills',
    color: '#2D0F3B',
    icon: '⚡',
    budget: 1200,
    spent: 1156.78,
  },
  {
    slug: 'travel',
    name: 'Travel',
    color: '#EED9FB',
    icon: '✈️',
    budget: 500,
    spent: 234.56,
  },
  {
    slug: 'entertainment',
    name: 'Entertainment',
    color: '#B931E5',
    icon: '🎬',
    budget: 300,
    spent: 187.23,
  },
]

// Generate realistic transaction data
const merchants = {
  dining: ['Starbucks', 'Chipotle', 'The Cheesecake Factory', 'Local Bistro', 'Pizza Palace', 'Sushi Zen', 'Burger Joint', 'Olive Garden'],
  groceries: ['Whole Foods', 'Safeway', 'Trader Joe\'s', 'Costco', 'Target', 'Fresh Market', 'Walmart', 'Local Market'],
  transport: ['Uber', 'Lyft', 'Shell Gas', 'Chevron', 'Metro Transit', 'Airport Parking', 'Car Wash', 'Auto Repair'],
  bills: ['Electric Company', 'Verizon Wireless', 'Internet Provider', 'Water Department', 'Streaming Service', 'Insurance Co.', 'Bank Fee', 'Gym Membership'],
  travel: ['Delta Airlines', 'Marriott Hotel', 'Rental Car Co.', 'Travel Insurance', 'Airport Lounge', 'Tourist Attraction', 'Local Transport', 'Hotel Restaurant'],
  entertainment: ['Netflix', 'Spotify', 'Movie Theater', 'Concert Venue', 'Bookstore', 'Gaming Store', 'Art Gallery', 'Sports Event'],
}

export const generateTransactions = (): Transaction[] => {
  const transactions: Transaction[] = []
  
  categories.forEach(category => {
    const categoryMerchants = merchants[category.slug as keyof typeof merchants] || ['Generic Merchant']
    const transactionCount = Math.floor(Math.random() * 15) + 8 // 8-22 transactions per category
    
    for (let i = 0; i < transactionCount; i++) {
      const merchant = categoryMerchants[Math.floor(Math.random() * categoryMerchants.length)]
      const baseAmount = category.spent / transactionCount
      const amount = baseAmount * (0.5 + Math.random() * 1.5) // Vary amount by ±50%
      
      transactions.push({
        id: `${category.slug}-${i}`,
        merchant,
        category: category.name,
        amount: Math.round(amount * 100) / 100,
        date: getRandomDateInRange(getDateWeeksAgo(8), new Date()),
      })
    }
  })
  
  // Sort by date (newest first)
  return transactions.sort((a, b) => b.date.getTime() - a.date.getTime())
}

export const transactions = generateTransactions()

// Helper functions for computed data
export const getTotalSpentThisMonth = () => {
  const thisMonth = new Date().getMonth()
  const thisYear = new Date().getFullYear()
  
  return transactions
    .filter(t => t.date.getMonth() === thisMonth && t.date.getFullYear() === thisYear)
    .reduce((sum, t) => sum + t.amount, 0)
}

export const getTotalSpentLastMonth = () => {
  const lastMonth = new Date().getMonth() - 1
  const year = lastMonth < 0 ? new Date().getFullYear() - 1 : new Date().getFullYear()
  const month = lastMonth < 0 ? 11 : lastMonth
  
  return transactions
    .filter(t => t.date.getMonth() === month && t.date.getFullYear() === year)
    .reduce((sum, t) => sum + t.amount, 0)
}

export const getMonthOverMonthPercentage = () => {
  const thisMonth = getTotalSpentThisMonth()
  const lastMonth = getTotalSpentLastMonth()
  
  if (lastMonth === 0) return 0
  return ((thisMonth - lastMonth) / lastMonth) * 100
}

export const getTransactionCountThisMonth = () => {
  const thisMonth = new Date().getMonth()
  const thisYear = new Date().getFullYear()
  
  return transactions.filter(
    t => t.date.getMonth() === thisMonth && t.date.getFullYear() === thisYear
  ).length
}

export const getWeeklySpendData = () => {
  const weeks = []
  
  for (let i = 7; i >= 0; i--) {
    const weekStart = getDateWeeksAgo(i + 1)
    const weekEnd = getDateWeeksAgo(i)
    
    const weekTotal = transactions
      .filter(t => t.date >= weekStart && t.date < weekEnd)
      .reduce((sum, t) => sum + t.amount, 0)
    
    weeks.push({
      week: `Week ${8 - i}`,
      amount: Math.round(weekTotal * 100) / 100,
    })
  }
  
  return weeks
}

export const getCategoryBreakdown = () => {
  return categories.map(category => ({
    name: category.name,
    value: category.spent,
    color: category.color,
  }))
}

export const getRecentTransactions = (limit = 5) => {
  return transactions.slice(0, limit)
}

export const getTopMerchantsByCategory = (categorySlug: string) => {
  const categoryTransactions = transactions.filter(
    t => t.category.toLowerCase() === categories.find(c => c.slug === categorySlug)?.name.toLowerCase()
  )
  
  const merchantTotals = categoryTransactions.reduce((acc, t) => {
    acc[t.merchant] = (acc[t.merchant] || 0) + t.amount
    return acc
  }, {} as Record<string, number>)
  
  return Object.entries(merchantTotals)
    .map(([merchant, total]) => ({ merchant, total }))
    .sort((a, b) => b.total - a.total)
    .slice(0, 8)
}

export const getCategorySparklineData = (categorySlug: string) => {
  const category = categories.find(c => c.slug === categorySlug)
  if (!category) return []
  
  const weeks = []
  for (let i = 7; i >= 0; i--) {
    const weekStart = getDateWeeksAgo(i + 1)
    const weekEnd = getDateWeeksAgo(i)
    
    const weekTotal = transactions
      .filter(t => 
        t.category.toLowerCase() === category.name.toLowerCase() &&
        t.date >= weekStart && 
        t.date < weekEnd
      )
      .reduce((sum, t) => sum + t.amount, 0)
    
    weeks.push({
      week: i,
      amount: Math.round(weekTotal * 100) / 100,
    })
  }
  
  return weeks
}