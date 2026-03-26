'use client'

import { NuShell } from '@/components/nu-shell'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export default function AboutPage() {
  return (
    <NuShell>
      <div className="max-w-3xl space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-white">About NuSpend</h1>
          <p className="text-muted-foreground mt-2">
            Learn more about this demo application
          </p>
        </div>

        {/* Main Content */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              Demo Application
              <Badge variant="outline" className="bg-primary/20 text-primary border-primary/40">
                Local Only
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="prose prose-invert max-w-none">
              <p className="text-muted-foreground leading-relaxed">
                NuSpend is a demo-only, local mock application designed to illustrate modern frontend 
                development and design principles for executive presentations. This application showcases 
                how a banking spend-tracking interface might look and feel, inspired by the clean and 
                sophisticated design language of modern fintech companies like Nubank.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-white">Technology Stack</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="bg-blue-500/20 text-blue-400 border-blue-500/40">
                      Next.js 14
                    </Badge>
                    <span className="text-sm text-muted-foreground">App Router</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="bg-cyan-500/20 text-cyan-400 border-cyan-500/40">
                      TypeScript
                    </Badge>
                    <span className="text-sm text-muted-foreground">Type Safety</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="bg-indigo-500/20 text-indigo-400 border-indigo-500/40">
                      Tailwind CSS
                    </Badge>
                    <span className="text-sm text-muted-foreground">Styling</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="bg-purple-500/20 text-purple-400 border-purple-500/40">
                      shadcn/ui
                    </Badge>
                    <span className="text-sm text-muted-foreground">Components</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="bg-green-500/20 text-green-400 border-green-500/40">
                      Recharts
                    </Badge>
                    <span className="text-sm text-muted-foreground">Data Visualization</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="bg-pink-500/20 text-pink-400 border-pink-500/40">
                      Framer Motion
                    </Badge>
                    <span className="text-sm text-muted-foreground">Animations</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-white">Key Features</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                    Executive-friendly dashboard with KPIs
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                    Interactive donut and line charts
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                    Category-based spending analysis
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                    Transaction filtering and search
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                    Responsive design (mobile-first)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                    Glass morphism design elements
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                    Skeleton loading states
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                    Accessibility considerations
                  </li>
                </ul>
              </div>
            </div>

            <div className="border-t border-white/10 pt-6 mt-8">
              <div className="flex flex-wrap gap-2">
                <Badge className="bg-red-500/20 text-red-400 border-red-500/40">
                  ⚠️ Demo Only
                </Badge>
                <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/40">
                  📱 No External APIs
                </Badge>
                <Badge className="bg-green-500/20 text-green-400 border-green-500/40">
                  🔒 No Data Collection
                </Badge>
                <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/40">
                  💻 Local Development
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </NuShell>
  )
}
