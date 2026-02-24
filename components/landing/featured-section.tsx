"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ProductCard } from "@/components/product-card"

const sampleProducts = [
  {
    uuid: "demo-1",
    title: "Premium White Maize - Grade A, Kasungu District",
    price: 85000,
    currency: "MWK",
    unit: "ton",
    category_name: "Maize",
    primary_image: "/images/maize.jpg",
    origin_district: "Kasungu",
    quality_grade: "grade_a",
    seller_first_name: "James",
    seller_last_name: "Phiri",
    seller_company: "Phiri Agri-Trade Ltd",
    seller_verified: 1,
    views_count: 342,
    allows_offers: 1,
    quantity_available: "500",
    created_at: "2026-02-20T10:00:00Z",
    featured: 1,
  },
  {
    uuid: "demo-2",
    title: "Organic Soybeans - Freshly Harvested, Mchinji",
    price: 120000,
    currency: "MWK",
    unit: "ton",
    category_name: "Soybeans",
    primary_image: "/images/soybeans.jpg",
    origin_district: "Mchinji",
    quality_grade: "organic",
    seller_first_name: "Grace",
    seller_last_name: "Banda",
    seller_company: "Banda Cooperative",
    seller_verified: 1,
    views_count: 218,
    allows_offers: 1,
    is_organic: 1,
    quantity_available: "200",
    created_at: "2026-02-19T14:00:00Z",
    featured: 1,
  },
  {
    uuid: "demo-3",
    title: "Raw Groundnuts - Chalimbana Variety, Lilongwe",
    price: 95000,
    currency: "MWK",
    unit: "ton",
    category_name: "Groundnuts",
    primary_image: "/images/groundnuts.jpg",
    origin_district: "Lilongwe",
    quality_grade: "premium",
    seller_first_name: "Chisomo",
    seller_last_name: "Ngoma",
    seller_company: "Ngoma Farm Supplies",
    seller_verified: 0,
    views_count: 156,
    allows_offers: 1,
    quantity_available: "150",
    created_at: "2026-02-18T08:00:00Z",
  },
  {
    uuid: "demo-4",
    title: "Dried Yellow Maize - Bulk Export Quality",
    price: 78000,
    currency: "MWK",
    unit: "ton",
    category_name: "Maize",
    primary_image: "/images/maize.jpg",
    origin_district: "Salima",
    quality_grade: "grade_b",
    seller_first_name: "Patrick",
    seller_last_name: "Kumwenda",
    seller_company: "Salima Grains Co",
    seller_verified: 1,
    views_count: 89,
    allows_offers: 1,
    quantity_available: "1000",
    created_at: "2026-02-17T12:00:00Z",
  },
]

export function FeaturedSection() {
  return (
    <section className="bg-muted/50 py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">Featured Listings</p>
            <h2 className="mt-1 text-2xl font-bold text-foreground md:text-3xl">
              Top Produce Available Now
            </h2>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground">
              Premium products from verified sellers, ready for bulk purchase and export.
            </p>
          </div>
          <Link href="/marketplace" className="hidden md:block">
            <Button variant="outline" size="sm" className="gap-2">
              View All <ArrowRight className="h-3 w-3" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {sampleProducts.map((product) => (
            <ProductCard key={product.uuid} product={product} />
          ))}
        </div>

        <div className="mt-6 flex justify-center md:hidden">
          <Link href="/marketplace">
            <Button variant="outline" size="sm" className="gap-2">
              View All Listings <ArrowRight className="h-3 w-3" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
