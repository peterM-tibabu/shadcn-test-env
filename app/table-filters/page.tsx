"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Search,
  Filter,
  X,
  ChevronDown,
  SlidersHorizontal,
  Download,
  RefreshCw,
  User,
  Mail,
  Phone,
  Calendar,
  MapPin,
  Building,
  CreditCard,
  Hash,
  DollarSign,
  Percent,
  AtSign,
  Lock,
  Eye,
  EyeOff,
  FileText,
  Link as LinkIcon,
  Globe
} from "lucide-react"
import { cn } from "@/lib/utils"

// Sample data for Health Professionals
const sampleData = [
  {
    id: "1",
    licenseNumber: "LIC-2024-001",
    registrationNumber: "REG-2024-001",
    firstName: "John",
    lastName: "Doe",
    status: "Approved",
    paymentStatus: "Paid",
    isArchived: false
  },
  {
    id: "2",
    licenseNumber: "LIC-2024-002",
    registrationNumber: "REG-2024-002",
    firstName: "Jane",
    lastName: "Smith",
    status: "In Review",
    paymentStatus: "Pending",
    isArchived: false
  },
  {
    id: "3",
    licenseNumber: "LIC-2024-003",
    registrationNumber: "REG-2024-003",
    firstName: "Michael",
    lastName: "Johnson",
    status: "Expired",
    paymentStatus: "Overdue",
    isArchived: false
  },
  {
    id: "4",
    licenseNumber: "LIC-2024-004",
    registrationNumber: "REG-2024-004",
    firstName: "Sarah",
    lastName: "Williams",
    status: "Approved",
    paymentStatus: "Paid",
    isArchived: false
  },
  {
    id: "5",
    licenseNumber: "LIC-2024-005",
    registrationNumber: "REG-2024-005",
    firstName: "David",
    lastName: "Brown",
    status: "Suspended",
    paymentStatus: "Paid",
    isArchived: true
  },
]

const statusOptions = ["Approved", "Denied", "Expired", "In Review", "Suspended", "Info Requested"]
const paymentStatusOptions = ["Paid", "Pending", "Overdue"]

function getStatusColor(status: string) {
  const colors: Record<string, string> = {
    "Approved": "bg-green-100 text-green-800",
    "Denied": "bg-red-100 text-red-800",
    "Expired": "bg-gray-100 text-gray-800",
    "In Review": "bg-yellow-100 text-yellow-800",
    "Suspended": "bg-orange-100 text-orange-800",
    "Info Requested": "bg-blue-100 text-blue-800",
  }
  return colors[status] || "bg-gray-100 text-gray-800"
}

function getPaymentStatusColor(status: string) {
  const colors: Record<string, string> = {
    "Paid": "bg-green-100 text-green-800",
    "Pending": "bg-yellow-100 text-yellow-800",
    "Overdue": "bg-red-100 text-red-800",
  }
  return colors[status] || "bg-gray-100 text-gray-800"
}

// Reusable Table Component
function DataTable({ data }: { data: typeof sampleData }) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-gray-50">
            <TableHead className="font-semibold">License Number</TableHead>
            <TableHead className="font-semibold">Registration Number</TableHead>
            <TableHead className="font-semibold">Name</TableHead>
            <TableHead className="font-semibold">License Status</TableHead>
            <TableHead className="font-semibold">Payment Status</TableHead>
            <TableHead className="font-semibold">Archived</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="text-center py-8 text-gray-500">
                No results found
              </TableCell>
            </TableRow>
          ) : (
            data.map((row) => (
              <TableRow key={row.id} className="hover:bg-gray-50">
                <TableCell className="font-medium">{row.licenseNumber}</TableCell>
                <TableCell>{row.registrationNumber}</TableCell>
                <TableCell>{`${row.firstName} ${row.lastName}`}</TableCell>
                <TableCell>
                  <Badge variant="secondary" className={cn("font-medium", getStatusColor(row.status))}>
                    {row.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge variant="secondary" className={cn("font-medium", getPaymentStatusColor(row.paymentStatus))}>
                    {row.paymentStatus}
                  </Badge>
                </TableCell>
                <TableCell>
                  {row.isArchived ? (
                    <Badge variant="secondary" className="bg-gray-100 text-gray-800">Archived</Badge>
                  ) : (
                    <span className="text-gray-400">-</span>
                  )}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  )
}

export default function FiltersPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Header */}
      <div className="bg-white border-b p-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Filter Design Patterns
        </h1>
        <p className="mt-2 text-gray-600">
          Different approaches to implementing filters for data tables based on the API filters contract
        </p>
      </div>

      {/* Design Variations */}
      <div className="p-8 space-y-12">
        
        {/* Design 1: Top Bar Filters */}
        <DesignSection
          title="1. Top Bar Filters (Horizontal)"
          description="Filters displayed in a horizontal bar above the table. Best for 3-5 key filters."
        >
          <TopBarFilters />
        </DesignSection>

        {/* Design 2: Sidebar Filters */}
        <DesignSection
          title="2. Sidebar Filters (Vertical)"
          description="Filters in a left sidebar. Ideal for many filters with clear categorization."
        >
          <SidebarFilters />
        </DesignSection>

        {/* Design 3: Collapsible Filter Panel */}
        <DesignSection
          title="3. Collapsible Filter Panel"
          description="Expandable filter panel that can be toggled. Saves space when not in use."
        >
          <CollapsibleFilters />
        </DesignSection>

        {/* Design 4: Inline Search with Dropdown Filters */}
        <DesignSection
          title="4. Inline Search with Dropdown Filters"
          description="Compact design with search bar and dropdown filters. Great for minimal UI."
        >
          <InlineFilters />
        </DesignSection>

        {/* Design 5: Advanced Filter Modal */}
        <DesignSection
          title="5. Filter Tags with Quick Filters"
          description="Active filters shown as removable tags with quick filter buttons."
        >
          <TagFilters />
        </DesignSection>

        {/* Design 6: Grouped Filters */}
        <DesignSection
          title="6. Grouped Filters with Sections"
          description="Filters organized into logical groups with section headers."
        >
          <GroupedFilters />
        </DesignSection>

        {/* Design 7: Accordion Style Collapsible */}
        <DesignSection
          title="7. Accordion Style Collapsible Filters"
          description="Multiple collapsible sections with accordion-style behavior."
        >
          <AccordionFilters />
        </DesignSection>

        {/* Design 8: Compact Collapsible with Badge */}
        <DesignSection
          title="8. Compact Collapsible with Badge Count"
          description="Minimal collapsible design showing active filter count in badge."
        >
          <CompactCollapsibleFilters />
        </DesignSection>

        {/* Design 9: Split Panel Collapsible */}
        <DesignSection
          title="9. Split Panel Collapsible"
          description="Collapsible panel that slides from the side with overlay."
        >
          <SplitPanelFilters />
        </DesignSection>

        {/* Design 10: Card-Based Collapsible */}
        <DesignSection
          title="10. Card-Based Collapsible Filters"
          description="Filters in expandable cards with visual hierarchy."
        >
          <CardCollapsibleFilters />
        </DesignSection>

        {/* Variations of Design 3 */}
        <div className="col-span-full">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Collapsible Panel Variations (Design 3)</h2>
          <p className="text-gray-600 mb-8">Different styles and behaviors for collapsible filter panels</p>
        </div>

        <DesignSection
          title="3A. Collapsible with Slide Animation"
          description="Original design with smooth slide-in animation from top"
        >
          <CollapsibleFilters />
        </DesignSection>

        <DesignSection
          title="3B. Collapsible with Fade Animation"
          description="Filters fade in/out instead of sliding"
        >
          <CollapsibleFiltersFade />
        </DesignSection>

        <DesignSection
          title="3C. Collapsible with Border Highlight"
          description="Active state with colored border and shadow"
        >
          <CollapsibleFiltersBorder />
        </DesignSection>

        <DesignSection
          title="3D. Collapsible with Icon Toggle"
          description="Large icon button for toggle with minimal text"
        >
          <CollapsibleFiltersIconToggle />
        </DesignSection>

        <DesignSection
          title="3E. Collapsible with Inline Actions"
          description="Filter actions integrated into the toggle bar"
        >
          <CollapsibleFiltersInlineActions />
        </DesignSection>

        <DesignSection
          title="3F. Collapsible with Two-Row Layout"
          description="Filters split into two rows for better organization"
        >
          <CollapsibleFiltersTwoRow />
        </DesignSection>

        <DesignSection
          title="3G. Collapsible with Tabs"
          description="Filters organized in tabs within the collapsible panel"
        >
          <CollapsibleFiltersTabs />
        </DesignSection>

        <DesignSection
          title="3H. Collapsible with Sticky Header"
          description="Toggle button stays visible when scrolling"
        >
          <CollapsibleFiltersSticky />
        </DesignSection>

        {/* Input Group Add-ons Section */}
        <div className="col-span-full">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Input Group Add-ons with Icons</h2>
          <p className="text-gray-600 mb-8">Various input field designs with icon add-ons from Lucide React</p>
        </div>

        <DesignSection
          title="Icon Add-ons: Left Side"
          description="Icons positioned on the left side of inputs"
        >
          <InputGroupLeftIcons />
        </DesignSection>

        <DesignSection
          title="Icon Add-ons: Right Side"
          description="Icons positioned on the right side of inputs"
        >
          <InputGroupRightIcons />
        </DesignSection>

        <DesignSection
          title="Icon Add-ons: Both Sides"
          description="Icons on both left and right sides"
        >
          <InputGroupBothSides />
        </DesignSection>

        <DesignSection
          title="Icon Add-ons: With Background"
          description="Icons with colored background sections"
        >
          <InputGroupWithBackground />
        </DesignSection>

        <DesignSection
          title="Icon Add-ons: Interactive"
          description="Clickable icons with hover states"
        >
          <InputGroupInteractive />
        </DesignSection>

        <DesignSection
          title="Icon Add-ons: Sizes"
          description="Different input sizes with proportional icons"
        >
          <InputGroupSizes />
        </DesignSection>

      </div>
    </div>
  )
}

// Helper component for design sections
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
        <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
        <p className="text-gray-600 mt-1">{description}</p>
      </div>
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        {children}
      </div>
    </div>
  )
}

