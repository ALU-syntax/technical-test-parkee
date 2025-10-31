"use client"

import { CardContent } from "@/components/ui/card"
import { format } from "date-fns"
import { useEffect, useState } from "react"

type Props = {
  visitCount: number | 0
}

export function SidebarCheckIn({ visitCount }: Props) {
  const [now, setNow] = useState<Date | null>(null)

  // jika mau jam berjalan, hidupkan interval; kalau hanya snapshot, hapus interval
  useEffect(() => {
    setNow(new Date())
    const t = setInterval(() => setNow(new Date()), 1000) // optional: jam hidup
    return () => clearInterval(t)
  }, [])

  return (
    <CardContent className="space-y-4">
      <div className="space-y-3">
      <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Jenis Parkir</span>
          <span className="text-sm font-medium">-</span>
      </div>
      <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Total Kunjungan</span>
          <span className="text-sm font-medium">{visitCount}</span>
      </div>
      </div>
  </CardContent>
  )
}
