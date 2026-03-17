import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { AlertList } from "@/components/alerts/alert-list"
import { ImageComparison } from "@/components/satellite/image-comparison"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Bell, Filter, Settings, AlertTriangle, CheckCircle, Clock } from "lucide-react"

export default function AlertsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-foreground sm:text-3xl">Environmental Alerts</h1>
            <p className="mt-1 text-muted-foreground">Real-time monitoring and satellite comparison tools</p>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="border-destructive/50 bg-destructive/10 text-destructive">
              <AlertTriangle className="mr-1.5 h-3 w-3" />
              3 Critical Alerts
            </Badge>
            <Button variant="outline" size="sm" className="border-border text-foreground hover:bg-secondary">
              <Filter className="mr-2 h-4 w-4" />
              Filter
            </Button>
            <Button variant="outline" size="icon" className="border-border text-foreground hover:bg-secondary">
              <Settings className="h-4 w-4" />
              <span className="sr-only">Settings</span>
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 sm:grid-cols-3 mb-8">
          <Card className="bg-card border-border/50">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-destructive/10">
                <AlertTriangle className="h-6 w-6 text-destructive" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">3</p>
                <p className="text-sm text-muted-foreground">Critical Alerts</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card border-border/50">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-chart-3/10">
                <Clock className="h-6 w-6 text-chart-3" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">12</p>
                <p className="text-sm text-muted-foreground">Pending Review</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card border-border/50">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <CheckCircle className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">47</p>
                <p className="text-sm text-muted-foreground">Resolved This Week</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="alerts" className="space-y-6">
          <TabsList className="bg-secondary border border-border">
            <TabsTrigger value="alerts" className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary">
              <Bell className="h-4 w-4 mr-2" />
              Active Alerts
            </TabsTrigger>
            <TabsTrigger value="comparison" className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary">
              <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Satellite Comparison
            </TabsTrigger>
          </TabsList>

          <TabsContent value="alerts">
            <AlertList />
          </TabsContent>

          <TabsContent value="comparison">
            <ImageComparison />
          </TabsContent>
        </Tabs>
      </main>
      <Footer />
    </div>
  )
}
