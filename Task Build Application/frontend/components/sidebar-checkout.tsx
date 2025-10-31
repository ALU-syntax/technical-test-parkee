"use client"

import { CardContent } from "@/components/ui/card"
import { differenceInMinutes, format } from "date-fns"
import { useEffect, useState } from "react"
import { Button } from "./ui/button"

interface SidebarCheckOutProps {
  dataTicket: TicketResponse
  onTotalChange: (total: number) => void
  dataIdPaymentMethod?: Number
}

export function SidebarCheckOut({ dataTicket, onTotalChange, dataIdPaymentMethod }: SidebarCheckOutProps) {
  const [now, setNow] = useState<Date>(new Date())
  const [exitTime, setExitTime] = useState<Date | null>(null)
  const [duration, setDuration] = useState<{ hours: number; minutes: number }>({ hours: 0, minutes: 0 })


  // hanya jalankan sekali — saat dataTicket baru ditemukan
  useEffect(() => {
    if (dataTicket && !exitTime) {
      setExitTime(new Date()) // simpan waktu saat ticket ditemukan
    }
  }, [dataTicket])


  // jika mau jam berjalan, hidupkan interval; kalau hanya snapshot, hapus interval
  useEffect(() => {
    setNow(new Date())
    const t = setInterval(() => setNow(new Date()), 1000) // optional: jam hidup
    return () => clearInterval(t)
  }, [])

  // hitung durasi setiap kali `now` berubah
  // hitung durasi (berdasarkan waktu tetap `exitTime`, bukan `now`)
  useEffect(() => {
    if (dataTicket?.checkIn) {
      const checkIn = new Date(dataTicket.checkIn)
      const refTime = exitTime || now // gunakan exitTime jika sudah ada, fallback ke now
      const totalMinutes = differenceInMinutes(refTime, checkIn)
      const hours = Math.floor(totalMinutes / 60)
      const minutes = totalMinutes % 60
      setDuration({ hours, minutes })

      // Hitung total biaya berdasarkan jam dan harga per jam
      const totalHours = totalMinutes / 60
      const total = Math.ceil(totalHours) * dataTicket.vehicleType.pricePerHour

      onTotalChange(total) // kirim ke parent
    }
  }, [now, exitTime, dataTicket])
  return (
    <CardContent className="space-y-4 flex-1">
      <div className="space-y-3">
        <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Jenis Kendaraan</span>
            <span className="text-sm font-medium">{dataTicket?.vehicleType?.name || "-"}</span>
        </div>
        <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Waktu Masuk</span>
            <span className="text-sm font-medium">{dataTicket ? new Date(dataTicket?.checkIn).toLocaleString() : "-"}</span>
        </div>
        <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Waktu Keluar</span>
            <span className="text-sm font-medium"> {exitTime ? exitTime.toLocaleString() : "-"}</span>
        </div>
        <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Durasi</span>
            <span className="text-sm font-medium">{dataTicket ? (duration.hours > 0 || duration.minutes > 0
              ? `${duration.hours} jam ${duration.minutes} menit`
              : "-") : "-"}</span>
        </div>
        <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Nominal per Jam</span>
            <span className="text-sm font-medium">{dataTicket?.vehicleType?.pricePerHour || "-"}</span>
        </div>
        <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Diskon</span>
            <span className="text-sm font-medium">-</span>
        </div>
      </div>
  </CardContent>
  )
}
