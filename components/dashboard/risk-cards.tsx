"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TreePine, Bug, ThermometerSun, AlertTriangle, Wind, CloudRain, TrendingUp, TrendingDown } from "lucide-react"
import { cn } from "@/lib/utils"

const riskData = [
  {
    title: "Deforestation Risk",
    value: "32.4%",
    change: "+2.1%",
    trend: "up",
    icon: TreePine,
    color: "text-destructive",
    bgColor: "bg-destructive/10",
    description: "Amazon Basin Region",
  },
  {
    title: "Habitat Loss",
    value: "18.7%",
    change: "+0.8%",
    trend: "up",
    icon: Bug,
    color: "text-chart-3",
    bgColor: "bg-chart-3/10",
    description: "Critical ecosystems",
  },
  {
    title: "Climate Impact Score",
    value: "7.2",
    change: "+0.3",
    trend: "up",
    icon: ThermometerSun,
    color: "text-chart-4",
    bgColor: "bg-chart-4/10",
    description: "Out of 10",
  },
  {
    title: "Biodiversity Threat",
    value: "High",
    change: "Stable",
    trend: "stable",
    icon: AlertTriangle,
    color: "text-destructive",
    bgColor: "bg-destructive/10",
    description: "156 species at risk",
  },
  {
    title: "Air Pollution Index",
    value: "142 AQI",
    change: "-12",
    trend: "down",
    icon: Wind,
    color: "text-chart-2",
    bgColor: "bg-chart-2/10",
    description: "Moderate level",
  },
  {
    title: "Acid Rain Probability",
    value: "24%",
    change: "+3%",
    trend: "up",
    icon: CloudRain,
    color: "text-chart-5",
    bgColor: "bg-chart-5/10",
    description: "Next 7 days",
  },
]

export function RiskCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {riskData.map((item) => (
        <Card key={item.title} className="bg-card border-border/50 hover:border-primary/30 transition-colors">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{item.title}</CardTitle>
            <div className={cn("flex h-8 w-8 items-center justify-center rounded-md", item.bgColor)}>
              <item.icon className={cn("h-4 w-4", item.color)} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{item.value}</div>
            <div className="flex items-center gap-2 mt-1">
              <span className={cn(
                "flex items-center text-xs font-medium",
                item.trend === "up" ? "text-destructive" : item.trend === "down" ? "text-primary" : "text-muted-foreground"
              )}>
                {item.trend === "up" && <TrendingUp className="h-3 w-3 mr-0.5" />}
                {item.trend === "down" && <TrendingDown className="h-3 w-3 mr-0.5" />}
                {item.change}
              </span>
              <span className="text-xs text-muted-foreground">{item.description}</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
