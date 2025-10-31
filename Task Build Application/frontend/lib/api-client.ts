// API client utilities for frontend consumption


// lib/config.ts
export const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "";


interface ApiResponse<T> {
  success: boolean
  data?: T
  message: string
}

export async function apiCall<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || "API request failed")
    }

    return data
  } catch (error) {
    console.error("API call error:", error)
    throw error
  }
}

// Parking API endpoints
export const parkingApi = {
  submitEntry: (payload: { plateNumber: string; vehicleType: string; entryImage: string }) =>
    apiCall("/api/parking/entry", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  getSession: (sessionId: string) => apiCall(`/api/parking/session/${sessionId}`),

  submitExit: (payload: { sessionId: string; plateNumber: string; exitImage: string }) =>
    apiCall("/api/parking/exit", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  processPayment: (payload: {
    sessionId: string
    amount: number
    paymentMethod: string
    discountCode?: string
  }) =>
    apiCall("/api/parking/payment", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  validateDiscount: (code: string, amount: number) =>
    apiCall("/api/parking/validate-discount", {
      method: "POST",
      body: JSON.stringify({ code, amount }),
    }),
}
