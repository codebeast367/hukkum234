import { NextRequest, NextResponse } from "next/server"

interface NeutralizerRequest {
  areaKm2: number
  rainfallMm: number
  currentPH: number
}

export async function GET() {
  // Default calculation for 1 km² area
  const defaultCalculation = calculateNeutralizer(1, 50, 4.8)
  return NextResponse.json(defaultCalculation)
}

export async function POST(request: NextRequest) {
  try {
    const body: NeutralizerRequest = await request.json()
    const { areaKm2 = 1, rainfallMm = 50, currentPH = 4.8 } = body

    const calculation = calculateNeutralizer(areaKm2, rainfallMm, currentPH)
    return NextResponse.json(calculation)
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    )
  }
}

function calculateNeutralizer(areaKm2: number, rainfallMm: number, currentPH: number) {
  // Calculate the amount of acid to neutralize
  // Formula: Based on pH deviation from neutral (7.0) and volume of rainfall
  const targetPH = 5.6 // Normal rain pH
  const phDeviation = Math.max(0, targetPH - currentPH)
  
  // Volume of rainfall in liters (1 mm rainfall over 1 km² = 1,000,000 liters)
  const rainfallVolume = areaKm2 * rainfallMm * 1000000 // liters
  
  // H+ concentration calculation
  const currentH = Math.pow(10, -currentPH)
  const targetH = Math.pow(10, -targetPH)
  const hToNeutralize = (currentH - targetH) * rainfallVolume // moles
  
  // CaCO3 required (1 mole CaCO3 neutralizes 2 moles H+)
  // Molecular weight of CaCO3 = 100 g/mol
  const caco3Moles = hToNeutralize / 2
  const caco3Kg = (caco3Moles * 100) / 1000
  
  // Round to practical values with buffer
  const recommendedKg = Math.ceil(caco3Kg * 1.2) // 20% buffer for efficiency losses

  return {
    timestamp: new Date().toISOString(),
    input: {
      affectedArea: {
        value: areaKm2,
        unit: "km²",
      },
      averageRainfall: {
        value: rainfallMm,
        unit: "mm",
      },
      currentPH: currentPH,
      targetPH: targetPH,
    },
    recommendation: {
      neutralizer: {
        name: "Calcium Carbonate (Limestone)",
        formula: "CaCO₃",
        purity: "95%",
      },
      quantity: {
        value: Math.max(recommendedKg, 1000), // Minimum practical amount
        unit: "kg",
      },
      application: {
        method: "Aerial spreading or ground application",
        frequency: "Before predicted acidic precipitation",
        coverage: "Even distribution across affected area",
      },
    },
    chemistry: {
      primaryReaction: "CaCO₃ + H₂SO₄ → CaSO₄ + H₂O + CO₂",
      secondaryReaction: "CaCO₃ + 2HNO₃ → Ca(NO₃)₂ + H₂O + CO₂",
      products: ["Calcium sulfate (gypsum)", "Calcium nitrate", "Water", "Carbon dioxide"],
      environmentalImpact: "Safe, naturally occurring compound",
    },
    alternatives: [
      {
        name: "Calcium Oxide (Quickite)",
        formula: "CaO",
        effectiveness: "Higher reactivity, faster neutralization",
        consideration: "Requires careful handling due to exothermic reaction",
      },
      {
        name: "Calcium Hydroxide (Slaked Lime)",
        formula: "Ca(OH)₂",
        effectiveness: "Good solubility, effective for water treatment",
        consideration: "More expensive than limestone",
      },
    ],
    notes: [
      "Quantities calculated with 20% buffer for efficiency losses",
      "Actual requirements may vary based on soil composition",
      "Professional environmental assessment recommended for large-scale application",
    ],
    lastUpdated: new Date().toISOString(),
  }
}
