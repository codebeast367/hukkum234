"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"

const chartData = [
  { month: "Jan", temperature: 1.2, co2: 415, deforestation: 2.1 },
  { month: "Feb", temperature: 1.3, co2: 416, deforestation: 2.3 },
  { month: "Mar", temperature: 1.1, co2: 418, deforestation: 2.5 },
  { month: "Apr", temperature: 1.4, co2: 420, deforestation: 2.8 },
  { month: "May", temperature: 1.5, co2: 421, deforestation: 3.1 },
  { month: "Jun", temperature: 1.6, co2: 422, deforestation: 3.4 },
  { month: "Jul", temperature: 1.8, co2: 419, deforestation: 3.2 },
  { month: "Aug", temperature: 1.7, co2: 417, deforestation: 2.9 },
  { month: "Sep", temperature: 1.5, co2: 416, deforestation: 2.6 },
  { month: "Oct", temperature: 1.4, co2: 418, deforestation: 2.4 },
  { month: "Nov", temperature: 1.3, co2: 419, deforestation: 2.2 },
  { month: "Dec", temperature: 1.2, co2: 420, deforestation: 2.1 },
]

const chartConfig = {
  temperature: {
    label: "Temp Anomaly (°C)",
    color: "var(--chart-4)",
  },
  deforestation: {
    label: "Deforestation (M ha)",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig

export function ClimateChart() {
  return (
    <Card className="bg-card border-border/50">
      <CardHeader>
        <CardTitle className="text-foreground">Climate Trend Analysis</CardTitle>
        <CardDescription className="text-muted-foreground">
          Temperature anomaly and deforestation rates over the past 12 months
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <LineChart data={chartData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" opacity={0.3} />
            <XAxis 
              dataKey="month" 
              stroke="var(--muted-foreground)" 
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis 
              yAxisId="left"
              stroke="var(--muted-foreground)" 
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `${value}°C`}
            />
            <YAxis 
              yAxisId="right"
              orientation="right"
              stroke="var(--muted-foreground)" 
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `${value}M`}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="temperature"
              stroke="var(--chart-4)"
              strokeWidth={2}
              dot={{ fill: "var(--chart-4)", strokeWidth: 0, r: 3 }}
              activeDot={{ r: 5, strokeWidth: 0 }}
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="deforestation"
              stroke="var(--chart-1)"
              strokeWidth={2}
              dot={{ fill: "var(--chart-1)", strokeWidth: 0, r: 3 }}
              activeDot={{ r: 5, strokeWidth: 0 }}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
