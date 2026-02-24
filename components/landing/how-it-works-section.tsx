"use client"

import { UserPlus, Search, Handshake, CreditCard } from "lucide-react"

const steps = [
  {
    icon: UserPlus,
    title: "Create Your Account",
    description: "Register as a buyer or seller. Companies, cooperatives, and individuals are all welcome.",
    step: "01",
  },
  {
    icon: Search,
    title: "Browse or List Produce",
    description: "Sellers list their agricultural products with quality grades, pricing, and origin details.",
    step: "02",
  },
  {
    icon: Handshake,
    title: "Negotiate & Make Offers",
    description: "Buyers can purchase directly or make offers. Negotiate pricing on bulk orders just like eBay.",
    step: "03",
  },
  {
    icon: CreditCard,
    title: "Secure Payment & Delivery",
    description: "Pay securely via PayChangu (mobile money & cards). Only 2-3% platform fee per transaction.",
    step: "04",
  },
]

export function HowItWorksSection() {
  return (
    <section className="bg-background py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">How It Works</p>
          <h2 className="mt-1 text-2xl font-bold text-foreground md:text-3xl">
            Start Trading in Minutes
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
            Whether you{"'"}re a smallholder farmer or a large exporter, our platform makes agricultural trade simple and transparent.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-4">
          {steps.map((s, i) => (
            <div key={s.step} className="relative text-center">
              {i < steps.length - 1 && (
                <div className="absolute left-1/2 top-8 hidden h-0.5 w-full bg-border md:block" />
              )}
              <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                <s.icon className="h-7 w-7 text-primary" />
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-accent-foreground">
                  {s.step}
                </span>
              </div>
              <h3 className="mt-4 text-sm font-semibold text-foreground">{s.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
