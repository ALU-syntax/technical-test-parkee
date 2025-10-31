"use client";
import { NavigationBar } from "@/components/navigation-bar";
import { ExitPage } from "@/components/exit-page";
import { EntryForm } from "@/components/entry-form";
import { SidebarProvider } from "@/components/sidebar-provider";
import { SidebarCheckOut } from "@/components/sidebar-checkout";
import { Button } from "@/components/ui/button";
import { formatRupiah } from "@/lib/utils";
import { PaymentProcessor } from "@/components/payment-processor";
import { useEffect, useState } from "react";
import { PaymentPayload, payWithMultipart } from "@/lib/payment";

export default function ExitPageRoute() {
  const [dataTicket, setDataTicket] = useState<TicketResponse | null>(null);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<PaymentResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const [ticketId, setTicketId] = useState<number | "">("");
  const [paymentMethodId, setPaymentMethodId] = useState<number | "">("");
  const [voucherId, setVoucherId] = useState<number | "">("");
  const [voucherNominal, setVoucherNominal] = useState<number | "">("");
  const [exitPhoto, setExitPhoto] = useState<File | undefined>(undefined);


  useEffect(() => {
    console.log("Selected payment method ID:", paymentMethodId);
  }, [paymentMethodId]);

  async function handlePayMultipart(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setResult(null);
    setLoading(true);

    // Contoh panggilan:
    const photoPath = "/parking-entry-camera.jpg";

    // Ambil file dari public (otomatis resolve ke domain: http://localhost:3000/parking-entry-camera.jpg)
    const res = await fetch(photoPath);
    const blob = await res.blob();

    // Ubah blob jadi File agar bisa dipakai di FormData
    const file = new File([blob], "parking-entry-camera.jpg", {
      type: blob.type,
    });

    try {
      const payload: PaymentPayload = {
        ticketId: Number(ticketId),
        paymentMethodId: Number(paymentMethodId),
        total: total, // boleh null biar server hitung
        voucherId: voucherId === "" ? null : Number(voucherId),
        voucherNominal: voucherNominal === "" ? null : Number(voucherNominal),
      };

      console.log(payload);

      const res = await payWithMultipart(payload, file);
      console.log(res);
      setResult(res);
    } catch (err: any) {
      setError(err.message || "Gagal melakukan pembayaran (multipart).");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    console.log("dataTicket changed:", dataTicket);
    if (dataTicket) {
      setTicketId(dataTicket.id);
      setVoucherNominal(0);
    }
  }, [dataTicket]); // callback ini akan jalan setiap kali dataTicket berubah

  return (
    <div className="bg-background ">
      <div className="grid grid-cols-1 gap-6">
        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6">
          {/* Konten utama */}
          <div className="lg:col-span-2">
            <ExitPage onTicketChange={setDataTicket} />
          </div>

          {/* Sidebar global */}
          <div className="lg:col-span-1">
            <SidebarProvider>
              {/* <SidebarSwitcher/> */}
              <SidebarCheckOut
                dataTicket={dataTicket}
                onTotalChange={(value) => setTotal(value)}
              />
              {/* Bagian bawah */}
              <PaymentProcessor onPaymentMethodChange={setPaymentMethodId} />
              <div className="p-4 border-t mt-auto">
                <div className="space-y-3 mb-5">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">TOTAL</span>
                    <span className="text-sm font-medium">
                      {formatRupiah(total, "Rp. ")}
                    </span>
                  </div>
                </div>
                <Button
                  className="w-full bg-rose-500 hover:bg-rose-600 text-white"
                  onClick={handlePayMultipart}
                >
                  Konfirmasi Check Out
                </Button>
              </div>
            </SidebarProvider>
          </div>
        </div>
      </div>
    </div>
  );
}
