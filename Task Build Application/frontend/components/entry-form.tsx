"use client"
import { useRef, useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Camera, Files, Upload } from "lucide-react"
import VehicleTypeSelect from "./vehicle-type-select"
import { normalizePlate, plateRegex } from "@/lib/utils"
import { API_BASE } from "@/lib/api-client"

type TicketDTO = {
  id: string
  platNomor: string
  vehicleType: Number
  checkIn: string
}


type Props = {
  onVisitCountUpdate: (count: number) => void
}

export function EntryForm({ onVisitCountUpdate }: Props) {
  const [plateNumber, setPlateNumber] = useState("")
  const [vehicleType, setVehicleType] = useState("")
  const [entryPreview, setEntryPreview] = useState<string | null>(null)  
  const [entryFile, setEntryFile] = useState<File | null>(null)
  const [visitCount, setVisitCount] = useState<number | null>(0)
  const [typingTimer, setTypingTimer] = useState<NodeJS.Timeout | null>(null)

  const [loading, setLoading] = useState(false)
  const [msg, setMsg] = useState<{ tone: "success" | "error" | "warn"; text: string } | null>(null)

  const plateRef = useRef<HTMLInputElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const isPlateValid = (() => {
    const p = normalizePlate(plateNumber)
    return p.length >= 3 && plateRegex.test(p)
  })();

  useEffect(() => {
    // bersihkan hasil jika plat kosong
    if (!plateNumber.trim()) {
      setVisitCount(0)
      return
    }
  
    // reset timer setiap kali plateNumber berubah
    if (typingTimer) clearTimeout(typingTimer)

    const timer = setTimeout(async () => {
      const plate = normalizePlate(plateNumber)
      if (!plateRegex.test(plate)) return // skip jika format belum valid

      try {
        const res = await fetch(`${API_BASE}/transactions/count?platNomor=${plate}`)
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const data = await res.json()
        console.log(data);
        setVisitCount(data.totalKunjungan)
      } catch (err) {
        console.error(err)
        setVisitCount(0)
      }
  }, 2000) // delay 2 detik

  setTypingTimer(timer)

  // cleanup
  return () => clearTimeout(timer)
}, [plateNumber])


  // ---- VALIDASI FILE ----
  const validateFile = (file: File) => {
    const okType = file.type.startsWith("image/")
    const maxSizeMB = 5
    const okSize = file.size <= maxSizeMB * 1024 * 1024
    return { ok: okType && okSize, okType, okSize, maxSizeMB }
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const { ok, okType, okSize, maxSizeMB } = validateFile(file)
    if (!ok) {
      setMsg({
        tone: "warn",
        text: !okType ? "File must be an image." : `Image exceeds ${maxSizeMB}MB limit.`,
      })
      // reset input file agar bisa pilih ulang
      e.currentTarget.value = ""
      setEntryFile(null)
      setEntryPreview(null)
      return
    }

    // Simpan file + buat preview
    setEntryFile(file)
    const reader = new FileReader()
    reader.onload = (ev) => setEntryPreview(ev.target?.result as string)
    reader.readAsDataURL(file)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setMsg(null)

    const plate = normalizePlate(plateNumber)
    if (!plate) {
      setMsg({ tone: "warn", text: "Please enter a vehicle plate number first." })
      plateRef.current?.focus()
      return
    }
    if (!isPlateValid) {
      setMsg({ tone: "warn", text: "Invalid plate format. Example: B 1234 XYZ" })
      plateRef.current?.focus()
      return
    }
    if (!entryFile) {
      setMsg({ tone: "warn", text: "Entry image is required." })
      fileInputRef.current?.focus()
      return
    }

    if (!vehicleType) {
      setMsg({ tone: "warn", text: "Jenis Kendaraan is required." })
      fileInputRef.current?.focus()
      return
    }

    // -- submit multipart --
    const form = new FormData();
  
    form.append("platnomor", plate);
    form.append("vehicletype", vehicleType);
    form.append("file", entryFile);

    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/tickets`, {
        method: "POST",
        body: form,
      })

      console.log(res);

      if (!res.ok) {
        const text = await res.text()
        if (res.status === 409) {
          setMsg({ tone: "warn", text: "This plate already has an active ticket." })
          return
        }
        throw new Error(text || `Request failed with status ${res.status}`)
      }

      const data: TicketDTO = await res.json()
      console.log(data)
      setMsg({
        tone: "success",
        text: `Ticket created for ${data.platNomor} at ${new Date(data.checkIn).toLocaleString()}`,
      })

      // reset
      setPlateNumber("")
      setEntryFile(null)
      setEntryPreview(null)
      if (fileInputRef.current) fileInputRef.current.value = ""
    } catch (err: any) {
      console.log(err);
      setMsg({ tone: "error", text: err?.message || "Failed to create ticket." })
    } finally {
      setLoading(false)
    }
  }


  return (
    <div className="space-y-6">
      {/* Entry Camera Section */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">ENTRY CAMERA</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-gray-200 rounded-lg h-74 flex items-center justify-center relative overflow-hidden">
            {entryPreview ? (
              <img src={entryPreview} alt="Entry" className="w-full h-full object-cover" />
            ) : (
              <div className="text-center">
                <Camera className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-500">No image captured</p>
              </div>
            )}
          </div>
          <div className="mt-4 flex gap-2">
            <label className="flex-1">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
              <Button type="button" variant="outline" className="w-full bg-transparent" asChild>
                <span className="cursor-pointer flex items-center justify-center gap-2">
                  <Upload className="w-4 h-4" />
                  {entryFile ? "Change Image" : "Upload Image"}
                </span>
              </Button>
            </label>
          </div>
          {!entryFile && (
            <p className="text-xs text-red-600 mt-2">Entry image is required.</p>
          )}
        </CardContent>
      </Card>

      {/* Form Section */}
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
              <label className="text-sm font-medium mb-2 block">Plat Nomor Kendaraan (F7)</label>
              <Input
                ref={plateRef}
                type="text"
                placeholder="Vehicle Plate Number"
                value={plateNumber}
                onChange={(e) => setPlateNumber(e.target.value)}
                className="border-2 border-blue-400 text-center text-red-500 font-semibold"
              />
              <p className="text-xs text-muted-foreground mt-1">Example: B 1234 XYZ</p>
            </div>

            <div>
               <VehicleTypeSelect value={vehicleType} onChange={setVehicleType} />
            </div>

            <Button
              type="submit"
              className="w-full bg-rose-400 hover:bg-rose-500 text-white"
              disabled={loading || !isPlateValid || !entryFile}
              title={!entryFile ? "Entry image is required" : undefined}
            >
              {loading ? "Submitting…" : "Submit Ticket"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
