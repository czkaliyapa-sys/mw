"use client"

import { TrendingUp, Users, Package, MapPin } from "lucide-react"

const stats = [
  { icon: Users, label: "Active Traders", value: "2,500+", sublabel: "Buyers & Sellers" },
  { icon: Package, label: "Listed Products", value: "15,000+", sublabel: "Across 16 categories" },
  { icon: TrendingUp, label: "Trade Volume", value: "MWK 2.5B+", sublabel: "Monthly transactions" },
  { icon: MapPin, label: "Districts Covered", value: "28", sublabel: "All districts in Malawi" },
]

export function StatsSection() {
  return (
    <section className="border-b border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                <stat.icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-xl font-bold text-foreground md:text-2xl">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.sublabel}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
