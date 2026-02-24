import Link from "next/link"
import { ArrowRight, ShieldCheck, Globe, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CTASection() {
  return (
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-balance">
          Ready to Trade Malawian Produce?
        </h2>
        <p className="mt-4 text-lg opacity-90 max-w-2xl mx-auto text-pretty">
          Join hundreds of verified traders, exporters, and agribusinesses on the most trusted
          agricultural marketplace in Malawi. Start buying or selling today.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button asChild size="lg" variant="secondary" className="text-base font-semibold px-8">
            <Link href="/register">
              Create Free Account <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="text-base border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 px-8">
            <Link href="/marketplace">
              Browse Marketplace
            </Link>
          </Button>
        </div>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
          <div className="flex flex-col items-center gap-2">
            <ShieldCheck className="h-8 w-8 opacity-80" />
            <span className="text-sm font-medium opacity-90">Verified Sellers</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Globe className="h-8 w-8 opacity-80" />
            <span className="text-sm font-medium opacity-90">Export Ready</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <TrendingUp className="h-8 w-8 opacity-80" />
            <span className="text-sm font-medium opacity-90">Fair Market Prices</span>
          </div>
        </div>
      </div>
    </section>
  )
}
