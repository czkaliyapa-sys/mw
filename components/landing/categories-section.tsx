"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Wheat, Bean, Nut, Leaf, Coffee, Shirt } from "lucide-react"
import { Button } from "@/components/ui/button"

const categories = [
  { name: "Maize", slug: "maize", icon: Wheat, image: "/images/maize.jpg", count: "3,200+" },
  { name: "Soybeans", slug: "soybeans", icon: Bean, image: "/images/soybeans.jpg", count: "1,800+" },
  { name: "Groundnuts", slug: "groundnuts", icon: Nut, image: "/images/groundnuts.jpg", count: "2,100+" },
  { name: "Rice", slug: "rice", icon: Wheat, image: "/images/maize.jpg", count: "950+" },
  { name: "Tobacco", slug: "tobacco", icon: Leaf, image: "/images/soybeans.jpg", count: "1,400+" },
  { name: "Tea", slug: "tea", icon: Coffee, image: "/images/groundnuts.jpg", count: "720+" },
  { name: "Cotton", slug: "cotton", icon: Shirt, image: "/images/maize.jpg", count: "560+" },
  { name: "Pulses & Beans", slug: "pulses-beans", icon: Bean, image: "/images/soybeans.jpg", count: "1,100+" },
]

export function CategoriesSection() {
  return (
    <section className="bg-background py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">Categories</p>
            <h2 className="mt-1 text-2xl font-bold text-foreground md:text-3xl">
              Browse by Produce Type
            </h2>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground">
              Explore Malawi{"'"}s finest agricultural raw materials, from staple crops to high-value exports.
            </p>
          </div>
          <Link href="/marketplace" className="hidden md:block">
            <Button variant="outline" size="sm" className="gap-2">
              View All <ArrowRight className="h-3 w-3" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/marketplace?category=${cat.slug}`}
              className="group relative overflow-hidden rounded-xl border border-border bg-card transition-all hover:shadow-md hover:border-primary/20"
            >
              <div className="relative aspect-[3/2] overflow-hidden">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-card">{cat.name}</h3>
                    <p className="text-[10px] text-card/70">{cat.count} listings</p>
                  </div>
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-card/20 backdrop-blur transition-colors group-hover:bg-primary">
                    <cat.icon className="h-4 w-4 text-card" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-6 flex justify-center md:hidden">
          <Link href="/marketplace">
            <Button variant="outline" size="sm" className="gap-2">
              View All Categories <ArrowRight className="h-3 w-3" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
