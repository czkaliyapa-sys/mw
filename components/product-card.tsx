"use client"

import Link from "next/link"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Star, Eye, Tag, ShieldCheck } from "lucide-react"
import { formatPrice, timeAgo } from "@/lib/constants"

interface ProductCardProps {
  product: {
    uuid: string
    title: string
    price: string | number
    currency?: string
    unit: string
    category_name: string
    category_slug?: string
    primary_image?: string
    origin_district?: string
    quality_grade?: string
    seller_first_name?: string
    seller_last_name?: string
    seller_company?: string
    seller_verified?: number | boolean
    views_count?: number
    offer_count?: number
    allows_offers?: number | boolean
    is_organic?: number | boolean
    featured?: number | boolean
    quantity_available?: string | number
    created_at?: string
  }
}

export function ProductCard({ product }: ProductCardProps) {
  const imageUrl = product.primary_image || "/images/maize.jpg"
  const sellerName = product.seller_company || `${product.seller_first_name} ${product.seller_last_name}`

  return (
    <Link href={`/marketplace/${product.uuid}`}>
      <Card className="group overflow-hidden border border-border transition-all hover:shadow-lg hover:border-primary/20 h-full">
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <Image
            src={imageUrl}
            alt={product.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 to-transparent" />

          <div className="absolute left-2 top-2 flex flex-wrap gap-1">
            {product.featured ? (
              <Badge className="bg-accent text-accent-foreground text-[10px] font-semibold">Featured</Badge>
            ) : null}
            {product.is_organic ? (
              <Badge className="bg-primary text-primary-foreground text-[10px]">Organic</Badge>
            ) : null}
            {product.allows_offers ? (
              <Badge variant="secondary" className="text-[10px]">
                <Tag className="mr-1 h-2.5 w-2.5" /> Offers
              </Badge>
            ) : null}
          </div>

          <div className="absolute bottom-2 left-2 right-2 flex items-end justify-between">
            <Badge variant="secondary" className="bg-card/90 text-card-foreground text-[10px]">
              {product.category_name}
            </Badge>
            {product.views_count ? (
              <span className="flex items-center gap-1 text-[10px] text-card">
                <Eye className="h-3 w-3" /> {product.views_count}
              </span>
            ) : null}
          </div>
        </div>

        <CardContent className="p-3">
          <h3 className="text-sm font-semibold leading-snug text-card-foreground line-clamp-2 group-hover:text-primary transition-colors">
            {product.title}
          </h3>

          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-lg font-bold text-primary">
              {formatPrice(product.price, product.currency)}
            </span>
            <span className="text-xs text-muted-foreground">/ {product.unit?.replace("_", " ")}</span>
          </div>

          {product.quantity_available && (
            <p className="mt-1 text-xs text-muted-foreground">
              {Number(product.quantity_available).toLocaleString()} {product.unit?.replace("_", " ")} available
            </p>
          )}

          <div className="mt-2 flex items-center justify-between border-t border-border pt-2">
            <div className="flex items-center gap-1">
              <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-[8px] font-bold text-primary">
                  {product.seller_first_name?.[0]}
                </span>
              </div>
              <span className="text-xs text-muted-foreground truncate max-w-[100px]">{sellerName}</span>
              {product.seller_verified ? (
                <ShieldCheck className="h-3 w-3 text-primary" />
              ) : null}
            </div>

            {product.origin_district && (
              <span className="flex items-center gap-0.5 text-[10px] text-muted-foreground">
                <MapPin className="h-2.5 w-2.5" /> {product.origin_district}
              </span>
            )}
          </div>

          {product.created_at && (
            <p className="mt-1 text-[10px] text-muted-foreground">{timeAgo(product.created_at)}</p>
          )}
        </CardContent>
      </Card>
    </Link>
  )
}
