import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { TreePine, Bug, Flame, ThermometerSun, Wind, CloudRain } from "lucide-react"

const features = [
  {
    icon: TreePine,
    title: "Deforestation Detection",
    description: "AI-powered analysis of satellite imagery to detect and track forest loss in real-time across global regions.",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Bug,
    title: "Biodiversity Monitoring",
    description: "Track habitat loss and species endangerment using advanced machine learning on ecological data.",
    color: "text-chart-2",
    bgColor: "bg-chart-2/10",
  },
  {
    icon: Flame,
    title: "Forest Fire Alerts",
    description: "Early warning system for wildfires using thermal satellite data and predictive modeling.",
    color: "text-destructive",
    bgColor: "bg-destructive/10",
  },
  {
    icon: ThermometerSun,
    title: "Climate Impact Analysis",
    description: "Comprehensive assessment of climate change effects on ecosystems and communities.",
    color: "text-chart-3",
    bgColor: "bg-chart-3/10",
  },
  {
    icon: Wind,
    title: "Air Quality Index",
    description: "Real-time monitoring of atmospheric pollution levels and particulate matter concentrations.",
    color: "text-chart-5",
    bgColor: "bg-chart-5/10",
  },
  {
    icon: CloudRain,
    title: "Acid Rain Prediction",
    description: "Predictive modeling for acid rain formation with neutralization recommendations and quantity calculations.",
    color: "text-chart-4",
    bgColor: "bg-chart-4/10",
  },
]

export function Features() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Environmental Intelligence at Scale
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Our AI-powered platform monitors six critical environmental risk factors
            using satellite data from NASA and Copernicus.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} className="bg-card border-border/50 hover:border-primary/30 transition-colors">
              <CardHeader>
                <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${feature.bgColor}`}>
                  <feature.icon className={`h-6 w-6 ${feature.color}`} />
                </div>
                <CardTitle className="mt-4 text-foreground">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
