"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { X, MapPin, Leaf, ThermometerSun, CloudRain, Brain, AlertTriangle } from "lucide-react"
import { cn } from "@/lib/utils"

interface RiskLocation {
  id: string
  name: string
  lat: number
  lng: number
  riskLevel: "low" | "moderate" | "high"
  biodiversityRisk: number
  climateImpact: number
  acidRainProbability: number
  aiConfidence: number
  description: string
}

const riskLocations: RiskLocation[] = [
  {
    id: "1",
    name: "Amazon Basin, Brazil",
    lat: -3.4653,
    lng: -62.2159,
    riskLevel: "high",
    biodiversityRisk: 87,
    climateImpact: 8.4,
    acidRainProbability: 18,
    aiConfidence: 94,
    description: "Critical deforestation detected in protected areas",
  },
  {
    id: "2",
    name: "Congo Rainforest, DRC",
    lat: 0.4162,
    lng: 18.5601,
    riskLevel: "high",
    biodiversityRisk: 72,
    climateImpact: 7.1,
    acidRainProbability: 12,
    aiConfidence: 91,
    description: "Illegal logging activity increasing",
  },
  {
    id: "3",
    name: "Borneo, Indonesia",
    lat: 0.9619,
    lng: 114.5548,
    riskLevel: "high",
    biodiversityRisk: 81,
    climateImpact: 7.8,
    acidRainProbability: 22,
    aiConfidence: 89,
    description: "Palm oil expansion threatening orangutan habitat",
  },
  {
    id: "4",
    name: "Great Barrier Reef, Australia",
    lat: -18.2871,
    lng: 147.6992,
    riskLevel: "moderate",
    biodiversityRisk: 65,
    climateImpact: 8.9,
    acidRainProbability: 8,
    aiConfidence: 96,
    description: "Coral bleaching events increasing",
  },
  {
    id: "5",
    name: "Siberian Taiga, Russia",
    lat: 60.0,
    lng: 105.0,
    riskLevel: "moderate",
    biodiversityRisk: 45,
    climateImpact: 6.2,
    acidRainProbability: 31,
    aiConfidence: 88,
    description: "Permafrost thaw releasing methane",
  },
  {
    id: "6",
    name: "Yellowstone, USA",
    lat: 44.4280,
    lng: -110.5885,
    riskLevel: "low",
    biodiversityRisk: 28,
    climateImpact: 4.1,
    acidRainProbability: 15,
    aiConfidence: 97,
    description: "Stable ecosystem with minimal threats",
  },
  {
    id: "7",
    name: "Serengeti, Tanzania",
    lat: -2.3333,
    lng: 34.8333,
    riskLevel: "moderate",
    biodiversityRisk: 52,
    climateImpact: 5.8,
    acidRainProbability: 9,
    aiConfidence: 92,
    description: "Migration patterns shifting due to climate",
  },
  {
    id: "8",
    name: "Sundarbans, Bangladesh",
    lat: 21.9497,
    lng: 89.1833,
    riskLevel: "high",
    biodiversityRisk: 78,
    climateImpact: 8.7,
    acidRainProbability: 28,
    aiConfidence: 90,
    description: "Rising sea levels threatening mangroves",
  },
]

function getRiskColor(level: "low" | "moderate" | "high") {
  switch (level) {
    case "low":
      return "bg-primary"
    case "moderate":
      return "bg-chart-3"
    case "high":
      return "bg-destructive"
  }
}

function getRiskBadgeVariant(level: "low" | "moderate" | "high") {
  switch (level) {
    case "low":
      return "default"
    case "moderate":
      return "secondary"
    case "high":
      return "destructive"
  }
}

