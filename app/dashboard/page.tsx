import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { RiskCards } from "@/components/dashboard/risk-cards"
import { ClimateChart } from "@/components/dashboard/climate-chart"
import { BiodiversityChart } from "@/components/dashboard/biodiversity-chart"
import { RiskDistributionChart } from "@/components/dashboard/risk-distribution-chart"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { RefreshCw, Download, Calendar } from "lucide-react"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-foreground sm:text-3xl">Environmental Risk Dashboard</h1>
            <p className="mt-1 text-muted-foreground">Real-time monitoring of global environmental threats</p>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="border-primary/50 bg-primary/10 text-primary">
              <span className="mr-1.5 h-2 w-2 rounded-full bg-primary animate-pulse" />
              Live Data
            </Badge>
            <Button variant="outline" size="sm" className="border-border text-foreground hover:bg-secondary">
              <Calendar className="mr-2 h-4 w-4" />
              Last 30 Days
            </Button>
            <Button variant="outline" size="icon" className="border-border text-foreground hover:bg-secondary">
              <RefreshCw className="h-4 w-4" />
              <span className="sr-only">Refresh</span>
            </Button>
            <Button variant="outline" size="icon" className="border-border text-foreground hover:bg-secondary">
              <Download className="h-4 w-4" />
              <span className="sr-only">Download</span>
            </Button>
          </div>
        </div>

        {/* Risk Cards */}
        <section className="mb-8">
          <RiskCards />
        </section>

        {/* Charts Grid */}
        <section className="grid gap-6 lg:grid-cols-2 mb-8">
          <ClimateChart />
          <BiodiversityChart />
        </section>

        {/* Full Width Chart */}
        <section className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <RiskDistributionChart />
          </div>
          <div className="space-y-4">
            <div className="rounded-lg border border-border/50 bg-card p-4">
              <h3 className="font-semibold text-foreground mb-3">Quick Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Total Alerts Today</span>
                  <span className="text-sm font-semibold text-destructive">24</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Regions Monitored</span>
                  <span className="text-sm font-semibold text-foreground">156</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Satellite Passes</span>
                  <span className="text-sm font-semibold text-foreground">48</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Data Points</span>
                  <span className="text-sm font-semibold text-foreground">2.4M</span>
                </div>
              </div>
            </div>
            <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4">
              <h3 className="font-semibold text-destructive mb-2">Critical Alert</h3>
              <p className="text-sm text-muted-foreground mb-3">
                High deforestation activity detected in the Amazon Basin. Immediate attention required.
              </p>
              <Button size="sm" variant="destructive" className="w-full">
                View Details
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
