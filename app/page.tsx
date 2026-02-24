"use client"

import { AuthProvider } from "@/lib/auth-context"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { HeroSection } from "@/components/landing/hero-section"
import { CategoriesSection } from "@/components/landing/categories-section"
import { FeaturedSection } from "@/components/landing/featured-section"
import { HowItWorksSection } from "@/components/landing/how-it-works-section"
import { StatsSection } from "@/components/landing/stats-section"
import { CTASection } from "@/components/landing/cta-section"

export default function HomePage() {
  return (
    <AuthProvider>
      <div className="flex min-h-screen flex-col bg-background">
        <SiteHeader />
        <main className="flex-1">
          <HeroSection />
          <StatsSection />
          <CategoriesSection />
          <FeaturedSection />
          <HowItWorksSection />
          <CTASection />
        </main>
        <SiteFooter />
      </div>
    </AuthProvider>
  )
}
