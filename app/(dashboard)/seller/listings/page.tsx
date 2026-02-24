"use client"

import { useState } from "react"
import Link from "next/link"
import { Plus, Search, MoreHorizontal, Eye, Edit, Trash2, Package } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { formatPrice, timeAgo } from "@/lib/constants"

const DEMO_LISTINGS = [
  { uuid: "1", title: "Premium White Maize", category: "Maize", price: 45000, unit: "ton", quantity: 500, status: "active", views: 234, offers: 3, created_at: "2026-02-20T10:00:00Z", image: "/images/maize.jpg" },
  { uuid: "2", title: "Organic Soybeans - Grade A", category: "Soybeans", price: 85000, unit: "ton", quantity: 200, status: "active", views: 189, offers: 7, created_at: "2026-02-19T10:00:00Z", image: "/images/soybeans.jpg" },
  { uuid: "3", title: "Raw Groundnuts - Chalimbana", category: "Groundnuts", price: 120000, unit: "ton", quantity: 100, status: "active", views: 312, offers: 12, created_at: "2026-02-18T10:00:00Z", image: "/images/groundnuts.jpg" },
  { uuid: "4", title: "High-Protein Soybean Meal", category: "Soybeans", price: 110000, unit: "ton", quantity: 400, status: "pending", views: 0, offers: 0, created_at: "2026-02-22T10:00:00Z", image: "/images/soybeans.jpg" },
  { uuid: "5", title: "Dried Beans - Mixed", category: "Pulses & Beans", price: 68000, unit: "ton", quantity: 80, status: "sold_out", views: 156, offers: 2, created_at: "2026-02-10T10:00:00Z", image: "/images/groundnuts.jpg" },
]

const statusConfig: Record<string, { label: string; variant: "default" | "secondary" | "outline" | "destructive" }> = {
  active: { label: "Active", variant: "default" },
  pending: { label: "Pending Review", variant: "secondary" },
  rejected: { label: "Rejected", variant: "destructive" },
  sold_out: { label: "Sold Out", variant: "outline" },
  draft: { label: "Draft", variant: "outline" },
}

export default function SellerListings() {
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const filtered = DEMO_LISTINGS.filter((l) => {
    const matchSearch = l.title.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === "all" || l.status === statusFilter
    return matchSearch && matchStatus
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-foreground">My Listings</h2>
          <p className="text-sm text-muted-foreground">{DEMO_LISTINGS.length} total products</p>
        </div>
        <Button asChild>
          <Link href="/seller/listings/new">
            <Plus className="h-4 w-4 mr-2" /> Add New Product
          </Link>
        </Button>
      </div>

      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search listings..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[160px]"><SelectValue placeholder="Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="sold_out">Sold Out</SelectItem>
            <SelectItem value="draft">Draft</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <Package className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground">No listings found</h3>
          <p className="text-muted-foreground mt-1">Try adjusting your filters or add a new product.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((listing) => {
            const sc = statusConfig[listing.status] || statusConfig.draft
            return (
              <Card key={listing.uuid} className="border-border/60">
                <CardContent className="p-4">
                  <div className="flex gap-4">
                    <div className="w-20 h-20 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                      <img src={listing.image} alt={listing.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-semibold text-foreground">{listing.title}</h3>
                          <p className="text-sm text-muted-foreground">{listing.category} &middot; {timeAgo(listing.created_at)}</p>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <Badge variant={sc.variant}>{sc.label}</Badge>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <MoreHorizontal className="h-4 w-4" />
                                <span className="sr-only">Actions</span>
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem><Eye className="h-4 w-4 mr-2" />View</DropdownMenuItem>
                              <DropdownMenuItem><Edit className="h-4 w-4 mr-2" />Edit</DropdownMenuItem>
                              <DropdownMenuItem className="text-destructive"><Trash2 className="h-4 w-4 mr-2" />Delete</DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </div>
                      <div className="flex items-center gap-6 mt-2">
                        <div>
                          <span className="text-xs text-muted-foreground">Price</span>
                          <p className="text-sm font-bold text-primary">{formatPrice(listing.price)}/{listing.unit}</p>
                        </div>
                        <div>
                          <span className="text-xs text-muted-foreground">Stock</span>
                          <p className="text-sm font-semibold text-foreground">{listing.quantity} {listing.unit}s</p>
                        </div>
                        <div>
                          <span className="text-xs text-muted-foreground">Views</span>
                          <p className="text-sm font-semibold text-foreground">{listing.views}</p>
                        </div>
                        <div>
                          <span className="text-xs text-muted-foreground">Offers</span>
                          <p className="text-sm font-semibold text-foreground">{listing.offers}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
