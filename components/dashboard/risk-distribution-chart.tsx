"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"
import { PieChart, Pie, Cell, Legend, ResponsiveContainer } from "recharts"

const chartData = [
  { name: "Deforestation", value: 28, color: "var(--chart-1)" },
  { name: "Climate Change", value: 24, color: "var(--chart-4)" },
  { name: "Pollution", value: 18, color: "var(--chart-5)" },
  { name: "Habitat Loss", value: 16, color: "var(--chart-3)" },
  { name: "Acid Rain", value: 14, color: "var(--chart-2)" },
]

const chartConfig = {
  value: {
    label: "Percentage",
  },
  Deforestation: {
    label: "Deforestation",
    color: "var(--chart-1)",
  },
  "Climate Change": {
    label: "Climate Change",
    color: "var(--chart-4)",
  },
  Pollution: {
    label: "Pollution",
    color: "var(--chart-5)",
  },
  "Habitat Loss": {
    label: "Habitat Loss",
    color: "var(--chart-3)",
  },
  "Acid Rain": {
    label: "Acid Rain",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig

export function RiskDistributionChart() {
  return (
    <Card className="bg-card border-border/50">
      <CardHeader>
        <CardTitle className="text-foreground">Environmental Risk Distribution</CardTitle>
        <CardDescription className="text-muted-foreground">
          Breakdown of environmental threats by category
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent hideLabel />} />
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={2}
              dataKey="value"
              nameKey="name"
              strokeWidth={0}
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Legend 
              verticalAlign="bottom" 
              height={36}
              formatter={(value) => <span className="text-sm text-muted-foreground">{value}</span>}
            />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
