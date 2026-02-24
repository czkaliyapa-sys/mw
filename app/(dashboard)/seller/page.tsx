"use client"

import { Package, DollarSign, ShoppingCart, TrendingUp, Eye, ArrowUpRight, ArrowDownRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { formatPrice } from "@/lib/constants"

const stats = [
  { label: "Total Revenue", value: "MWK 4,520,000", change: "+12.5%", up: true, icon: <DollarSign className="h-5 w-5" /> },
  { label: "Active Listings", value: "12", change: "+2", up: true, icon: <Package className="h-5 w-5" /> },
  { label: "Total Orders", value: "47", change: "+8", up: true, icon: <ShoppingCart className="h-5 w-5" /> },
  { label: "Profile Views", value: "1,234", change: "-3%", up: false, icon: <Eye className="h-5 w-5" /> },
]

const recentOrders = [
  { id: "ORD-2401", buyer: "ABC Trading Co.", product: "Premium White Maize", amount: 450000, quantity: "10 tons", status: "processing", date: "2026-02-22" },
  { id: "ORD-2400", buyer: "Grain Plus Ltd", product: "Organic Soybeans", amount: 850000, quantity: "10 tons", status: "shipped", date: "2026-02-21" },
  { id: "ORD-2399", buyer: "Malawi Feeds", product: "High-Protein Soybean Meal", amount: 330000, quantity: "3 tons", status: "delivered", date: "2026-02-20" },
  { id: "ORD-2398", buyer: "Export House Ltd", product: "Raw Groundnuts", amount: 1200000, quantity: "10 tons", status: "completed", date: "2026-02-19" },
]

const recentOffers = [
  { buyer: "Northern Mills", product: "Premium White Maize", offer_price: 43000, listed_price: 45000, quantity: "50 tons" },
  { buyer: "Chipiku Stores", product: "Organic Soybeans", offer_price: 82000, listed_price: 85000, quantity: "20 tons" },
  { buyer: "Illovo Sugar", product: "Raw Groundnuts", offer_price: 115000, listed_price: 120000, quantity: "30 tons" },
]

const statusColors: Record<string, string> = {
  processing: "bg-blue-100 text-blue-800",
  shipped: "bg-cyan-100 text-cyan-800",
  delivered: "bg-emerald-100 text-emerald-800",
  completed: "bg-green-100 text-green-800",
}

export default function SellerOverview() {
  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="border-border/60">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  {stat.icon}
                </div>
                <div className={`flex items-center gap-0.5 text-xs font-medium ${stat.up ? "text-emerald-600" : "text-red-500"}`}>
                  {stat.up ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                  {stat.change}
                </div>
              </div>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-sm text-muted-foreground mt-0.5">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Recent Orders */}
        <Card className="lg:col-span-3 border-border/60">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Recent Orders</CardTitle>
              <Badge variant="secondary" className="font-normal">3 pending</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentOrders.map((order) => (
                <div key={order.id} className="flex items-center gap-4 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-foreground">{order.id}</span>
                      <Badge className={`text-xs ${statusColors[order.status] || "bg-gray-100 text-gray-800"}`}>
                        {order.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mt-0.5 truncate">{order.buyer} &middot; {order.product}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-sm font-semibold text-foreground">{formatPrice(order.amount)}</p>
                    <p className="text-xs text-muted-foreground">{order.quantity}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Offers */}
        <Card className="lg:col-span-2 border-border/60">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Incoming Offers</CardTitle>
              <Badge variant="secondary" className="font-normal">5 new</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentOffers.map((offer, i) => (
                <div key={i} className="p-3 rounded-lg border border-border">
                  <p className="text-sm font-semibold text-foreground">{offer.buyer}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{offer.product} &middot; {offer.quantity}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <div>
                      <span className="text-xs text-muted-foreground">Offer</span>
                      <p className="text-sm font-bold text-primary">{formatPrice(offer.offer_price)}/ton</p>
                    </div>
                    <TrendingUp className="h-3 w-3 text-muted-foreground" />
                    <div>
                      <span className="text-xs text-muted-foreground">Listed</span>
                      <p className="text-sm font-medium text-foreground">{formatPrice(offer.listed_price)}/ton</p>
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