// Design 1: Top Bar Filters
function TopBarFilters() {
  const [filters, setFilters] = useState({
    search: "",
    status: "",
    paymentStatus: "",
  })

  return (
    <div className="space-y-4">
      {/* Filter Bar */}
      <div className="flex flex-wrap gap-3 items-center">
        <div className="flex-1 min-w-[250px]">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search by name, license number..."
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              className="pl-10"
            />
          </div>
        </div>

        <Select value={filters.status} onValueChange={(value) => setFilters({ ...filters, status: value })}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="License Status" />
          </SelectTrigger>
          <SelectContent>
            {statusOptions.map((status) => (
              <SelectItem key={status} value={status}>{status}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={filters.paymentStatus} onValueChange={(value) => setFilters({ ...filters, paymentStatus: value })}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Payment Status" />
          </SelectTrigger>
          <SelectContent>
            {paymentStatusOptions.map((status) => (
              <SelectItem key={status} value={status}>{status}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Button variant="outline" size="sm">
          <RefreshCw className="h-4 w-4 mr-2" />
          Reset
        </Button>

        <Button variant="outline" size="sm">
          <Download className="h-4 w-4 mr-2" />
          Export
        </Button>
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between text-sm text-gray-600">
        <span>Showing {sampleData.length} results</span>
        <span>Page 1 of 1</span>
      </div>

      {/* Table */}
      <DataTable data={sampleData} />
    </div>
  )
}

// Design 2: Sidebar Filters
function SidebarFilters() {
  const [filters, setFilters] = useState({
    search: "",
    firstName: "",
    lastName: "",
    licenseNumber: "",
    status: "",
    paymentStatus: "",
    isArchived: "",
  })

  return (
    <div className="flex gap-6">
      {/* Sidebar */}
      <div className="w-64 flex-shrink-0 space-y-6">
        <div>
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Search</h3>
          <Input
            placeholder="Quick search..."
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          />
        </div>

        <div>
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Personal Information</h3>
          <div className="space-y-2">
            <Input
              placeholder="First Name"
              value={filters.firstName}
              onChange={(e) => setFilters({ ...filters, firstName: e.target.value })}
            />
            <Input
              placeholder="Last Name"
              value={filters.lastName}
              onChange={(e) => setFilters({ ...filters, lastName: e.target.value })}
            />
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-gray-900 mb-3">License Details</h3>
          <div className="space-y-2">
            <Input
              placeholder="License Number"
              value={filters.licenseNumber}
              onChange={(e) => setFilters({ ...filters, licenseNumber: e.target.value })}
            />
            <Select value={filters.status} onValueChange={(value) => setFilters({ ...filters, status: value })}>
              <SelectTrigger>
                <SelectValue placeholder="License Status" />
              </SelectTrigger>
              <SelectContent>
                {statusOptions.map((status) => (
                  <SelectItem key={status} value={status}>{status}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Payment</h3>
          <Select value={filters.paymentStatus} onValueChange={(value) => setFilters({ ...filters, paymentStatus: value })}>
            <SelectTrigger>
              <SelectValue placeholder="Payment Status" />
            </SelectTrigger>
            <SelectContent>
              {paymentStatusOptions.map((status) => (
                <SelectItem key={status} value={status}>{status}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="pt-4 border-t space-y-2">
          <Button className="w-full" size="sm">
            Apply Filters
          </Button>
          <Button variant="outline" className="w-full" size="sm">
            Clear All
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Showing {sampleData.length} results</span>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
        <DataTable data={sampleData} />
      </div>
    </div>
  )
}

// Design 3: Collapsible Filters
function CollapsibleFilters() {
  const [isExpanded, setIsExpanded] = useState(false)
  const [filters, setFilters] = useState({
    search: "",
    status: "",
    paymentStatus: "",
    firstName: "",
    lastName: "",
  })

  return (
    <div className="space-y-4">
      {/* Header with toggle */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            <SlidersHorizontal className="h-4 w-4 mr-2" />
            {isExpanded ? "Hide Filters" : "Show Filters"}
            <ChevronDown className={cn("h-4 w-4 ml-2 transition-transform", isExpanded && "rotate-180")} />
          </Button>
          <span className="text-sm text-gray-600">
            {sampleData.length} results found
          </span>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Reset
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Collapsible Filter Panel */}
      {isExpanded && (
        <div className="border rounded-lg p-4 bg-gray-50 space-y-4 animate-in slide-in-from-top duration-200">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="text-xs font-medium text-gray-700 mb-1.5 block">Search</label>
              <Input
                placeholder="Search..."
                value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-700 mb-1.5 block">First Name</label>
              <Input
                placeholder="First Name"
                value={filters.firstName}
                onChange={(e) => setFilters({ ...filters, firstName: e.target.value })}
              />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-700 mb-1.5 block">Last Name</label>
              <Input
                placeholder="Last Name"
                value={filters.lastName}
                onChange={(e) => setFilters({ ...filters, lastName: e.target.value })}
              />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-700 mb-1.5 block">License Status</label>
              <Select value={filters.status} onValueChange={(value) => setFilters({ ...filters, status: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  {statusOptions.map((status) => (
                    <SelectItem key={status} value={status}>{status}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-xs font-medium text-gray-700 mb-1.5 block">Payment Status</label>
              <Select value={filters.paymentStatus} onValueChange={(value) => setFilters({ ...filters, paymentStatus: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  {paymentStatusOptions.map((status) => (
                    <SelectItem key={status} value={status}>{status}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" size="sm">Clear Filters</Button>
            <Button size="sm">Apply Filters</Button>
          </div>
        </div>
      )}

      {/* Table */}
      <DataTable data={sampleData} />
    </div>
  )
}

// Design 4: Inline Filters
function InlineFilters() {
  const [filters, setFilters] = useState({
    search: "",
    status: "",
    paymentStatus: "",
  })

  return (
    <div className="space-y-4">
      {/* Compact filter bar */}
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search professionals..."
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            className="pl-10 pr-4"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-gray-500" />
          <Select value={filters.status} onValueChange={(value) => setFilters({ ...filters, status: value })}>
            <SelectTrigger className="w-[140px] h-9">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              {statusOptions.map((status) => (
                <SelectItem key={status} value={status}>{status}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={filters.paymentStatus} onValueChange={(value) => setFilters({ ...filters, paymentStatus: value })}>
            <SelectTrigger className="w-[140px] h-9">
              <SelectValue placeholder="Payment" />
            </SelectTrigger>
            <SelectContent>
              {paymentStatusOptions.map((status) => (
                <SelectItem key={status} value={status}>{status}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button variant="ghost" size="sm" className="h-9">
            <RefreshCw className="h-4 w-4" />
          </Button>

          <Button variant="ghost" size="sm" className="h-9">
            <Download className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Results info */}
      <div className="text-sm text-gray-600">
        {sampleData.length} professionals found
      </div>

      {/* Table */}
      <DataTable data={sampleData} />
    </div>
  )
}

// Design 5: Tag Filters
function TagFilters() {
  const [activeFilters, setActiveFilters] = useState<Array<{ key: string; label: string; value: string }>>([])
  const [search, setSearch] = useState("")

  const quickFilters = [
    { label: "Approved", key: "status", value: "Approved" },
    { label: "In Review", key: "status", value: "In Review" },
    { label: "Expired", key: "status", value: "Expired" },
    { label: "Payment Pending", key: "paymentStatus", value: "Pending" },
    { label: "Paid", key: "paymentStatus", value: "Paid" },
  ]

  const addFilter = (filter: { key: string; label: string; value: string }) => {
    if (!activeFilters.find(f => f.key === filter.key && f.value === filter.value)) {
      setActiveFilters([...activeFilters, filter])
    }
  }

  const removeFilter = (filter: { key: string; label: string; value: string }) => {
    setActiveFilters(activeFilters.filter(f => !(f.key === filter.key && f.value === filter.value)))
  }

  return (
    <div className="space-y-4">
      {/* Search and Quick Filters */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search by name, license number, registration number..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Quick Filter Buttons */}
        <div className="flex flex-wrap gap-2">
          <span className="text-sm font-medium text-gray-700 flex items-center">Quick Filters:</span>
          {quickFilters.map((filter) => (
            <Button
              key={`${filter.key}-${filter.value}`}
              variant="outline"
              size="sm"
              onClick={() => addFilter(filter)}
              className="h-7 text-xs"
            >
              {filter.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Active Filter Tags */}
      {activeFilters.length > 0 && (
        <div className="flex flex-wrap gap-2 items-center p-3 bg-blue-50 rounded-lg border border-blue-200">
          <span className="text-sm font-medium text-blue-900">Active Filters:</span>
          {activeFilters.map((filter, index) => (
            <Badge
              key={index}
              variant="secondary"
              className="bg-blue-100 text-blue-800 pl-3 pr-1 py-1 flex items-center gap-1"
            >
              {filter.label}
              <button
                onClick={() => removeFilter(filter)}
                className="ml-1 hover:bg-blue-200 rounded-full p-0.5"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setActiveFilters([])}
            className="h-7 text-xs text-blue-700 hover:text-blue-900 hover:bg-blue-100"
          >
            Clear All
          </Button>
        </div>
      )}

      {/* Results */}
      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-600">
          {sampleData.length} results {activeFilters.length > 0 && `(${activeFilters.length} filters applied)`}
        </span>
        <Button variant="outline" size="sm">
          <Download className="h-4 w-4 mr-2" />
          Export Results
        </Button>
      </div>

      {/* Table */}
      <DataTable data={sampleData} />
    </div>
  )
}

// Design 6: Grouped Filters
function GroupedFilters() {
  const [filters, setFilters] = useState({
    search: "",
    firstName: "",
    lastName: "",
    licenseNumber: "",
    registrationNumber: "",
    status: "",
    paymentStatus: "",
    isArchived: "",
  })

  return (
    <div className="space-y-4">
      {/* Filter Groups */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-4 bg-gray-50 rounded-lg border">
        {/* Group 1: Search */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 pb-2 border-b border-gray-300">
            <Search className="h-4 w-4 text-gray-600" />
            <h3 className="text-sm font-semibold text-gray-900">Search</h3>
          </div>
          <Input
            placeholder="Quick search..."
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          />
        </div>

        {/* Group 2: Personal Info */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 pb-2 border-b border-gray-300">
            <Filter className="h-4 w-4 text-gray-600" />
            <h3 className="text-sm font-semibold text-gray-900">Personal Information</h3>
          </div>
          <Input
            placeholder="First Name"
            value={filters.firstName}
            onChange={(e) => setFilters({ ...filters, firstName: e.target.value })}
          />
          <Input
            placeholder="Last Name"
            value={filters.lastName}
            onChange={(e) => setFilters({ ...filters, lastName: e.target.value })}
          />
        </div>

        {/* Group 3: License Info */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 pb-2 border-b border-gray-300">
            <SlidersHorizontal className="h-4 w-4 text-gray-600" />
            <h3 className="text-sm font-semibold text-gray-900">License Details</h3>
          </div>
          <Input
            placeholder="License Number"
            value={filters.licenseNumber}
            onChange={(e) => setFilters({ ...filters, licenseNumber: e.target.value })}
          />
          <Input
            placeholder="Registration Number"
            value={filters.registrationNumber}
            onChange={(e) => setFilters({ ...filters, registrationNumber: e.target.value })}
          />
        </div>
      </div>

      {/* Status Filters Row */}
      <div className="flex flex-wrap gap-3 items-center p-4 bg-gray-50 rounded-lg border">
        <span className="text-sm font-semibold text-gray-900">Status Filters:</span>
        <Select value={filters.status} onValueChange={(value) => setFilters({ ...filters, status: value })}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="License Status" />
          </SelectTrigger>
          <SelectContent>
            {statusOptions.map((status) => (
              <SelectItem key={status} value={status}>{status}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={filters.paymentStatus} onValueChange={(value) => setFilters({ ...filters, paymentStatus: value })}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Payment Status" />
          </SelectTrigger>
          <SelectContent>
            {paymentStatusOptions.map((status) => (
              <SelectItem key={status} value={status}>{status}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={filters.isArchived} onValueChange={(value) => setFilters({ ...filters, isArchived: value })}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Archive Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="false">Active</SelectItem>
            <SelectItem value="true">Archived</SelectItem>
          </SelectContent>
        </Select>

        <div className="ml-auto flex gap-2">
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Reset
          </Button>
          <Button size="sm">
            Apply Filters
          </Button>
        </div>
      </div>

      {/* Results */}
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-600">Showing {sampleData.length} results</span>
        <Button variant="outline" size="sm">
          <Download className="h-4 w-4 mr-2" />
          Export
        </Button>
      </div>

      {/* Table */}
      <DataTable data={sampleData} />
    </div>
  )
}

// Design 7: Accordion Style Collapsible Filters
function AccordionFilters() {
  const [expandedSections, setExpandedSections] = useState<string[]>(["search"])

  const toggleSection = (section: string) => {
    setExpandedSections(prev =>
      prev.includes(section)
        ? prev.filter(s => s !== section)
        : [...prev, section]
    )
  }

  const [filters, setFilters] = useState({
    search: "",
    firstName: "",
    lastName: "",
    licenseNumber: "",
    registrationNumber: "",
    status: "",
    paymentStatus: "",
    isArchived: "",
  })

  const sections = [
    {
      id: "search",
      title: "Quick Search",
      icon: Search,
      content: (
        <Input
          placeholder="Search by name, license, or registration number..."
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
        />
      )
    },
    {
      id: "personal",
      title: "Personal Information",
      icon: Filter,
      content: (
        <div className="grid grid-cols-2 gap-3">
          <Input
            placeholder="First Name"
            value={filters.firstName}
            onChange={(e) => setFilters({ ...filters, firstName: e.target.value })}
          />
          <Input
            placeholder="Last Name"
            value={filters.lastName}
            onChange={(e) => setFilters({ ...filters, lastName: e.target.value })}
          />
        </div>
      )
    },
    {
      id: "license",
      title: "License Details",
      icon: SlidersHorizontal,
      content: (
        <div className="grid grid-cols-2 gap-3">
          <Input
            placeholder="License Number"
            value={filters.licenseNumber}
            onChange={(e) => setFilters({ ...filters, licenseNumber: e.target.value })}
          />
          <Input
            placeholder="Registration Number"
            value={filters.registrationNumber}
            onChange={(e) => setFilters({ ...filters, registrationNumber: e.target.value })}
          />
        </div>
      )
    },
    {
      id: "status",
      title: "Status & Payment",
      icon: Filter,
      content: (
        <div className="grid grid-cols-2 gap-3">
          <Select value={filters.status} onValueChange={(value) => setFilters({ ...filters, status: value })}>
            <SelectTrigger>
              <SelectValue placeholder="License Status" />
            </SelectTrigger>
            <SelectContent>
              {statusOptions.map((status) => (
                <SelectItem key={status} value={status}>{status}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={filters.paymentStatus} onValueChange={(value) => setFilters({ ...filters, paymentStatus: value })}>
            <SelectTrigger>
              <SelectValue placeholder="Payment Status" />
            </SelectTrigger>
            <SelectContent>
              {paymentStatusOptions.map((status) => (
                <SelectItem key={status} value={status}>{status}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )
    }
  ]

  return (
    <div className="space-y-4">
      {/* Accordion Sections */}
      <div className="border rounded-lg overflow-hidden">
        {sections.map((section) => {
          const Icon = section.icon
          const isExpanded = expandedSections.includes(section.id)

          return (
            <div key={section.id} className={cn("border-b last:border-b-0", isExpanded && "bg-blue-50/30")}>
              <button
                onClick={() => toggleSection(section.id)}
                className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Icon className="h-4 w-4 text-gray-600" />
                  <span className="font-medium text-gray-900">{section.title}</span>
                </div>
                <ChevronDown className={cn("h-4 w-4 text-gray-600 transition-transform", isExpanded && "rotate-180")} />
              </button>
              {isExpanded && (
                <div className="px-4 pb-4 animate-in slide-in-from-top duration-200">
                  {section.content}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-600">{sampleData.length} results</span>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Reset
          </Button>
          <Button size="sm">Apply Filters</Button>
        </div>
      </div>

      {/* Table */}
      <DataTable data={sampleData} />
    </div>
  )
}

// Design 8: Compact Collapsible with Badge Count
function CompactCollapsibleFilters() {
  const [isExpanded, setIsExpanded] = useState(false)
  const [filters, setFilters] = useState({
    search: "",
    status: "",
    paymentStatus: "",
    firstName: "",
    lastName: "",
  })

  // Count active filters
  const activeFilterCount = Object.values(filters).filter(v => v !== "").length

  return (
    <div className="space-y-4">
      {/* Compact Header */}
      <div className="flex items-center justify-between p-3 border rounded-lg bg-white hover:bg-gray-50 transition-colors">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-3 flex-1"
        >
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-gray-600" />
            <span className="font-medium text-gray-900">Filters</span>
            {activeFilterCount > 0 && (
              <Badge variant="secondary" className="bg-blue-100 text-blue-800 text-xs">
                {activeFilterCount}
              </Badge>
            )}
          </div>
          <ChevronDown className={cn("h-4 w-4 text-gray-600 transition-transform ml-auto", isExpanded && "rotate-180")} />
        </button>
        <div className="flex gap-2 ml-3">
          <Button variant="ghost" size="sm" className="h-8">
            <RefreshCw className="h-3.5 w-3.5" />
          </Button>
          <Button variant="ghost" size="sm" className="h-8">
            <Download className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>

      {/* Collapsible Content */}
      {isExpanded && (
        <div className="border rounded-lg p-4 bg-gray-50 animate-in slide-in-from-top duration-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <Input
              placeholder="Search..."
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              className="bg-white"
            />
            <Input
              placeholder="First Name"
              value={filters.firstName}
              onChange={(e) => setFilters({ ...filters, firstName: e.target.value })}
              className="bg-white"
            />
            <Input
              placeholder="Last Name"
              value={filters.lastName}
              onChange={(e) => setFilters({ ...filters, lastName: e.target.value })}
              className="bg-white"
            />
            <Select value={filters.status} onValueChange={(value) => setFilters({ ...filters, status: value })}>
              <SelectTrigger className="bg-white">
                <SelectValue placeholder="License Status" />
              </SelectTrigger>
              <SelectContent>
                {statusOptions.map((status) => (
                  <SelectItem key={status} value={status}>{status}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filters.paymentStatus} onValueChange={(value) => setFilters({ ...filters, paymentStatus: value })}>
              <SelectTrigger className="bg-white">
                <SelectValue placeholder="Payment Status" />
              </SelectTrigger>
              <SelectContent>
                {paymentStatusOptions.map((status) => (
                  <SelectItem key={status} value={status}>{status}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button className="w-full">Apply Filters</Button>
          </div>
        </div>
      )}

      {/* Results */}
      <div className="text-sm text-gray-600">
        Showing {sampleData.length} results
      </div>

      {/* Table */}
      <DataTable data={sampleData} />
    </div>
  )
}

// Design 9: Split Panel Collapsible
function SplitPanelFilters() {
  const [isPanelOpen, setIsPanelOpen] = useState(false)
  const [filters, setFilters] = useState({
    search: "",
    firstName: "",
    lastName: "",
    licenseNumber: "",
    registrationNumber: "",
    status: "",
    paymentStatus: "",
  })

  return (
    <div className="space-y-4">
      {/* Header with Panel Toggle */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsPanelOpen(!isPanelOpen)}
          >
            <Filter className="h-4 w-4 mr-2" />
            {isPanelOpen ? "Close Filters" : "Open Filters"}
          </Button>
          <span className="text-sm text-gray-600">{sampleData.length} results</span>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Reset
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Split Layout */}
      <div className="flex gap-4 relative">
        {/* Filter Panel */}
        {isPanelOpen && (
          <>
            {/* Overlay for mobile */}
            <div
              className="fixed inset-0 bg-black/20 z-10 md:hidden"
              onClick={() => setIsPanelOpen(false)}
            />

            {/* Panel */}
            <div className="w-80 flex-shrink-0 border rounded-lg p-4 bg-white space-y-4 animate-in slide-in-from-left duration-300 md:relative fixed left-0 top-0 h-full z-20 md:h-auto overflow-y-auto">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Filter Options</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsPanelOpen(false)}
                  className="md:hidden"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-xs font-medium text-gray-700 mb-1.5 block">Search</label>
                  <Input
                    placeholder="Quick search..."
                    value={filters.search}
                    onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                  />
                </div>

                <div className="border-t pt-4">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">Personal Info</h4>
                  <div className="space-y-2">
                    <Input
                      placeholder="First Name"
                      value={filters.firstName}
                      onChange={(e) => setFilters({ ...filters, firstName: e.target.value })}
                    />
                    <Input
                      placeholder="Last Name"
                      value={filters.lastName}
                      onChange={(e) => setFilters({ ...filters, lastName: e.target.value })}
                    />
                  </div>
                </div>

                <div className="border-t pt-4">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">License Details</h4>
                  <div className="space-y-2">
                    <Input
                      placeholder="License Number"
                      value={filters.licenseNumber}
                      onChange={(e) => setFilters({ ...filters, licenseNumber: e.target.value })}
                    />
                    <Input
                      placeholder="Registration Number"
                      value={filters.registrationNumber}
                      onChange={(e) => setFilters({ ...filters, registrationNumber: e.target.value })}
                    />
                  </div>
                </div>

                <div className="border-t pt-4">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">Status</h4>
                  <div className="space-y-2">
                    <Select value={filters.status} onValueChange={(value) => setFilters({ ...filters, status: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="License Status" />
                      </SelectTrigger>
                      <SelectContent>
                        {statusOptions.map((status) => (
                          <SelectItem key={status} value={status}>{status}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Select value={filters.paymentStatus} onValueChange={(value) => setFilters({ ...filters, paymentStatus: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Payment Status" />
                      </SelectTrigger>
                      <SelectContent>
                        {paymentStatusOptions.map((status) => (
                          <SelectItem key={status} value={status}>{status}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="border-t pt-4 flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1">Clear</Button>
                  <Button size="sm" className="flex-1">Apply</Button>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          <DataTable data={sampleData} />
        </div>
      </div>
    </div>
  )
}

// Design 10: Card-Based Collapsible Filters
function CardCollapsibleFilters() {
  const [expandedCards, setExpandedCards] = useState<string[]>(["quick"])
  const [filters, setFilters] = useState({
    search: "",
    firstName: "",
    lastName: "",
    licenseNumber: "",
    registrationNumber: "",
    status: "",
    paymentStatus: "",
  })

  const toggleCard = (cardId: string) => {
    setExpandedCards(prev =>
      prev.includes(cardId)
        ? prev.filter(id => id !== cardId)
        : [...prev, cardId]
    )
  }

  const filterCards = [
    {
      id: "quick",
      title: "Quick Search",
      description: "Search across all fields",
      icon: Search,
      color: "blue",
      content: (
        <Input
          placeholder="Search by name, license, or registration..."
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
        />
      )
    },
    {
      id: "personal",
      title: "Personal Information",
      description: "Filter by name details",
      icon: Filter,
      color: "green",
      content: (
        <div className="space-y-2">
          <Input
            placeholder="First Name"
            value={filters.firstName}
            onChange={(e) => setFilters({ ...filters, firstName: e.target.value })}
          />
          <Input
            placeholder="Last Name"
            value={filters.lastName}
            onChange={(e) => setFilters({ ...filters, lastName: e.target.value })}
          />
        </div>
      )
    },
    {
      id: "license",
      title: "License Information",
      description: "License and registration numbers",
      icon: SlidersHorizontal,
      color: "purple",
      content: (
        <div className="space-y-2">
          <Input
            placeholder="License Number"
            value={filters.licenseNumber}
            onChange={(e) => setFilters({ ...filters, licenseNumber: e.target.value })}
          />
          <Input
            placeholder="Registration Number"
            value={filters.registrationNumber}
            onChange={(e) => setFilters({ ...filters, registrationNumber: e.target.value })}
          />
        </div>
      )
    },
    {
      id: "status",
      title: "Status Filters",
      description: "License and payment status",
      icon: Filter,
      color: "orange",
      content: (
        <div className="space-y-2">
          <Select value={filters.status} onValueChange={(value) => setFilters({ ...filters, status: value })}>
            <SelectTrigger>
              <SelectValue placeholder="License Status" />
            </SelectTrigger>
            <SelectContent>
              {statusOptions.map((status) => (
                <SelectItem key={status} value={status}>{status}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={filters.paymentStatus} onValueChange={(value) => setFilters({ ...filters, paymentStatus: value })}>
            <SelectTrigger>
              <SelectValue placeholder="Payment Status" />
            </SelectTrigger>
            <SelectContent>
              {paymentStatusOptions.map((status) => (
                <SelectItem key={status} value={status}>{status}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )
    }
  ]

  const colorClasses = {
    blue: "border-blue-200 bg-blue-50/50 hover:border-blue-300",
    green: "border-green-200 bg-green-50/50 hover:border-green-300",
    purple: "border-purple-200 bg-purple-50/50 hover:border-purple-300",
    orange: "border-orange-200 bg-orange-50/50 hover:border-orange-300",
  }

  const iconColorClasses = {
    blue: "text-blue-600",
    green: "text-green-600",
    purple: "text-purple-600",
    orange: "text-orange-600",
  }

  return (
    <div className="space-y-4">
      {/* Filter Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filterCards.map((card) => {
          const Icon = card.icon
          const isExpanded = expandedCards.includes(card.id)

          return (
            <div
              key={card.id}
              className={cn(
                "border-2 rounded-lg transition-all duration-200",
                colorClasses[card.color as keyof typeof colorClasses]
              )}
            >
              <button
                onClick={() => toggleCard(card.id)}
                className="w-full p-4 flex items-start justify-between hover:opacity-80 transition-opacity"
              >
                <div className="flex items-start gap-3 text-left">
                  <div className={cn("p-2 rounded-lg bg-white", iconColorClasses[card.color as keyof typeof iconColorClasses])}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{card.title}</h3>
                    <p className="text-xs text-gray-600 mt-0.5">{card.description}</p>
                  </div>
                </div>
                <ChevronDown className={cn("h-5 w-5 text-gray-600 transition-transform flex-shrink-0", isExpanded && "rotate-180")} />
              </button>

              {isExpanded && (
                <div className="px-4 pb-4 animate-in slide-in-from-top duration-200">
                  {card.content}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Action Bar */}
      <div className="flex items-center justify-between p-4 border rounded-lg bg-gray-50">
        <span className="text-sm text-gray-600">{sampleData.length} results found</span>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Reset All
          </Button>
          <Button size="sm">
            Apply Filters
          </Button>
        </div>
      </div>

      {/* Table */}
      <DataTable data={sampleData} />
    </div>
  )
}

// Design 3B: Collapsible with Fade Animation
function CollapsibleFiltersFade() {
  const [isExpanded, setIsExpanded] = useState(false)
  const [filters, setFilters] = useState({
    search: "",
    status: "",
    paymentStatus: "",
    firstName: "",
    lastName: "",
  })

  return (
    <div className="space-y-4">
      {/* Header with toggle */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            <SlidersHorizontal className="h-4 w-4 mr-2" />
            {isExpanded ? "Hide Filters" : "Show Filters"}
            <ChevronDown className={cn("h-4 w-4 ml-2 transition-transform", isExpanded && "rotate-180")} />
          </Button>
          <span className="text-sm text-gray-600">
            {sampleData.length} results found
          </span>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Reset
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Collapsible Filter Panel with Fade */}
      {isExpanded && (
        <div className="border rounded-lg p-4 bg-gray-50 space-y-4 animate-in fade-in duration-300">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="text-xs font-medium text-gray-700 mb-1.5 block">Search</label>
              <Input
                placeholder="Search..."
                value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-700 mb-1.5 block">First Name</label>
              <Input
                placeholder="First Name"
                value={filters.firstName}
                onChange={(e) => setFilters({ ...filters, firstName: e.target.value })}
              />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-700 mb-1.5 block">Last Name</label>
              <Input
                placeholder="Last Name"
                value={filters.lastName}
                onChange={(e) => setFilters({ ...filters, lastName: e.target.value })}
              />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-700 mb-1.5 block">License Status</label>
              <Select value={filters.status} onValueChange={(value) => setFilters({ ...filters, status: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  {statusOptions.map((status) => (
                    <SelectItem key={status} value={status}>{status}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-xs font-medium text-gray-700 mb-1.5 block">Payment Status</label>
              <Select value={filters.paymentStatus} onValueChange={(value) => setFilters({ ...filters, paymentStatus: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  {paymentStatusOptions.map((status) => (
                    <SelectItem key={status} value={status}>{status}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" size="sm">Clear Filters</Button>
            <Button size="sm">Apply Filters</Button>
          </div>
        </div>
      )}

      {/* Table */}
      <DataTable data={sampleData} />
    </div>
  )
}

// Design 3C: Collapsible with Border Highlight
function CollapsibleFiltersBorder() {
  const [isExpanded, setIsExpanded] = useState(false)
  const [filters, setFilters] = useState({
    search: "",
    status: "",
    paymentStatus: "",
    firstName: "",
    lastName: "",
  })

  return (
    <div className="space-y-4">
      {/* Header with toggle */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            className={cn(isExpanded && "border-blue-500 text-blue-700")}
          >
            <SlidersHorizontal className="h-4 w-4 mr-2" />
            {isExpanded ? "Hide Filters" : "Show Filters"}
            <ChevronDown className={cn("h-4 w-4 ml-2 transition-transform", isExpanded && "rotate-180")} />
          </Button>
          <span className="text-sm text-gray-600">
            {sampleData.length} results found
          </span>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Reset
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Collapsible Filter Panel with Border Highlight */}
      {isExpanded && (
        <div className="border-2 border-blue-500 rounded-lg p-4 bg-blue-50/30 space-y-4 shadow-lg shadow-blue-100 animate-in slide-in-from-top duration-200">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="text-xs font-medium text-gray-700 mb-1.5 block">Search</label>
              <Input
                placeholder="Search..."
                value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                className="bg-white"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-700 mb-1.5 block">First Name</label>
              <Input
                placeholder="First Name"
                value={filters.firstName}
                onChange={(e) => setFilters({ ...filters, firstName: e.target.value })}
                className="bg-white"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-700 mb-1.5 block">Last Name</label>
              <Input
                placeholder="Last Name"
                value={filters.lastName}
                onChange={(e) => setFilters({ ...filters, lastName: e.target.value })}
                className="bg-white"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-700 mb-1.5 block">License Status</label>
              <Select value={filters.status} onValueChange={(value) => setFilters({ ...filters, status: value })}>
                <SelectTrigger className="bg-white">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  {statusOptions.map((status) => (
                    <SelectItem key={status} value={status}>{status}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-xs font-medium text-gray-700 mb-1.5 block">Payment Status</label>
              <Select value={filters.paymentStatus} onValueChange={(value) => setFilters({ ...filters, paymentStatus: value })}>
                <SelectTrigger className="bg-white">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  {paymentStatusOptions.map((status) => (
                    <SelectItem key={status} value={status}>{status}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" size="sm">Clear Filters</Button>
            <Button size="sm">Apply Filters</Button>
          </div>
        </div>
      )}

      {/* Table */}
      <DataTable data={sampleData} />
    </div>
  )
}

// Design 3D: Collapsible with Icon Toggle
function CollapsibleFiltersIconToggle() {
  const [isExpanded, setIsExpanded] = useState(false)
  const [filters, setFilters] = useState({
    search: "",
    status: "",
    paymentStatus: "",
    firstName: "",
    lastName: "",
  })

  return (
    <div className="space-y-4">
      {/* Header with large icon toggle */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-2 p-3 rounded-lg border-2 border-gray-300 hover:border-blue-500 hover:bg-blue-50 transition-all"
          >
            <div className="p-2 rounded-md bg-blue-100">
              <SlidersHorizontal className="h-5 w-5 text-blue-600" />
            </div>
            <div className="text-left">
              <div className="text-sm font-semibold text-gray-900">Filters</div>
              <div className="text-xs text-gray-600">{isExpanded ? "Click to hide" : "Click to show"}</div>
            </div>
            <ChevronDown className={cn("h-5 w-5 text-gray-600 transition-transform ml-2", isExpanded && "rotate-180")} />
          </button>
          <span className="text-sm text-gray-600">
            {sampleData.length} results
          </span>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Reset
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Collapsible Filter Panel */}
      {isExpanded && (
        <div className="border rounded-lg p-4 bg-gray-50 space-y-4 animate-in slide-in-from-top duration-200">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="text-xs font-medium text-gray-700 mb-1.5 block">Search</label>
              <Input
                placeholder="Search..."
                value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-700 mb-1.5 block">First Name</label>
              <Input
                placeholder="First Name"
                value={filters.firstName}
                onChange={(e) => setFilters({ ...filters, firstName: e.target.value })}
              />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-700 mb-1.5 block">Last Name</label>
              <Input
                placeholder="Last Name"
                value={filters.lastName}
                onChange={(e) => setFilters({ ...filters, lastName: e.target.value })}
              />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-700 mb-1.5 block">License Status</label>
              <Select value={filters.status} onValueChange={(value) => setFilters({ ...filters, status: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  {statusOptions.map((status) => (
                    <SelectItem key={status} value={status}>{status}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-xs font-medium text-gray-700 mb-1.5 block">Payment Status</label>
              <Select value={filters.paymentStatus} onValueChange={(value) => setFilters({ ...filters, paymentStatus: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  {paymentStatusOptions.map((status) => (
                    <SelectItem key={status} value={status}>{status}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" size="sm">Clear Filters</Button>
            <Button size="sm">Apply Filters</Button>
          </div>
        </div>
      )}

      {/* Table */}
      <DataTable data={sampleData} />
    </div>
  )
}

// Design 3E: Collapsible with Inline Actions
function CollapsibleFiltersInlineActions() {
  const [isExpanded, setIsExpanded] = useState(false)
  const [filters, setFilters] = useState({
    search: "",
    status: "",
    paymentStatus: "",
    firstName: "",
    lastName: "",
  })

  return (
    <div className="space-y-4">
      {/* Header with inline actions */}
      <div className="border rounded-lg p-3 bg-white">
        <div className="flex items-center justify-between">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-2 hover:text-blue-600 transition-colors"
          >
            <SlidersHorizontal className="h-4 w-4" />
            <span className="font-medium">Filters</span>
            <ChevronDown className={cn("h-4 w-4 transition-transform", isExpanded && "rotate-180")} />
          </button>

          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">{sampleData.length} results</span>
            <div className="h-4 w-px bg-gray-300" />
            <Button variant="ghost" size="sm" className="h-8">
              <RefreshCw className="h-3.5 w-3.5 mr-1.5" />
              Reset
            </Button>
            <Button variant="ghost" size="sm" className="h-8">
              <Download className="h-3.5 w-3.5 mr-1.5" />
              Export
            </Button>
            <Button size="sm" className="h-8">
              Apply
            </Button>
          </div>
        </div>

        {/* Collapsible Content */}
        {isExpanded && (
          <div className="mt-4 pt-4 border-t animate-in slide-in-from-top duration-200">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="text-xs font-medium text-gray-700 mb-1.5 block">Search</label>
                <Input
                  placeholder="Search..."
                  value={filters.search}
                  onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-700 mb-1.5 block">First Name</label>
                <Input
                  placeholder="First Name"
                  value={filters.firstName}
                  onChange={(e) => setFilters({ ...filters, firstName: e.target.value })}
                />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-700 mb-1.5 block">Last Name</label>
                <Input
                  placeholder="Last Name"
                  value={filters.lastName}
                  onChange={(e) => setFilters({ ...filters, lastName: e.target.value })}
                />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-700 mb-1.5 block">License Status</label>
                <Select value={filters.status} onValueChange={(value) => setFilters({ ...filters, status: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    {statusOptions.map((status) => (
                      <SelectItem key={status} value={status}>{status}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-700 mb-1.5 block">Payment Status</label>
                <Select value={filters.paymentStatus} onValueChange={(value) => setFilters({ ...filters, paymentStatus: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    {paymentStatusOptions.map((status) => (
                      <SelectItem key={status} value={status}>{status}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Table */}
      <DataTable data={sampleData} />
    </div>
  )
}

// Design 3F: Collapsible with Two-Row Layout
function CollapsibleFiltersTwoRow() {
  const [isExpanded, setIsExpanded] = useState(false)
  const [filters, setFilters] = useState({
    search: "",
    status: "",
    paymentStatus: "",
    firstName: "",
    lastName: "",
    licenseNumber: "",
    registrationNumber: "",
  })

  return (
    <div className="space-y-4">
      {/* Header with toggle */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            <SlidersHorizontal className="h-4 w-4 mr-2" />
            {isExpanded ? "Hide Filters" : "Show Filters"}
            <ChevronDown className={cn("h-4 w-4 ml-2 transition-transform", isExpanded && "rotate-180")} />
          </Button>
          <span className="text-sm text-gray-600">
            {sampleData.length} results found
          </span>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Reset
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Collapsible Filter Panel with Two Rows */}
      {isExpanded && (
        <div className="border rounded-lg p-4 bg-gray-50 space-y-4 animate-in slide-in-from-top duration-200">
          {/* Row 1: Search and Personal Info */}
          <div>
            <h4 className="text-xs font-semibold text-gray-700 mb-3 uppercase tracking-wide">Search & Personal</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input
                placeholder="Search..."
                value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              />
              <Input
                placeholder="First Name"
                value={filters.firstName}
                onChange={(e) => setFilters({ ...filters, firstName: e.target.value })}
              />
              <Input
                placeholder="Last Name"
                value={filters.lastName}
                onChange={(e) => setFilters({ ...filters, lastName: e.target.value })}
              />
            </div>
          </div>

          {/* Row 2: License Details and Status */}
          <div>
            <h4 className="text-xs font-semibold text-gray-700 mb-3 uppercase tracking-wide">License & Status</h4>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Input
                placeholder="License Number"
                value={filters.licenseNumber}
                onChange={(e) => setFilters({ ...filters, licenseNumber: e.target.value })}
              />
              <Input
                placeholder="Registration Number"
                value={filters.registrationNumber}
                onChange={(e) => setFilters({ ...filters, registrationNumber: e.target.value })}
              />
              <Select value={filters.status} onValueChange={(value) => setFilters({ ...filters, status: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="License Status" />
                </SelectTrigger>
                <SelectContent>
                  {statusOptions.map((status) => (
                    <SelectItem key={status} value={status}>{status}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={filters.paymentStatus} onValueChange={(value) => setFilters({ ...filters, paymentStatus: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Payment Status" />
                </SelectTrigger>
                <SelectContent>
                  {paymentStatusOptions.map((status) => (
                    <SelectItem key={status} value={status}>{status}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t">
            <Button variant="outline" size="sm">Clear Filters</Button>
            <Button size="sm">Apply Filters</Button>
          </div>
        </div>
      )}

      {/* Table */}
      <DataTable data={sampleData} />
    </div>
  )
}

// Design 3G: Collapsible with Tabs
function CollapsibleFiltersTabs() {
  const [isExpanded, setIsExpanded] = useState(false)
  const [filters, setFilters] = useState({
    search: "",
    status: "",
    paymentStatus: "",
    firstName: "",
    lastName: "",
    licenseNumber: "",
    registrationNumber: "",
  })

  return (
    <div className="space-y-4">
      {/* Header with toggle */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            <SlidersHorizontal className="h-4 w-4 mr-2" />
            {isExpanded ? "Hide Filters" : "Show Filters"}
            <ChevronDown className={cn("h-4 w-4 ml-2 transition-transform", isExpanded && "rotate-180")} />
          </Button>
          <span className="text-sm text-gray-600">
            {sampleData.length} results found
          </span>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Reset
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Collapsible Filter Panel with Tabs */}
      {isExpanded && (
        <div className="border rounded-lg bg-white animate-in slide-in-from-top duration-200">
          <Tabs defaultValue="basic" className="w-full">
            <TabsList className="w-full justify-start rounded-none border-b bg-gray-50 p-0">
              <TabsTrigger value="basic" className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-blue-500">
                Basic Search
              </TabsTrigger>
              <TabsTrigger value="personal" className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-blue-500">
                Personal Info
              </TabsTrigger>
              <TabsTrigger value="license" className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-blue-500">
                License Details
              </TabsTrigger>
              <TabsTrigger value="status" className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-blue-500">
                Status
              </TabsTrigger>
            </TabsList>

            <div className="p-4">
              <TabsContent value="basic" className="mt-0">
                <div className="space-y-3">
                  <label className="text-sm font-medium text-gray-700">Quick Search</label>
                  <Input
                    placeholder="Search by name, license, or registration number..."
                    value={filters.search}
                    onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                  />
                </div>
              </TabsContent>

              <TabsContent value="personal" className="mt-0">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium text-gray-700 mb-1.5 block">First Name</label>
                    <Input
                      placeholder="First Name"
                      value={filters.firstName}
                      onChange={(e) => setFilters({ ...filters, firstName: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-700 mb-1.5 block">Last Name</label>
                    <Input
                      placeholder="Last Name"
                      value={filters.lastName}
                      onChange={(e) => setFilters({ ...filters, lastName: e.target.value })}
                    />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="license" className="mt-0">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium text-gray-700 mb-1.5 block">License Number</label>
                    <Input
                      placeholder="License Number"
                      value={filters.licenseNumber}
                      onChange={(e) => setFilters({ ...filters, licenseNumber: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-700 mb-1.5 block">Registration Number</label>
                    <Input
                      placeholder="Registration Number"
                      value={filters.registrationNumber}
                      onChange={(e) => setFilters({ ...filters, registrationNumber: e.target.value })}
                    />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="status" className="mt-0">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium text-gray-700 mb-1.5 block">License Status</label>
                    <Select value={filters.status} onValueChange={(value) => setFilters({ ...filters, status: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        {statusOptions.map((status) => (
                          <SelectItem key={status} value={status}>{status}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-700 mb-1.5 block">Payment Status</label>
                    <Select value={filters.paymentStatus} onValueChange={(value) => setFilters({ ...filters, paymentStatus: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        {paymentStatusOptions.map((status) => (
                          <SelectItem key={status} value={status}>{status}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </TabsContent>

              <div className="flex justify-end gap-2 mt-4 pt-4 border-t">
                <Button variant="outline" size="sm">Clear Filters</Button>
                <Button size="sm">Apply Filters</Button>
              </div>
            </div>
          </Tabs>
        </div>
      )}

      {/* Table */}
      <DataTable data={sampleData} />
    </div>
  )
}

// Design 3H: Collapsible with Sticky Header
function CollapsibleFiltersSticky() {
  const [isExpanded, setIsExpanded] = useState(false)
  const [filters, setFilters] = useState({
    search: "",
    status: "",
    paymentStatus: "",
    firstName: "",
    lastName: "",
  })

  return (
    <div className="space-y-4">
      {/* Sticky Header with toggle */}
      <div className="sticky top-0 z-10 bg-white border rounded-lg shadow-sm">
        <div className="flex items-center justify-between p-3">
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsExpanded(!isExpanded)}
            >
              <SlidersHorizontal className="h-4 w-4 mr-2" />
              {isExpanded ? "Hide Filters" : "Show Filters"}
              <ChevronDown className={cn("h-4 w-4 ml-2 transition-transform", isExpanded && "rotate-180")} />
            </Button>
            <span className="text-sm text-gray-600">
              {sampleData.length} results found
            </span>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              Reset
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        {/* Collapsible Filter Panel */}
        {isExpanded && (
          <div className="border-t p-4 bg-gray-50 space-y-4 animate-in slide-in-from-top duration-200">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="text-xs font-medium text-gray-700 mb-1.5 block">Search</label>
                <Input
                  placeholder="Search..."
                  value={filters.search}
                  onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                  className="bg-white"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-700 mb-1.5 block">First Name</label>
                <Input
                  placeholder="First Name"
                  value={filters.firstName}
                  onChange={(e) => setFilters({ ...filters, firstName: e.target.value })}
                  className="bg-white"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-700 mb-1.5 block">Last Name</label>
                <Input
                  placeholder="Last Name"
                  value={filters.lastName}
                  onChange={(e) => setFilters({ ...filters, lastName: e.target.value })}
                  className="bg-white"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-700 mb-1.5 block">License Status</label>
                <Select value={filters.status} onValueChange={(value) => setFilters({ ...filters, status: value })}>
                  <SelectTrigger className="bg-white">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    {statusOptions.map((status) => (
                      <SelectItem key={status} value={status}>{status}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-700 mb-1.5 block">Payment Status</label>
                <Select value={filters.paymentStatus} onValueChange={(value) => setFilters({ ...filters, paymentStatus: value })}>
                  <SelectTrigger className="bg-white">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    {paymentStatusOptions.map((status) => (
                      <SelectItem key={status} value={status}>{status}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" size="sm">Clear Filters</Button>
              <Button size="sm">Apply Filters</Button>
            </div>
          </div>
        )}
      </div>

      {/* Table */}
      <DataTable data={sampleData} />

      {/* Extra content to demonstrate sticky behavior */}
      <div className="h-96 flex items-center justify-center border rounded-lg bg-gray-50">
        <p className="text-gray-500">Scroll up to see the sticky filter header</p>
      </div>
    </div>
  )
}

// Input Group: Left Icons
function InputGroupLeftIcons() {
  const [isDisabled, setIsDisabled] = useState(false)

  return (
    <div className="space-y-6">
      {/* Toggle for disabled state */}
      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border">
        <div>
          <h4 className="text-sm font-semibold text-gray-900">Disabled State</h4>
          <p className="text-xs text-gray-600 mt-0.5">Toggle to see disabled inputs and icons</p>
        </div>
        <button
          onClick={() => setIsDisabled(!isDisabled)}
          className={cn(
            "relative inline-flex h-6 w-11 items-center rounded-full transition-colors",
            isDisabled ? "bg-blue-600" : "bg-gray-300"
          )}
        >
          <span
            className={cn(
              "inline-block h-4 w-4 transform rounded-full bg-white transition-transform",
              isDisabled ? "translate-x-6" : "translate-x-1"
            )}
          />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Search with icon */}
        <div>
          <label className={cn("text-sm font-medium mb-2 block", isDisabled ? "text-gray-400" : "text-gray-700")}>Search</label>
          <div className="relative">
            <Search className={cn("absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4", isDisabled ? "text-gray-300" : "text-gray-500")} />
            <Input placeholder="Search..." className="pl-10" disabled={isDisabled} />
          </div>
        </div>

        {/* User with icon */}
        <div>
          <label className={cn("text-sm font-medium mb-2 block", isDisabled ? "text-gray-400" : "text-gray-700")}>Full Name</label>
          <div className="relative">
            <User className={cn("absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4", isDisabled ? "text-gray-300" : "text-gray-500")} />
            <Input placeholder="John Doe" className="pl-10" disabled={isDisabled} />
          </div>
        </div>

        {/* Email with icon */}
        <div>
          <label className={cn("text-sm font-medium mb-2 block", isDisabled ? "text-gray-400" : "text-gray-700")}>Email Address</label>
          <div className="relative">
            <Mail className={cn("absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4", isDisabled ? "text-gray-300" : "text-gray-500")} />
            <Input type="email" placeholder="email@example.com" className="pl-10" disabled={isDisabled} />
          </div>
        </div>

        {/* Phone with icon */}
        <div>
          <label className={cn("text-sm font-medium mb-2 block", isDisabled ? "text-gray-400" : "text-gray-700")}>Phone Number</label>
          <div className="relative">
            <Phone className={cn("absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4", isDisabled ? "text-gray-300" : "text-gray-500")} />
            <Input type="tel" placeholder="+1 (555) 000-0000" className="pl-10" disabled={isDisabled} />
          </div>
        </div>

        {/* Calendar with icon */}
        <div>
          <label className={cn("text-sm font-medium mb-2 block", isDisabled ? "text-gray-400" : "text-gray-700")}>Date</label>
          <div className="relative">
            <Calendar className={cn("absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4", isDisabled ? "text-gray-300" : "text-gray-500")} />
            <Input type="date" className="pl-10" disabled={isDisabled} />
          </div>
        </div>

        {/* Location with icon */}
        <div>
          <label className={cn("text-sm font-medium mb-2 block", isDisabled ? "text-gray-400" : "text-gray-700")}>Location</label>
          <div className="relative">
            <MapPin className={cn("absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4", isDisabled ? "text-gray-300" : "text-gray-500")} />
            <Input placeholder="City, State" className="pl-10" disabled={isDisabled} />
          </div>
        </div>

        {/* Building/Company with icon */}
        <div>
          <label className={cn("text-sm font-medium mb-2 block", isDisabled ? "text-gray-400" : "text-gray-700")}>Company</label>
          <div className="relative">
            <Building className={cn("absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4", isDisabled ? "text-gray-300" : "text-gray-500")} />
            <Input placeholder="Company name" className="pl-10" disabled={isDisabled} />
          </div>
        </div>

        {/* License Number with icon */}
        <div>
          <label className={cn("text-sm font-medium mb-2 block", isDisabled ? "text-gray-400" : "text-gray-700")}>License Number</label>
          <div className="relative">
            <Hash className={cn("absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4", isDisabled ? "text-gray-300" : "text-gray-500")} />
            <Input placeholder="LIC-2024-001" className="pl-10" disabled={isDisabled} />
          </div>
        </div>
      </div>
    </div>
  )
}

// Input Group: Right Icons
function InputGroupRightIcons() {
  const [isDisabled, setIsDisabled] = useState(false)

  return (
    <div className="space-y-6">
      {/* Toggle for disabled state */}
      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border">
        <div>
          <h4 className="text-sm font-semibold text-gray-900">Disabled State</h4>
          <p className="text-xs text-gray-600 mt-0.5">Toggle to see disabled inputs and icons</p>
        </div>
        <button
          onClick={() => setIsDisabled(!isDisabled)}
          className={cn(
            "relative inline-flex h-6 w-11 items-center rounded-full transition-colors",
            isDisabled ? "bg-blue-600" : "bg-gray-300"
          )}
        >
          <span
            className={cn(
              "inline-block h-4 w-4 transform rounded-full bg-white transition-transform",
              isDisabled ? "translate-x-6" : "translate-x-1"
            )}
          />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Search with icon */}
        <div>
          <label className={cn("text-sm font-medium mb-2 block", isDisabled ? "text-gray-400" : "text-gray-700")}>Search</label>
          <div className="relative">
            <Input placeholder="Search..." className="pr-10" disabled={isDisabled} />
            <Search className={cn("absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4", isDisabled ? "text-gray-300" : "text-gray-500")} />
          </div>
        </div>

        {/* Amount with dollar icon */}
        <div>
          <label className={cn("text-sm font-medium mb-2 block", isDisabled ? "text-gray-400" : "text-gray-700")}>Amount</label>
          <div className="relative">
            <Input type="number" placeholder="0.00" className="pr-10" disabled={isDisabled} />
            <DollarSign className={cn("absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4", isDisabled ? "text-gray-300" : "text-gray-500")} />
          </div>
        </div>

        {/* Percentage with icon */}
        <div>
          <label className={cn("text-sm font-medium mb-2 block", isDisabled ? "text-gray-400" : "text-gray-700")}>Discount</label>
          <div className="relative">
            <Input type="number" placeholder="0" className="pr-10" disabled={isDisabled} />
            <Percent className={cn("absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4", isDisabled ? "text-gray-300" : "text-gray-500")} />
          </div>
        </div>

        {/* Username with @ icon */}
        <div>
          <label className={cn("text-sm font-medium mb-2 block", isDisabled ? "text-gray-400" : "text-gray-700")}>Username</label>
          <div className="relative">
            <Input placeholder="username" className="pr-10" disabled={isDisabled} />
            <AtSign className={cn("absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4", isDisabled ? "text-gray-300" : "text-gray-500")} />
          </div>
        </div>

        {/* URL with icon */}
        <div>
          <label className={cn("text-sm font-medium mb-2 block", isDisabled ? "text-gray-400" : "text-gray-700")}>Website</label>
          <div className="relative">
            <Input type="url" placeholder="https://example.com" className="pr-10" disabled={isDisabled} />
            <Globe className={cn("absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4", isDisabled ? "text-gray-300" : "text-gray-500")} />
          </div>
        </div>

        {/* Document with icon */}
        <div>
          <label className={cn("text-sm font-medium mb-2 block", isDisabled ? "text-gray-400" : "text-gray-700")}>Document ID</label>
          <div className="relative">
            <Input placeholder="DOC-2024-001" className="pr-10" disabled={isDisabled} />
            <FileText className={cn("absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4", isDisabled ? "text-gray-300" : "text-gray-500")} />
          </div>
        </div>

        {/* Card Number with icon */}
        <div>
          <label className={cn("text-sm font-medium mb-2 block", isDisabled ? "text-gray-400" : "text-gray-700")}>Card Number</label>
          <div className="relative">
            <Input placeholder="•••• •••• •••• ••••" className="pr-10" disabled={isDisabled} />
            <CreditCard className={cn("absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4", isDisabled ? "text-gray-300" : "text-gray-500")} />
          </div>
        </div>

        {/* Link with icon */}
        <div>
          <label className={cn("text-sm font-medium mb-2 block", isDisabled ? "text-gray-400" : "text-gray-700")}>Reference Link</label>
          <div className="relative">
            <Input placeholder="https://" className="pr-10" disabled={isDisabled} />
            <LinkIcon className={cn("absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4", isDisabled ? "text-gray-300" : "text-gray-500")} />
          </div>
        </div>
      </div>
    </div>
  )
}

// Input Group: Both Sides
function InputGroupBothSides() {
  const [isDisabled, setIsDisabled] = useState(false)

  return (
    <div className="space-y-6">
      {/* Toggle for disabled state */}
      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border">
        <div>
          <h4 className="text-sm font-semibold text-gray-900">Disabled State</h4>
          <p className="text-xs text-gray-600 mt-0.5">Toggle to see disabled inputs and icons</p>
        </div>
        <button
          onClick={() => setIsDisabled(!isDisabled)}
          className={cn(
            "relative inline-flex h-6 w-11 items-center rounded-full transition-colors",
            isDisabled ? "bg-blue-600" : "bg-gray-300"
          )}
        >
          <span
            className={cn(
              "inline-block h-4 w-4 transform rounded-full bg-white transition-transform",
              isDisabled ? "translate-x-6" : "translate-x-1"
            )}
          />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Search with icons on both sides */}
        <div>
          <label className={cn("text-sm font-medium mb-2 block", isDisabled ? "text-gray-400" : "text-gray-700")}>Search</label>
          <div className="relative">
            <Search className={cn("absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4", isDisabled ? "text-gray-300" : "text-gray-500")} />
            <Input placeholder="Search..." className="px-10" disabled={isDisabled} />
            <X className={cn("absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4", isDisabled ? "text-gray-300 cursor-not-allowed" : "text-gray-400 cursor-pointer hover:text-gray-600")} />
          </div>
        </div>

        {/* Email with validation icon */}
        <div>
          <label className={cn("text-sm font-medium mb-2 block", isDisabled ? "text-gray-400" : "text-gray-700")}>Email</label>
          <div className="relative">
            <Mail className={cn("absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4", isDisabled ? "text-gray-300" : "text-gray-500")} />
            <Input type="email" placeholder="email@example.com" className="px-10" disabled={isDisabled} />
            <AtSign className={cn("absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4", isDisabled ? "text-gray-300" : "text-green-500")} />
          </div>
        </div>

        {/* Amount with currency symbols */}
        <div>
          <label className={cn("text-sm font-medium mb-2 block", isDisabled ? "text-gray-400" : "text-gray-700")}>Price Range</label>
          <div className="relative">
            <DollarSign className={cn("absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4", isDisabled ? "text-gray-300" : "text-gray-500")} />
            <Input type="number" placeholder="Min - Max" className="px-10" disabled={isDisabled} />
            <DollarSign className={cn("absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4", isDisabled ? "text-gray-300" : "text-gray-500")} />
          </div>
        </div>

        {/* Location with clear */}
        <div>
          <label className={cn("text-sm font-medium mb-2 block", isDisabled ? "text-gray-400" : "text-gray-700")}>Location</label>
          <div className="relative">
            <MapPin className={cn("absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4", isDisabled ? "text-gray-300" : "text-gray-500")} />
            <Input placeholder="Enter location" className="px-10" disabled={isDisabled} />
            <X className={cn("absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4", isDisabled ? "text-gray-300 cursor-not-allowed" : "text-gray-400 cursor-pointer hover:text-gray-600")} />
          </div>
        </div>

        {/* User with filter */}
        <div>
          <label className={cn("text-sm font-medium mb-2 block", isDisabled ? "text-gray-400" : "text-gray-700")}>Filter Users</label>
          <div className="relative">
            <User className={cn("absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4", isDisabled ? "text-gray-300" : "text-gray-500")} />
            <Input placeholder="Search users..." className="px-10" disabled={isDisabled} />
            <Filter className={cn("absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4", isDisabled ? "text-gray-300" : "text-blue-500")} />
          </div>
        </div>

        {/* Date range */}
        <div>
          <label className={cn("text-sm font-medium mb-2 block", isDisabled ? "text-gray-400" : "text-gray-700")}>Date Range</label>
          <div className="relative">
            <Calendar className={cn("absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4", isDisabled ? "text-gray-300" : "text-gray-500")} />
            <Input type="date" className="px-10" disabled={isDisabled} />
            <Calendar className={cn("absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4", isDisabled ? "text-gray-300" : "text-gray-500")} />
          </div>
        </div>
      </div>
    </div>
  )
}

// Input Group: With Background
function InputGroupWithBackground() {
  const [isDisabled, setIsDisabled] = useState(false)

  return (
    <div className="space-y-6">
      {/* Toggle for disabled state */}
      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border">
        <div>
          <h4 className="text-sm font-semibold text-gray-900">Disabled State</h4>
          <p className="text-xs text-gray-600 mt-0.5">Toggle to see disabled inputs and icons</p>
        </div>
        <button
          onClick={() => setIsDisabled(!isDisabled)}
          className={cn(
            "relative inline-flex h-6 w-11 items-center rounded-full transition-colors",
            isDisabled ? "bg-blue-600" : "bg-gray-300"
          )}
        >
          <span
            className={cn(
              "inline-block h-4 w-4 transform rounded-full bg-white transition-transform",
              isDisabled ? "translate-x-6" : "translate-x-1"
            )}
          />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Search with gray background */}
        <div>
          <label className={cn("text-sm font-medium mb-2 block", isDisabled ? "text-gray-400" : "text-gray-700")}>Search</label>
          <div className={cn("flex rounded-md overflow-hidden border", isDisabled && "opacity-60")}>
            <div className="flex items-center justify-center px-3 bg-gray-100 border-r">
              <Search className={cn("h-4 w-4", isDisabled ? "text-gray-400" : "text-gray-600")} />
            </div>
            <Input placeholder="Search..." className="border-0 focus-visible:ring-0" disabled={isDisabled} />
          </div>
        </div>

        {/* Email with blue background */}
        <div>
          <label className={cn("text-sm font-medium mb-2 block", isDisabled ? "text-gray-400" : "text-gray-700")}>Email</label>
          <div className={cn("flex rounded-md overflow-hidden border", isDisabled && "opacity-60")}>
            <div className="flex items-center justify-center px-3 bg-blue-100 border-r border-blue-200">
              <Mail className={cn("h-4 w-4", isDisabled ? "text-blue-400" : "text-blue-600")} />
            </div>
            <Input type="email" placeholder="email@example.com" className="border-0 focus-visible:ring-0" disabled={isDisabled} />
          </div>
        </div>

        {/* Phone with green background */}
        <div>
          <label className={cn("text-sm font-medium mb-2 block", isDisabled ? "text-gray-400" : "text-gray-700")}>Phone</label>
          <div className={cn("flex rounded-md overflow-hidden border", isDisabled && "opacity-60")}>
            <div className="flex items-center justify-center px-3 bg-green-100 border-r border-green-200">
              <Phone className={cn("h-4 w-4", isDisabled ? "text-green-400" : "text-green-600")} />
            </div>
            <Input type="tel" placeholder="+1 (555) 000-0000" className="border-0 focus-visible:ring-0" disabled={isDisabled} />
          </div>
        </div>

        {/* Amount with background on right */}
        <div>
          <label className={cn("text-sm font-medium mb-2 block", isDisabled ? "text-gray-400" : "text-gray-700")}>Amount</label>
          <div className={cn("flex rounded-md overflow-hidden border", isDisabled && "opacity-60")}>
            <Input type="number" placeholder="0.00" className="border-0 focus-visible:ring-0" disabled={isDisabled} />
            <div className="flex items-center justify-center px-3 bg-gray-100 border-l">
              <DollarSign className={cn("h-4 w-4", isDisabled ? "text-gray-400" : "text-gray-600")} />
            </div>
          </div>
        </div>

        {/* Percentage with background on right */}
        <div>
          <label className={cn("text-sm font-medium mb-2 block", isDisabled ? "text-gray-400" : "text-gray-700")}>Discount</label>
          <div className={cn("flex rounded-md overflow-hidden border", isDisabled && "opacity-60")}>
            <Input type="number" placeholder="0" className="border-0 focus-visible:ring-0" disabled={isDisabled} />
            <div className="flex items-center justify-center px-3 bg-orange-100 border-l border-orange-200">
              <Percent className={cn("h-4 w-4", isDisabled ? "text-orange-400" : "text-orange-600")} />
            </div>
          </div>
        </div>

        {/* Location with purple background */}
        <div>
          <label className={cn("text-sm font-medium mb-2 block", isDisabled ? "text-gray-400" : "text-gray-700")}>Location</label>
          <div className={cn("flex rounded-md overflow-hidden border", isDisabled && "opacity-60")}>
            <div className="flex items-center justify-center px-3 bg-purple-100 border-r border-purple-200">
              <MapPin className={cn("h-4 w-4", isDisabled ? "text-purple-400" : "text-purple-600")} />
            </div>
            <Input placeholder="City, State" className="border-0 focus-visible:ring-0" disabled={isDisabled} />
          </div>
        </div>

        {/* Website with background */}
        <div>
          <label className={cn("text-sm font-medium mb-2 block", isDisabled ? "text-gray-400" : "text-gray-700")}>Website</label>
          <div className={cn("flex rounded-md overflow-hidden border", isDisabled && "opacity-60")}>
            <div className="flex items-center justify-center px-3 bg-indigo-100 border-r border-indigo-200">
              <Globe className={cn("h-4 w-4", isDisabled ? "text-indigo-400" : "text-indigo-600")} />
            </div>
            <Input type="url" placeholder="https://example.com" className="border-0 focus-visible:ring-0" disabled={isDisabled} />
          </div>
        </div>

        {/* Card with background */}
        <div>
          <label className={cn("text-sm font-medium mb-2 block", isDisabled ? "text-gray-400" : "text-gray-700")}>Card Number</label>
          <div className={cn("flex rounded-md overflow-hidden border", isDisabled && "opacity-60")}>
            <div className="flex items-center justify-center px-3 bg-slate-100 border-r border-slate-200">
              <CreditCard className={cn("h-4 w-4", isDisabled ? "text-slate-400" : "text-slate-600")} />
            </div>
            <Input placeholder="•••• •••• •••• ••••" className="border-0 focus-visible:ring-0" disabled={isDisabled} />
          </div>
        </div>
      </div>
    </div>
  )
}

// Input Group: Interactive
function InputGroupInteractive() {
  const [showPassword, setShowPassword] = useState(false)
  const [searchValue, setSearchValue] = useState("")
  const [isDisabled, setIsDisabled] = useState(false)

  return (
    <div className="space-y-6">
      {/* Toggle for disabled state */}
      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border">
        <div>
          <h4 className="text-sm font-semibold text-gray-900">Disabled State</h4>
          <p className="text-xs text-gray-600 mt-0.5">Toggle to see disabled inputs and icons (interactive features disabled)</p>
        </div>
        <button
          onClick={() => setIsDisabled(!isDisabled)}
          className={cn(
            "relative inline-flex h-6 w-11 items-center rounded-full transition-colors",
            isDisabled ? "bg-blue-600" : "bg-gray-300"
          )}
        >
          <span
            className={cn(
              "inline-block h-4 w-4 transform rounded-full bg-white transition-transform",
              isDisabled ? "translate-x-6" : "translate-x-1"
            )}
          />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Search with clear button */}
        <div>
          <label className={cn("text-sm font-medium mb-2 block", isDisabled ? "text-gray-400" : "text-gray-700")}>Search (Clearable)</label>
          <div className="relative">
            <Search className={cn("absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4", isDisabled ? "text-gray-300" : "text-gray-500")} />
            <Input
              placeholder="Search..."
              className="pl-10 pr-10"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              disabled={isDisabled}
            />
            {searchValue && !isDisabled && (
              <button
                onClick={() => setSearchValue("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Password with toggle visibility */}
        <div>
          <label className={cn("text-sm font-medium mb-2 block", isDisabled ? "text-gray-400" : "text-gray-700")}>Password (Toggle)</label>
          <div className="relative">
            <Lock className={cn("absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4", isDisabled ? "text-gray-300" : "text-gray-500")} />
            <Input
              type={showPassword ? "text" : "password"}
              placeholder="Enter password"
              className="pl-10 pr-10"
              disabled={isDisabled}
            />
            <button
              onClick={() => !isDisabled && setShowPassword(!showPassword)}
              disabled={isDisabled}
              className={cn(
                "absolute right-3 top-1/2 -translate-y-1/2 transition-colors",
                isDisabled ? "text-gray-300 cursor-not-allowed" : "text-gray-400 hover:text-gray-600"
              )}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Email with validation */}
        <div>
          <label className={cn("text-sm font-medium mb-2 block", isDisabled ? "text-gray-400" : "text-gray-700")}>Email (Clickable Icon)</label>
          <div className="relative">
            <Mail className={cn("absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4", isDisabled ? "text-gray-300" : "text-gray-500")} />
            <Input type="email" placeholder="email@example.com" className="pl-10 pr-10" disabled={isDisabled} />
            <button
              disabled={isDisabled}
              className={cn(
                "absolute right-3 top-1/2 -translate-y-1/2 transition-colors",
                isDisabled ? "text-gray-300 cursor-not-allowed" : "text-blue-500 hover:text-blue-700"
              )}
            >
              <Search className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Location with GPS button */}
        <div>
          <label className={cn("text-sm font-medium mb-2 block", isDisabled ? "text-gray-400" : "text-gray-700")}>Location (GPS)</label>
          <div className="relative">
            <MapPin className={cn("absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4", isDisabled ? "text-gray-300" : "text-gray-500")} />
            <Input placeholder="Enter location" className="pl-10 pr-10" disabled={isDisabled} />
            <button
              disabled={isDisabled}
              className={cn(
                "absolute right-3 top-1/2 -translate-y-1/2 transition-colors",
                isDisabled ? "text-gray-300 cursor-not-allowed" : "text-green-500 hover:text-green-700"
              )}
            >
              <MapPin className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Phone with dial button */}
        <div>
          <label className={cn("text-sm font-medium mb-2 block", isDisabled ? "text-gray-400" : "text-gray-700")}>Phone (Dial)</label>
          <div className="relative">
            <Phone className={cn("absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4", isDisabled ? "text-gray-300" : "text-gray-500")} />
            <Input type="tel" placeholder="+1 (555) 000-0000" className="pl-10 pr-10" disabled={isDisabled} />
            <button
              disabled={isDisabled}
              className={cn(
                "absolute right-3 top-1/2 -translate-y-1/2 transition-colors",
                isDisabled ? "text-gray-300 cursor-not-allowed" : "text-blue-500 hover:text-blue-700"
              )}
            >
              <Phone className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* URL with copy button */}
        <div>
          <label className={cn("text-sm font-medium mb-2 block", isDisabled ? "text-gray-400" : "text-gray-700")}>URL (Copy)</label>
          <div className="relative">
            <LinkIcon className={cn("absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4", isDisabled ? "text-gray-300" : "text-gray-500")} />
            <Input type="url" placeholder="https://example.com" className="pl-10 pr-10" disabled={isDisabled} />
            <button
              disabled={isDisabled}
              className={cn(
                "absolute right-3 top-1/2 -translate-y-1/2 transition-colors",
                isDisabled ? "text-gray-300 cursor-not-allowed" : "text-gray-400 hover:text-gray-600"
              )}
            >
              <FileText className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

// Input Group: Sizes
function InputGroupSizes() {
  const [isDisabled, setIsDisabled] = useState(false)

  return (
    <div className="space-y-8">
      {/* Toggle for disabled state */}
      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border">
        <div>
          <h4 className="text-sm font-semibold text-gray-900">Disabled State</h4>
          <p className="text-xs text-gray-600 mt-0.5">Toggle to see disabled inputs and icons across all sizes</p>
        </div>
        <button
          onClick={() => setIsDisabled(!isDisabled)}
          className={cn(
            "relative inline-flex h-6 w-11 items-center rounded-full transition-colors",
            isDisabled ? "bg-blue-600" : "bg-gray-300"
          )}
        >
          <span
            className={cn(
              "inline-block h-4 w-4 transform rounded-full bg-white transition-transform",
              isDisabled ? "translate-x-6" : "translate-x-1"
            )}
          />
        </button>
      </div>

      {/* Small Size */}
      <div>
        <h3 className={cn("text-sm font-semibold mb-4", isDisabled ? "text-gray-500" : "text-gray-900")}>Small Size</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className={cn("absolute left-2 top-1/2 -translate-y-1/2 h-3 w-3", isDisabled ? "text-gray-300" : "text-gray-500")} />
            <Input placeholder="Search..." className="h-8 text-sm pl-7 pr-2" disabled={isDisabled} />
          </div>
          <div className="relative">
            <User className={cn("absolute left-2 top-1/2 -translate-y-1/2 h-3 w-3", isDisabled ? "text-gray-300" : "text-gray-500")} />
            <Input placeholder="Name" className="h-8 text-sm pl-7 pr-2" disabled={isDisabled} />
          </div>
          <div className="relative">
            <Mail className={cn("absolute left-2 top-1/2 -translate-y-1/2 h-3 w-3", isDisabled ? "text-gray-300" : "text-gray-500")} />
            <Input placeholder="Email" className="h-8 text-sm pl-7 pr-2" disabled={isDisabled} />
          </div>
        </div>
      </div>

      {/* Default Size */}
      <div>
        <h3 className={cn("text-sm font-semibold mb-4", isDisabled ? "text-gray-500" : "text-gray-900")}>Default Size</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className={cn("absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4", isDisabled ? "text-gray-300" : "text-gray-500")} />
            <Input placeholder="Search..." className="pl-10" disabled={isDisabled} />
          </div>
          <div className="relative">
            <User className={cn("absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4", isDisabled ? "text-gray-300" : "text-gray-500")} />
            <Input placeholder="Name" className="pl-10" disabled={isDisabled} />
          </div>
          <div className="relative">
            <Mail className={cn("absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4", isDisabled ? "text-gray-300" : "text-gray-500")} />
            <Input placeholder="Email" className="pl-10" disabled={isDisabled} />
          </div>
        </div>
      </div>

      {/* Large Size */}
      <div>
        <h3 className={cn("text-sm font-semibold mb-4", isDisabled ? "text-gray-500" : "text-gray-900")}>Large Size</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className={cn("absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5", isDisabled ? "text-gray-300" : "text-gray-500")} />
            <Input placeholder="Search..." className="h-12 text-base pl-12 pr-4" disabled={isDisabled} />
          </div>
          <div className="relative">
            <User className={cn("absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5", isDisabled ? "text-gray-300" : "text-gray-500")} />
            <Input placeholder="Name" className="h-12 text-base pl-12 pr-4" disabled={isDisabled} />
          </div>
          <div className="relative">
            <Mail className={cn("absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5", isDisabled ? "text-gray-300" : "text-gray-500")} />
            <Input placeholder="Email" className="h-12 text-base pl-12 pr-4" disabled={isDisabled} />
          </div>
        </div>
      </div>

      {/* Extra Large Size */}
      <div>
        <h3 className={cn("text-sm font-semibold mb-4", isDisabled ? "text-gray-500" : "text-gray-900")}>Extra Large Size</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className={cn("absolute left-5 top-1/2 -translate-y-1/2 h-6 w-6", isDisabled ? "text-gray-300" : "text-gray-500")} />
            <Input placeholder="Search..." className="h-14 text-lg pl-14 pr-5" disabled={isDisabled} />
          </div>
          <div className="relative">
            <User className={cn("absolute left-5 top-1/2 -translate-y-1/2 h-6 w-6", isDisabled ? "text-gray-300" : "text-gray-500")} />
            <Input placeholder="Name" className="h-14 text-lg pl-14 pr-5" disabled={isDisabled} />
          </div>
          <div className="relative">
            <Mail className={cn("absolute left-5 top-1/2 -translate-y-1/2 h-6 w-6", isDisabled ? "text-gray-300" : "text-gray-500")} />
            <Input placeholder="Email" className="h-14 text-lg pl-14 pr-5" disabled={isDisabled} />
          </div>
        </div>
      </div>
    </div>
  )
}

