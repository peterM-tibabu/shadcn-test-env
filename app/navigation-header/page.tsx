"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerFooter
} from "@/components/ui/drawer"
import {
  Menu,
  X,
  ChevronDown,
  Home,
  BarChart3,
  Users,
  Settings,
  FileText,
  Bell,
  Search,
  User,
  LogOut,
  HelpCircle,
  type LucideIcon
} from "lucide-react"
import { cn } from "@/lib/utils"

export default function NavigationHeaderPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Header */}
      <div className="bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-bold text-gray-900">
          Navigation Header Designs
        </h1>
        <p className="mt-2 text-base text-gray-600">
          4 professional dashboard header styles with responsive mobile drawer
        </p>
      </div>

      {/* Design Sections */}
      <div className="space-y-12 p-8">
        {/* Design 1: Classic Dashboard */}
        <DesignSection
          title="Design 1: Classic Dashboard"
          description="Clean minimal design with centered navigation and subtle borders"
        >
          <ClassicDashboardHeader />
        </DesignSection>

        {/* Design 2: Corporate Professional */}
        <DesignSection
          title="Design 2: Corporate Professional"
          description="Professional color scheme with right-aligned navigation and subtle shadows"
        >
          <CorporateProfessionalHeader />
        </DesignSection>

        {/* Design 3: Minimal Clean */}
        <DesignSection
          title="Design 3: Minimal Clean"
          description="Ultra-minimal design with no borders and generous spacing"
        >
          <MinimalCleanHeader />
        </DesignSection>

        {/* Design 4: Structured Dashboard */}
        <DesignSection
          title="Design 4: Structured Dashboard"
          description="Two-tone header with organized sections and dividers"
        >
          <StructuredDashboardHeader />
        </DesignSection>
      </div>

      {/* Drawer Design Variations Section */}
      <div className="space-y-8 p-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Drawer Design Variations
          </h2>
          <p className="text-gray-600">
            Different drawer styles with active state management for selected items
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <DrawerVariationCard
            title="Icon-Heavy Drawer"
            description="Large icons with modern spacing and visual hierarchy"
            variant="icon-heavy"
          />
          <DrawerVariationCard
            title="Compact Drawer"
            description="Narrow drawer optimized for space efficiency"
            variant="compact"
          />
          <DrawerVariationCard
            title="Grouped Sections"
            description="Menu items organized in labeled categories"
            variant="grouped"
          />
          <DrawerVariationCard
            title="User Profile Drawer"
            description="Prominent user section with account info"
            variant="user-profile"
          />
          <DrawerVariationCard
            title="Dark Mode Drawer"
            description="Dark themed with accent colors and contrast"
            variant="dark"
          />
          <DrawerVariationCard
            title="Badge & Notifications"
            description="Drawer with notification badges and counters"
            variant="badges"
          />
        </div>
      </div>

      {/* Instructions */}
      <div className="mx-8 mb-8 rounded-xl border border-blue-200 bg-blue-50 p-6">
        <h3 className="mb-4 text-lg font-semibold text-blue-900">
          Testing Instructions
        </h3>
        <ul className="space-y-2 text-sm text-blue-800">
          <li className="flex items-start gap-2">
            <span className="mt-1 text-blue-600">•</span>
            <span>Resize your browser window to tablet size (768px) to see the mobile drawer</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1 text-blue-600">•</span>
            <span>Click the hamburger menu icon to open the drawer from the left</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1 text-blue-600">•</span>
            <span>Click outside the drawer or the X button to close it</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1 text-blue-600">•</span>
            <span>Hover over menu items with dropdown arrows to see nested menus (desktop)</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1 text-blue-600">•</span>
            <span>Click on menu items to see active state highlighting</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1 text-blue-600">•</span>
            <span>Expand nested menus and select sub-items to see nested active states</span>
          </li>
        </ul>
      </div>
    </div>
  )
}

// Design Section Wrapper
function DesignSection({
  title,
  description,
  children
}: {
  title: string
  description: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
        <p className="text-sm text-gray-600">{description}</p>
      </div>
      <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
        {children}
        {/* Demo Content */}
        <div className="p-8">
          <div className="h-64 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500">
            Page Content Area
          </div>
        </div>
      </div>
    </div>
  )
}

// Drawer Variation Card Component
function DrawerVariationCard({
  title,
  description,
  variant
}: {
  title: string
  description: string
  variant: "icon-heavy" | "compact" | "grouped" | "user-profile" | "dark" | "badges"
}) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <div
        className="cursor-pointer rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-md hover:border-blue-300"
        onClick={() => setIsOpen(true)}
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
        <p className="text-sm text-gray-600 mb-4">{description}</p>
        <Button variant="outline" size="sm" className="w-full">
          Open Drawer
        </Button>
      </div>

      {variant === "icon-heavy" && (
        <IconHeavyDrawer isOpen={isOpen} onClose={() => setIsOpen(false)} />
      )}
      {variant === "compact" && (
        <CompactDrawer isOpen={isOpen} onClose={() => setIsOpen(false)} />
      )}
      {variant === "grouped" && (
        <GroupedDrawer isOpen={isOpen} onClose={() => setIsOpen(false)} />
      )}
      {variant === "user-profile" && (
        <UserProfileDrawer isOpen={isOpen} onClose={() => setIsOpen(false)} />
      )}
      {variant === "dark" && (
        <DarkModeDrawer isOpen={isOpen} onClose={() => setIsOpen(false)} />
      )}
      {variant === "badges" && (
        <BadgesDrawer isOpen={isOpen} onClose={() => setIsOpen(false)} />
      )}
    </>
  )
}

