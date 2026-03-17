"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Satellite, Calendar, ArrowLeftRight, TreePine, Mountain, Factory } from "lucide-react"
import { cn } from "@/lib/utils"

interface ComparisonData {
  id: string
  location: string
  beforeYear: string
  afterYear: string
  forestLoss: number
  landDegradation: number
  pollutionSpread: number
}

const comparisonData: ComparisonData[] = [
  {
    id: "amazon",
    location: "Amazon Basin, Brazil",
    beforeYear: "2015",
    afterYear: "2024",
    forestLoss: 12.4,
    landDegradation: 8.2,
    pollutionSpread: 3.1,
  },
  {
    id: "borneo",
    location: "Borneo, Indonesia",
    beforeYear: "2010",
    afterYear: "2024",
    forestLoss: 18.7,
    landDegradation: 15.3,
    pollutionSpread: 6.8,
  },
  {
    id: "congo",
    location: "Congo Basin, DRC",
    beforeYear: "2018",
    afterYear: "2024",
    forestLoss: 7.2,
    landDegradation: 5.1,
    pollutionSpread: 2.4,
  },
]

export function ImageComparison() {
  const [selectedLocation, setSelectedLocation] = useState(comparisonData[0])
  const [sliderValue, setSliderValue] = useState([50])

  return (
    <Card className="bg-card border-border/50">
      <CardHeader>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle className="text-foreground flex items-center gap-2">
              <Satellite className="h-5 w-5 text-chart-2" />
              Satellite Image Comparison
            </CardTitle>
            <CardDescription className="text-muted-foreground mt-1">
              Compare environmental changes over time
            </CardDescription>
          </div>
          <Select 
            value={selectedLocation.id} 
            onValueChange={(value) => setSelectedLocation(comparisonData.find(d => d.id === value) || comparisonData[0])}
          >
            <SelectTrigger className="w-[200px] bg-secondary border-border">
              <SelectValue placeholder="Select location" />
            </SelectTrigger>
            <SelectContent>
              {comparisonData.map((data) => (
                <SelectItem key={data.id} value={data.id}>
                  {data.location}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Image Comparison Container */}
        <div className="relative aspect-video rounded-lg overflow-hidden border border-border/50 bg-secondary/30">
          {/* Before Image (simulated with gradient) */}
          <div 
            className="absolute inset-0 bg-gradient-to-br from-primary/40 via-primary/20 to-primary/30"
            style={{ clipPath: `inset(0 ${100 - sliderValue[0]}% 0 0)` }}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <TreePine className="h-16 w-16 text-primary/60 mx-auto mb-2" />
                <p className="text-sm font-medium text-primary">{selectedLocation.beforeYear}</p>
                <p className="text-xs text-muted-foreground">Before</p>
              </div>
            </div>
            <Badge className="absolute top-4 left-4 bg-primary/80 text-primary-foreground">
              <Calendar className="h-3 w-3 mr-1" />
              {selectedLocation.beforeYear}
            </Badge>
          </div>

          {/* After Image (simulated with different gradient) */}
          <div 
            className="absolute inset-0 bg-gradient-to-br from-destructive/30 via-chart-3/20 to-secondary/50"
            style={{ clipPath: `inset(0 0 0 ${sliderValue[0]}%)` }}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <Mountain className="h-16 w-16 text-muted-foreground/60 mx-auto mb-2" />
                <p className="text-sm font-medium text-muted-foreground">{selectedLocation.afterYear}</p>
                <p className="text-xs text-muted-foreground">After</p>
              </div>
            </div>
            <Badge className="absolute top-4 right-4 bg-destructive/80 text-destructive-foreground">
              <Calendar className="h-3 w-3 mr-1" />
              {selectedLocation.afterYear}
            </Badge>
          </div>

          {/* Slider Handle */}
          <div 
            className="absolute top-0 bottom-0 w-1 bg-foreground cursor-ew-resize"
            style={{ left: `${sliderValue[0]}%` }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-foreground flex items-center justify-center shadow-lg">
              <ArrowLeftRight className="h-5 w-5 text-background" />
            </div>
          </div>
        </div>

        {/* Slider Control */}
        <div className="px-4">
          <Slider
            value={sliderValue}
            onValueChange={setSliderValue}
            max={100}
            step={1}
            className="w-full"
          />
          <div className="flex justify-between mt-2">
            <span className="text-xs text-muted-foreground">{selectedLocation.beforeYear} (Before)</span>
            <span className="text-xs text-muted-foreground">{selectedLocation.afterYear} (After)</span>
          </div>
        </div>

        {/* Change Statistics */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4">
            <div className="flex items-center gap-2 mb-2">
              <TreePine className="h-4 w-4 text-destructive" />
              <span className="text-sm font-medium text-muted-foreground">Forest Cover Loss</span>
            </div>
            <p className="text-2xl font-bold text-destructive">-{selectedLocation.forestLoss}%</p>
            <p className="text-xs text-muted-foreground mt-1">
              {selectedLocation.beforeYear} - {selectedLocation.afterYear}
            </p>
          </div>

          <div className="rounded-lg border border-chart-3/30 bg-chart-3/5 p-4">
            <div className="flex items-center gap-2 mb-2">
              <Mountain className="h-4 w-4 text-chart-3" />
              <span className="text-sm font-medium text-muted-foreground">Land Degradation</span>
            </div>
            <p className="text-2xl font-bold text-chart-3">+{selectedLocation.landDegradation}%</p>
            <p className="text-xs text-muted-foreground mt-1">Soil erosion increase</p>
          </div>

          <div className="rounded-lg border border-chart-5/30 bg-chart-5/5 p-4">
            <div className="flex items-center gap-2 mb-2">
              <Factory className="h-4 w-4 text-chart-5" />
              <span className="text-sm font-medium text-muted-foreground">Pollution Spread</span>
            </div>
            <p className="text-2xl font-bold text-chart-5">+{selectedLocation.pollutionSpread}%</p>
            <p className="text-xs text-muted-foreground mt-1">Industrial expansion</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
