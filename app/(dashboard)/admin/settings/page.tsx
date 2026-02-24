"use client"

import { useState } from "react"
import { Save, Loader2, Shield, DollarSign, Bell, Globe } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"

export default function AdminSettingsPage() {
  const [saving, setSaving] = useState(false)
  const [settings, setSettings] = useState({
    platform_fee_percent: "3",
    min_platform_fee: "500",
    max_platform_fee: "50000",
    paychangu_secret_key: "",
    paychangu_public_key: "",
    auto_approve_verified: true,
    require_verification: true,
    email_notifications: true,
    sms_notifications: false,
    maintenance_mode: false,
    allow_individual_sellers: true,
    max_listing_images: "6",
    listing_expiry_days: "90",
    default_currency: "MWK",
    export_enabled: true,
    announcement: "",
  })

  function update(key: string, val: string | boolean) {
    setSettings((prev) => ({ ...prev, [key]: val }))
  }

  async function handleSave() {
    setSaving(true)
    try {
      // Would call: api.admin.updateSettings(settings)
      await new Promise((r) => setTimeout(r, 1000))
      toast.success("Settings saved successfully")
    } catch {
      toast.error("Failed to save settings")
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h2 className="text-xl font-bold text-foreground">Platform Settings</h2>
        <p className="text-sm text-muted-foreground">Manage platform configuration, fees, and integrations</p>
      </div>

      {/* Fee Configuration */}
      <Card className="border-border/60">
        <CardHeader>
          <div className="flex items-center gap-2">
            <DollarSign className="h-5 w-5 text-primary" />
            <CardTitle className="text-base">Fee Configuration</CardTitle>
          </div>
          <CardDescription>Set the platform commission on each sale</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Platform Fee (%)</Label>
              <Input type="number" min="0" max="10" step="0.5" value={settings.platform_fee_percent} onChange={(e) => update("platform_fee_percent", e.target.value)} />
              <p className="text-xs text-muted-foreground">Percentage taken from each sale</p>
            </div>
            <div className="space-y-2">
              <Label>Min Fee (MWK)</Label>
              <Input type="number" value={settings.min_platform_fee} onChange={(e) => update("min_platform_fee", e.target.value)} />
              <p className="text-xs text-muted-foreground">Minimum fee per transaction</p>
            </div>
            <div className="space-y-2">
              <Label>Max Fee (MWK)</Label>
              <Input type="number" value={settings.max_platform_fee} onChange={(e) => update("max_platform_fee", e.target.value)} />
              <p className="text-xs text-muted-foreground">Maximum fee cap</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* PayChangu Integration */}
      <Card className="border-border/60">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-primary" />
            <CardTitle className="text-base">PayChangu Integration</CardTitle>
          </div>
          <CardDescription>Connect your PayChangu account for payment processing</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Secret Key</Label>
            <Input type="password" placeholder="sec-live-..." value={settings.paychangu_secret_key} onChange={(e) => update("paychangu_secret_key", e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Public Key</Label>
            <Input type="password" placeholder="pub-live-..." value={settings.paychangu_public_key} onChange={(e) => update("paychangu_public_key", e.target.value)} />
          </div>
          <p className="text-xs text-muted-foreground">
            Get your API keys from{" "}
            <a href="https://developer.paychangu.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
              developer.paychangu.com
            </a>
          </p>
        </CardContent>
      </Card>

      {/* Platform Controls */}
      <Card className="border-border/60">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Globe className="h-5 w-5 text-primary" />
            <CardTitle className="text-base">Platform Controls</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <Label>Auto-approve Verified Sellers</Label>
              <p className="text-xs text-muted-foreground">Products from verified sellers bypass manual review</p>
            </div>
            <Switch checked={settings.auto_approve_verified} onCheckedChange={(v) => update("auto_approve_verified", v)} />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <Label>Require Seller Verification</Label>
              <p className="text-xs text-muted-foreground">New sellers must be verified before listing products</p>
            </div>
            <Switch checked={settings.require_verification} onCheckedChange={(v) => update("require_verification", v)} />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <Label>Allow Individual Sellers</Label>
              <p className="text-xs text-muted-foreground">Allow non-business individuals to sell on the platform</p>
            </div>
            <Switch checked={settings.allow_individual_sellers} onCheckedChange={(v) => update("allow_individual_sellers", v)} />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <Label>Enable Export Features</Label>
              <p className="text-xs text-muted-foreground">Show export/international trade features</p>
            </div>
            <Switch checked={settings.export_enabled} onCheckedChange={(v) => update("export_enabled", v)} />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-destructive">Maintenance Mode</Label>
              <p className="text-xs text-muted-foreground">Take the platform offline temporarily</p>
            </div>
            <Switch checked={settings.maintenance_mode} onCheckedChange={(v) => update("maintenance_mode", v)} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Max Listing Images</Label>
              <Input type="number" value={settings.max_listing_images} onChange={(e) => update("max_listing_images", e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Listing Expiry (days)</Label>
              <Input type="number" value={settings.listing_expiry_days} onChange={(e) => update("listing_expiry_days", e.target.value)} />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card className="border-border/60">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Bell className="h-5 w-5 text-primary" />
            <CardTitle className="text-base">Notifications & Announcements</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label>Email Notifications</Label>
              <p className="text-xs text-muted-foreground">Send email alerts to users</p>
            </div>
            <Switch checked={settings.email_notifications} onCheckedChange={(v) => update("email_notifications", v)} />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <Label>SMS Notifications</Label>
              <p className="text-xs text-muted-foreground">Send SMS alerts to users</p>
            </div>
            <Switch checked={settings.sms_notifications} onCheckedChange={(v) => update("sms_notifications", v)} />
          </div>
          <Separator />
          <div className="space-y-2">
            <Label>Platform Announcement</Label>
            <Textarea
              placeholder="Enter a message to display on the marketplace..."
              value={settings.announcement}
              onChange={(e) => update("announcement", e.target.value)}
              rows={3}
            />
            <p className="text-xs text-muted-foreground">Shown as a banner across the platform</p>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end pb-8">
        <Button onClick={handleSave} disabled={saving} size="lg">
          {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
          Save Settings
        </Button>
      </div>
    </div>
  )
}