// Design 1: Classic Dashboard Header
function ClassicDashboardHeader() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  return (
    <>
      <header className="border-b border-gray-200 bg-white">
        <div className="flex h-16 items-center justify-between px-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setDrawerOpen(true)}
              className="md:hidden rounded-md p-2 hover:bg-gray-100"
            >
              <Menu className="h-5 w-5 text-gray-600" />
            </button>
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-blue-600" />
              <span className="text-lg font-semibold text-gray-900">Dashboard</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            <NavItem icon={Home} label="Home" />
            <NavItemWithDropdown 
              icon={BarChart3} 
              label="Analytics"
              isOpen={activeDropdown === 'analytics'}
              onToggle={() => setActiveDropdown(activeDropdown === 'analytics' ? null : 'analytics')}
            />
            <NavItem icon={Users} label="Team" />
            <NavItemWithDropdown 
              icon={FileText} 
              label="Reports"
              isOpen={activeDropdown === 'reports'}
              onToggle={() => setActiveDropdown(activeDropdown === 'reports' ? null : 'reports')}
            />
            <NavItem icon={Settings} label="Settings" />
          </nav>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-2">
            <Button variant="ghost" size="icon" className="h-9 w-9">
              <Bell className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-9 w-9">
              <User className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <MobileDrawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  )
}

// Design 2: Corporate Professional Header
function CorporateProfessionalHeader() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  return (
    <>
      <header className="bg-white shadow-sm">
        <div className="flex h-16 items-center justify-between px-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setDrawerOpen(true)}
              className="md:hidden rounded-md p-2 hover:bg-gray-100"
            >
              <Menu className="h-5 w-5 text-gray-700" />
            </button>
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded bg-slate-700" />
              <span className="text-lg font-semibold text-slate-900">Enterprise</span>
            </div>
          </div>

          {/* Desktop Navigation - Right Aligned */}
          <div className="hidden md:flex items-center gap-6">
            <nav className="flex items-center gap-1">
              <NavItem icon={Home} label="Dashboard" variant="corporate" />
              <NavItemWithDropdown 
                icon={BarChart3} 
                label="Analytics"
                variant="corporate"
                isOpen={activeDropdown === 'analytics2'}
                onToggle={() => setActiveDropdown(activeDropdown === 'analytics2' ? null : 'analytics2')}
              />
              <NavItem icon={Users} label="Users" variant="corporate" />
              <NavItemWithDropdown 
                icon={FileText} 
                label="Documents"
                variant="corporate"
                isOpen={activeDropdown === 'docs'}
                onToggle={() => setActiveDropdown(activeDropdown === 'docs' ? null : 'docs')}
              />
              <NavItem icon={Settings} label="Settings" variant="corporate" />
            </nav>
            <div className="h-6 w-px bg-gray-300" />
            <Button variant="ghost" size="icon" className="h-9 w-9">
              <User className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <MobileDrawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  )
}

// Design 3: Minimal Clean Header
function MinimalCleanHeader() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  return (
    <>
      <header className="bg-white">
        <div className="flex h-16 items-center justify-between px-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setDrawerOpen(true)}
              className="md:hidden rounded-md p-2 hover:bg-gray-50"
            >
              <Menu className="h-5 w-5 text-gray-600" />
            </button>
            <div className="flex items-center gap-2">
              <div className="h-7 w-7 rounded-full bg-gradient-to-br from-blue-500 to-purple-600" />
              <span className="text-lg font-medium text-gray-900">Minimal</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-2">
            <NavItem icon={Home} label="Home" variant="minimal" />
            <NavItemWithDropdown 
              icon={BarChart3} 
              label="Analytics"
              variant="minimal"
              isOpen={activeDropdown === 'analytics3'}
              onToggle={() => setActiveDropdown(activeDropdown === 'analytics3' ? null : 'analytics3')}
            />
            <NavItem icon={Users} label="Team" variant="minimal" />
            <NavItemWithDropdown 
              icon={FileText} 
              label="Reports"
              variant="minimal"
              isOpen={activeDropdown === 'reports3'}
              onToggle={() => setActiveDropdown(activeDropdown === 'reports3' ? null : 'reports3')}
            />
            <NavItem icon={Settings} label="Settings" variant="minimal" />
          </nav>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-1">
            <Button variant="ghost" size="icon" className="h-9 w-9">
              <Search className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-9 w-9">
              <Bell className="h-4 w-4" />
            </Button>
            <div className="ml-2 h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600" />
          </div>
        </div>
      </header>

      <MobileDrawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  )
}

