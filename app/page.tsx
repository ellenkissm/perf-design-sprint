'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

export default function WelcomePage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-8"
        >
          {/* Logo and Title */}
          <div className="space-y-4">
            <div className="flex justify-center">
              <div className="h-16 w-16 rounded-2xl bg-primary flex items-center justify-center">
                <span className="text-2xl font-bold text-white">Nu</span>
              </div>
            </div>
            <h1 className="text-6xl font-bold text-white tracking-tight">
              NuSpend
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Track spend across categories. Demo-only.
            </p>
          </div>

          {/* Virtual Card */}
          <motion.div
            initial={{ opacity: 0, rotateY: -30, scale: 0.8 }}
            animate={{ opacity: 1, rotateY: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="flex justify-center"
          >
            <Card className="w-80 h-48 p-6 bg-gradient-to-br from-primary via-primary-700 to-primary-700 border-none shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-300">
              <div className="h-full flex flex-col justify-between text-white">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="w-8 h-8 rounded bg-white/20 mb-2" />
                    <p className="text-sm opacity-80">DEMO CARD</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs opacity-60">Valid Thru</p>
                    <p className="text-sm">12/28</p>
                  </div>
                </div>
                <div>
                  <p className="text-lg font-mono tracking-wider mb-2">
                    •••• •••• •••• 1234
                  </p>
                  <p className="text-sm">DEMO USER</p>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link href="/dashboard">
              <Button size="lg" className="px-8 py-3 text-lg">
                View Dashboard
              </Button>
            </Link>
            <Link href="/transactions">
              <Button variant="outline" size="lg" className="px-8 py-3 text-lg">
                Browse Transactions
              </Button>
            </Link>
          </motion.div>

          {/* Feature Pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-wrap justify-center gap-3 pt-8"
          >
            {['📊 Analytics', '💳 Categories', '📱 Mobile First', '🔒 Local Only'].map((feature, index) => (
              <div
                key={index}
                className="px-4 py-2 rounded-full glass-card border border-white/20 text-sm text-muted-foreground"
              >
                {feature}
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
