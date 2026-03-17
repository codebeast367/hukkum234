import { NextResponse } from "next/server"

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)

    const lat = searchParams.get("lat") || "44.428"
    const lon = searchParams.get("lon") || "-110.588"

    const API_KEY = process.env.OPENWEATHER_API_KEY

    if (!API_KEY) {
      return NextResponse.json(
        { error: "Missing API Key" },
        { status: 500 }
      )
    }

    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`
    )

    const apiData = await res.json()

    const components = apiData?.list?.[0]?.components || {}

    const so2 = components.so2 || 40
    const no2 = components.no2 || 30

    // ✅ KEEP AS NUMBER
    const predictedPH = 7 - (so2 + no2) / 100

    const result = {
      predictedPH: parseFloat(predictedPH.toFixed(2)),
      so2Level: so2,
      no2Level: no2,
      rainfallProbability: Math.floor(Math.random() * 100),

      riskClassification:
        predictedPH < 4.5
          ? "critical"
          : predictedPH < 5
          ? "high"
          : predictedPH < 5.6
          ? "moderate"
          : "low",
    }

    return NextResponse.json(result)

  } catch (error) {
    console.error("API ERROR:", error)

    return NextResponse.json(
      { error: "Failed to fetch data" },
      { status: 500 }
    )
  }
}