// Design 4: Structured Dashboard Header  
function StructuredDashboardHeader() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  return (
    <>
      <header className="bg-white border-b-2 border-gray-100">
        <div className="flex h-16 items-center">
          {/* Logo Section with Background */}
          <div className="flex h-full items-center gap-3 bg-gray-50 px-6 border-r border-gray-200">
            <button
              onClick={() => setDrawerOpen(true)}
              className="md:hidden rounded-md p-2 hover:bg-gray-200"
            >
              <Menu className="h-5 w-5 text-gray-700" />
            </button>
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-md bg-blue-600 flex items-center justify-center text-white text-sm font-bold">
                DS
              </div>
              <span className="text-lg font-semibold text-gray-900">DataSys</span>
            </div>
          </div>

          {/* Navigation Section */}
          <div className="flex flex-1 items-center justify-between px-6">
            <nav className="hidden md:flex items-center gap-1">
              <NavItem icon={Home} label="Overview" variant="structured" />
              <NavItemWithDropdown 
                icon={BarChart3} 
                label="Analytics"
                variant="structured"
                isOpen={activeDropdown === 'analytics4'}
                onToggle={() => setActiveDropdown(activeDropdown === 'analytics4' ? null : 'analytics4')}
              />
              <NavItem icon={Users} label="Users" variant="structured" />
              <NavItemWithDropdown 
                icon={FileText} 
                label="Reports"
                variant="structured"
                isOpen={activeDropdown === 'reports4'}
                onToggle={() => setActiveDropdown(activeDropdown === 'reports4' ? null : 'reports4')}
              />
              <NavItem icon={Settings} label="Settings" variant="structured" />
            </nav>

            <div className="hidden md:flex items-center gap-2">
              <Badge variant="secondary" className="text-xs">
                Pro
              </Badge>
              <Button variant="ghost" size="icon" className="h-9 w-9">
                <Bell className="h-4 w-4" />
              </Button>
              <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-medium">
                JD
              </div>
            </div>
          </div>
        </div>
      </header>

      <MobileDrawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  )
}

// Reusable Nav Item Component
function NavItem({
  icon: Icon,
  label,
  variant = "default"
}: {
  icon: LucideIcon
  label: string
  variant?: "default" | "corporate" | "minimal" | "structured"
}) {
  const baseStyles = "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors"
  const variantStyles = {
    default: "text-gray-700 hover:bg-gray-100 hover:text-gray-900",
    corporate: "text-slate-700 hover:bg-slate-100 hover:text-slate-900",
    minimal: "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
    structured: "text-gray-700 hover:bg-blue-50 hover:text-blue-700"
  }

  return (
    <button className={cn(baseStyles, variantStyles[variant])}>
      <Icon className="h-4 w-4" />
      <span>{label}</span>
    </button>
  )
}

// Nav Item with Dropdown
function NavItemWithDropdown({
  icon: Icon,
  label,
  variant = "default",
  isOpen,
  onToggle
}: {
  icon: LucideIcon
  label: string
  variant?: "default" | "corporate" | "minimal" | "structured"
  isOpen: boolean
  onToggle: () => void
}) {
  const baseStyles = "relative flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors"
  const variantStyles = {
    default: "text-gray-700 hover:bg-gray-100 hover:text-gray-900",
    corporate: "text-slate-700 hover:bg-slate-100 hover:text-slate-900",
    minimal: "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
    structured: "text-gray-700 hover:bg-blue-50 hover:text-blue-700"
  }

  return (
    <div className="relative">
      <button 
        className={cn(baseStyles, variantStyles[variant])}
        onClick={onToggle}
      >
        <Icon className="h-4 w-4" />
        <span>{label}</span>
        <ChevronDown className="h-3 w-3" />
      </button>
      
      {isOpen && (
        <div className="absolute left-0 top-full mt-1 w-48 rounded-md border border-gray-200 bg-white py-1 shadow-lg z-50">
          <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100">
            Overview
          </button>
          <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100">
            Detailed View
          </button>
          <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100">
            Export Data
          </button>
        </div>
      )}
    </div>
  )
}

// Mobile Drawer Component
function MobileDrawer({
  isOpen,
  onClose
}: {
  isOpen: boolean
  onClose: () => void
}) {
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null)

  return (
    <Drawer open={isOpen} onOpenChange={onClose} direction="left">
      <DrawerContent className="w-80 max-w-80">
        {/* Drawer Header */}
        <DrawerHeader className="flex-row items-center justify-between border-b">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-blue-600" />
            <DrawerTitle>Menu</DrawerTitle>
          </div>
          <DrawerClose asChild>
            <button className="rounded-md p-2 hover:bg-gray-100 transition-colors">
              <X className="h-5 w-5 text-gray-600" />
            </button>
          </DrawerClose>
        </DrawerHeader>

        {/* Drawer Content */}
        <nav className="flex flex-col p-4 overflow-y-auto flex-1">
          <DrawerMenuItem
            icon={Home}
            label="Home"
            onClick={onClose}
          />
          <DrawerMenuItemWithSubmenu
            icon={BarChart3}
            label="Analytics"
            isExpanded={expandedMenu === 'analytics'}
            onToggle={() => setExpandedMenu(expandedMenu === 'analytics' ? null : 'analytics')}
          />
          <DrawerMenuItem
            icon={Users}
            label="Team"
            onClick={onClose}
          />
          <DrawerMenuItemWithSubmenu
            icon={FileText}
            label="Reports"
            isExpanded={expandedMenu === 'reports'}
            onToggle={() => setExpandedMenu(expandedMenu === 'reports' ? null : 'reports')}
          />
          <DrawerMenuItem
            icon={Settings}
            label="Settings"
            onClick={onClose}
          />
        </nav>

        {/* Drawer Footer */}
        <DrawerFooter className="border-t">
          <button className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100">
            <HelpCircle className="h-4 w-4" />
            <span>Help & Support</span>
          </button>
          <button className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50">
            <LogOut className="h-4 w-4" />
            <span>Logout</span>
          </button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}