export function RiskMap() {
  const mapRef = useRef<HTMLDivElement>(null)
  const [selectedLocation, setSelectedLocation] = useState<RiskLocation | null>(null)
  const [mapLoaded, setMapLoaded] = useState(false)
  const mapInstanceRef = useRef<L.Map | null>(null)
  const markersRef = useRef<L.Marker[]>([])

  useEffect(() => {
    if (typeof window === "undefined" || mapInstanceRef.current) return

    const loadMap = async () => {
      const L = (await import("leaflet")).default
      await import("leaflet/dist/leaflet.css")

      if (!mapRef.current || mapInstanceRef.current) return

      const map = L.map(mapRef.current, {
        center: [20, 0],
        zoom: 2,
        minZoom: 2,
        maxZoom: 10,
        zoomControl: true,
        attributionControl: true,
      })

      L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: "abcd",
        maxZoom: 19,
      }).addTo(map)

      // Add markers for each location
      riskLocations.forEach((location) => {
        const color = location.riskLevel === "high" ? "#ef4444" : location.riskLevel === "moderate" ? "#f59e0b" : "#22c55e"
        
        const icon = L.divIcon({
          className: "custom-marker",
          html: `
            <div style="
              width: 24px;
              height: 24px;
              background-color: ${color};
              border: 2px solid white;
              border-radius: 50%;
              box-shadow: 0 2px 8px rgba(0,0,0,0.4);
              cursor: pointer;
              animation: pulse 2s infinite;
            "></div>
          `,
          iconSize: [24, 24],
          iconAnchor: [12, 12],
        })

        const marker = L.marker([location.lat, location.lng], { icon })
          .addTo(map)
          .on("click", () => {
            setSelectedLocation(location)

  
            localStorage.setItem("selectedRegion", location.name)

            // 🔥 (optional) auto navigate
            window.location.href = "/acid-rain"
     })

        markersRef.current.push(marker)
      })

      // Add pulse animation
      const style = document.createElement("style")
      style.textContent = `
        @keyframes pulse {
          0% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.1); opacity: 0.8; }
          100% { transform: scale(1); opacity: 1; }
        }
      `
      document.head.appendChild(style)

      mapInstanceRef.current = map
      setMapLoaded(true)
    }

    loadMap()

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
      }
    }
  }, [])

  return (
    <div className="relative h-full w-full">
      <div ref={mapRef} className="h-full w-full rounded-lg" />
      
      {!mapLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-card rounded-lg">
          <div className="text-center">
            <div className="h-8 w-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">Loading map...</p>
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="absolute bottom-4 left-4 z-[1000] rounded-lg border border-border bg-card/95 backdrop-blur-sm p-3">
        <p className="text-xs font-medium text-foreground mb-2">Risk Level</p>
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-primary" />
            <span className="text-xs text-muted-foreground">Low Risk</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-chart-3" />
            <span className="text-xs text-muted-foreground">Moderate Risk</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-destructive" />
            <span className="text-xs text-muted-foreground">High Risk</span>
          </div>
        </div>
      </div>

      {/* Selected Location Panel */}
      {selectedLocation && (
        <div className="absolute top-4 right-4 z-[1000] w-80 rounded-lg border border-border bg-card/95 backdrop-blur-sm shadow-xl">
          <div className="p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                <h3 className="font-semibold text-foreground text-sm">{selectedLocation.name}</h3>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6 text-muted-foreground hover:text-foreground"
                onClick={() => setSelectedLocation(null)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            <Badge variant={getRiskBadgeVariant(selectedLocation.riskLevel)} className="mb-3">
              <AlertTriangle className="h-3 w-3 mr-1" />
              {selectedLocation.riskLevel.charAt(0).toUpperCase() + selectedLocation.riskLevel.slice(1)} Risk
            </Badge>

            <p className="text-xs text-muted-foreground mb-4">{selectedLocation.description}</p>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Leaf className="h-4 w-4 text-primary" />
                  <span className="text-xs text-muted-foreground">Biodiversity Risk</span>
                </div>
                <span className="text-xs font-semibold text-foreground">{selectedLocation.biodiversityRisk}%</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ThermometerSun className="h-4 w-4 text-chart-3" />
                  <span className="text-xs text-muted-foreground">Climate Impact</span>
                </div>
                <span className="text-xs font-semibold text-foreground">{selectedLocation.climateImpact}/10</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CloudRain className="h-4 w-4 text-chart-2" />
                  <span className="text-xs text-muted-foreground">Acid Rain Probability</span>
                </div>
                <span className="text-xs font-semibold text-foreground">{selectedLocation.acidRainProbability}%</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Brain className="h-4 w-4 text-chart-5" />
                  <span className="text-xs text-muted-foreground">AI Confidence</span>
                </div>
                <span className="text-xs font-semibold text-primary">{selectedLocation.aiConfidence}%</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}