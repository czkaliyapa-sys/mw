"use client"

import { AuthProvider } from "@/lib/auth-context"
import { DashboardShell } from "@/components/dashboard-shell"
import {
  LayoutDashboard, Package, Tags, ShoppingCart,
  MessageSquare, Star, Settings, BarChart3
} from "lucide-react"

const sellerNav = [
  { label: "Overview", href: "/seller", icon: <LayoutDashboard className="h-4 w-4" /> },
  { label: "My Listings", href: "/seller/listings", icon: <Package className="h-4 w-4" />, badge: 12 },
  { label: "Add Product", href: "/seller/listings/new", icon: <Tags className="h-4 w-4" /> },
  { label: "Orders", href: "/seller/orders", icon: <ShoppingCart className="h-4 w-4" />, badge: 3 },
  { label: "Offers", href: "/seller/offers", icon: <BarChart3 className="h-4 w-4" />, badge: 5 },
  { label: "Messages", href: "/seller/messages", icon: <MessageSquare className="h-4 w-4" />, badge: 2 },
  { label: "Reviews", href: "/seller/reviews", icon: <Star className="h-4 w-4" /> },
  { label: "Settings", href: "/seller/settings", icon: <Settings className="h-4 w-4" /> },
]

export default function SellerLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <DashboardShell navItems={sellerNav} title="Seller Dashboard">
        {children}
      </DashboardShell>
    </AuthProvider>
  )
}
