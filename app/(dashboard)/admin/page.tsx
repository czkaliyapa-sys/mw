"use client"

import {
  Users, Package, ShoppingCart, DollarSign,
  ArrowUpRight, ArrowDownRight, TrendingUp,
  ShieldCheck, AlertTriangle, Clock
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { formatPrice, timeAgo } from "@/lib/constants"

const platformStats = [
  { label: "Total Revenue", value: "MWK 28.5M", change: "+18.2%", up: true, icon: <DollarSign className="h-5 w-5" />, sub: "Platform fees collected" },
  { label: "Active Users", value: "1,247", change: "+124", up: true, icon: <Users className="h-5 w-5" />, sub: "847 buyers, 400 sellers" },
  { label: "Active Listings", value: "683", change: "+45", up: true, icon: <Package className="h-5 w-5" />, sub: "87% approval rate" },
  { label: "Total Orders", value: "2,891", change: "+312", up: true, icon: <ShoppingCart className="h-5 w-5" />, sub: "This month" },
]

const pendingApprovals = [
  { uuid: "p1", title: "Organic Cassava Flour", seller: "Chipata Farm Co.", category: "Cassava", date: "2026-02-23T08:00:00Z" },
  { uuid: "p2", title: "Premium Tobacco Leaf", seller: "Kasungu Tobacco Ltd", category: "Tobacco", date: "2026-02-23T06:00:00Z" },
  { uuid: "p3", title: "Sun-dried Sweet Potatoes", seller: "Thyolo Farmers Coop", category: "Sweet Potatoes", date: "2026-02-22T20:00:00Z" },
  { uuid: "p4", title: "Grade A Cotton Lint", seller: "Balaka Cotton Estate", category: "Cotton", date: "2026-02-22T15:00:00Z" },
]

const recentTransactions = [
  { id: "TXN-4501", buyer: "ABC Trading Co.", seller: "Green Fields Farm", amount: 463500, fee: 13500, status: "completed", date: "2026-02-23T10:00:00Z" },
  { id: "TXN-4500", buyer: "Grain Plus Ltd", seller: "Phiri Agri Co.", amount: 875500, fee: 25500, status: "completed", date: "2026-02-22T14:00:00Z" },
  { id: "TXN-4499", buyer: "Malawi Feeds", amount: 343400, seller: "Dedza Cooperative", fee: 10200, status: "pending", date: "2026-02-22T09:00:00Z" },
  { id: "TXN-4498", buyer: "Export House Ltd", seller: "Banda Estates", amount: 1236000, fee: 36000, status: "completed", date: "2026-02-21T16:00:00Z" },
]

const categoryBreakdown = [
  { name: "Maize", percentage: 35, count: 239 },
  { name: "Soybeans", percentage: 22, count: 150 },
  { name: "Groundnuts", percentage: 18, count: 123 },
  { name: "Rice", percentage: 10, count: 68 },
  { name: "Tobacco", percentage: 8, count: 55 },
  { name: "Other", percentage: 7, count: 48 },
]

const recentUsers = [
  { name: "John Msiska", role: "seller", district: "Kasungu", date: "2026-02-23T07:00:00Z", verified: false },
  { name: "Sarah Chipeta", role: "buyer", district: "Blantyre", date: "2026-02-23T05:00:00Z", verified: true },
  { name: "Peter Nkhoma", role: "seller", district: "Lilongwe", date: "2026-02-22T18:00:00Z", verified: false },
]

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Platform Alert */}
      <div className="flex items-center gap-3 p-4 rounded-lg bg-accent/20 border border-accent/40">
        <AlertTriangle className="h-5 w-5 text-accent-foreground flex-shrink-0" />
        <div className="flex-1">
          <p className="text-sm font-medium text-foreground">4 products pending approval and 6 seller verifications waiting</p>
        </div>
        <Button variant="outline" size="sm">Review Now</Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {platformStats.map((stat) => (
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
              <p className="text-sm text-muted-foreground mt-0.5">{stat.sub}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pending Approvals */}
        <Card className="border-border/60">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Pending Approvals</CardTitle>
              <Badge variant="secondary">{pendingApprovals.length} new</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {pendingApprovals.map((item) => (
                <div key={item.uuid} className="flex items-start justify-between p-3 rounded-lg bg-muted/30">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-foreground truncate">{item.title}</p>
                    <p className="text-xs text-muted-foreground">{item.seller} &middot; {item.category}</p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                      <Clock className="h-3 w-3" /> {timeAgo(item.date)}
                    </p>
                  </div>
                  <div className="flex gap-1.5 flex-shrink-0 ml-2">
                    <Button size="sm" variant="default" className="h-7 px-2 text-xs">Approve</Button>
                    <Button size="sm" variant="outline" className="h-7 px-2 text-xs">Reject</Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Category Breakdown */}
        <Card className="border-border/60">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Category Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {categoryBreakdown.map((cat) => (
                <div key={cat.name}>
                  <div className="flex items-center justify-between text-sm mb-1.5">
                    <span className="font-medium text-foreground">{cat.name}</span>
                    <span className="text-muted-foreground">{cat.count} listings ({cat.percentage}%)</span>
                  </div>
                  <Progress value={cat.percentage} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* New Users */}
        <Card className="border-border/60">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Recent Registrations</CardTitle>
              <Button variant="ghost" size="sm">View all</Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentUsers.map((u, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
                  <Avatar className="h-9 w-9 bg-secondary text-secondary-foreground">
                    <AvatarFallback className="bg-secondary text-secondary-foreground text-xs font-semibold">
                      {u.name.split(" ").map((n) => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground flex items-center gap-1.5">
                      {u.name}
                      {u.verified && <ShieldCheck className="h-3.5 w-3.5 text-primary" />}
                    </p>
                    <p className="text-xs text-muted-foreground capitalize">{u.role} &middot; {u.district}</p>
                  </div>
                  <span className="text-xs text-muted-foreground">{timeAgo(u.date)}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Transactions */}
      <Card className="border-border/60">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">Recent Transactions</CardTitle>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="font-normal">
                <TrendingUp className="h-3 w-3 mr-1" /> 3% platform fee
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border text-xs text-muted-foreground">
                  <th className="text-left py-2 font-medium">Transaction</th>
                  <th className="text-left py-2 font-medium">Buyer</th>
                  <th className="text-left py-2 font-medium">Seller</th>
                  <th className="text-right py-2 font-medium">Amount</th>
                  <th className="text-right py-2 font-medium">Platform Fee</th>
                  <th className="text-center py-2 font-medium">Status</th>
                  <th className="text-right py-2 font-medium">Date</th>
                </tr>
              </thead>
              <tbody>
                {recentTransactions.map((tx) => (
                  <tr key={tx.id} className="border-b border-border/50 last:border-0">
                    <td className="py-3 text-sm font-mono font-semibold text-foreground">{tx.id}</td>
                    <td className="py-3 text-sm text-foreground">{tx.buyer}</td>
                    <td className="py-3 text-sm text-foreground">{tx.seller}</td>
                    <td className="py-3 text-sm font-semibold text-foreground text-right">{formatPrice(tx.amount)}</td>
                    <td className="py-3 text-sm font-semibold text-primary text-right">{formatPrice(tx.fee)}</td>
                    <td className="py-3 text-center">
                      <Badge className={`text-xs ${tx.status === "completed" ? "bg-green-100 text-green-800" : "bg-amber-100 text-amber-800"}`}>
                        {tx.status}
                      </Badge>
                    </td>
                    <td className="py-3 text-sm text-muted-foreground text-right">{timeAgo(tx.date)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
