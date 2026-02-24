"use client"

import { useState, useMemo } from "react"
import { Search, SlidersHorizontal, Grid3X3, List, MapPin, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { ProductCard } from "@/components/product-card"
import { CATEGORIES, DISTRICTS, QUALITY_GRADES, formatPrice } from "@/lib/constants"

// Demo products for the marketplace
const DEMO_PRODUCTS = [
  { uuid: "1", title: "Premium White Maize", category: "maize", price: "45000", unit: "ton", quantity: "500", quality_grade: "premium", district: "Lilongwe", seller_name: "Green Fields Farm", seller_verified: true, image_url: "/images/maize.jpg", created_at: "2026-02-20T10:00:00Z", description: "Export-quality white maize, moisture content below 13%. Available for immediate dispatch.", offers_count: 3 },
  { uuid: "2", title: "Organic Soybeans - Grade A", category: "soybeans", price: "85000", unit: "ton", quantity: "200", quality_grade: "grade_a", district: "Mzuzu", seller_name: "Phiri Agri Co.", seller_verified: true, image_url: "/images/soybeans.jpg", created_at: "2026-02-19T10:00:00Z", description: "Certified organic soybeans from the Northern Region. High protein content.", offers_count: 7 },
  { uuid: "3", title: "Raw Groundnuts - Chalimbana", category: "groundnuts", price: "120000", unit: "ton", quantity: "100", quality_grade: "premium", district: "Mchinji", seller_name: "Banda Estates", seller_verified: true, image_url: "/images/groundnuts.jpg", created_at: "2026-02-18T10:00:00Z", description: "Chalimbana groundnuts, hand-sorted. Perfect for export and processing.", offers_count: 12 },
  { uuid: "4", title: "Kilombero Rice - Polished", category: "rice", price: "95000", unit: "ton", quantity: "150", quality_grade: "grade_a", district: "Karonga", seller_name: "Northern Rice Mills", seller_verified: false, image_url: "/images/maize.jpg", created_at: "2026-02-17T10:00:00Z", description: "Premium Kilombero rice variety, polished and ready for market.", offers_count: 5 },
  { uuid: "5", title: "Dried Beans - Mixed Variety", category: "pulses-beans", price: "68000", unit: "ton", quantity: "80", quality_grade: "standard", district: "Dedza", seller_name: "Dedza Cooperative", seller_verified: true, image_url: "/images/soybeans.jpg", created_at: "2026-02-16T10:00:00Z", description: "Assorted dried beans including sugar beans and khaki beans.", offers_count: 2 },
  { uuid: "6", title: "Export Grade Maize Flour", category: "maize", price: "55000", unit: "ton", quantity: "300", quality_grade: "grade_a", district: "Blantyre", seller_name: "Blantyre Mills Ltd", seller_verified: true, image_url: "/images/maize.jpg", created_at: "2026-02-15T10:00:00Z", description: "Finely milled maize flour suitable for export. HACCP certified facility.", offers_count: 8 },
  { uuid: "7", title: "Fresh Sweet Potatoes", category: "sweet-potatoes", price: "25000", unit: "ton", quantity: "50", quality_grade: "standard", district: "Thyolo", seller_name: "Thyolo Farms", seller_verified: false, image_url: "/images/groundnuts.jpg", created_at: "2026-02-14T10:00:00Z", description: "Orange-fleshed sweet potatoes, freshly harvested.", offers_count: 1 },
  { uuid: "8", title: "High-Protein Soybean Meal", category: "soybeans", price: "110000", unit: "ton", quantity: "400", quality_grade: "premium", district: "Kasungu", seller_name: "Kasungu Agri Ltd", seller_verified: true, image_url: "/images/soybeans.jpg", created_at: "2026-02-13T10:00:00Z", description: "Crushed soybean meal with 44% protein content. Ideal for livestock feed.", offers_count: 15 },
  { uuid: "9", title: "Raw Cotton Lint", category: "cotton", price: "180000", unit: "ton", quantity: "60", quality_grade: "grade_a", district: "Balaka", seller_name: "Balaka Cotton Estate", seller_verified: true, image_url: "/images/maize.jpg", created_at: "2026-02-12T10:00:00Z", description: "Grade A cotton lint, suitable for textile manufacturing.", offers_count: 4 },
]

export default function MarketplacePage() {
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("all")
  const [district, setDistrict] = useState("all")
  const [grade, setGrade] = useState("all")
  const [sort, setSort] = useState("newest")
  const [view, setView] = useState<"grid" | "list">("grid")

  const filteredProducts = useMemo(() => {
    let products = [...DEMO_PRODUCTS]

    if (search) {
      const q = search.toLowerCase()
      products = products.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.seller_name.toLowerCase().includes(q)
      )
    }
    if (category !== "all") products = products.filter((p) => p.category === category)
    if (district !== "all") products = products.filter((p) => p.district === district)
    if (grade !== "all") products = products.filter((p) => p.quality_grade === grade)

    if (sort === "price_asc") products.sort((a, b) => Number(a.price) - Number(b.price))
    else if (sort === "price_desc") products.sort((a, b) => Number(b.price) - Number(a.price))
    else if (sort === "popular") products.sort((a, b) => b.offers_count - a.offers_count)

    return products
  }, [search, category, district, grade, sort])

  const activeFilters = [category, district, grade].filter((f) => f !== "all").length

  function clearFilters() {
    setCategory("all")
    setDistrict("all")
    setGrade("all")
    setSearch("")
  }

  return (
    <div className="bg-background">
      {/* Search Bar */}
      <div className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search maize, soybeans, groundnuts..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 h-12 text-base"
              />
            </div>
            <div className="flex gap-2 items-center">
              <Select value={sort} onValueChange={setSort}>
                <SelectTrigger className="w-[160px] h-12">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Newest First</SelectItem>
                  <SelectItem value="price_asc">Price: Low to High</SelectItem>
                  <SelectItem value="price_desc">Price: High to Low</SelectItem>
                  <SelectItem value="popular">Most Popular</SelectItem>
                </SelectContent>
              </Select>

              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="lg" className="relative h-12">
                    <SlidersHorizontal className="h-4 w-4 mr-2" /> Filters
                    {activeFilters > 0 && (
                      <Badge className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center text-xs">
                        {activeFilters}
                      </Badge>
                    )}
                  </Button>
                </SheetTrigger>
                <SheetContent>
                  <SheetHeader>
                    <SheetTitle>Filter Products</SheetTitle>
                  </SheetHeader>
                  <div className="mt-6 space-y-6">
                    <div className="space-y-2">
                      <Label>Category</Label>
                      <Select value={category} onValueChange={setCategory}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Categories</SelectItem>
                          {CATEGORIES.map((c) => (
                            <SelectItem key={c.slug} value={c.slug}>{c.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <Separator />
                    <div className="space-y-2">
                      <Label>District</Label>
                      <Select value={district} onValueChange={setDistrict}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Districts</SelectItem>
                          {DISTRICTS.map((d) => (
                            <SelectItem key={d} value={d}>{d}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <Separator />
                    <div className="space-y-2">
                      <Label>Quality Grade</Label>
                      <Select value={grade} onValueChange={setGrade}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Grades</SelectItem>
                          {QUALITY_GRADES.map((g) => (
                            <SelectItem key={g.value} value={g.value}>{g.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <Separator />
                    <Button variant="outline" className="w-full" onClick={clearFilters}>
                      Clear All Filters
                    </Button>
                  </div>
                </SheetContent>
              </Sheet>

              <div className="hidden sm:flex border border-border rounded-lg overflow-hidden">
                <button
                  onClick={() => setView("grid")}
                  className={`p-3 ${view === "grid" ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground hover:text-foreground"}`}
                  aria-label="Grid view"
                >
                  <Grid3X3 className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setView("list")}
                  className={`p-3 ${view === "list" ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground hover:text-foreground"}`}
                  aria-label="List view"
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Active Filters */}
          {activeFilters > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {category !== "all" && (
                <Badge variant="secondary" className="gap-1 pr-1">
                  {CATEGORIES.find((c) => c.slug === category)?.name}
                  <button onClick={() => setCategory("all")} className="ml-1 hover:text-destructive" aria-label="Remove filter"><X className="h-3 w-3" /></button>
                </Badge>
              )}
              {district !== "all" && (
                <Badge variant="secondary" className="gap-1 pr-1">
                  <MapPin className="h-3 w-3" /> {district}
                  <button onClick={() => setDistrict("all")} className="ml-1 hover:text-destructive" aria-label="Remove filter"><X className="h-3 w-3" /></button>
                </Badge>
              )}
              {grade !== "all" && (
                <Badge variant="secondary" className="gap-1 pr-1">
                  {QUALITY_GRADES.find((g) => g.value === grade)?.label}
                  <button onClick={() => setGrade("all")} className="ml-1 hover:text-destructive" aria-label="Remove filter"><X className="h-3 w-3" /></button>
                </Badge>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Results */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">{filteredProducts.length}</span> products found
          </p>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-20">
            <Search className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground">No products found</h3>
            <p className="text-muted-foreground mt-1">Try adjusting your filters or search terms.</p>
            <Button variant="outline" className="mt-4" onClick={clearFilters}>Clear Filters</Button>
          </div>
        ) : view === "grid" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.uuid} product={product} />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredProducts.map((product) => (
              <div key={product.uuid} className="flex gap-4 p-4 bg-card rounded-lg border border-border hover:border-primary/30 transition-colors">
                <div className="w-32 h-24 rounded-md overflow-hidden bg-muted flex-shrink-0">
                  <img src={product.image_url} alt={product.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-semibold text-foreground truncate">{product.title}</h3>
                      <p className="text-sm text-muted-foreground mt-0.5 flex items-center gap-1">
                        <MapPin className="h-3 w-3" /> {product.district} &middot; {product.seller_name}
                        {product.seller_verified && <Badge variant="secondary" className="text-xs ml-1">Verified</Badge>}
                      </p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="font-bold text-primary">{formatPrice(product.price)}</p>
                      <p className="text-xs text-muted-foreground">per {product.unit}</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2 line-clamp-1">{product.description}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge variant="outline" className="text-xs">{QUALITY_GRADES.find((g) => g.value === product.quality_grade)?.label}</Badge>
                    <span className="text-xs text-muted-foreground">{product.offers_count} offers</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
