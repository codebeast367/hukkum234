import { NextResponse } from "next/server"

export async function GET() {
  // Mock environmental risk data
  const riskData = {
    timestamp: new Date().toISOString(),
    globalMetrics: {
      deforestationRisk: {
        value: 32.4,
        unit: "percent",
        trend: "increasing",
        change: 2.1,
      },
      habitatLoss: {
        value: 18.7,
        unit: "percent",
        trend: "increasing",
        change: 0.8,
      },
      climateImpactScore: {
        value: 7.2,
        unit: "score",
        maxValue: 10,
        trend: "increasing",
        change: 0.3,
      },
      biodiversityThreatLevel: {
        value: "high",
        speciesAtRisk: 156,
        trend: "stable",
      },
      airPollutionIndex: {
        value: 142,
        unit: "AQI",
        level: "moderate",
        trend: "decreasing",
        change: -12,
      },
      acidRainProbability: {
        value: 24,
        unit: "percent",
        trend: "increasing",
        change: 3,
      },
    },
    regions: [
      {
        id: "amazon",
        name: "Amazon Basin, Brazil",
        coordinates: { lat: -3.4653, lng: -62.2159 },
        riskLevel: "high",
        deforestationRate: 2.4,
        biodiversityIndex: 87,
        climateImpact: 8.4,
      },
      {
        id: "congo",
        name: "Congo Rainforest, DRC",
        coordinates: { lat: 0.4162, lng: 18.5601 },
        riskLevel: "high",
        deforestationRate: 1.8,
        biodiversityIndex: 72,
        climateImpact: 7.1,
      },
      {
        id: "borneo",
        name: "Borneo, Indonesia",
        coordinates: { lat: 0.9619, lng: 114.5548 },
        riskLevel: "high",
        deforestationRate: 3.1,
        biodiversityIndex: 81,
        climateImpact: 7.8,
      },
    ],
    lastUpdated: new Date().toISOString(),
    dataSource: "NASA Earthdata & Copernicus",
  }

  return NextResponse.json(riskData)
}
