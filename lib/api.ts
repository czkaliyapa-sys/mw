const API_BASE = "https://sparkle-pro.co.uk/mwproduce/api"

export async function apiRequest(
  endpoint: string,
  options: RequestInit = {}
) {
  const token =
    typeof window !== "undefined" ? localStorage.getItem("mwp_token") : null

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  }

  if (token) {
    headers["Authorization"] = `Bearer ${token}`
  }

  const res = await fetch(`${API_BASE}/${endpoint}`, {
    ...options,
    headers,
  })

  const data = await res.json()

  if (!res.ok) {
    throw new Error(data.error || "Something went wrong")
  }

  return data
}

export const api = {
  auth: {
    login: (email: string, password: string) =>
      apiRequest("auth.php?action=login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      }),
    register: (data: Record<string, string>) =>
      apiRequest("auth.php?action=register", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    profile: () => apiRequest("auth.php?action=profile"),
    updateProfile: (data: Record<string, string>) =>
      apiRequest("auth.php?action=profile", {
        method: "PUT",
        body: JSON.stringify(data),
      }),
  },
  products: {
    list: (params?: string) =>
      apiRequest(`products.php?action=list${params ? `&${params}` : ""}`),
    get: (uuid: string) =>
      apiRequest(`products.php?action=get&uuid=${uuid}`),
    create: (data: Record<string, unknown>) =>
      apiRequest("products.php?action=create", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    update: (uuid: string, data: Record<string, unknown>) =>
      apiRequest(`products.php?action=update&uuid=${uuid}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),
    delete: (uuid: string) =>
      apiRequest(`products.php?action=delete&uuid=${uuid}`, {
        method: "DELETE",
      }),
    myListings: (status?: string) =>
      apiRequest(
        `products.php?action=my-listings${status ? `&status=${status}` : ""}`
      ),
    featured: () => apiRequest("products.php?action=featured"),
    categories: () => apiRequest("products.php?action=categories"),
    search: (q: string) =>
      apiRequest(`products.php?action=search&q=${encodeURIComponent(q)}`),
  },
  offers: {
    create: (data: Record<string, unknown>) =>
      apiRequest("offers.php?action=create", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    list: (productId?: string) =>
      apiRequest(
        `offers.php?action=list${productId ? `&product_id=${productId}` : ""}`
      ),
    respond: (uuid: string, data: Record<string, unknown>) =>
      apiRequest(`offers.php?action=respond&uuid=${uuid}`, {
        method: "POST",
        body: JSON.stringify(data),
      }),
    myOffers: () => apiRequest("offers.php?action=my-offers"),
  },
  orders: {
    create: (data: Record<string, unknown>) =>
      apiRequest("orders.php?action=create", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    list: (status?: string) =>
      apiRequest(
        `orders.php?action=list${status ? `&status=${status}` : ""}`
      ),
    get: (uuid: string) =>
      apiRequest(`orders.php?action=get&uuid=${uuid}`),
    updateStatus: (uuid: string, status: string) =>
      apiRequest(`orders.php?action=update-status&uuid=${uuid}`, {
        method: "POST",
        body: JSON.stringify({ status }),
      }),
  },
  payments: {
    initiate: (orderUuid: string) =>
      apiRequest("payments.php?action=initiate", {
        method: "POST",
        body: JSON.stringify({ order_uuid: orderUuid }),
      }),
    verify: (txRef: string) =>
      apiRequest(`payments.php?action=verify&tx_ref=${txRef}`),
  },
  messages: {
    send: (data: Record<string, unknown>) =>
      apiRequest("messages.php?action=send", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    inbox: () => apiRequest("messages.php?action=inbox"),
    notifications: () => apiRequest("messages.php?action=notifications"),
    markRead: (id?: number) =>
      apiRequest("messages.php?action=mark-read", {
        method: "POST",
        body: JSON.stringify(id ? { notification_id: id } : {}),
      }),
  },
  admin: {
    dashboard: () => apiRequest("admin.php?action=dashboard"),
    users: (params?: string) =>
      apiRequest(`admin.php?action=users${params ? `&${params}` : ""}`),
    products: (status?: string) =>
      apiRequest(
        `admin.php?action=products${status ? `&status=${status}` : ""}`
      ),
    approveProduct: (uuid: string) =>
      apiRequest("admin.php?action=approve-product", {
        method: "POST",
        body: JSON.stringify({ uuid }),
      }),
    rejectProduct: (uuid: string, reason: string) =>
      apiRequest("admin.php?action=reject-product", {
        method: "POST",
        body: JSON.stringify({ uuid, reason }),
      }),
    settings: () => apiRequest("admin.php?action=settings"),
    updateSettings: (data: Record<string, string>) =>
      apiRequest("admin.php?action=update-settings", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    revenue: (period?: string) =>
      apiRequest(
        `admin.php?action=revenue${period ? `&period=${period}` : ""}`
      ),
    reports: () => apiRequest("admin.php?action=reports"),
  },
}
