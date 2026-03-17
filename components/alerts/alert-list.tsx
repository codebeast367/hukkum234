"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  AlertTriangle, 
  TreePine, 
  Bug, 
  Wind, 
  CloudRain, 
  Flame,
  ChevronRight,
  Clock,
  MapPin
} from "lucide-react"
import { cn } from "@/lib/utils"

interface Alert {
  id: string
  type: "deforestation" | "habitat" | "pollution" | "acid-rain" | "fire"
  severity: "warning" | "critical" | "info"
  title: string
  description: string
  location: string
  timestamp: string
  isNew: boolean
}

const alerts: Alert[] = [
  {
    id: "1",
    type: "deforestation",
    severity: "critical",
    title: "High Deforestation Detected",
    description: "Satellite imagery shows 2,400 hectares of forest cleared in the past 48 hours. Immediate intervention recommended.",
    location: "Amazon Basin, Brazil",
    timestamp: "2 hours ago",
    isNew: true,
  },
  {
    id: "2",
    type: "habitat",
    severity: "critical",
    title: "Habitat Destruction Alert",
    description: "Critical orangutan habitat under threat. 15% reduction in viable forest corridor detected.",
    location: "Borneo, Indonesia",
    timestamp: "5 hours ago",
    isNew: true,
  },
  {
    id: "3",
    type: "pollution",
    severity: "warning",
    title: "Rising Pollution Levels",
    description: "Air quality index exceeded safe levels. PM2.5 concentration at 185 µg/m³.",
    location: "Industrial Corridor, China",
    timestamp: "8 hours ago",
    isNew: false,
  },
  {
    id: "4",
    type: "acid-rain",
    severity: "warning",
    title: "Acid Rain Warning",
    description: "Atmospheric conditions indicate high probability of acidic precipitation in the next 72 hours.",
    location: "Ohio Valley, USA",
    timestamp: "12 hours ago",
    isNew: false,
  },
  {
    id: "5",
    type: "fire",
    severity: "critical",
    title: "Forest Fire Detected",
    description: "Thermal anomaly detected indicating active wildfire. Estimated area: 450 hectares.",
    location: "Siberian Taiga, Russia",
    timestamp: "1 day ago",
    isNew: false,
  },
  {
    id: "6",
    type: "deforestation",
    severity: "warning",
    title: "Illegal Logging Activity",
    description: "Unauthorized logging operations detected in protected reserve area.",
    location: "Congo Basin, DRC",
    timestamp: "1 day ago",
    isNew: false,
  },
]

function getAlertIcon(type: Alert["type"]) {
  switch (type) {
    case "deforestation":
      return TreePine
    case "habitat":
      return Bug
    case "pollution":
      return Wind
    case "acid-rain":
      return CloudRain
    case "fire":
      return Flame
  }
}

function getAlertColor(type: Alert["type"]) {
  switch (type) {
    case "deforestation":
      return "text-primary"
    case "habitat":
      return "text-chart-3"
    case "pollution":
      return "text-chart-5"
    case "acid-rain":
      return "text-chart-2"
    case "fire":
      return "text-destructive"
  }
}

function getSeverityStyles(severity: Alert["severity"]) {
  switch (severity) {
    case "critical":
      return "border-destructive/50 bg-destructive/10 text-destructive"
    case "warning":
      return "border-chart-3/50 bg-chart-3/10 text-chart-3"
    case "info":
      return "border-chart-2/50 bg-chart-2/10 text-chart-2"
  }
}

export function AlertList() {
  return (
    <div className="space-y-4">
      {alerts.map((alert) => {
        const Icon = getAlertIcon(alert.type)
        return (
          <Card 
            key={alert.id} 
            className={cn(
              "bg-card border-border/50 hover:border-primary/30 transition-colors cursor-pointer",
              alert.isNew && "ring-1 ring-primary/30"
            )}
          >
            <CardContent className="p-4">
              <div className="flex items-start gap-4">
                <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary", getAlertColor(alert.type))}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-foreground truncate">{alert.title}</h3>
                    {alert.isNew && (
                      <Badge variant="secondary" className="bg-primary/20 text-primary text-xs">
                        New
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                    {alert.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {alert.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {alert.timestamp}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <Badge className={cn("border-0", getSeverityStyles(alert.severity))}>
                    <AlertTriangle className="h-3 w-3 mr-1" />
                    {alert.severity.charAt(0).toUpperCase() + alert.severity.slice(1)}
                  </Badge>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
