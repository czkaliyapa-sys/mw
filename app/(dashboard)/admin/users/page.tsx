"use client"

import { useState } from "react"
import { Search, MoreHorizontal, ShieldCheck, ShieldOff, UserX, Mail, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { toast } from "sonner"
import { timeAgo } from "@/lib/constants"

const DEMO_USERS = [
  { id: 1, full_name: "James Banda", email: "james@greenfieldsfarm.mw", phone: "+265999123456", role: "seller", district: "Lilongwe", verified: true, status: "active", business_name: "Green Fields Farm", total_sales: 127, joined: "2025-03-15T00:00:00Z" },
  { id: 2, full_name: "Grace Phiri", email: "grace@phiriagri.mw", phone: "+265888234567", role: "seller", district: "Mzuzu", verified: true, status: "active", business_name: "Phiri Agri Co.", total_sales: 89, joined: "2025-05-20T00:00:00Z" },
  { id: 3, full_name: "David Chirwa", email: "david@abctrading.mw", phone: "+265111345678", role: "buyer", district: "Blantyre", verified: true, status: "active", business_name: "ABC Trading Co.", total_sales: 0, joined: "2025-06-10T00:00:00Z" },
  { id: 4, full_name: "Mary Nkhoma", email: "mary@nkhomafarm.mw", phone: "+265777456789", role: "seller", district: "Kasungu", verified: false, status: "pending", business_name: "Nkhoma Farm", total_sales: 0, joined: "2026-02-20T00:00:00Z" },
  { id: 5, full_name: "Peter Mwale", email: "peter@mwale.mw", phone: "+265666567890", role: "buyer", district: "Zomba", verified: false, status: "active", business_name: "", total_sales: 0, joined: "2026-02-18T00:00:00Z" },
  { id: 6, full_name: "Sarah Chipeta", email: "sarah@grainplus.mw", phone: "+265555678901", role: "buyer", district: "Blantyre", verified: true, status: "active", business_name: "Grain Plus Ltd", total_sales: 0, joined: "2025-08-01T00:00:00Z" },
  { id: 7, full_name: "Thomas Kamanga", email: "thomas@k.mw", phone: "+265444789012", role: "seller", district: "Dedza", verified: false, status: "suspended", business_name: "Kamanga Estate", total_sales: 12, joined: "2025-04-12T00:00:00Z" },
]

const roleColors: Record<string, string> = {
  seller: "bg-blue-100 text-blue-800",
  buyer: "bg-emerald-100 text-emerald-800",
  admin: "bg-amber-100 text-amber-800",
}

const statusColors: Record<string, string> = {
  active: "bg-green-100 text-green-800",
  pending: "bg-amber-100 text-amber-800",
  suspended: "bg-red-100 text-red-800",
}

export default function AdminUsersPage() {
  const [search, setSearch] = useState("")
  const [roleFilter, setRoleFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")

  const filtered = DEMO_USERS.filter((u) => {
    const q = search.toLowerCase()
    const matchSearch = u.full_name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || u.business_name.toLowerCase().includes(q)
    const matchRole = roleFilter === "all" || u.role === roleFilter
    const matchStatus = statusFilter === "all" || u.status === statusFilter
    return matchSearch && matchRole && matchStatus
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-foreground">Users Management</h2>
          <p className="text-sm text-muted-foreground">{DEMO_USERS.length} total users on the platform</p>
        </div>
        <div className="flex gap-2">
          <Badge variant="outline" className="px-3 py-1">
            {DEMO_USERS.filter((u) => u.role === "seller").length} Sellers
          </Badge>
          <Badge variant="outline" className="px-3 py-1">
            {DEMO_USERS.filter((u) => u.role === "buyer").length} Buyers
          </Badge>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search users by name, email, business..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
        </div>
        <Select value={roleFilter} onValueChange={setRoleFilter}>
          <SelectTrigger className="w-[130px]"><SelectValue placeholder="Role" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Roles</SelectItem>
            <SelectItem value="seller">Sellers</SelectItem>
            <SelectItem value="buyer">Buyers</SelectItem>
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[140px]"><SelectValue placeholder="Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="suspended">Suspended</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Card className="border-border/60">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">User</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Role</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">District</th>
                  <th className="text-center px-4 py-3 text-xs font-medium text-muted-foreground">Status</th>
                  <th className="text-center px-4 py-3 text-xs font-medium text-muted-foreground">Verified</th>
                  <th className="text-right px-4 py-3 text-xs font-medium text-muted-foreground">Joined</th>
                  <th className="text-right px-4 py-3 text-xs font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((user) => (
                  <tr key={user.id} className="border-b border-border/50 last:border-0 hover:bg-muted/30">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8 bg-secondary text-secondary-foreground">
                          <AvatarFallback className="bg-secondary text-secondary-foreground text-xs">
                            {user.full_name.split(" ").map((n) => n[0]).join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium text-foreground">{user.full_name}</p>
                          <p className="text-xs text-muted-foreground">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <Badge className={`text-xs capitalize ${roleColors[user.role]}`}>{user.role}</Badge>
                    </td>
                    <td className="px-4 py-3 text-sm text-foreground">{user.district}</td>
                    <td className="px-4 py-3 text-center">
                      <Badge className={`text-xs ${statusColors[user.status]}`}>{user.status}</Badge>
                    </td>
                    <td className="px-4 py-3 text-center">
                      {user.verified ? (
                        <ShieldCheck className="h-4 w-4 text-primary mx-auto" />
                      ) : (
                        <ShieldOff className="h-4 w-4 text-muted-foreground/50 mx-auto" />
                      )}
                    </td>
                    <td className="px-4 py-3 text-sm text-muted-foreground text-right">{timeAgo(user.joined)}</td>
                    <td className="px-4 py-3 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">User actions</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem><Eye className="h-4 w-4 mr-2" />View Profile</DropdownMenuItem>
                          <DropdownMenuItem><Mail className="h-4 w-4 mr-2" />Send Message</DropdownMenuItem>
                          {!user.verified && (
                            <DropdownMenuItem onClick={() => toast.success(`${user.full_name} verified`)}>
                              <ShieldCheck className="h-4 w-4 mr-2" />Verify User
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-destructive" onClick={() => toast.success(`${user.full_name} suspended`)}>
                            <UserX className="h-4 w-4 mr-2" />Suspend User
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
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
