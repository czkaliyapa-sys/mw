"use client"

import Link from "next/link"
import { Wheat } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-sidebar text-sidebar-foreground">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sidebar-primary">
                <Wheat className="h-4 w-4 text-sidebar-primary-foreground" />
              </div>
              <span className="text-base font-bold">Malawi Produce</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-sidebar-foreground/70">
              The premier B2B marketplace for Malawian agricultural raw materials. Connecting farmers, cooperatives, and exporters.
            </p>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-sidebar-foreground/50">
              Marketplace
            </h4>
            <ul className="flex flex-col gap-2 text-sm text-sidebar-foreground/70">
              <li><Link href="/marketplace?category=maize" className="hover:text-sidebar-foreground transition-colors">Maize</Link></li>
              <li><Link href="/marketplace?category=soybeans" className="hover:text-sidebar-foreground transition-colors">Soybeans</Link></li>
              <li><Link href="/marketplace?category=groundnuts" className="hover:text-sidebar-foreground transition-colors">Groundnuts</Link></li>
              <li><Link href="/marketplace?category=rice" className="hover:text-sidebar-foreground transition-colors">Rice</Link></li>
              <li><Link href="/marketplace" className="hover:text-sidebar-foreground transition-colors">All Categories</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-sidebar-foreground/50">
              Platform
            </h4>
            <ul className="flex flex-col gap-2 text-sm text-sidebar-foreground/70">
              <li><Link href="/how-it-works" className="hover:text-sidebar-foreground transition-colors">How It Works</Link></li>
              <li><Link href="/register?role=seller" className="hover:text-sidebar-foreground transition-colors">Sell on Malawi Produce</Link></li>
              <li><Link href="/register?role=buyer" className="hover:text-sidebar-foreground transition-colors">Start Buying</Link></li>
              <li><Link href="/login" className="hover:text-sidebar-foreground transition-colors">Sign In</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-sidebar-foreground/50">
              Contact
            </h4>
            <ul className="flex flex-col gap-2 text-sm text-sidebar-foreground/70">
              <li>info@malawiproduce.com</li>
              <li>+265 999 000 000</li>
              <li>Lilongwe, Malawi</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-sidebar-border pt-6 md:flex-row">
          <p className="text-xs text-sidebar-foreground/50">
            {new Date().getFullYear()} Malawi Produce. All rights reserved. Payments powered by PayChangu.
          </p>
          <div className="flex gap-4 text-xs text-sidebar-foreground/50">
            <Link href="#" className="hover:text-sidebar-foreground">Privacy Policy</Link>
            <Link href="#" className="hover:text-sidebar-foreground">Terms of Service</Link>
            <Link href="#" className="hover:text-sidebar-foreground">Support</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
