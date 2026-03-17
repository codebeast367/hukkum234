"use client"

import { useEffect, useState } from "react"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { AcidRainPanel } from "@/components/acid-rain/acid-rain-panel"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { RefreshCw, Download, MapPin, Calendar, TrendingUp, TrendingDown } from "lucide-react"

const historicalData = [
  { month: "Jan", ph: 5.2, status: "normal" },
  { month: "Feb", ph: 5.0, status: "mild" },
  { month: "Mar", ph: 4.8, status: "acidic" },
  { month: "Apr", ph: 4.6, status: "acidic" },
  { month: "May", ph: 4.9, status: "acidic" },
  { month: "Jun", ph: 5.1, status: "mild" },
]

const affectedRegions = [
  { name: "Industrial Corridor, China", ph: 4.2, change: -0.3 },
  { name: "Ruhr Valley, Germany", ph: 4.8, change: +0.2 },
  { name: "Ohio Valley, USA", ph: 4.5, change: -0.1 },
  { name: "Norilsk, Russia", ph: 3.9, change: -0.4 },
]

export default function AcidRainPage() {
  const [region, setRegion] = useState("")

  // 🔥 Load saved region
  useEffect(() => {
    const stored = localStorage.getItem("selectedRegion")
    if (stored) setRegion(stored)
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        {/* HEADER */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold sm:text-3xl">
              Acid Rain Monitor
            </h1>
            <p className="mt-1 text-muted-foreground">
              Atmospheric analysis and neutralization recommendations
            </p>
          </div>

          <div className="flex items-center gap-2">

            <Badge className="border-destructive/50 bg-destructive/10 text-destructive">
              ● High Alert
            </Badge>

            {/* 🔥 REGION SELECT */}
            <select
              value={region}
              onChange={(e) => {
                setRegion(e.target.value)
                localStorage.setItem("selectedRegion", e.target.value)
              }}
              className="bg-gray-900 border border-border text-white px-3 py-2 rounded-md text-sm"
            >
              <option value="">Select Region</option>
              <option value="Amazon Basin, Brazil">Amazon</option>
              <option value="Yellowstone, USA">USA</option>
              <option value="Sundarbans, Bangladesh">India Region</option>
            </select>

            <Button variant="outline" size="icon">
              <RefreshCw className="h-4 w-4" />
            </Button>

            <Button variant="outline" size="icon">
              <Download className="h-4 w-4" />
            </Button>

          </div>
        </div>

        {/* 🔥 PASS REGION */}
        <section className="mb-8">
          <AcidRainPanel region={region} />
        </section>

        {/* OTHER SECTIONS */}
        <section className="grid gap-6 lg:grid-cols-2">

          {/* HISTORY */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Historical pH Trends
              </CardTitle>
              <CardDescription>
                6-month precipitation acidity data
              </CardDescription>
            </CardHeader>

            <CardContent>
              {historicalData.map((item) => (
                <div key={item.month} className="flex items-center gap-4 mb-3">
                  <span className="w-8">{item.month}</span>
                  <div className="flex-1 h-2 bg-secondary rounded">
                    <div
                      className={`h-2 ${
                        item.status === "acidic"
                          ? "bg-red-500"
                          : item.status === "mild"
                          ? "bg-yellow-400"
                          : "bg-green-500"
                      }`}
                      style={{ width: `${((item.ph - 3) / 4) * 100}%` }}
                    />
                  </div>
                  <span>{item.ph}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* AFFECTED */}
          <Card>
            <CardHeader>
              <CardTitle className="flex gap-2">
                <MapPin className="h-5 w-5 text-red-500" />
                Most Affected Regions
              </CardTitle>
            </CardHeader>

            <CardContent>
              {affectedRegions.map((r) => (
                <div key={r.name} className="flex justify-between mb-3">
                  <div>
                    <p>{r.name}</p>
                    <p className="text-xs">pH: {r.ph}</p>
                  </div>

                  <div className={r.change < 0 ? "text-red-500" : "text-green-500"}>
                    {r.change}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

        </section>

      </main>

      <Footer />
    </div>
  )
}