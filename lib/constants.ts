export const CATEGORIES = [
  { name: "Maize", slug: "maize", icon: "Wheat" },
  { name: "Soybeans", slug: "soybeans", icon: "Bean" },
  { name: "Groundnuts", slug: "groundnuts", icon: "Nut" },
  { name: "Rice", slug: "rice", icon: "Grain" },
  { name: "Tobacco", slug: "tobacco", icon: "Leaf" },
  { name: "Tea", slug: "tea", icon: "Coffee" },
  { name: "Sugar", slug: "sugar", icon: "Candy" },
  { name: "Cotton", slug: "cotton", icon: "Shirt" },
  { name: "Pulses & Beans", slug: "pulses-beans", icon: "Salad" },
  { name: "Cassava", slug: "cassava", icon: "Carrot" },
  { name: "Sweet Potatoes", slug: "sweet-potatoes", icon: "Potato" },
  { name: "Fruits", slug: "fruits", icon: "Apple" },
  { name: "Vegetables", slug: "vegetables", icon: "Salad" },
  { name: "Spices & Herbs", slug: "spices-herbs", icon: "Flame" },
  { name: "Animal Feed", slug: "animal-feed", icon: "Beef" },
  { name: "Other Products", slug: "other-products", icon: "Package" },
]

export const DISTRICTS = [
  "Balaka", "Blantyre", "Chikwawa", "Chiradzulu", "Chitipa",
  "Dedza", "Dowa", "Karonga", "Kasungu", "Likoma",
  "Lilongwe", "Machinga", "Mangochi", "Mchinji", "Mulanje",
  "Mwanza", "Mzimba", "Neno", "Nkhata Bay", "Nkhotakota",
  "Nsanje", "Ntcheu", "Ntchisi", "Phalombe", "Rumphi",
  "Salima", "Thyolo", "Zomba",
]

export const MALAWI_DISTRICTS = DISTRICTS

export const QUALITY_GRADES = [
  { value: "premium", label: "Premium" },
  { value: "grade_a", label: "Grade A" },
  { value: "grade_b", label: "Grade B" },
  { value: "grade_c", label: "Grade C" },
  { value: "organic", label: "Organic Certified" },
  { value: "standard", label: "Standard" },
]

export const UNITS = [
  { value: "kg", label: "Kilograms (kg)" },
  { value: "ton", label: "Metric Tons" },
  { value: "bag_50kg", label: "50kg Bags" },
  { value: "bag_90kg", label: "90kg Bags" },
  { value: "bale", label: "Bales" },
  { value: "crate", label: "Crates" },
  { value: "bunch", label: "Bunches" },
  { value: "piece", label: "Pieces" },
  { value: "litre", label: "Litres" },
]

export const ORDER_STATUSES: Record<string, { label: string; color: string }> = {
  pending: { label: "Pending", color: "bg-amber-100 text-amber-800" },
  paid: { label: "Paid", color: "bg-blue-100 text-blue-800" },
  processing: { label: "Processing", color: "bg-indigo-100 text-indigo-800" },
  shipped: { label: "Shipped", color: "bg-cyan-100 text-cyan-800" },
  delivered: { label: "Delivered", color: "bg-emerald-100 text-emerald-800" },
  completed: { label: "Completed", color: "bg-green-100 text-green-800" },
  cancelled: { label: "Cancelled", color: "bg-red-100 text-red-800" },
  disputed: { label: "Disputed", color: "bg-orange-100 text-orange-800" },
  refunded: { label: "Refunded", color: "bg-gray-100 text-gray-800" },
}

export function formatPrice(amount: number | string, currency = "MWK") {
  const num = typeof amount === "string" ? parseFloat(amount) : amount
  return `${currency} ${num.toLocaleString("en-MW", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

export function timeAgo(dateStr: string) {
  const date = new Date(dateStr)
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  const seconds = Math.floor(diff / 1000)
  const minutes = Math.floor(seconds / 60)
  const hours = Math.floor(minutes / 60)
  const days = Math.floor(hours / 24)
  if (days > 30) return date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
  if (days > 0) return `${days}d ago`
  if (hours > 0) return `${hours}h ago`
  if (minutes > 0) return `${minutes}m ago`
  return "Just now"
}
