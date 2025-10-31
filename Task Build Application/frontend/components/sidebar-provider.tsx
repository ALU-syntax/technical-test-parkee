"use client"

import { createContext, useContext, useState, ReactNode, useEffect } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { format } from "date-fns"
import { Badge } from "./ui/badge"

type SidebarContextType = {
  visitCountSidebar: number | null
  setVisitCountSidebar: (v: number | null) => void
  vehicleTypeSidebar: string | null
  setVehicleTypeSidebar: (v: string | null) => void
  titleSidebar: string | null
  setTitleSidebar: (v : string | null) => void
}

const SidebarContext = createContext<SidebarContextType | null>(null)


export function SidebarProvider({ children }: { children: ReactNode }) {
    const [visitCountSidebar, setVisitCountSidebar] = useState<number | null>(null)
    const [now, setNow] = useState<Date | null>(null)
    const [vehicleTypeSidebar, setVehicleTypeSidebar] = useState<string | null>(null)
    const [titleSidebar, setTitleSidebar] = useState<string | null> (null)
    
    // jika mau jam berjalan, hidupkan interval; kalau hanya snapshot, hapus interval
    useEffect(() => {
        setNow(new Date())
        const t = setInterval(() => setNow(new Date()), 1000) // optional: jam hidup
        return () => clearInterval(t)
    }, [])
    
  return (
    <SidebarContext.Provider value={{ visitCountSidebar, setVisitCountSidebar, vehicleTypeSidebar, setVehicleTypeSidebar, titleSidebar, setTitleSidebar }}>
        <Card className="sticky top-6 h-[calc(100dvh-70px-1.5rem)]">
            <CardHeader className="pb-3">
                <div className="text-right">
                <p className="text-sm text-muted-foreground" suppressHydrationWarning>
                    {now ? format(now, "dd MMM yyyy HH:mm:ss") : ""}
                </p>
                <Badge variant="outline" className="text-base px-3">
                    Pintu Masuk
                </Badge>
                </div>
            </CardHeader>
                {children}
        </Card>
    </SidebarContext.Provider>
  )
}

export function useSidebar() {
  const ctx = useContext(SidebarContext)
  if (!ctx) throw new Error("useSidebar must be used inside SidebarProvider")
  return ctx
}
