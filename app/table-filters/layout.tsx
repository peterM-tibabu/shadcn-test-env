"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Filter, Layout, Layers, Type } from "lucide-react"

export default function TableFiltersLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()

  const navItems = [
    {
      href: "/table-filters",
      label: "All Examples",
      icon: Layout,
      description: "Complete showcase"
    },
    {
      href: "/table-filters/designs",
      label: "Filter Designs",
      icon: Filter,
      description: "10 filter patterns"
    },
    {
      href: "/table-filters/collapsible-variations",
      label: "Collapsible Variations",
      icon: Layers,
      description: "8 collapsible styles"
    },
    {
      href: "/table-filters/input-addons",
      label: "Input Add-ons",
      icon: Type,
      description: "6 icon patterns"
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Header */}
      <div className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div>
              <h1 className="text-xl font-bold text-gray-900">Table Filters</h1>
              <p className="text-xs text-gray-500">Design patterns and examples</p>
            </div>
          </div>
          
          {/* Navigation Tabs */}
          <div className="flex space-x-1 -mb-px">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center space-x-2 px-4 py-3 border-b-2 text-sm font-medium transition-colors",
                    isActive
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <div className="flex flex-col">
                    <span>{item.label}</span>
                    <span className="text-xs font-normal text-gray-400">{item.description}</span>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </div>
    </div>
  )
}

