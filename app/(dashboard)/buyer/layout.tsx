"use client"

import { AuthProvider } from "@/lib/auth-context"
import { DashboardShell } from "@/components/dashboard-shell"
import {
  LayoutDashboard, ShoppingCart, Heart, Send,
  MessageSquare, Settings, FileText, Clock
} from "lucide-react"

const buyerNav = [
  { label: "Overview", href: "/buyer", icon: <LayoutDashboard className="h-4 w-4" /> },
  { label: "My Orders", href: "/buyer/orders", icon: <ShoppingCart className="h-4 w-4" />, badge: 2 },
  { label: "My Offers", href: "/buyer/offers", icon: <Send className="h-4 w-4" />, badge: 4 },
  { label: "Watchlist", href: "/buyer/watchlist", icon: <Heart className="h-4 w-4" /> },
  { label: "Purchase History", href: "/buyer/history", icon: <Clock className="h-4 w-4" /> },
  { label: "Messages", href: "/buyer/messages", icon: <MessageSquare className="h-4 w-4" />, badge: 1 },
  { label: "Invoices", href: "/buyer/invoices", icon: <FileText className="h-4 w-4" /> },
  { label: "Settings", href: "/buyer/settings", icon: <Settings className="h-4 w-4" /> },
]

export default function BuyerLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <DashboardShell navItems={buyerNav} title="Buyer Dashboard">
        {children}
      </DashboardShell>
    </AuthProvider>
  )
}