// Drawer Menu Item
function DrawerMenuItem({
  icon: Icon,
  label,
  onClick
}: {
  icon: LucideIcon
  label: string
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-3 rounded-md px-3 py-3 text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors"
    >
      <Icon className="h-5 w-5" />
      <span>{label}</span>
    </button>
  )
}

// Drawer Menu Item with Submenu
function DrawerMenuItemWithSubmenu({
  icon: Icon,
  label,
  isExpanded,
  onToggle
}: {
  icon: LucideIcon
  label: string
  isExpanded: boolean
  onToggle: () => void
}) {
  return (
    <div>
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between rounded-md px-3 py-3 text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors"
      >
        <div className="flex items-center gap-3">
          <Icon className="h-5 w-5" />
          <span>{label}</span>
        </div>
        <ChevronDown className={cn(
          "h-4 w-4 transition-transform duration-200",
          isExpanded && "rotate-180"
        )} />
      </button>

      {isExpanded && (
        <div className="ml-8 mt-1 space-y-1 animate-in slide-in-from-top-2 duration-200">
          <button className="flex w-full items-center rounded-md px-3 py-2 text-sm text-gray-600 hover:bg-gray-100">
            Overview
          </button>
          <button className="flex w-full items-center rounded-md px-3 py-2 text-sm text-gray-600 hover:bg-gray-100">
            Detailed View
          </button>
          <button className="flex w-full items-center rounded-md px-3 py-2 text-sm text-gray-600 hover:bg-gray-100">
            Export Data
          </button>
        </div>
      )}
    </div>
  )
}

// ============================================
// DRAWER VARIATIONS WITH ACTIVE STATE
// ============================================

// 1. Icon-Heavy Drawer
function IconHeavyDrawer({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [activeItem, setActiveItem] = useState<string>("home")
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null)
  const [activeSubItem, setActiveSubItem] = useState<string | null>(null)

  const handleItemClick = (item: string) => {
    setActiveItem(item)
    setActiveSubItem(null)
  }

  const handleSubItemClick = (subItem: string) => {
    setActiveSubItem(subItem)
  }

  return (
    <Drawer open={isOpen} onOpenChange={onClose} direction="left">
      <DrawerContent className="w-80 max-w-80">
        {/* Header */}
        <DrawerHeader className="flex-row items-center justify-between border-b">
          <DrawerTitle>Navigation</DrawerTitle>
          <DrawerClose asChild>
            <button className="rounded-md p-2 hover:bg-gray-100">
              <X className="h-5 w-5" />
            </button>
          </DrawerClose>
        </DrawerHeader>

        {/* Content */}
        <nav className="flex flex-col gap-2 p-4 overflow-y-auto">
          <button
            onClick={() => handleItemClick("home")}
            className={cn(
              "flex flex-col items-center gap-2 rounded-xl px-4 py-4 transition-all",
              activeItem === "home"
                ? "bg-blue-50 text-blue-700 shadow-sm"
                : "text-gray-700 hover:bg-gray-50"
            )}
          >
            <Home className="h-6 w-6" />
            <span className="text-sm font-medium">Home</span>
          </button>

          <div>
            <button
              onClick={() => {
                setExpandedMenu(expandedMenu === "analytics" ? null : "analytics")
                handleItemClick("analytics")
              }}
              className={cn(
                "flex w-full flex-col items-center gap-2 rounded-xl px-4 py-4 transition-all",
                activeItem === "analytics"
                  ? "bg-blue-50 text-blue-700 shadow-sm"
                  : "text-gray-700 hover:bg-gray-50"
              )}
            >
              <BarChart3 className="h-6 w-6" />
              <span className="text-sm font-medium">Analytics</span>
              <ChevronDown className={cn("h-3 w-3 transition-transform", expandedMenu === "analytics" && "rotate-180")} />
            </button>
            {expandedMenu === "analytics" && (
              <div className="ml-4 mt-2 space-y-1 animate-in slide-in-from-top-2">
                <button
                  onClick={() => handleSubItemClick("overview")}
                  className={cn(
                    "w-full rounded-lg px-4 py-2 text-left text-sm transition-colors",
                    activeSubItem === "overview"
                      ? "bg-blue-100 text-blue-700 font-medium"
                      : "text-gray-600 hover:bg-gray-100"
                  )}
                >
                  Overview
                </button>
                <button
                  onClick={() => handleSubItemClick("detailed")}
                  className={cn(
                    "w-full rounded-lg px-4 py-2 text-left text-sm transition-colors",
                    activeSubItem === "detailed"
                      ? "bg-blue-100 text-blue-700 font-medium"
                      : "text-gray-600 hover:bg-gray-100"
                  )}
                >
                  Detailed View
                </button>
              </div>
            )}
          </div>

          <button
            onClick={() => handleItemClick("team")}
            className={cn(
              "flex flex-col items-center gap-2 rounded-xl px-4 py-4 transition-all",
              activeItem === "team"
                ? "bg-blue-50 text-blue-700 shadow-sm"
                : "text-gray-700 hover:bg-gray-50"
            )}
          >
            <Users className="h-6 w-6" />
            <span className="text-sm font-medium">Team</span>
          </button>

          <button
            onClick={() => handleItemClick("settings")}
            className={cn(
              "flex flex-col items-center gap-2 rounded-xl px-4 py-4 transition-all",
              activeItem === "settings"
                ? "bg-blue-50 text-blue-700 shadow-sm"
                : "text-gray-700 hover:bg-gray-50"
            )}
          >
            <Settings className="h-6 w-6" />
            <span className="text-sm font-medium">Settings</span>
          </button>
        </nav>
      </DrawerContent>
    </Drawer>
  )
}

