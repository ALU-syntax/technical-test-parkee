// lib/payments.ts
export type PaymentPayload = {
  ticketId: number;
  paymentMethodId: number;
  total?: number | null;
  voucherId?: number | null;
  voucherNominal?: number | null;
};

export type PaymentResponse = {
  transactionId: number;
  ticketId: number;
  checkOut: string; // ISO string
  total: number;
};

const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? "http://localhost:9082/api";

/** JSON mode */
export async function payWithJson(payload: PaymentPayload): Promise<PaymentResponse> {
  const res = await fetch(`${API_BASE}/transactions/pay`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
    },
    body: JSON.stringify(payload),
    cache: "no-store",
  });

  if (!res.ok) {
    // Ambil error dari backend (json atau text)
    const ct = res.headers.get("content-type") || "";
    const errBody = ct.includes("application/json") ? await res.json() : await res.text();
    throw new Error(typeof errBody === "string" ? errBody : errBody.error ?? JSON.stringify(errBody));
  }
  return res.json();
}

/** Multipart mode (dengan exitPhoto) */
export async function payWithMultipart(payload: PaymentPayload, exitPhoto?: File): Promise<PaymentResponse> {
  const form = new FormData();

  // PENTING: kirim JSON di part bernama "payload" (sesuai @RequestPart("payload"))
  form.append(
    "payload",
    new Blob([JSON.stringify(payload)], { type: "application/json" }),
    "payload.json",
  );

  if (exitPhoto) {
    form.append("exitPhoto", exitPhoto); // JANGAN set Content-Type manual; biarkan browser
  }

  const res = await fetch(`${API_BASE}/transactions/pay`, {
    method: "POST",
    body: form,           // JANGAN set header "Content-Type" sendiri
    cache: "no-store",
  });

  if (!res.ok) {
    const ct = res.headers.get("content-type") || "";
    const errBody = ct.includes("application/json") ? await res.json() : await res.text();
    throw new Error(typeof errBody === "string" ? errBody : errBody.error ?? JSON.stringify(errBody));
  }
  return res.json();
}
