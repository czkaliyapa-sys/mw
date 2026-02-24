"use client"

import { AuthProvider } from "@/lib/auth-context"
import { DashboardShell } from "@/components/dashboard-shell"
import {
  LayoutDashboard, Users, Package, ShoppingCart,
  DollarSign, Shield, Settings, BarChart3, Flag, FileText
} from "lucide-react"

const adminNav = [
  { label: "Dashboard", href: "/admin", icon: <LayoutDashboard className="h-4 w-4" /> },
  { label: "Users", href: "/admin/users", icon: <Users className="h-4 w-4" /> },
  { label: "Products", href: "/admin/products", icon: <Package className="h-4 w-4" />, badge: 4 },
  { label: "Orders", href: "/admin/orders", icon: <ShoppingCart className="h-4 w-4" /> },
  { label: "Revenue", href: "/admin/revenue", icon: <DollarSign className="h-4 w-4" /> },
  { label: "Analytics", href: "/admin/analytics", icon: <BarChart3 className="h-4 w-4" /> },
  { label: "Reports", href: "/admin/reports", icon: <Flag className="h-4 w-4" />, badge: 2 },
  { label: "Verifications", href: "/admin/verifications", icon: <Shield className="h-4 w-4" />, badge: 6 },
  { label: "Content", href: "/admin/content", icon: <FileText className="h-4 w-4" /> },
  { label: "Settings", href: "/admin/settings", icon: <Settings className="h-4 w-4" /> },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <DashboardShell navItems={adminNav} title="Admin Portal">
        {children}
      </DashboardShell>
    </AuthProvider>
  )
}