// 2. Compact Drawer
function CompactDrawer({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [activeItem, setActiveItem] = useState<string>("home")
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null)
  const [activeSubItem, setActiveSubItem] = useState<string | null>(null)

  return (
    <Drawer open={isOpen} onOpenChange={onClose} direction="left">
      <DrawerContent className="w-64 max-w-64">
        <DrawerHeader className="flex-row items-center justify-between border-b p-4">
          <DrawerTitle className="text-base">Menu</DrawerTitle>
          <DrawerClose asChild>
            <button className="rounded p-1.5 hover:bg-gray-100">
              <X className="h-4 w-4" />
            </button>
          </DrawerClose>
        </DrawerHeader>

        <nav className="flex flex-col p-2 overflow-y-auto">
          <button
            onClick={() => setActiveItem("home")}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
              activeItem === "home"
                ? "bg-blue-600 text-white"
                : "text-gray-700 hover:bg-gray-100"
            )}
          >
            <Home className="h-4 w-4" />
            <span>Home</span>
          </button>

          <div>
            <button
              onClick={() => {
                setExpandedMenu(expandedMenu === "analytics" ? null : "analytics")
                setActiveItem("analytics")
              }}
              className={cn(
                "flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                activeItem === "analytics"
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:bg-gray-100"
              )}
            >
              <div className="flex items-center gap-3">
                <BarChart3 className="h-4 w-4" />
                <span>Analytics</span>
              </div>
              <ChevronDown className={cn("h-3 w-3 transition-transform", expandedMenu === "analytics" && "rotate-180")} />
            </button>
            {expandedMenu === "analytics" && (
              <div className="ml-7 mt-1 space-y-0.5 animate-in slide-in-from-top-2">
                <button
                  onClick={() => setActiveSubItem("overview")}
                  className={cn(
                    "w-full rounded-md px-3 py-1.5 text-left text-xs transition-colors",
                    activeSubItem === "overview"
                      ? "bg-blue-50 text-blue-700 font-medium"
                      : "text-gray-600 hover:bg-gray-50"
                  )}
                >
                  Overview
                </button>
                <button
                  onClick={() => setActiveSubItem("detailed")}
                  className={cn(
                    "w-full rounded-md px-3 py-1.5 text-left text-xs transition-colors",
                    activeSubItem === "detailed"
                      ? "bg-blue-50 text-blue-700 font-medium"
                      : "text-gray-600 hover:bg-gray-50"
                  )}
                >
                  Detailed View
                </button>
              </div>
            )}
          </div>

          <button
            onClick={() => setActiveItem("team")}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
              activeItem === "team"
                ? "bg-blue-600 text-white"
                : "text-gray-700 hover:bg-gray-100"
            )}
          >
            <Users className="h-4 w-4" />
            <span>Team</span>
          </button>

          <button
            onClick={() => setActiveItem("settings")}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
              activeItem === "settings"
                ? "bg-blue-600 text-white"
                : "text-gray-700 hover:bg-gray-100"
            )}
          >
            <Settings className="h-4 w-4" />
            <span>Settings</span>
          </button>
        </nav>
      </DrawerContent>
    </Drawer>
  )
}

