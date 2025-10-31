"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { format, differenceInMinutes } from "date-fns";
import { Camera, Clock, DollarSign } from "lucide-react";
import { PaymentProcessor } from "./payment-processor";
import { PaymentReceipt } from "./payment-receipt";
import CheckPlateExit from "./check-ticket";
import { API_BASE } from "@/lib/api-client";

type TicketResponse = {
  id: number;
  platNomor: string;
  vehicleType: VehicleTypeResponse;
  checkIn: string | null;
  checkout: string | null;
  entryPhoto: string;
};

type VehicleTypeResponse = {
  id: number;
  name: string;
  pricePerHour: number;
  status: boolean;
};



export function ExitPage({ onTicketChange }: { onTicketChange: (onTicketChange: TicketResponse) => void }) {
  const [discountCode, setDiscountCode] = useState("");
  const [entryImage, setEntryImage] = useState<string | null>(null);
  const [discountAmount, setDiscountAmount] = useState(0);
  const [paymentStatus, setPaymentStatus] = useState<"pending" | "completed">(
    "pending"
  );
  const [transactionId, setTransactionId] = useState("");

  // Simulate loading an exit session
  useEffect(() => {
    const entryTime = new Date(Date.now() - 125 * 60000); // 2 hours 5 minutes ago
    const exitTime = new Date();
    const duration = differenceInMinutes(exitTime, entryTime);
    const hours = Math.ceil(duration / 60);
    const baseCost = hours * 10000; // Rp 10,000 per hour
    const overtimeCost = duration > 120 ? (duration - 120) * 500 : 0; // Rp 500 per minute over 2 hours
  }, []);

  const handleDataTicket =  (data: TicketResponse) => {
    const imageUrl = `${API_BASE}/tickets${data.entryPhoto}`;
    setEntryImage(imageUrl);
    onTicketChange(data);
  };

  const handleApplyDiscount = async () => {
    if (!discountCode) return;

    try {
      const response = await fetch("/api/parking/validate-discount", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: discountCode,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setDiscountAmount(data.data.discountAmount);
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error("Discount validation error:", error);
      alert("Failed to validate discount code");
    }
  };

  return (
    <div className="space-y-6">
      {/* Camera Feeds */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Entry Camera */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Camera className="w-4 h-4" />
              Entry Camera
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-900 rounded-lg h-48 flex items-center justify-center overflow-hidden">
              <img
                src={entryImage || "/placeholder.svg"}
                alt="Entry camera"
                className="w-full h-full object-cover"
              />
            </div>
            {/* <p className="text-xs text-muted-foreground mt-2">{format(session.entryTime, "dd MMM yyyy HH:mm:ss")}</p> */}
          </CardContent>
        </Card>

        {/* Exit Camera */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Camera className="w-4 h-4" />
              Exit Camera
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-900 rounded-lg h-48 flex items-center justify-center overflow-hidden">
              <img
                src={"/parking-entry-camera.jpg"}
                alt="Exit camera"
                className="w-full h-full object-cover"
              />
            </div>
          </CardContent>
        </Card>
      </div>

      <CheckPlateExit onEntryPreview={handleDataTicket} />

      {/* Discount Code 
      tadinya mau dipakai, tapi gak jadi dipakai karna waktunya ga cukup
      */}
      {/* <Card>
        <CardHeader>
          <CardTitle className="text-base">Apply Discount Code</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <Input
              placeholder="Enter discount code (e.g., SAVE10)"
              value={discountCode}
              onChange={(e) => setDiscountCode(e.target.value.toUpperCase())}
              className="flex-1"
            />
            <Button onClick={handleApplyDiscount} variant="outline">
              Apply
            </Button>
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            Try: SAVE10, SAVE20, or EARLY5
          </p>
        </CardContent>
      </Card> */}

    </div>
  );
}
