"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"

export function NavigationBar() {
  const pathname = usePathname()

  const navItems = [
    { label: "Check IN (F3)", href: "/entry", mode: "conventional" },
    // { label: "Casual Member (F12)", href: "/casual-member", mode: "casual" },
    { label: "Check OUT (F12)", href: "/exit", mode: "exit" },
    // { label: "Entry Manual (F12)", href: "/entry", mode: "entry" },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-slate-700 text-white border-t border-slate-600">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          <span className="text-sm font-medium">CONVENTIONAL / PARKEE Office Agent</span>
        </div>

        <div className="flex items-center gap-2">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <Button
                variant={pathname === item.href ? "default" : "ghost"}
                size="sm"
                className={`text-xs ${
                  pathname === item.href ? "bg-slate-600 text-white" : "text-slate-300 hover:text-white"
                }`}
              >
                {item.label}
              </Button>
            </Link>
          ))}
        </div>

        <Button variant="ghost" size="sm" className="text-slate-300">
          <Menu className="w-4 h-4" />
        </Button>
      </div>
    </nav>
  )
}
