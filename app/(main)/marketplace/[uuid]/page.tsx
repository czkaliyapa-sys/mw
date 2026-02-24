"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { useParams } from "next/navigation"
import {
  ArrowLeft, MapPin, ShieldCheck, Star, MessageSquare,
  Package, Scale, Award, Clock, Send, TrendingUp, ChevronRight
} from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { formatPrice, timeAgo, QUALITY_GRADES } from "@/lib/constants"

const DEMO_PRODUCT = {
  uuid: "1",
  title: "Premium White Maize",
  category: "maize",
  price: "45000",
  unit: "ton",
  quantity: "500",
  min_order: "10",
  quality_grade: "premium",
  district: "Lilongwe",
  description: "Export-quality white maize sourced from the fertile Central Region of Malawi. Our maize meets international standards with moisture content below 13%, making it ideal for both domestic consumption and export markets.\n\nWe offer flexible delivery options including loading at our warehouse in Lilongwe or delivery to designated points within Malawi and to border posts for export.",
  seller_name: "Green Fields Farm",
  seller_verified: true,
  seller_rating: 4.8,
  seller_total_sales: 127,
  seller_joined: "2025-03-15T00:00:00Z",
  image_url: "/images/maize.jpg",
  created_at: "2026-02-20T10:00:00Z",
  specifications: {
    "Moisture Content": "< 13%",
    "Foreign Matter": "< 1%",
    "Broken Kernels": "< 3%",
    "Weevil Damage": "< 2%",
    "Packaging": "50kg polypropylene bags",
    "Certification": "MBS Certified",
  },
}

const DEMO_OFFERS = [
  { id: 1, buyer_name: "ABC Trading Co.", amount: "42000", quantity: "50", message: "We need 50 tons delivered to Blantyre. Can you offer a better price for bulk?", created_at: "2026-02-22T14:30:00Z", status: "pending" },
  { id: 2, buyer_name: "Grain Plus Ltd", amount: "44000", quantity: "100", message: "Interested in 100 tons for export. Need phytosanitary certificate.", created_at: "2026-02-21T09:00:00Z", status: "accepted" },
  { id: 3, buyer_name: "Malawi Feeds", amount: "40000", quantity: "200", message: "Long-term supply contract for animal feed production.", created_at: "2026-02-20T16:00:00Z", status: "pending" },
]

