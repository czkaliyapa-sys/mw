"use client"

import { useState } from "react"
import { Search, CreditCard, Truck, CheckCircle, Clock, Package } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import { formatPrice, ORDER_STATUSES, timeAgo } from "@/lib/constants"
import { toast } from "sonner"

const DEMO_ORDERS = [
  { uuid: "ord-1", order_number: "ORD-2401", product: "Premium White Maize", seller: "Green Fields Farm", quantity: "10 tons", unit_price: 45000, total: 450000, platform_fee: 13500, status: "pending", created_at: "2026-02-22T10:00:00Z", image: "/images/maize.jpg" },
  { uuid: "ord-2", order_number: "ORD-2400", product: "Organic Soybeans", seller: "Phiri Agri Co.", quantity: "10 tons", unit_price: 85000, total: 850000, platform_fee: 25500, status: "paid", created_at: "2026-02-21T10:00:00Z", image: "/images/soybeans.jpg" },
  { uuid: "ord-3", order_number: "ORD-2399", product: "Raw Groundnuts", seller: "Banda Estates", quantity: "10 tons", unit_price: 120000, total: 1200000, platform_fee: 36000, status: "shipped", created_at: "2026-02-19T10:00:00Z", image: "/images/groundnuts.jpg" },
  { uuid: "ord-4", order_number: "ORD-2398", product: "Kilombero Rice", seller: "Northern Rice Mills", quantity: "5 tons", unit_price: 95000, total: 475000, platform_fee: 14250, status: "delivered", created_at: "2026-02-17T10:00:00Z", image: "/images/maize.jpg" },
  { uuid: "ord-5", order_number: "ORD-2395", product: "Dried Beans", seller: "Dedza Cooperative", quantity: "5 tons", unit_price: 68000, total: 340000, platform_fee: 10200, status: "completed", created_at: "2026-02-14T10:00:00Z", image: "/images/soybeans.jpg" },
]

const statusIcons: Record<string, React.ReactNode> = {
  pending: <Clock className="h-4 w-4" />,
  paid: <CreditCard className="h-4 w-4" />,
  shipped: <Truck className="h-4 w-4" />,
  delivered: <CheckCircle className="h-4 w-4" />,
  completed: <CheckCircle className="h-4 w-4" />,
}

export default function BuyerOrdersPage() {
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [payingOrder, setPayingOrder] = useState<string | null>(null)

  const filtered = DEMO_ORDERS.filter((o) => {
    const matchSearch = o.product.toLowerCase().includes(search.toLowerCase()) || o.order_number.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === "all" || o.status === statusFilter
    return matchSearch && matchStatus
  })

  function handlePayWithPayChangu(orderUuid: string) {
    // This would call: api.payments.initiate(orderUuid)
    // and redirect to PayChangu checkout
    toast.success("Redirecting to PayChangu for payment...")
    setPayingOrder(null)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-foreground">My Orders</h2>
        <p className="text-sm text-muted-foreground">{DEMO_ORDERS.length} total orders</p>
      </div>

      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search orders..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[160px]"><SelectValue placeholder="Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            {Object.entries(ORDER_STATUSES).map(([key, val]) => (
              <SelectItem key={key} value={key}>{val.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <Package className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground">No orders found</h3>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((order) => {
            const statusInfo = ORDER_STATUSES[order.status] || { label: order.status, color: "bg-gray-100 text-gray-800" }
            return (
              <Card key={order.uuid} className="border-border/60">
                <CardContent className="p-4">
                  <div className="flex gap-4">
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                      <img src={order.image} alt={order.product} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-mono font-semibold text-foreground">{order.order_number}</span>
                            <Badge className={`text-xs ${statusInfo.color}`}>
                              {statusIcons[order.status]} <span className="ml-1">{statusInfo.label}</span>
                            </Badge>
                          </div>
                          <p className="text-sm text-foreground mt-0.5">{order.product}</p>
                          <p className="text-xs text-muted-foreground">{order.seller} &middot; {order.quantity} &middot; {timeAgo(order.created_at)}</p>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <p className="text-base font-bold text-foreground">{formatPrice(order.total)}</p>
                          <p className="text-xs text-muted-foreground">Fee: {formatPrice(order.platform_fee)}</p>
                        </div>
                      </div>
                      {order.status === "pending" && (
                        <div className="mt-3">
                          <Dialog open={payingOrder === order.uuid} onOpenChange={(open) => setPayingOrder(open ? order.uuid : null)}>
                            <DialogTrigger asChild>
                              <Button size="sm">
                                <CreditCard className="h-3.5 w-3.5 mr-1.5" /> Pay Now with PayChangu
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Complete Payment</DialogTitle>
                                <DialogDescription>You are about to pay for order {order.order_number}</DialogDescription>
                              </DialogHeader>
                              <div className="space-y-3 py-4">
                                <div className="flex justify-between text-sm">
                                  <span className="text-muted-foreground">Product</span>
                                  <span className="font-medium text-foreground">{order.product}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                  <span className="text-muted-foreground">Quantity</span>
                                  <span className="font-medium text-foreground">{order.quantity}</span>
                                </div>
                                <Separator />
                                <div className="flex justify-between text-sm">
                                  <span className="text-muted-foreground">Subtotal</span>
                                  <span className="text-foreground">{formatPrice(order.total)}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                  <span className="text-muted-foreground">Platform Fee (3%)</span>
                                  <span className="text-foreground">{formatPrice(order.platform_fee)}</span>
                                </div>
                                <Separator />
                                <div className="flex justify-between">
                                  <span className="font-semibold text-foreground">Total</span>
                                  <span className="text-lg font-bold text-primary">{formatPrice(order.total + order.platform_fee)}</span>
                                </div>
                              </div>
                              <DialogFooter>
                                <Button variant="outline" onClick={() => setPayingOrder(null)}>Cancel</Button>
                                <Button onClick={() => handlePayWithPayChangu(order.uuid)}>
                                  <CreditCard className="h-4 w-4 mr-2" /> Pay {formatPrice(order.total + order.platform_fee)}
                                </Button>
                              </DialogFooter>
                            </DialogContent>
                          </Dialog>
                        </div>
                      )}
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
