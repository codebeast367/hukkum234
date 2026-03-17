import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  Globe, 
  Target, 
  Users, 
  Award,
  Leaf,
  ArrowRight,
  Mail,
  Building
} from "lucide-react"
import Link from "next/link"

const stats = [
  { value: "2.4M+", label: "km² Monitored Daily" },
  { value: "156", label: "Countries Covered" },
  { value: "99.2%", label: "AI Accuracy" },
  { value: "50+", label: "Research Partners" },
]

const team = [
  { name: "Dr. Sarah Chen", role: "Chief Scientific Officer", expertise: "Climate Science" },
  { name: "Marcus Rodriguez", role: "Lead AI Engineer", expertise: "Machine Learning" },
  { name: "Dr. Amara Okonkwo", role: "Biodiversity Director", expertise: "Ecology" },
  { name: "James Nakamura", role: "Satellite Operations", expertise: "Remote Sensing" },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="relative py-24 sm:py-32">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1a1f2e_1px,transparent_1px),linear-gradient(to_bottom,#1a1f2e_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
          <div className="absolute left-1/4 top-0 -translate-x-1/2 h-[400px] w-[400px] rounded-full bg-primary/10 blur-[128px]" />
          
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <Badge variant="outline" className="mb-4 border-primary/50 bg-primary/10 text-primary">
                <Globe className="mr-1.5 h-3 w-3" />
                About EcoWatch AI
              </Badge>
              <h1 className="text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl text-balance">
                Protecting Our Planet Through{" "}
                <span className="text-primary">AI-Powered Intelligence</span>
              </h1>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                We are a team of scientists, engineers, and environmentalists united by a single mission: 
                to leverage cutting-edge technology for the preservation of Earth&apos;s ecosystems and the 
                fight against climate change.
              </p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 border-y border-border/50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-3xl font-bold text-primary lg:text-4xl">{stat.value}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-2">
              <Card className="bg-card border-border/50">
                <CardContent className="p-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-6">
                    <Target className="h-6 w-6 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground mb-4">Our Mission</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    To provide accessible, real-time environmental intelligence that empowers governments, 
                    organizations, and communities to make informed decisions in the fight against climate 
                    change and biodiversity loss. We believe that timely, accurate data is the foundation 
                    for effective environmental action.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border/50">
                <CardContent className="p-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-6">
                    <Leaf className="h-6 w-6 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground mb-4">Our Vision</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    A world where environmental threats are detected and addressed before they become 
                    irreversible. We envision a future where AI and satellite technology serve as Earth&apos;s 
                    early warning system, enabling humanity to live in harmony with nature while supporting 
                    sustainable development for all.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* SDG 13 */}
        <section className="py-24 bg-card/50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-primary/30 bg-primary/5 p-8 lg:p-12">
              <div className="flex flex-col lg:flex-row lg:items-center gap-8">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-primary/20">
                  <span className="text-3xl font-bold text-primary">13</span>
                </div>
                <div className="flex-1">
                  <Badge className="mb-3 bg-primary/20 text-primary border-0">
                    UN Sustainable Development Goal
                  </Badge>
                  <h2 className="text-2xl font-bold text-foreground mb-3">Climate Action</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    EcoWatch AI is committed to supporting SDG Goal 13: Climate Action. Our platform 
                    directly contributes to targets including strengthening resilience and adaptive capacity 
                    to climate-related hazards, integrating climate change measures into policies, and 
                    improving education and awareness on climate change mitigation and impact reduction.
                  </p>
                </div>
                <Link href="/dashboard">
                  <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2 shrink-0">
                    Explore Dashboard
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-2xl font-bold text-foreground sm:text-3xl">Leadership Team</h2>
              <p className="mt-2 text-muted-foreground">
                World-class experts driving environmental innovation
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {team.map((member) => (
                <Card key={member.name} className="bg-card border-border/50 text-center">
                  <CardContent className="p-6">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                      <Users className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground">{member.name}</h3>
                    <p className="text-sm text-primary">{member.role}</p>
                    <p className="text-xs text-muted-foreground mt-1">{member.expertise}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-24 bg-card/50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl mb-4">Partner With Us</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              Join our network of governments, NGOs, and research institutions working together 
              to protect our planet&apos;s future.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
                <Mail className="h-4 w-4" />
                Contact Us
              </Button>
              <Button size="lg" variant="outline" className="border-border text-foreground hover:bg-secondary gap-2">
                <Building className="h-4 w-4" />
                For Organizations
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
