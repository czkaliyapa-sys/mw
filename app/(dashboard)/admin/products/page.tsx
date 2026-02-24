"use client"

import { useState } from "react"
import { Search, CheckCircle, XCircle, Eye, MoreHorizontal, Package } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"
import { formatPrice, timeAgo } from "@/lib/constants"

const DEMO_PRODUCTS = [
  { uuid: "1", title: "Premium White Maize", seller: "Green Fields Farm", category: "Maize", price: 45000, unit: "ton", quantity: 500, status: "active", grade: "Premium", date: "2026-02-20T10:00:00Z" },
  { uuid: "2", title: "Organic Soybeans", seller: "Phiri Agri Co.", category: "Soybeans", price: 85000, unit: "ton", quantity: 200, status: "active", grade: "Grade A", date: "2026-02-19T10:00:00Z" },
  { uuid: "3", title: "Raw Groundnuts", seller: "Banda Estates", category: "Groundnuts", price: 120000, unit: "ton", quantity: 100, status: "active", grade: "Premium", date: "2026-02-18T10:00:00Z" },
  { uuid: "p1", title: "Organic Cassava Flour", seller: "Chipata Farm Co.", category: "Cassava", price: 35000, unit: "ton", quantity: 80, status: "pending", grade: "Grade A", date: "2026-02-23T08:00:00Z" },
  { uuid: "p2", title: "Premium Tobacco Leaf", seller: "Kasungu Tobacco", category: "Tobacco", price: 250000, unit: "ton", quantity: 30, status: "pending", grade: "Premium", date: "2026-02-23T06:00:00Z" },
  { uuid: "p3", title: "Sun-dried Sweet Potatoes", seller: "Thyolo Coop", category: "Sweet Potatoes", price: 28000, unit: "ton", quantity: 60, status: "pending", grade: "Standard", date: "2026-02-22T20:00:00Z" },
  { uuid: "p4", title: "Grade A Cotton Lint", seller: "Balaka Cotton", category: "Cotton", price: 180000, unit: "ton", quantity: 40, status: "pending", grade: "Grade A", date: "2026-02-22T15:00:00Z" },
  { uuid: "r1", title: "Low-Grade Maize", seller: "Unknown Seller", category: "Maize", price: 15000, unit: "ton", quantity: 1000, status: "rejected", grade: "Grade C", date: "2026-02-21T10:00:00Z" },
]

const statusColors: Record<string, string> = {
  active: "bg-green-100 text-green-800",
  pending: "bg-amber-100 text-amber-800",
  rejected: "bg-red-100 text-red-800",
}

export default function AdminProductsPage() {
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [rejectDialog, setRejectDialog] = useState<string | null>(null)
  const [rejectReason, setRejectReason] = useState("")

  const filtered = DEMO_PRODUCTS.filter((p) => {
    const q = search.toLowerCase()
    const matchSearch = p.title.toLowerCase().includes(q) || p.seller.toLowerCase().includes(q)
    const matchStatus = statusFilter === "all" || p.status === statusFilter
    return matchSearch && matchStatus
  })

  function handleApprove(uuid: string) {
    toast.success("Product approved and now visible on marketplace")
  }

  function handleReject() {
    if (!rejectReason.trim()) {
      toast.error("Please provide a reason for rejection")
      return
    }
    toast.success("Product rejected. Seller has been notified.")
    setRejectDialog(null)
    setRejectReason("")
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-foreground">Product Management</h2>
          <p className="text-sm text-muted-foreground">
            {DEMO_PRODUCTS.filter((p) => p.status === "pending").length} pending review
          </p>
        </div>
        <div className="flex gap-2">
          <Badge variant="default">{DEMO_PRODUCTS.filter((p) => p.status === "active").length} Active</Badge>
          <Badge variant="secondary">{DEMO_PRODUCTS.filter((p) => p.status === "pending").length} Pending</Badge>
        </div>
      </div>

      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search products..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[140px]"><SelectValue placeholder="Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="rejected">Rejected</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Card className="border-border/60">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Product</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Seller</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Category</th>
                  <th className="text-right px-4 py-3 text-xs font-medium text-muted-foreground">Price</th>
                  <th className="text-center px-4 py-3 text-xs font-medium text-muted-foreground">Status</th>
                  <th className="text-right px-4 py-3 text-xs font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((product) => (
                  <tr key={product.uuid} className="border-b border-border/50 last:border-0 hover:bg-muted/30">
                    <td className="px-4 py-3">
                      <div>
                        <p className="text-sm font-medium text-foreground">{product.title}</p>
                        <p className="text-xs text-muted-foreground">{product.grade} &middot; {product.quantity} {product.unit}s</p>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-foreground">{product.seller}</td>
                    <td className="px-4 py-3 text-sm text-foreground">{product.category}</td>
                    <td className="px-4 py-3 text-sm font-semibold text-foreground text-right">{formatPrice(product.price)}/{product.unit}</td>
                    <td className="px-4 py-3 text-center">
                      <Badge className={`text-xs ${statusColors[product.status]}`}>{product.status}</Badge>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        {product.status === "pending" && (
                          <>
                            <Button size="sm" variant="default" className="h-7 px-2 text-xs" onClick={() => handleApprove(product.uuid)}>
                              <CheckCircle className="h-3.5 w-3.5 mr-1" />Approve
                            </Button>
                            <Button size="sm" variant="outline" className="h-7 px-2 text-xs" onClick={() => setRejectDialog(product.uuid)}>
                              <XCircle className="h-3.5 w-3.5 mr-1" />Reject
                            </Button>
                          </>
                        )}
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-7 w-7">
                              <MoreHorizontal className="h-4 w-4" />
                              <span className="sr-only">More</span>
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem><Eye className="h-4 w-4 mr-2" />View Details</DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive"><XCircle className="h-4 w-4 mr-2" />Remove Listing</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Reject Dialog */}
      <Dialog open={!!rejectDialog} onOpenChange={(open) => { if (!open) setRejectDialog(null) }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reject Product</DialogTitle>
            <DialogDescription>The seller will be notified with the reason for rejection.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label>Reason for Rejection</Label>
              <Textarea
                placeholder="Explain why this product listing is being rejected..."
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                rows={4}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setRejectDialog(null)}>Cancel</Button>
            <Button variant="destructive" onClick={handleReject}>Reject Product</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
