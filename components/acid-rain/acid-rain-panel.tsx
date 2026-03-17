"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { CloudRain, AlertTriangle, Gauge } from "lucide-react"
import { cn } from "@/lib/utils"

/* 🔥 REGION → LAT/LON MAP */
const regionCoordinates: any = {
  "Amazon Basin, Brazil": { lat: -3.4653, lon: -62.2159 },
  "Congo Rainforest, DRC": { lat: 0.4162, lon: 18.5601 },
  "Borneo, Indonesia": { lat: 0.9619, lon: 114.5548 },
  "Great Barrier Reef, Australia": { lat: -18.2871, lon: 147.6992 },
  "Siberian Taiga, Russia": { lat: 60.0, lon: 105.0 },
  "Yellowstone, USA": { lat: 44.4280, lon: -110.5885 },
  "Serengeti, Tanzania": { lat: -2.3333, lon: 34.8333 },
  "Sundarbans, Bangladesh": { lat: 21.9497, lon: 89.1833 },
}

export function AcidRainPanel({ region }: { region: string }) {
  const [apiData, setApiData] = useState<any>(null)

  /* 🔥 API CALL WITH REGION */
  useEffect(() => {
    if (!region) return

    const coords = regionCoordinates[region]

    if (!coords) {
      console.log("No coordinates found for region:", region)
      return
    }

    fetch(`/api/acid-rain-detection?lat=${coords.lat}&lon=${coords.lon}`)
      .then((res) => res.json())
      .then((data) => setApiData(data))
      .catch((err) => console.error("API Error:", err))
  }, [region])

  /* 🔥 FALLBACK DATA */
  const finalData = apiData || {
    predictedPH: 4.8,
    so2Level: 45,
    no2Level: 38,
    rainfallProbability: 72,
    riskClassification: "high",
  }

  function getRiskColor(risk: string) {
    if (risk === "low") return "text-primary"
    if (risk === "moderate") return "text-chart-3"
    return "text-destructive"
  }

  function getRiskBgColor(risk: string) {
    if (risk === "low") return "bg-primary/10"
    if (risk === "moderate") return "bg-chart-3/10"
    return "bg-destructive/10"
  }

  function getPHStatus(ph: number) {
    if (ph >= 5.6) return { status: "Normal", color: "text-primary" }
    if (ph >= 5.0) return { status: "Mildly Acidic", color: "text-chart-3" }
    if (ph >= 4.5) return { status: "Acidic", color: "text-destructive" }
    return { status: "Highly Acidic", color: "text-destructive" }
  }

  const phStatus = getPHStatus(finalData.predictedPH)

  return (
    <div className="grid gap-6 lg:grid-cols-2">

      {/* MAIN CARD */}
      <Card className="bg-card border-border/50">
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="flex items-center gap-2">
                <CloudRain className="h-5 w-5 text-chart-2" />
                Acid Rain Detection
              </CardTitle>

              <CardDescription>
                {region ? `Region: ${region}` : "Select a region"}
              </CardDescription>
            </div>

            <Badge
              className={cn(
                getRiskBgColor(finalData.riskClassification),
                getRiskColor(finalData.riskClassification),
                "border-0"
              )}
            >
              <AlertTriangle className="h-3 w-3 mr-1" />
              {finalData.riskClassification.toUpperCase()}
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">

          {/* PH */}
          <div className="p-4 rounded-lg border bg-secondary/30">
            <div className="flex justify-between text-sm">
              <span>Predicted Rain pH</span>
              <span className={phStatus.color}>{phStatus.status}</span>
            </div>

            <p className="text-4xl font-bold">{finalData.predictedPH}</p>

            <div className="mt-2 h-2 bg-gradient-to-r from-red-500 via-yellow-400 to-green-500 rounded" />
          </div>

          {/* GAS */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 border rounded">
              <p className="text-sm">SO₂</p>
              <p className="text-xl font-bold">{finalData.so2Level}</p>
              <Progress value={finalData.so2Level} />
            </div>

            <div className="p-3 border rounded">
              <p className="text-sm">NO₂</p>
              <p className="text-xl font-bold">{finalData.no2Level}</p>
              <Progress value={finalData.no2Level} />
            </div>
          </div>

          {/* RAIN */}
          <div>
            <div className="flex justify-between text-sm">
              <span>Rainfall</span>
              <span>{finalData.rainfallProbability}%</span>
            </div>
            <Progress value={finalData.rainfallProbability} />
          </div>

        </CardContent>
      </Card>

      {/* NEUTRALIZER */}
      <Card className="border-primary/30">
        <CardHeader>
          <CardTitle className="flex gap-2 items-center">
            <Gauge className="h-5 w-5 text-primary" />
            Neutralizer
          </CardTitle>
        </CardHeader>

        <CardContent>
          <p className="text-sm text-muted-foreground mb-2">
            Calcium Carbonate (CaCO₃)
          </p>

          <p className="text-2xl font-bold text-primary">
            {Math.max(0, Math.round((7 - finalData.predictedPH) * 500))} kg
          </p>
        </CardContent>
      </Card>

    </div>
  )
}