// 3. Grouped Sections Drawer
function GroupedDrawer({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [activeItem, setActiveItem] = useState<string>("home")
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null)
  const [activeSubItem, setActiveSubItem] = useState<string | null>(null)

  return (
    <Drawer open={isOpen} onOpenChange={onClose} direction="left">
      <DrawerContent className="w-80 max-w-80">
        <DrawerHeader className="flex-row items-center justify-between border-b">
          <DrawerTitle>Dashboard</DrawerTitle>
          <DrawerClose asChild>
            <button className="rounded-md p-2 hover:bg-gray-100">
              <X className="h-5 w-5" />
            </button>
          </DrawerClose>
        </DrawerHeader>

        <nav className="flex flex-col gap-6 p-4 overflow-y-auto">
          {/* Main Section */}
          <div>
            <div className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
              Main
            </div>
            <button
              onClick={() => setActiveItem("home")}
              className={cn(
                "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                activeItem === "home"
                  ? "bg-blue-50 text-blue-700 border-l-4 border-blue-700"
                  : "text-gray-700 hover:bg-gray-50 border-l-4 border-transparent"
              )}
            >
              <Home className="h-5 w-5" />
              <span>Home</span>
            </button>
          </div>

          {/* Analytics Section */}
          <div>
            <div className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
              Analytics
            </div>
            <div>
              <button
                onClick={() => {
                  setExpandedMenu(expandedMenu === "analytics" ? null : "analytics")
                  setActiveItem("analytics")
                }}
                className={cn(
                  "flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  activeItem === "analytics"
                    ? "bg-blue-50 text-blue-700 border-l-4 border-blue-700"
                    : "text-gray-700 hover:bg-gray-50 border-l-4 border-transparent"
                )}
              >
                <div className="flex items-center gap-3">
                  <BarChart3 className="h-5 w-5" />
                  <span>Reports</span>
                </div>
                <ChevronDown className={cn("h-4 w-4 transition-transform", expandedMenu === "analytics" && "rotate-180")} />
              </button>
              {expandedMenu === "analytics" && (
                <div className="ml-11 mt-1 space-y-1 animate-in slide-in-from-top-2">
                  <button
                    onClick={() => setActiveSubItem("overview")}
                    className={cn(
                      "w-full rounded-md px-3 py-2 text-left text-sm transition-colors",
                      activeSubItem === "overview"
                        ? "bg-blue-100 text-blue-700 font-medium"
                        : "text-gray-600 hover:bg-gray-100"
                    )}
                  >
                    Overview
                  </button>
                  <button
                    onClick={() => setActiveSubItem("detailed")}
                    className={cn(
                      "w-full rounded-md px-3 py-2 text-left text-sm transition-colors",
                      activeSubItem === "detailed"
                        ? "bg-blue-100 text-blue-700 font-medium"
                        : "text-gray-600 hover:bg-gray-100"
                    )}
                  >
                    Detailed View
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Management Section */}
          <div>
            <div className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
              Management
            </div>
            <div className="space-y-1">
              <button
                onClick={() => setActiveItem("team")}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  activeItem === "team"
                    ? "bg-blue-50 text-blue-700 border-l-4 border-blue-700"
                    : "text-gray-700 hover:bg-gray-50 border-l-4 border-transparent"
                )}
              >
                <Users className="h-5 w-5" />
                <span>Team</span>
              </button>
              <button
                onClick={() => setActiveItem("settings")}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  activeItem === "settings"
                    ? "bg-blue-50 text-blue-700 border-l-4 border-blue-700"
                    : "text-gray-700 hover:bg-gray-50 border-l-4 border-transparent"
                )}
              >
                <Settings className="h-5 w-5" />
                <span>Settings</span>
              </button>
            </div>
          </div>
        </nav>
      </DrawerContent>
    </Drawer>
  )
}

