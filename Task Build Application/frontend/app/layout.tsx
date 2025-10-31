import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { NavigationBar } from "@/components/navigation-bar"
import { SidebarProvider } from "@/components/sidebar-provider"
import { SidebarSwitcher } from "@/components/sidebar-switcher"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Parking Management System",
  description: "Professional parking management and ticketing system",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased bg-background text-foreground`}>
        {/* Wrapper utama */}
        <div className="min-h-screen pb-[56px]">
          {/* <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6">
            Konten utama
            <div className="lg:col-span-2">
              {children}
            </div>

            Sidebar global
            <div className="lg:col-span-1">
              <SidebarProvider>
                <SidebarSwitcher/>
              </SidebarProvider>
            </div>
          </div> */}

          {children}
        </div>

        <NavigationBar />
        <Analytics />
      </body>
    </html>
  )
}
