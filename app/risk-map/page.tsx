import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { RiskMap } from "@/components/map/risk-map"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Layers, Filter, Download, Satellite } from "lucide-react"

export default function RiskMapPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />
      <main className="flex-1 flex flex-col">
        <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-foreground sm:text-3xl">Satellite Risk Map</h1>
              <p className="mt-1 text-muted-foreground">Interactive visualization of global environmental risks</p>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="border-primary/50 bg-primary/10 text-primary">
                <Satellite className="mr-1.5 h-3 w-3" />
                24 Active Satellites
              </Badge>
              <Button variant="outline" size="sm" className="border-border text-foreground hover:bg-secondary">
                <Layers className="mr-2 h-4 w-4" />
                Layers
              </Button>
              <Button variant="outline" size="sm" className="border-border text-foreground hover:bg-secondary">
                <Filter className="mr-2 h-4 w-4" />
                Filter
              </Button>
              <Button variant="outline" size="icon" className="border-border text-foreground hover:bg-secondary">
                <Download className="h-4 w-4" />
                <span className="sr-only">Export</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Map Container */}
        <div className="flex-1 px-4 pb-6 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl h-[calc(100vh-250px)] min-h-125">
            <div className="h-full rounded-lg border border-border/50 overflow-hidden">
              <RiskMap />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}