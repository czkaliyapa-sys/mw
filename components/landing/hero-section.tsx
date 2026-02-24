"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowRight, Search, ShieldCheck, Globe, TrendingUp } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"

export function HeroSection() {
  const [search, setSearch] = useState("")
  const router = useRouter()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (search.trim()) {
      router.push(`/marketplace?q=${encodeURIComponent(search)}`)
    }
  }

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/hero-farm.jpg"
          alt="Malawian farmland"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/85 via-foreground/70 to-foreground/40" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-20 md:py-32">
        <div className="max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-1.5 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs font-medium text-primary-foreground">
              Malawi{"'"}s Leading Agricultural Marketplace
            </span>
          </div>

          <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight text-primary-foreground md:text-6xl">
            Trade Agricultural{" "}
            <span className="text-accent">Raw Materials</span>{" "}
            with Confidence
          </h1>

          <p className="mt-4 max-w-lg text-pretty text-base leading-relaxed text-primary-foreground/80 md:text-lg">
            Connect with verified farmers, cooperatives, and exporters across Malawi.
            Buy and sell maize, soybeans, groundnuts, and more in a trusted B2B marketplace.
          </p>

          <form onSubmit={handleSearch} className="mt-8 flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search for maize, soybeans, groundnuts..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-12 bg-card pl-10 text-card-foreground border-0 shadow-lg"
              />
            </div>
            <Button type="submit" size="lg" className="h-12 px-6 bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg">
              Search
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </form>

          <div className="mt-6 flex flex-wrap gap-2">
            {["Maize", "Soybeans", "Groundnuts", "Rice", "Tobacco"].map((tag) => (
              <Link
                key={tag}
                href={`/marketplace?category=${tag.toLowerCase()}`}
                className="rounded-full bg-primary-foreground/10 px-3 py-1 text-xs font-medium text-primary-foreground/80 backdrop-blur transition-colors hover:bg-primary-foreground/20"
              >
                {tag}
              </Link>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-primary-foreground/70">
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-accent" /> Verified Sellers
            </span>
            <span className="flex items-center gap-2">
              <Globe className="h-4 w-4 text-accent" /> Export Ready
            </span>
            <span className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-accent" /> Competitive Pricing
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
