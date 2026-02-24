"use client"

import Link from "next/link"
import { ShoppingCart, Send, Heart, Clock, ArrowUpRight, ArrowRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { formatPrice, timeAgo } from "@/lib/constants"

const stats = [
  { label: "Active Orders", value: "5", icon: <ShoppingCart className="h-5 w-5" /> },
  { label: "Pending Offers", value: "4", icon: <Send className="h-5 w-5" /> },
  { label: "Watchlist Items", value: "8", icon: <Heart className="h-5 w-5" /> },
  { label: "Total Spent", value: "MWK 12.4M", icon: <Clock className="h-5 w-5" /> },
]

const recentOrders = [
  { id: "ORD-2401", seller: "Green Fields Farm", product: "Premium White Maize", amount: 450000, status: "processing", date: "2026-02-22T10:00:00Z" },
  { id: "ORD-2399", seller: "Phiri Agri Co.", product: "Organic Soybeans", amount: 850000, status: "shipped", date: "2026-02-20T10:00:00Z" },
  { id: "ORD-2397", seller: "Banda Estates", product: "Raw Groundnuts", amount: 1200000, status: "delivered", date: "2026-02-18T10:00:00Z" },
]

const pendingOffers = [
  { product: "Premium White Maize", seller: "Green Fields Farm", your_offer: 43000, listed: 45000, status: "pending", date: "2026-02-22T14:00:00Z" },
  { product: "Raw Groundnuts", seller: "Banda Estates", your_offer: 115000, listed: 120000, status: "accepted", date: "2026-02-21T09:00:00Z" },
  { product: "Kilombero Rice", seller: "Northern Rice Mills", your_offer: 90000, listed: 95000, status: "rejected", date: "2026-02-20T16:00:00Z" },
]

const statusColors: Record<string, string> = {
  processing: "bg-blue-100 text-blue-800",
  shipped: "bg-cyan-100 text-cyan-800",
  delivered: "bg-emerald-100 text-emerald-800",
  pending: "bg-amber-100 text-amber-800",
  accepted: "bg-green-100 text-green-800",
  rejected: "bg-red-100 text-red-800",
}

export default function BuyerOverview() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-foreground">Welcome back</h2>
          <p className="text-sm text-muted-foreground">Here is your buying activity overview</p>
        </div>
        <Button asChild>
          <Link href="/marketplace">Browse Marketplace <ArrowRight className="ml-2 h-4 w-4" /></Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="border-border/60">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  {stat.icon}
                </div>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
              </div>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-sm text-muted-foreground mt-0.5">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-border/60">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Recent Orders</CardTitle>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/buyer/orders">View all</Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentOrders.map((order) => (
                <div key={order.id} className="flex items-center gap-4 p-3 rounded-lg bg-muted/30">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-foreground">{order.id}</span>
                      <Badge className={`text-xs ${statusColors[order.status]}`}>{order.status}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground truncate">{order.product} from {order.seller}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-foreground">{formatPrice(order.amount)}</p>
                    <p className="text-xs text-muted-foreground">{timeAgo(order.date)}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/60">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">My Offers</CardTitle>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/buyer/offers">View all</Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {pendingOffers.map((offer, i) => (
                <div key={i} className="p-3 rounded-lg border border-border">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-semibold text-foreground">{offer.product}</p>
                      <p className="text-xs text-muted-foreground">{offer.seller} &middot; {timeAgo(offer.date)}</p>
                    </div>
                    <Badge className={`text-xs ${statusColors[offer.status]}`}>{offer.status}</Badge>
                  </div>
                  <div className="flex gap-4 mt-2">
                    <div>
                      <span className="text-xs text-muted-foreground">Your Offer</span>
                      <p className="text-sm font-bold text-primary">{formatPrice(offer.your_offer)}/ton</p>
                    </div>
                    <div>
                      <span className="text-xs text-muted-foreground">Listed Price</span>
                      <p className="text-sm font-medium text-foreground">{formatPrice(offer.listed)}/ton</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
