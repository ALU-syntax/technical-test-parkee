"use client"

import { useEffect, useState } from "react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function VehicleTypeSelect({ value, onChange }: { value?: string; onChange: (val: string) => void }) {
  const [vehicleTypes, setVehicleTypes] = useState<{ id: number; name: string }[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchVehicleTypes = async () => {
      try {
        const res = await fetch("http://localhost:9082/api/vehicle-types/list")
        const data = await res.json()
        console.log(data)
        setVehicleTypes(data)
      } catch (err) {
        console.error("Gagal memuat data kendaraan:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchVehicleTypes()
  }, [])

  return (
    <div>
      <label className="text-sm font-medium mb-2 block">Jenis Kendaraan (F8)</label>

      <Select value={value} onValueChange={onChange} disabled={loading}>
        <SelectTrigger>
          <SelectValue placeholder={loading ? "Memuat..." : "Pilih Jenis Kendaraan"} />
        </SelectTrigger>

        <SelectContent>
          {vehicleTypes.map((vt) => (
            <SelectItem key={vt.id} value={vt.id.toString()}>
              {vt.name.toUpperCase()}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