export default function ProductDetailPage() {
  const params = useParams()
  const [offerAmount, setOfferAmount] = useState("")
  const [offerQuantity, setOfferQuantity] = useState("")
  const [offerMessage, setOfferMessage] = useState("")
  const [openOffer, setOpenOffer] = useState(false)

  const product = DEMO_PRODUCT
  const gradeLabel = QUALITY_GRADES.find((g) => g.value === product.quality_grade)?.label || product.quality_grade

  function handleSubmitOffer() {
    if (!offerAmount || !offerQuantity) {
      toast.error("Please fill in the amount and quantity")
      return
    }
    toast.success("Your offer has been submitted!")
    setOpenOffer(false)
    setOfferAmount("")
    setOfferQuantity("")
    setOfferMessage("")
  }

  return (
    <div className="bg-background min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link href="/marketplace" className="hover:text-primary flex items-center gap-1">
            <ArrowLeft className="h-4 w-4" /> Marketplace
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="capitalize">{product.category}</span>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground font-medium truncate">{product.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Product Image & Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="relative rounded-xl overflow-hidden bg-muted aspect-[16/9]">
              <Image
                src={product.image_url}
                alt={product.title}
                fill
                className="object-cover"
                priority
              />
              <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">{gradeLabel}</Badge>
            </div>

            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-foreground text-balance">{product.title}</h1>
              <div className="flex flex-wrap items-center gap-3 mt-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><MapPin className="h-4 w-4" />{product.district}</span>
                <span className="flex items-center gap-1"><Clock className="h-4 w-4" />Listed {timeAgo(product.created_at)}</span>
                <span className="flex items-center gap-1"><TrendingUp className="h-4 w-4" />{DEMO_OFFERS.length} offers</span>
              </div>
            </div>

            <Tabs defaultValue="details" className="mt-4">
              <TabsList>
                <TabsTrigger value="details">Details</TabsTrigger>
                <TabsTrigger value="specs">Specifications</TabsTrigger>
                <TabsTrigger value="offers">Offers ({DEMO_OFFERS.length})</TabsTrigger>
              </TabsList>
              <TabsContent value="details" className="mt-4">
                <div className="prose prose-sm max-w-none text-foreground/80">
                  {product.description.split("\n\n").map((p, i) => (
                    <p key={i} className="leading-relaxed">{p}</p>
                  ))}
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
                  <div className="flex flex-col items-center p-4 bg-muted/50 rounded-lg">
                    <Package className="h-5 w-5 text-primary mb-2" />
                    <span className="text-sm text-muted-foreground">Quantity</span>
                    <span className="font-semibold text-foreground">{product.quantity} {product.unit}s</span>
                  </div>
                  <div className="flex flex-col items-center p-4 bg-muted/50 rounded-lg">
                    <Scale className="h-5 w-5 text-primary mb-2" />
                    <span className="text-sm text-muted-foreground">Min. Order</span>
                    <span className="font-semibold text-foreground">{product.min_order} {product.unit}s</span>
                  </div>
                  <div className="flex flex-col items-center p-4 bg-muted/50 rounded-lg">
                    <Award className="h-5 w-5 text-primary mb-2" />
                    <span className="text-sm text-muted-foreground">Grade</span>
                    <span className="font-semibold text-foreground">{gradeLabel}</span>
                  </div>
                  <div className="flex flex-col items-center p-4 bg-muted/50 rounded-lg">
                    <MapPin className="h-5 w-5 text-primary mb-2" />
                    <span className="text-sm text-muted-foreground">Origin</span>
                    <span className="font-semibold text-foreground">{product.district}</span>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="specs" className="mt-4">
                <div className="bg-card border border-border rounded-lg overflow-hidden">
                  {Object.entries(product.specifications).map(([key, value], i) => (
                    <div key={key} className={`flex items-center justify-between px-4 py-3 ${i > 0 ? "border-t border-border" : ""}`}>
                      <span className="text-sm font-medium text-muted-foreground">{key}</span>
                      <span className="text-sm font-semibold text-foreground">{value}</span>
                    </div>
                  ))}
                </div>
              </TabsContent>
              <TabsContent value="offers" className="mt-4">
                <div className="space-y-3">
                  {DEMO_OFFERS.map((offer) => (
                    <Card key={offer.id} className="border-border/60">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-3">
                            <Avatar className="h-9 w-9 bg-secondary text-secondary-foreground">
                              <AvatarFallback className="bg-secondary text-secondary-foreground text-xs">{offer.buyer_name.slice(0, 2).toUpperCase()}</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="text-sm font-semibold text-foreground">{offer.buyer_name}</p>
                              <p className="text-xs text-muted-foreground">{timeAgo(offer.created_at)}</p>
                            </div>
                          </div>
                          <Badge variant={offer.status === "accepted" ? "default" : "secondary"}>
                            {offer.status}
                          </Badge>
                        </div>
                        <div className="mt-3 flex items-center gap-4">
                          <div className="bg-muted/50 rounded-md px-3 py-1.5">
                            <span className="text-xs text-muted-foreground">Offer Price</span>
                            <p className="text-sm font-bold text-primary">{formatPrice(offer.amount)}/{product.unit}</p>
                          </div>
                          <div className="bg-muted/50 rounded-md px-3 py-1.5">
                            <span className="text-xs text-muted-foreground">Quantity</span>
                            <p className="text-sm font-bold text-foreground">{offer.quantity} {product.unit}s</p>
                          </div>
                        </div>
                        {offer.message && (
                          <p className="mt-3 text-sm text-foreground/70 bg-muted/30 p-3 rounded-md">{offer.message}</p>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Pricing Card */}
            <Card className="border-border/60 shadow-md sticky top-24">
              <CardContent className="p-6">
                <div className="text-center mb-4">
                  <p className="text-sm text-muted-foreground">Price per {product.unit}</p>
                  <p className="text-3xl font-bold text-primary mt-1">{formatPrice(product.price)}</p>
                  <p className="text-xs text-muted-foreground mt-1">Platform fee: 2-3% on completed sale</p>
                </div>
                <Separator className="my-4" />

                <Dialog open={openOffer} onOpenChange={setOpenOffer}>
                  <DialogTrigger asChild>
                    <Button className="w-full mb-3" size="lg">
                      <Send className="mr-2 h-4 w-4" /> Make an Offer
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Make an Offer</DialogTitle>
                      <DialogDescription>
                        Submit your price offer for {product.title}. The seller will review and respond.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Your Price (MWK/{product.unit})</Label>
                          <Input type="number" placeholder="e.g. 42000" value={offerAmount} onChange={(e) => setOfferAmount(e.target.value)} />
                        </div>
                        <div className="space-y-2">
                          <Label>Quantity ({product.unit}s)</Label>
                          <Input type="number" placeholder={`Min ${product.min_order}`} value={offerQuantity} onChange={(e) => setOfferQuantity(e.target.value)} />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label>Message (optional)</Label>
                        <Textarea placeholder="Add details about your requirements, delivery preferences, etc." value={offerMessage} onChange={(e) => setOfferMessage(e.target.value)} rows={3} />
                      </div>
                      {offerAmount && offerQuantity && (
                        <div className="bg-muted/50 p-3 rounded-lg">
                          <p className="text-sm text-muted-foreground">Total Value</p>
                          <p className="text-xl font-bold text-primary">{formatPrice(Number(offerAmount) * Number(offerQuantity))}</p>
                        </div>
                      )}
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setOpenOffer(false)}>Cancel</Button>
                      <Button onClick={handleSubmitOffer}>Submit Offer</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>

                <Button variant="outline" className="w-full" size="lg">
                  <MessageSquare className="mr-2 h-4 w-4" /> Contact Seller
                </Button>
              </CardContent>
            </Card>

            {/* Seller Card */}
            <Card className="border-border/60">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">About the Seller</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12 bg-primary text-primary-foreground">
                    <AvatarFallback className="bg-primary text-primary-foreground font-bold">
                      {product.seller_name.slice(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-foreground flex items-center gap-1.5">
                      {product.seller_name}
                      {product.seller_verified && <ShieldCheck className="h-4 w-4 text-primary" />}
                    </p>
                    <p className="text-sm text-muted-foreground">{product.district}, Malawi</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3 mt-4">
                  <div className="text-center p-2 bg-muted/50 rounded-md">
                    <div className="flex items-center justify-center gap-1">
                      <Star className="h-3.5 w-3.5 fill-accent text-accent" />
                      <span className="text-sm font-bold text-foreground">{product.seller_rating}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">Rating</span>
                  </div>
                  <div className="text-center p-2 bg-muted/50 rounded-md">
                    <span className="text-sm font-bold text-foreground">{product.seller_total_sales}</span>
                    <br />
                    <span className="text-xs text-muted-foreground">Sales</span>
                  </div>
                  <div className="text-center p-2 bg-muted/50 rounded-md">
                    <span className="text-sm font-bold text-foreground">{timeAgo(product.seller_joined)}</span>
                    <br />
                    <span className="text-xs text-muted-foreground">Joined</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
