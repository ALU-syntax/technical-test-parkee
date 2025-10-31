import { useRef, useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Input } from "./ui/input";
import { normalizePlate, plateRegex } from "@/lib/utils";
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


export default function CheckPlateExit({ onEntryPreview }: { onEntryPreview: (entryPreview: TicketResponse) => void }) {
  const [plateNumber, setPlateNumber] = useState("");
  const [loading, setLoading] = useState(false)
  const [msg, setMsg] = useState<{
    tone: "success" | "error" | "warn";
    text: string;
  } | null>(null);

  const plateRef = useRef<HTMLInputElement>(null);

  const isPlateValid = (() => {
    const p = normalizePlate(plateNumber);
    return p.length >= 3 && plateRegex.test(p);
  })();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);

    const plate = normalizePlate(plateNumber);
    if (!plate) {
      setMsg({
        tone: "warn",
        text: "Please enter a vehicle plate number first.",
      });
      plateRef.current?.focus();
      return;
    }
    if (!isPlateValid) {
      setMsg({
        tone: "warn",
        text: "Invalid plate format. Example: B 1234 XYZ",
      });
      plateRef.current?.focus();
      return;
    }

    const form = new FormData();
  
    form.append("plat_nomor", plate);

    setLoading(true);

    try {
      const url = new URL(`${API_BASE}/tickets/active`);
      url.searchParams.append("plat_nomor", plate);

      const res = await fetch(url, {
        method: "GET",
      })

      if (!res.ok) {
        const text = await res.text()
        if (res.status === 409) {
          setMsg({ tone: "warn", text: "Tiket dari nomor plat tersebut tidak ditemukan." })
          return
        }
        throw new Error(text || `Request failed with status ${res.status}`)
      }

      const data : TicketResponse = await res.json()
      console.log(data);

      onEntryPreview(data)
      setMsg({
        tone: "success",
        text: `Ticket ${data.platNomor} Ditemukan!`,
      })

      // reset
      setPlateNumber("")
      
    } catch (err: any) {
      console.log(err);
      setMsg({ tone: "error", text: err?.message || "Failed to create ticket." })
    } finally {
      setLoading(false)
    }

  }

  return (
    <Card>
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          {msg && (
            <div
              className={
                msg.tone === "success"
                  ? "rounded-md border border-emerald-200 bg-emerald-50 text-emerald-800 p-3 text-sm"
                  : msg.tone === "warn"
                  ? "rounded-md border border-amber-200 bg-amber-50 text-amber-800 p-3 text-sm"
                  : "rounded-md border border-red-200 bg-red-50 text-red-800 p-3 text-sm"
              }
            >
              {msg.text}
            </div>
          )}

          <div>
            <label className="text-sm font-medium mb-2 block">
              Plat Nomor Kendaraan (F7)
            </label>
            <Input
              ref={plateRef}
              type="text"
              placeholder="Vehicle Plate Number"
              value={plateNumber}
              onChange={(e) => setPlateNumber(e.target.value)}
              className="border-2 border-blue-400 text-center text-red-500 font-semibold"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Example: B 1234 XYZ
            </p>
          </div>

          <Button
            type="submit"
            className="w-full bg-rose-400 hover:bg-rose-500 text-white"
            disabled={loading || !isPlateValid}
          >
            Check Plate
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