// 4. User Profile Drawer
function UserProfileDrawer({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [activeItem, setActiveItem] = useState<string>("home")
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null)
  const [activeSubItem, setActiveSubItem] = useState<string | null>(null)

  return (
    <Drawer open={isOpen} onOpenChange={onClose} direction="left">
      <DrawerContent className="w-80 max-w-80">
        {/* User Profile Section */}
        <div className="border-b bg-gradient-to-br from-blue-600 to-blue-700 p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <div className="h-16 w-16 rounded-full bg-white/20 flex items-center justify-center text-2xl font-bold">
              JD
            </div>
            <DrawerClose asChild>
              <button className="rounded-md p-2 hover:bg-white/10">
                <X className="h-5 w-5" />
              </button>
            </DrawerClose>
          </div>
          <h3 className="text-lg font-semibold">John Doe</h3>
          <p className="text-sm text-blue-100">john.doe@company.com</p>
          <Badge variant="secondary" className="mt-3 bg-white/20 text-white border-white/30">
            Pro Account
          </Badge>
        </div>

        <nav className="flex flex-col p-4 overflow-y-auto flex-1">
          <button
            onClick={() => setActiveItem("home")}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors",
              activeItem === "home"
                ? "bg-blue-50 text-blue-700"
                : "text-gray-700 hover:bg-gray-50"
            )}
          >
            <Home className="h-5 w-5" />
            <span>Home</span>
          </button>

          <div>
            <button
              onClick={() => {
                setExpandedMenu(expandedMenu === "analytics" ? null : "analytics")
                setActiveItem("analytics")
              }}
              className={cn(
                "flex w-full items-center justify-between rounded-lg px-3 py-3 text-sm font-medium transition-colors",
                activeItem === "analytics"
                  ? "bg-blue-50 text-blue-700"
                  : "text-gray-700 hover:bg-gray-50"
              )}
            >
              <div className="flex items-center gap-3">
                <BarChart3 className="h-5 w-5" />
                <span>Analytics</span>
              </div>
              <ChevronDown className={cn("h-4 w-4 transition-transform", expandedMenu === "analytics" && "rotate-180")} />
            </button>
            {expandedMenu === "analytics" && (
              <div className="ml-8 mt-1 space-y-1 animate-in slide-in-from-top-2">
                <button
                  onClick={() => setActiveSubItem("overview")}
                  className={cn(
                    "w-full rounded-md px-3 py-2 text-left text-sm transition-colors",
                    activeSubItem === "overview"
                      ? "bg-blue-100 text-blue-700 font-medium"
                      : "text-gray-600 hover:bg-gray-100"
                  )}
                >
                  Overview
                </button>
                <button
                  onClick={() => setActiveSubItem("detailed")}
                  className={cn(
                    "w-full rounded-md px-3 py-2 text-left text-sm transition-colors",
                    activeSubItem === "detailed"
                      ? "bg-blue-100 text-blue-700 font-medium"
                      : "text-gray-600 hover:bg-gray-100"
                  )}
                >
                  Detailed View
                </button>
              </div>
            )}
          </div>

          <button
            onClick={() => setActiveItem("team")}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors",
              activeItem === "team"
                ? "bg-blue-50 text-blue-700"
                : "text-gray-700 hover:bg-gray-50"
            )}
          >
            <Users className="h-5 w-5" />
            <span>Team</span>
          </button>

          <button
            onClick={() => setActiveItem("settings")}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors",
              activeItem === "settings"
                ? "bg-blue-50 text-blue-700"
                : "text-gray-700 hover:bg-gray-50"
            )}
          >
            <Settings className="h-5 w-5" />
            <span>Settings</span>
          </button>
        </nav>

        {/* Footer */}
        <DrawerFooter className="border-t">
          <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50">
            <LogOut className="h-4 w-4" />
            <span>Logout</span>
          </button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}

// 5. Dark Mode Drawer
function DarkModeDrawer({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [activeItem, setActiveItem] = useState<string>("home")
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null)
  const [activeSubItem, setActiveSubItem] = useState<string | null>(null)

  return (
    <Drawer open={isOpen} onOpenChange={onClose} direction="left">
      <DrawerContent className="w-80 max-w-80 bg-slate-900 border-slate-700">
        <DrawerHeader className="flex-row items-center justify-between border-b border-slate-700">
          <DrawerTitle className="text-white">Navigation</DrawerTitle>
          <DrawerClose asChild>
            <button className="rounded-md p-2 hover:bg-slate-800">
              <X className="h-5 w-5 text-slate-300" />
            </button>
          </DrawerClose>
        </DrawerHeader>

        <nav className="flex flex-col gap-1 p-4 overflow-y-auto flex-1">
          <button
            onClick={() => setActiveItem("home")}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors",
              activeItem === "home"
                ? "bg-blue-600 text-white shadow-lg shadow-blue-600/50"
                : "text-slate-300 hover:bg-slate-800 hover:text-white"
            )}
          >
            <Home className="h-5 w-5" />
            <span>Home</span>
          </button>

          <div>
            <button
              onClick={() => {
                setExpandedMenu(expandedMenu === "analytics" ? null : "analytics")
                setActiveItem("analytics")
              }}
              className={cn(
                "flex w-full items-center justify-between rounded-lg px-3 py-3 text-sm font-medium transition-colors",
                activeItem === "analytics"
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/50"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              )}
            >
              <div className="flex items-center gap-3">
                <BarChart3 className="h-5 w-5" />
                <span>Analytics</span>
              </div>
              <ChevronDown className={cn("h-4 w-4 transition-transform", expandedMenu === "analytics" && "rotate-180")} />
            </button>
            {expandedMenu === "analytics" && (
              <div className="ml-8 mt-1 space-y-1 animate-in slide-in-from-top-2">
                <button
                  onClick={() => setActiveSubItem("overview")}
                  className={cn(
                    "w-full rounded-md px-3 py-2 text-left text-sm transition-colors",
                    activeSubItem === "overview"
                      ? "bg-blue-500/20 text-blue-400 font-medium border-l-2 border-blue-400"
                      : "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
                  )}
                >
                  Overview
                </button>
                <button
                  onClick={() => setActiveSubItem("detailed")}
                  className={cn(
                    "w-full rounded-md px-3 py-2 text-left text-sm transition-colors",
                    activeSubItem === "detailed"
                      ? "bg-blue-500/20 text-blue-400 font-medium border-l-2 border-blue-400"
                      : "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
                  )}
                >
                  Detailed View
                </button>
              </div>
            )}
          </div>

          <button
            onClick={() => setActiveItem("team")}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors",
              activeItem === "team"
                ? "bg-blue-600 text-white shadow-lg shadow-blue-600/50"
                : "text-slate-300 hover:bg-slate-800 hover:text-white"
            )}
          >
            <Users className="h-5 w-5" />
            <span>Team</span>
          </button>

          <button
            onClick={() => setActiveItem("settings")}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors",
              activeItem === "settings"
                ? "bg-blue-600 text-white shadow-lg shadow-blue-600/50"
                : "text-slate-300 hover:bg-slate-800 hover:text-white"
            )}
          >
            <Settings className="h-5 w-5" />
            <span>Settings</span>
          </button>
        </nav>

        <DrawerFooter className="border-t border-slate-700">
          <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-red-400 hover:bg-red-500/10">
            <LogOut className="h-4 w-4" />
            <span>Logout</span>
          </button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}

