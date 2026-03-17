"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts"

const chartData = [
  { region: "Amazon", risk: 78, species: 1245 },
  { region: "Congo", risk: 62, species: 890 },
  { region: "Borneo", risk: 71, species: 756 },
  { region: "Coral Triangle", risk: 85, species: 2100 },
  { region: "Madagascar", risk: 89, species: 512 },
  { region: "Cerrado", risk: 54, species: 430 },
]

const chartConfig = {
  risk: {
    label: "Risk Level (%)",
    color: "var(--chart-4)",
  },
} satisfies ChartConfig

export function BiodiversityChart() {
  return (
    <Card className="bg-card border-border/50">
      <CardHeader>
        <CardTitle className="text-foreground">Biodiversity Risk by Region</CardTitle>
        <CardDescription className="text-muted-foreground">
          Habitat destruction risk levels across major ecosystems
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 30, left: 60, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" opacity={0.3} horizontal={true} vertical={false} />
            <XAxis 
              type="number" 
              stroke="var(--muted-foreground)" 
              fontSize={12}
              tickLine={false}
              axisLine={false}
              domain={[0, 100]}
              tickFormatter={(value) => `${value}%`}
            />
            <YAxis 
              type="category"
              dataKey="region" 
              stroke="var(--muted-foreground)" 
              fontSize={12}
              tickLine={false}
              axisLine={false}
              width={60}
            />
            <ChartTooltip 
              content={<ChartTooltipContent />}
              cursor={{ fill: 'var(--muted)', opacity: 0.3 }}
            />
            <Bar
              dataKey="risk"
              fill="var(--chart-4)"
              radius={[0, 4, 4, 0]}
              maxBarSize={24}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
