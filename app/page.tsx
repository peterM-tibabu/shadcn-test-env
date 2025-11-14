import Link from "next/link"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Filter,
  ArrowUpDown,
  Navigation,
  Calendar,
  DollarSign,
  FileText,
  Component,
  Sheet,
  ChevronRight,
} from "lucide-react"

export default function Home() {
  const pages = [
    {
      title: "Table Filters",
      description: "Comprehensive filter design patterns with collapsible panels and input add-ons",
      href: "/table-filters",
      icon: Filter,
      badge: "10+ Designs",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      title: "Table Sort",
      description: "Multiple sorting patterns including in-table, out-of-table, multi-column, and visual feedback",
      href: "/table-sort",
      icon: ArrowUpDown,
      badge: "7 Variations",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      title: "Navigation Header",
      description: "Dashboard navigation headers with dropdowns, mobile drawers, and multiple styles",
      href: "/navigation-header",
      icon: Navigation,
      badge: "4 Styles",
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      title: "Draggable Bar",
      description: "Interactive bottom sheets with drag gestures and multiple design variations",
      href: "/draggable-bar",
      icon: Sheet,
      badge: "6 Designs",
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
    {
      title: "Select Component",
      description: "shadcn/ui Select component examples with various configurations",
      href: "/select",
      icon: Component,
      badge: "7 Examples",
      color: "text-pink-600",
      bgColor: "bg-pink-50",
    },
    {
      title: "Calendar",
      description: "Calendar component examples and date picker patterns",
      href: "/calendar",
      icon: Calendar,
      badge: "Coming Soon",
      color: "text-indigo-600",
      bgColor: "bg-indigo-50",
    },
    {
      title: "Currency Input",
      description: "Currency input field with formatting and validation",
      href: "/currency-input",
      icon: DollarSign,
      badge: "Coming Soon",
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
    },
    {
      title: "Inspection",
      description: "Inspection forms and data display patterns",
      href: "/inspection",
      icon: FileText,
      badge: "Coming Soon",
      color: "text-amber-600",
      bgColor: "bg-amber-50",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto p-8 space-y-8">
        {/* Header */}
        <div className="text-center space-y-4 py-12">
          <h1 className="text-5xl font-bold text-gray-900">
            Frontend Test Environment
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A comprehensive showcase of UI components, patterns, and design systems built with Next.js, shadcn/ui, and Tailwind CSS
          </p>
          <div className="flex justify-center gap-2 flex-wrap">
            <Badge variant="secondary">Next.js 15</Badge>
            <Badge variant="secondary">React 19</Badge>
            <Badge variant="secondary">shadcn/ui</Badge>
            <Badge variant="secondary">Tailwind CSS v4</Badge>
            <Badge variant="secondary">TypeScript</Badge>
          </div>
        </div>

        {/* Navigation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pages.map((page) => {
            const Icon = page.icon
            return (
              <Link key={page.href} href={page.href}>
                <Card className="h-full hover:shadow-lg transition-all duration-200 hover:-translate-y-1 cursor-pointer group">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className={`p-3 rounded-lg ${page.bgColor}`}>
                        <Icon className={`h-6 w-6 ${page.color}`} />
                      </div>
                      <Badge variant="outline">{page.badge}</Badge>
                    </div>
                    <CardTitle className="flex items-center justify-between mt-4">
                      {page.title}
                      <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-gray-600 group-hover:translate-x-1 transition-all" />
                    </CardTitle>
                    <CardDescription className="text-sm">
                      {page.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            )
          })}
        </div>

        {/* Footer */}
        <div className="text-center py-8 text-sm text-gray-500">
          <p>Built with ❤️ using modern web technologies</p>
        </div>
      </div>
    </div>
  )
}