// 6. Badges & Notifications Drawer
function BadgesDrawer({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [activeItem, setActiveItem] = useState<string>("home")
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null)
  const [activeSubItem, setActiveSubItem] = useState<string | null>(null)

  return (
    <Drawer open={isOpen} onOpenChange={onClose} direction="left">
      <DrawerContent className="w-80 max-w-80">
        <DrawerHeader className="flex-row items-center justify-between border-b">
          <DrawerTitle>Menu</DrawerTitle>
          <DrawerClose asChild>
            <button className="rounded-md p-2 hover:bg-gray-100">
              <X className="h-5 w-5" />
            </button>
          </DrawerClose>
        </DrawerHeader>

        <nav className="flex flex-col gap-1 p-4 overflow-y-auto">
          <button
            onClick={() => setActiveItem("home")}
            className={cn(
              "flex items-center justify-between rounded-lg px-3 py-3 text-sm font-medium transition-colors",
              activeItem === "home"
                ? "bg-blue-50 text-blue-700"
                : "text-gray-700 hover:bg-gray-50"
            )}
          >
            <div className="flex items-center gap-3">
              <Home className="h-5 w-5" />
              <span>Home</span>
            </div>
          </button>

          <div>
            <button
              onClick={() => {
                setExpandedMenu(expandedMenu === "analytics" ? null : "analytics")
                setActiveItem("analytics")
              }}
              className={cn(
                "flex w-full items-center justify-between rounded-lg px-3 py-3 text-sm font-medium transition-colors",
                activeItem === "analytics"
                  ? "bg-blue-50 text-blue-700"
                  : "text-gray-700 hover:bg-gray-50"
              )}
            >
              <div className="flex items-center gap-3">
                <BarChart3 className="h-5 w-5" />
                <span>Analytics</span>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="bg-blue-100 text-blue-700 text-xs">
                  New
                </Badge>
                <ChevronDown className={cn("h-4 w-4 transition-transform", expandedMenu === "analytics" && "rotate-180")} />
              </div>
            </button>
            {expandedMenu === "analytics" && (
              <div className="ml-8 mt-1 space-y-1 animate-in slide-in-from-top-2">
                <button
                  onClick={() => setActiveSubItem("overview")}
                  className={cn(
                    "w-full rounded-md px-3 py-2 text-left text-sm transition-colors flex items-center justify-between",
                    activeSubItem === "overview"
                      ? "bg-blue-100 text-blue-700 font-medium"
                      : "text-gray-600 hover:bg-gray-100"
                  )}
                >
                  <span>Overview</span>
                  <Badge variant="outline" className="text-xs">3</Badge>
                </button>
                <button
                  onClick={() => setActiveSubItem("detailed")}
                  className={cn(
                    "w-full rounded-md px-3 py-2 text-left text-sm transition-colors",
                    activeSubItem === "detailed"
                      ? "bg-blue-100 text-blue-700 font-medium"
                      : "text-gray-600 hover:bg-gray-100"
                  )}
                >
                  Detailed View
                </button>
              </div>
            )}
          </div>

          <button
            onClick={() => setActiveItem("team")}
            className={cn(
              "flex items-center justify-between rounded-lg px-3 py-3 text-sm font-medium transition-colors",
              activeItem === "team"
                ? "bg-blue-50 text-blue-700"
                : "text-gray-700 hover:bg-gray-50"
            )}
          >
            <div className="flex items-center gap-3">
              <Users className="h-5 w-5" />
              <span>Team</span>
            </div>
            <Badge className="bg-red-500 text-white text-xs">5</Badge>
          </button>

          <button
            onClick={() => setActiveItem("reports")}
            className={cn(
              "flex items-center justify-between rounded-lg px-3 py-3 text-sm font-medium transition-colors",
              activeItem === "reports"
                ? "bg-blue-50 text-blue-700"
                : "text-gray-700 hover:bg-gray-50"
            )}
          >
            <div className="flex items-center gap-3">
              <FileText className="h-5 w-5" />
              <span>Reports</span>
            </div>
            <Badge variant="secondary" className="text-xs">12</Badge>
          </button>

          <button
            onClick={() => setActiveItem("settings")}
            className={cn(
              "flex items-center justify-between rounded-lg px-3 py-3 text-sm font-medium transition-colors",
              activeItem === "settings"
                ? "bg-blue-50 text-blue-700"
                : "text-gray-700 hover:bg-gray-50"
            )}
          >
            <div className="flex items-center gap-3">
              <Settings className="h-5 w-5" />
              <span>Settings</span>
            </div>
          </button>
        </nav>
      </DrawerContent>
    </Drawer>
  )
}

