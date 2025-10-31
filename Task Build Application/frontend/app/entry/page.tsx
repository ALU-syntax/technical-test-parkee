"use client"

import { EntryForm } from "@/components/entry-form"
import { SidebarCheckIn } from "@/components/sidebar-checkin"
import { SidebarProvider } from "@/components/sidebar-provider"
import { useState } from "react"

export default function EntryPage() {

  const [visitCount, setVisitCount] = useState<number | null>(0)

  // fungsi callback untuk dikirim ke EntryForm
  const handleVisitCountUpdate = (count: number) => {
    setVisitCount(count)
  }

  return (
    <div className="bg-background ">
      <div className="grid grid-cols-1 gap-6">
        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6">
            {/* Konten utama */}
            <div className="lg:col-span-2">
              <EntryForm onVisitCountUpdate={handleVisitCountUpdate}/>
            </div>

            {/* Sidebar global */}
            <div className="lg:col-span-1">
              <SidebarProvider>
                {/* <SidebarSwitcher/> */}
                <SidebarCheckIn visitCount={visitCount || 0}/>
              </SidebarProvider>
            </div>
          </div>
        {/* <div className="lg:col-span-2">
          <EntryForm />
        </div> */}
      </div>

    </div>
  )
}
