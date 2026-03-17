"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Satellite, TreePine, Globe, Activity } from "lucide-react"
import Link from "next/link"

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1a1f2e_1px,transparent_1px),linear-gradient(to_bottom,#1a1f2e_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      
      {/* Glow Effects */}
      <div className="absolute left-1/4 top-0 -translate-x-1/2 h-[500px] w-[500px] rounded-full bg-primary/20 blur-[128px]" />
      <div className="absolute right-1/4 top-1/4 h-[300px] w-[300px] rounded-full bg-accent/10 blur-[96px]" />

      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
          <div className="flex flex-col gap-6">
            {/* SDG Badge */}
            <Badge variant="outline" className="w-fit border-primary/50 bg-primary/10 text-primary">
              <Globe className="mr-1.5 h-3 w-3" />
              SDG Goal 13: Climate Action
            </Badge>

            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance">
              Satellite-Powered{" "}
              <span className="text-primary">Climate Intelligence</span>
            </h1>

            <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
              Monitor environmental risks in real-time using AI and satellite data. 
              Detect deforestation, track biodiversity loss, predict acid rain, and 
              take action for a sustainable future.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Link href="/dashboard">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
                  Explore Dashboard
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
          
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-border/50">
              <div>
                <p className="text-2xl font-bold text-primary">2.4M+</p>
                <p className="text-sm text-muted-foreground">km² Monitored</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">99.2%</p>
                <p className="text-sm text-muted-foreground">AI Accuracy</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">156</p>
                <p className="text-sm text-muted-foreground">Countries</p>
              </div>
            </div>
          </div>

          {/* Hero Illustration */}
          <div className="relative hidden lg:block">
            <div className="relative aspect-square max-w-lg mx-auto">
              {/* Earth Visualization */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative h-72 w-72 rounded-full border border-primary/30 bg-gradient-to-br from-primary/20 to-transparent">
                  {/* Orbit Ring 1 */}
                  <div className="absolute inset-[-20px] rounded-full border border-dashed border-primary/20 animate-[spin_30s_linear_infinite]">
                    <div className="absolute -top-1.5 left-1/2 h-3 w-3 rounded-full bg-primary shadow-lg shadow-primary/50" />
                  </div>
                  {/* Orbit Ring 2 */}
                  <div className="absolute inset-[-50px] rounded-full border border-primary/10 animate-[spin_45s_linear_infinite_reverse]">
                    <div className="absolute -right-1.5 top-1/2 h-3 w-3 rounded-full bg-accent shadow-lg shadow-accent/50" />
                  </div>
                  {/* Center Icon */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/20 backdrop-blur-sm">
                      <Globe className="h-10 w-10 text-primary" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Cards */}
              <div className="absolute left-0 top-8 rounded-lg border border-border bg-card/80 backdrop-blur-sm p-3 shadow-xl animate-float">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary/20">
                    <TreePine className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Forest Cover</p>
                    <p className="text-sm font-semibold text-foreground">-2.3% YoY</p>
                  </div>
                </div>
              </div>

              <div className="absolute right-0 top-1/3 rounded-lg border border-border bg-card/80 backdrop-blur-sm p-3 shadow-xl animate-float-delayed">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-md bg-destructive/20">
                    <Activity className="h-4 w-4 text-destructive" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Risk Alert</p>
                    <p className="text-sm font-semibold text-foreground">High Priority</p>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-12 left-8 rounded-lg border border-border bg-card/80 backdrop-blur-sm p-3 shadow-xl animate-float">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-md bg-chart-2/20">
                    <Satellite className="h-4 w-4 text-chart-2" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Satellites</p>
                    <p className="text-sm font-semibold text-foreground">24 Active</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float 4s ease-in-out infinite 2s;
        }
      `}</style>
    </section>
  )
}
