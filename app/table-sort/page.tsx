"use client"

import { useState } from "react"
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
  SortingState,
  ColumnDef,
} from "@tanstack/react-table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"
import {
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  ChevronsUpDown,
  ChevronUp,
  ChevronDown,
  ArrowUpNarrowWide,
  ArrowDownWideNarrow,
  X,
} from "lucide-react"

// Mock data type
type HealthProfessional = {
  id: string
  name: string
  licenseNumber: string
  profession: string
  status: "Active" | "Inactive" | "Pending"
  registrationDate: string
  expiryDate: string
  revenue: number
  completedInspections: number
}

// Mock data generator
const generateMockData = (): HealthProfessional[] => {
  const professions = ["Physician", "Nurse", "Pharmacist", "Dentist", "Therapist"]
  const statuses: ("Active" | "Inactive" | "Pending")[] = ["Active", "Inactive", "Pending"]
  const names = [
    "John Smith", "Sarah Johnson", "Michael Brown", "Emily Davis", "David Wilson",
    "Jessica Martinez", "James Anderson", "Jennifer Taylor", "Robert Thomas", "Linda Jackson",
    "William White", "Mary Harris", "Richard Martin", "Patricia Thompson", "Charles Garcia"
  ]

  return names.map((name, index) => ({
    id: `HP-${1000 + index}`,
    name,
    licenseNumber: `LIC-2024-${String(index + 1).padStart(3, "0")}`,
    profession: professions[index % professions.length],
    status: statuses[index % statuses.length],
    registrationDate: new Date(2020 + (index % 4), index % 12, (index % 28) + 1).toISOString().split("T")[0],
    expiryDate: new Date(2025 + (index % 3), index % 12, (index % 28) + 1).toISOString().split("T")[0],
    revenue: Math.floor(Math.random() * 100000) + 20000,
    completedInspections: Math.floor(Math.random() * 50) + 1,
  }))
}

// Utility function to simulate server-side sorting
const simulateServerSort = (
  data: HealthProfessional[],
  sortBy: string,
  sortOrder: "asc" | "desc"
): HealthProfessional[] => {
  return [...data].sort((a, b) => {
    const aValue = a[sortBy as keyof HealthProfessional]
    const bValue = b[sortBy as keyof HealthProfessional]

    if (typeof aValue === "string" && typeof bValue === "string") {
      return sortOrder === "asc"
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue)
    }

    if (typeof aValue === "number" && typeof bValue === "number") {
      return sortOrder === "asc" ? aValue - bValue : bValue - aValue
    }

    return 0
  })
}

// Helper component for design sections
function DesignSection({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: React.ReactNode
}) {
  return (
    <div className="bg-white rounded-lg shadow-sm border p-6 space-y-4">
      <div>
        <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
        <p className="text-sm text-gray-600 mt-1">{description}</p>
      </div>
      {children}
    </div>
  )
}

export default function TableSortPage() {
  const mockData = generateMockData()

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h1 className="text-3xl font-bold text-gray-900">Table Sort Designs</h1>
          <p className="text-gray-600 mt-2">
            Comprehensive showcase of different sorting patterns using React Table, shadcn/ui, and Tailwind CSS
          </p>
          <div className="flex flex-wrap gap-2 mt-4">
            <Badge variant="secondary">React Table v8</Badge>
            <Badge variant="secondary">7 Design Patterns</Badge>
            <Badge variant="secondary">In-Table Sort</Badge>
            <Badge variant="secondary">Out-of-Table Sort</Badge>
            <Badge variant="secondary">Multi-column Sort</Badge>
            <Badge variant="secondary">Custom Icons</Badge>
          </div>
        </div>

        {/* Design 1: Basic Column Sort with Icons */}
        <DesignSection
          title="Design 1: Basic Column Sort with Arrow Icons"
          description="Click column headers to sort. Shows up/down arrows based on sort direction."
        >
          <BasicColumnSort data={mockData} />
        </DesignSection>

        {/* Design 2: Chevron Sort Icons */}
        <DesignSection
          title="Design 2: Chevron Sort Icons"
          description="Uses chevron icons for a cleaner, more subtle sorting indicator."
        >
          <ChevronColumnSort data={mockData} />
        </DesignSection>

        {/* Design 3: Three-State Sort */}
        <DesignSection
          title="Design 3: Three-State Sort (None → Asc → Desc)"
          description="Cycles through unsorted, ascending, and descending states."
        >
          <ThreeStateSort data={mockData} />
        </DesignSection>

        {/* Design 4: Multi-Column Sort */}
        <DesignSection
          title="Design 4: Multi-Column Sort"
          description="Hold Shift and click multiple columns to sort by multiple fields. Shows sort priority numbers."
        >
          <MultiColumnSort data={mockData} />
        </DesignSection>

        {/* Design 5: Sort with Visual Feedback */}
        <DesignSection
          title="Design 5: Sort with Column Highlighting"
          description="Highlights the sorted column with background color for better visibility."
        >
          <HighlightedSort data={mockData} />
        </DesignSection>

        {/* Design 6: Out of Table Sort */}
        <DesignSection
          title="Design 6: Out of Table Sort - Dropdown & Buttons"
          description="Sort controls positioned outside the table with dropdown and button interface."
        >
          <OutOfTableSort data={mockData} />
        </DesignSection>

        {/* Design 7: Out of Table Sort - Button Group */}
        <DesignSection
          title="Design 7: Out of Table Sort - Button Group"
          description="Compact button group interface for quick sorting outside the table."
        >
          <OutOfTableSortButtonGroup data={mockData} />
        </DesignSection>
      </div>
    </div>
  )
}

// Design 1: Basic Column Sort with Arrow Icons
function BasicColumnSort({ data }: { data: HealthProfessional[] }) {
  const [sorting, setSorting] = useState<SortingState>([])

  const columns: ColumnDef<HealthProfessional>[] = [
    {
      accessorKey: "name",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="hover:bg-gray-100"
          >
            Name
            {column.getIsSorted() === "asc" ? (
              <ArrowUp className="ml-2 h-4 w-4" />
            ) : column.getIsSorted() === "desc" ? (
              <ArrowDown className="ml-2 h-4 w-4" />
            ) : (
              <ArrowUpDown className="ml-2 h-4 w-4 text-gray-400" />
            )}
          </Button>
        )
      },
    },
    {
      accessorKey: "profession",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="hover:bg-gray-100"
          >
            Profession
            {column.getIsSorted() === "asc" ? (
              <ArrowUp className="ml-2 h-4 w-4" />
            ) : column.getIsSorted() === "desc" ? (
              <ArrowDown className="ml-2 h-4 w-4" />
            ) : (
              <ArrowUpDown className="ml-2 h-4 w-4 text-gray-400" />
            )}
          </Button>
        )
      },
    },
    {
      accessorKey: "status",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="hover:bg-gray-100"
          >
            Status
            {column.getIsSorted() === "asc" ? (
              <ArrowUp className="ml-2 h-4 w-4" />
            ) : column.getIsSorted() === "desc" ? (
              <ArrowDown className="ml-2 h-4 w-4" />
            ) : (
              <ArrowUpDown className="ml-2 h-4 w-4 text-gray-400" />
            )}
          </Button>
        )
      },
      cell: ({ row }) => {
        const status = row.getValue("status") as string
        return (
          <Badge
            variant={status === "Active" ? "default" : status === "Pending" ? "secondary" : "outline"}
          >
            {status}
          </Badge>
        )
      },
    },
    {
      accessorKey: "revenue",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="hover:bg-gray-100"
          >
            Revenue
            {column.getIsSorted() === "asc" ? (
              <ArrowUp className="ml-2 h-4 w-4" />
            ) : column.getIsSorted() === "desc" ? (
              <ArrowDown className="ml-2 h-4 w-4" />
            ) : (
              <ArrowUpDown className="ml-2 h-4 w-4 text-gray-400" />
            )}
          </Button>
        )
      },
      cell: ({ row }) => {
        const amount = parseFloat(row.getValue("revenue"))
        const formatted = new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
        }).format(amount)
        return <div className="font-medium">{formatted}</div>
      },
    },
    {
      accessorKey: "completedInspections",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="hover:bg-gray-100"
          >
            Inspections
            {column.getIsSorted() === "asc" ? (
              <ArrowUp className="ml-2 h-4 w-4" />
            ) : column.getIsSorted() === "desc" ? (
              <ArrowDown className="ml-2 h-4 w-4" />
            ) : (
              <ArrowUpDown className="ml-2 h-4 w-4 text-gray-400" />
            )}
          </Button>
        )
      },
    },
  ]

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
    },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  })

  return (
    <div className="rounded-md border">
      <table className="w-full">
        <thead className="bg-gray-50">
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th key={header.id} className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                  {header.isPlaceholder
                    ? null
                    : flexRender(header.column.columnDef.header, header.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody className="divide-y divide-gray-200">
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id} className="hover:bg-gray-50">
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id} className="px-4 py-3 text-sm text-gray-900">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// Design 2: Chevron Column Sort
function ChevronColumnSort({ data }: { data: HealthProfessional[] }) {
  const [sorting, setSorting] = useState<SortingState>([])

  const columns: ColumnDef<HealthProfessional>[] = [
    {
      accessorKey: "name",
      header: ({ column }) => {
        return (
          <div
            className="flex items-center cursor-pointer hover:text-gray-900 select-none"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            <span className="font-medium">Name</span>
            <div className="ml-2 flex flex-col">
              <ChevronUp
                className={cn(
                  "h-3 w-3 -mb-1",
                  column.getIsSorted() === "asc" ? "text-blue-600" : "text-gray-400"
                )}
              />
              <ChevronDown
                className={cn(
                  "h-3 w-3",
                  column.getIsSorted() === "desc" ? "text-blue-600" : "text-gray-400"
                )}
              />
            </div>
          </div>
        )
      },
    },
    {
      accessorKey: "profession",
      header: ({ column }) => {
        return (
          <div
            className="flex items-center cursor-pointer hover:text-gray-900 select-none"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            <span className="font-medium">Profession</span>
            <div className="ml-2 flex flex-col">
              <ChevronUp
                className={cn(
                  "h-3 w-3 -mb-1",
                  column.getIsSorted() === "asc" ? "text-blue-600" : "text-gray-400"
                )}
              />
              <ChevronDown
                className={cn(
                  "h-3 w-3",
                  column.getIsSorted() === "desc" ? "text-blue-600" : "text-gray-400"
                )}
              />
            </div>
          </div>
        )
      },
    },
    {
      accessorKey: "registrationDate",
      header: ({ column }) => {
        return (
          <div
            className="flex items-center cursor-pointer hover:text-gray-900 select-none"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            <span className="font-medium">Registration Date</span>
            <div className="ml-2 flex flex-col">
              <ChevronUp
                className={cn(
                  "h-3 w-3 -mb-1",
                  column.getIsSorted() === "asc" ? "text-blue-600" : "text-gray-400"
                )}
              />
              <ChevronDown
                className={cn(
                  "h-3 w-3",
                  column.getIsSorted() === "desc" ? "text-blue-600" : "text-gray-400"
                )}
              />
            </div>
          </div>
        )
      },
    },
    {
      accessorKey: "revenue",
      header: ({ column }) => {
        return (
          <div
            className="flex items-center cursor-pointer hover:text-gray-900 select-none"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            <span className="font-medium">Revenue</span>
            <div className="ml-2 flex flex-col">
              <ChevronUp
                className={cn(
                  "h-3 w-3 -mb-1",
                  column.getIsSorted() === "asc" ? "text-blue-600" : "text-gray-400"
                )}
              />
              <ChevronDown
                className={cn(
                  "h-3 w-3",
                  column.getIsSorted() === "desc" ? "text-blue-600" : "text-gray-400"
                )}
              />
            </div>
          </div>
        )
      },
      cell: ({ row }) => {
        const amount = parseFloat(row.getValue("revenue"))
        const formatted = new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
        }).format(amount)
        return <div className="font-medium">{formatted}</div>
      },
    },
  ]

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
    },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  })

  return (
    <div className="rounded-md border">
      <table className="w-full">
        <thead className="bg-gray-50 border-b">
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th key={header.id} className="px-4 py-3 text-left text-sm text-gray-700">
                  {header.isPlaceholder
                    ? null
                    : flexRender(header.column.columnDef.header, header.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody className="divide-y divide-gray-200">
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id} className="hover:bg-gray-50">
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id} className="px-4 py-3 text-sm text-gray-900">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// Design 3: Three State Sort
function ThreeStateSort({ data }: { data: HealthProfessional[] }) {
  const [sorting, setSorting] = useState<SortingState>([])

  const columns: ColumnDef<HealthProfessional>[] = [
    {
      accessorKey: "name",
      header: ({ column }) => {
        const sortState = column.getIsSorted()
        return (
          <Button
            variant="ghost"
            onClick={() => {
              if (!sortState) {
                column.toggleSorting(false) // asc
              } else if (sortState === "asc") {
                column.toggleSorting(true) // desc
              } else {
                column.clearSorting() // clear
              }
            }}
            className="hover:bg-gray-100"
          >
            Name
            {!sortState && <ChevronsUpDown className="ml-2 h-4 w-4 text-gray-400" />}
            {sortState === "asc" && <ArrowUpNarrowWide className="ml-2 h-4 w-4 text-blue-600" />}
            {sortState === "desc" && <ArrowDownWideNarrow className="ml-2 h-4 w-4 text-blue-600" />}
          </Button>
        )
      },
    },
    {
      accessorKey: "profession",
      header: ({ column }) => {
        const sortState = column.getIsSorted()
        return (
          <Button
            variant="ghost"
            onClick={() => {
              if (!sortState) {
                column.toggleSorting(false)
              } else if (sortState === "asc") {
                column.toggleSorting(true)
              } else {
                column.clearSorting()
              }
            }}
            className="hover:bg-gray-100"
          >
            Profession
            {!sortState && <ChevronsUpDown className="ml-2 h-4 w-4 text-gray-400" />}
            {sortState === "asc" && <ArrowUpNarrowWide className="ml-2 h-4 w-4 text-blue-600" />}
            {sortState === "desc" && <ArrowDownWideNarrow className="ml-2 h-4 w-4 text-blue-600" />}
          </Button>
        )
      },
    },
    {
      accessorKey: "status",
      header: ({ column }) => {
        const sortState = column.getIsSorted()
        return (
          <Button
            variant="ghost"
            onClick={() => {
              if (!sortState) {
                column.toggleSorting(false)
              } else if (sortState === "asc") {
                column.toggleSorting(true)
              } else {
                column.clearSorting()
              }
            }}
            className="hover:bg-gray-100"
          >
            Status
            {!sortState && <ChevronsUpDown className="ml-2 h-4 w-4 text-gray-400" />}
            {sortState === "asc" && <ArrowUpNarrowWide className="ml-2 h-4 w-4 text-blue-600" />}
            {sortState === "desc" && <ArrowDownWideNarrow className="ml-2 h-4 w-4 text-blue-600" />}
          </Button>
        )
      },
      cell: ({ row }) => {
        const status = row.getValue("status") as string
        return (
          <Badge
            variant={status === "Active" ? "default" : status === "Pending" ? "secondary" : "outline"}
          >
            {status}
          </Badge>
        )
      },
    },
    {
      accessorKey: "completedInspections",
      header: ({ column }) => {
        const sortState = column.getIsSorted()
        return (
          <Button
            variant="ghost"
            onClick={() => {
              if (!sortState) {
                column.toggleSorting(false)
              } else if (sortState === "asc") {
                column.toggleSorting(true)
              } else {
                column.clearSorting()
              }
            }}
            className="hover:bg-gray-100"
          >
            Inspections
            {!sortState && <ChevronsUpDown className="ml-2 h-4 w-4 text-gray-400" />}
            {sortState === "asc" && <ArrowUpNarrowWide className="ml-2 h-4 w-4 text-blue-600" />}
            {sortState === "desc" && <ArrowDownWideNarrow className="ml-2 h-4 w-4 text-blue-600" />}
          </Button>
        )
      },
    },
  ]

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
    },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  })

  return (
    <div className="space-y-4">
      <div className="text-sm text-gray-600 bg-blue-50 border border-blue-200 rounded p-3">
        <strong>Tip:</strong> Click once for ascending, twice for descending, three times to clear sort.
      </div>
      <div className="rounded-md border">
        <table className="w-full">
          <thead className="bg-gray-50">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th key={header.id} className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                    {header.isPlaceholder
                      ? null
                      : flexRender(header.column.columnDef.header, header.getContext())}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody className="divide-y divide-gray-200">
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="hover:bg-gray-50">
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="px-4 py-3 text-sm text-gray-900">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// Design 4: Multi-Column Sort
function MultiColumnSort({ data }: { data: HealthProfessional[] }) {
  // Default sort: profession (asc) first, then status (asc) second
  const [sorting, setSorting] = useState<SortingState>([
    { id: "profession", desc: false },
    { id: "status", desc: false },
  ])

  const handleColumnSort = (columnId: string, event: React.MouseEvent) => {
    setSorting((old) => {
      const existingIndex = old.findIndex((s) => s.id === columnId)

      // If shift key is held, add to multi-sort
      if (event.shiftKey) {
        if (existingIndex !== -1) {
          // Column already sorted, toggle its direction
          const newSorting = [...old]
          newSorting[existingIndex] = {
            id: columnId,
            desc: !old[existingIndex].desc,
          }
          return newSorting
        } else {
          // Add new column to sort
          return [...old, { id: columnId, desc: false }]
        }
      } else {
        // No shift key, replace with single sort
        if (existingIndex === 0 && old.length === 1) {
          // Same column, toggle direction
          return [{ id: columnId, desc: !old[0].desc }]
        } else {
          // Different column or multi-sort active, start fresh
          return [{ id: columnId, desc: false }]
        }
      }
    })
  }

  const columns: ColumnDef<HealthProfessional>[] = [
    {
      accessorKey: "name",
      header: ({ column }) => {
        const sortIndex = sorting.findIndex((s) => s.id === column.id)
        const isSorted = sortIndex !== -1
        const sortOrder = isSorted ? sorting[sortIndex].desc ? "desc" : "asc" : null

        return (
          <Button
            variant="ghost"
            onClick={(e) => handleColumnSort(column.id, e)}
            className="hover:bg-gray-100 relative"
          >
            Name
            {isSorted && (
              <Badge variant="secondary" className="ml-2 h-5 w-5 p-0 flex items-center justify-center text-xs">
                {sortIndex + 1}
              </Badge>
            )}
            {sortOrder === "asc" ? (
              <ArrowUp className="ml-2 h-4 w-4 text-blue-600" />
            ) : sortOrder === "desc" ? (
              <ArrowDown className="ml-2 h-4 w-4 text-blue-600" />
            ) : (
              <ArrowUpDown className="ml-2 h-4 w-4 text-gray-400" />
            )}
          </Button>
        )
      },
    },
    {
      accessorKey: "profession",
      header: ({ column }) => {
        const sortIndex = sorting.findIndex((s) => s.id === column.id)
        const isSorted = sortIndex !== -1
        const sortOrder = isSorted ? sorting[sortIndex].desc ? "desc" : "asc" : null

        return (
          <Button
            variant="ghost"
            onClick={(e) => handleColumnSort(column.id, e)}
            className="hover:bg-gray-100"
          >
            Profession
            {isSorted && (
              <Badge variant="secondary" className="ml-2 h-5 w-5 p-0 flex items-center justify-center text-xs">
                {sortIndex + 1}
              </Badge>
            )}
            {sortOrder === "asc" ? (
              <ArrowUp className="ml-2 h-4 w-4 text-blue-600" />
            ) : sortOrder === "desc" ? (
              <ArrowDown className="ml-2 h-4 w-4 text-blue-600" />
            ) : (
              <ArrowUpDown className="ml-2 h-4 w-4 text-gray-400" />
            )}
          </Button>
        )
      },
    },
    {
      accessorKey: "status",
      header: ({ column }) => {
        const sortIndex = sorting.findIndex((s) => s.id === column.id)
        const isSorted = sortIndex !== -1
        const sortOrder = isSorted ? sorting[sortIndex].desc ? "desc" : "asc" : null

        return (
          <Button
            variant="ghost"
            onClick={(e) => handleColumnSort(column.id, e)}
            className="hover:bg-gray-100"
          >
            Status
            {isSorted && (
              <Badge variant="secondary" className="ml-2 h-5 w-5 p-0 flex items-center justify-center text-xs">
                {sortIndex + 1}
              </Badge>
            )}
            {sortOrder === "asc" ? (
              <ArrowUp className="ml-2 h-4 w-4 text-blue-600" />
            ) : sortOrder === "desc" ? (
              <ArrowDown className="ml-2 h-4 w-4 text-blue-600" />
            ) : (
              <ArrowUpDown className="ml-2 h-4 w-4 text-gray-400" />
            )}
          </Button>
        )
      },
      cell: ({ row }) => {
        const status = row.getValue("status") as string
        return (
          <Badge
            variant={status === "Active" ? "default" : status === "Pending" ? "secondary" : "outline"}
          >
            {status}
          </Badge>
        )
      },
    },
    {
      accessorKey: "revenue",
      header: ({ column }) => {
        const sortIndex = sorting.findIndex((s) => s.id === column.id)
        const isSorted = sortIndex !== -1
        const sortOrder = isSorted ? sorting[sortIndex].desc ? "desc" : "asc" : null

        return (
          <Button
            variant="ghost"
            onClick={(e) => handleColumnSort(column.id, e)}
            className="hover:bg-gray-100"
          >
            Revenue
            {isSorted && (
              <Badge variant="secondary" className="ml-2 h-5 w-5 p-0 flex items-center justify-center text-xs">
                {sortIndex + 1}
              </Badge>
            )}
            {sortOrder === "asc" ? (
              <ArrowUp className="ml-2 h-4 w-4 text-blue-600" />
            ) : sortOrder === "desc" ? (
              <ArrowDown className="ml-2 h-4 w-4 text-blue-600" />
            ) : (
              <ArrowUpDown className="ml-2 h-4 w-4 text-gray-400" />
            )}
          </Button>
        )
      },
      cell: ({ row }) => {
        const amount = parseFloat(row.getValue("revenue"))
        const formatted = new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
        }).format(amount)
        return <div className="font-medium">{formatted}</div>
      },
    },
  ]

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
    },
    enableMultiSort: true,
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  })

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-600 bg-blue-50 border border-blue-200 rounded p-3 flex-1">
          <strong>Tip:</strong> Hold Shift and click multiple column headers to sort by multiple columns. Numbers show sort priority.
        </div>
        {sorting.length > 0 && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSorting([])}
            className="ml-4"
          >
            Clear All Sorts
          </Button>
        )}
      </div>
      <div className="rounded-md border">
        <table className="w-full">
          <thead className="bg-gray-50">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th key={header.id} className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                    {header.isPlaceholder
                      ? null
                      : flexRender(header.column.columnDef.header, header.getContext())}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody className="divide-y divide-gray-200">
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="hover:bg-gray-50">
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="px-4 py-3 text-sm text-gray-900">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// Design 6: Out of Table Sort
function OutOfTableSort({ data: initialData }: { data: HealthProfessional[] }) {
  const [data, setData] = useState(initialData)
  const [sortField, setSortField] = useState<string>("")
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc")

  const sortOptions = [
    { value: "name", label: "Name" },
    { value: "profession", label: "Profession" },
    { value: "status", label: "Status" },
    { value: "registrationDate", label: "Registration Date" },
    { value: "revenue", label: "Revenue" },
    { value: "completedInspections", label: "Inspections" },
  ]

  const handleSort = (field: string, order: "asc" | "desc") => {
    setSortField(field)
    setSortOrder(order)
    const sorted = simulateServerSort(initialData, field, order)
    setData(sorted)
  }

  const clearSort = () => {
    setSortField("")
    setData(initialData)
  }

  return (
    <div className="space-y-4">
      {/* Sort Controls Outside Table */}
      <div className="bg-gray-50 border rounded-lg p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-700">Sort by:</span>
            <Select value={sortField} onValueChange={(value) => handleSort(value, sortOrder)}>
              <SelectTrigger className="w-[200px] bg-white">
                <SelectValue placeholder="Select field..." />
              </SelectTrigger>
              <SelectContent>
                {sortOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {sortField && (
            <>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-gray-700">Order:</span>
                <div className="flex gap-1">
                  <Button
                    variant={sortOrder === "asc" ? "default" : "outline"}
                    size="sm"
                    onClick={() => handleSort(sortField, "asc")}
                    className="gap-2"
                  >
                    <ArrowUp className="h-4 w-4" />
                    Ascending
                  </Button>
                  <Button
                    variant={sortOrder === "desc" ? "default" : "outline"}
                    size="sm"
                    onClick={() => handleSort(sortField, "desc")}
                    className="gap-2"
                  >
                    <ArrowDown className="h-4 w-4" />
                    Descending
                  </Button>
                </div>
              </div>

              <Button variant="ghost" size="sm" onClick={clearSort} className="gap-2 ml-auto">
                <X className="h-4 w-4" />
                Clear Sort
              </Button>
            </>
          )}
        </div>

        {sortField && (
          <div className="mt-3 pt-3 border-t">
            <div className="flex items-center gap-2 text-sm">
              <Badge variant="secondary" className="gap-1">
                {sortOptions.find((opt) => opt.value === sortField)?.label}
                {sortOrder === "asc" ? (
                  <ArrowUp className="h-3 w-3" />
                ) : (
                  <ArrowDown className="h-3 w-3" />
                )}
              </Badge>
              <span className="text-gray-600">
                Sorted {sortOrder === "asc" ? "ascending" : "descending"}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Simple Table without Sort Controls */}
      <div className="rounded-md border">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Name</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Profession</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Status</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Registration Date</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Revenue</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Inspections</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {data.slice(0, 10).map((row) => (
              <tr key={row.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 text-sm text-gray-900">{row.name}</td>
                <td className="px-4 py-3 text-sm text-gray-900">{row.profession}</td>
                <td className="px-4 py-3 text-sm text-gray-900">
                  <Badge
                    variant={
                      row.status === "Active" ? "default" : row.status === "Pending" ? "secondary" : "outline"
                    }
                  >
                    {row.status}
                  </Badge>
                </td>
                <td className="px-4 py-3 text-sm text-gray-900">{row.registrationDate}</td>
                <td className="px-4 py-3 text-sm text-gray-900 font-medium">
                  {new Intl.NumberFormat("en-US", {
                    style: "currency",
                    currency: "USD",
                  }).format(row.revenue)}
                </td>
                <td className="px-4 py-3 text-sm text-gray-900">{row.completedInspections}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// Design 9: Out of Table Sort - Button Group
function OutOfTableSortButtonGroup({ data: initialData }: { data: HealthProfessional[] }) {
  const [data, setData] = useState(initialData)
  const [activeSort, setActiveSort] = useState<{ field: string; order: "asc" | "desc" } | null>(null)

  const sortButtons = [
    { field: "name", label: "Name", icon: "👤" },
    { field: "profession", label: "Profession", icon: "💼" },
    { field: "status", label: "Status", icon: "📊" },
    { field: "revenue", label: "Revenue", icon: "💰" },
    { field: "completedInspections", label: "Inspections", icon: "✓" },
  ]

  const handleSort = (field: string) => {
    let newOrder: "asc" | "desc" = "asc"

    if (activeSort?.field === field) {
      if (activeSort.order === "asc") {
        newOrder = "desc"
      } else {
        // Clear sort
        setActiveSort(null)
        setData(initialData)
        return
      }
    }

    setActiveSort({ field, order: newOrder })
    const sorted = simulateServerSort(initialData, field, newOrder)
    setData(sorted)
  }

  return (
    <div className="space-y-4">
      {/* Button Group Controls */}
      <div className="bg-white border rounded-lg p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-gray-700">Quick Sort</h3>
          {activeSort && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setActiveSort(null)
                setData(initialData)
              }}
              className="h-7 text-xs"
            >
              <X className="h-3 w-3 mr-1" />
              Reset
            </Button>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {sortButtons.map((btn) => {
            const isActive = activeSort?.field === btn.field
            const isAsc = isActive && activeSort?.order === "asc"
            const isDesc = isActive && activeSort?.order === "desc"

            return (
              <Button
                key={btn.field}
                variant={isActive ? "default" : "outline"}
                size="sm"
                onClick={() => handleSort(btn.field)}
                className={cn(
                  "gap-2 transition-all",
                  isActive && "shadow-md"
                )}
              >
                <span>{btn.icon}</span>
                <span>{btn.label}</span>
                {isActive && (
                  <>
                    {isAsc && <ArrowUp className="h-3 w-3" />}
                    {isDesc && <ArrowDown className="h-3 w-3" />}
                  </>
                )}
              </Button>
            )
          })}
        </div>

        {activeSort && (
          <div className="mt-3 pt-3 border-t text-xs text-gray-600">
            Sorting by <strong>{sortButtons.find(b => b.field === activeSort.field)?.label}</strong> in{" "}
            <strong>{activeSort.order === "asc" ? "ascending" : "descending"}</strong> order
          </div>
        )}
      </div>

      {/* Simple Table */}
      <div className="rounded-md border">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Name</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Profession</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Status</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Revenue</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Inspections</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {data.slice(0, 8).map((row) => (
              <tr key={row.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 text-sm text-gray-900">{row.name}</td>
                <td className="px-4 py-3 text-sm text-gray-900">{row.profession}</td>
                <td className="px-4 py-3 text-sm text-gray-900">
                  <Badge
                    variant={
                      row.status === "Active" ? "default" : row.status === "Pending" ? "secondary" : "outline"
                    }
                  >
                    {row.status}
                  </Badge>
                </td>
                <td className="px-4 py-3 text-sm text-gray-900 font-medium">
                  {new Intl.NumberFormat("en-US", {
                    style: "currency",
                    currency: "USD",
                  }).format(row.revenue)}
                </td>
                <td className="px-4 py-3 text-sm text-gray-900">{row.completedInspections}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// Design 7: Highlighted Sort
function HighlightedSort({ data }: { data: HealthProfessional[] }) {
  const [sorting, setSorting] = useState<SortingState>([])

  const columns: ColumnDef<HealthProfessional>[] = [
    {
      accessorKey: "name",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className={cn(
              "hover:bg-blue-100",
              column.getIsSorted() && "bg-blue-50 hover:bg-blue-100"
            )}
          >
            Name
            {column.getIsSorted() === "asc" ? (
              <ArrowUp className="ml-2 h-4 w-4 text-blue-600" />
            ) : column.getIsSorted() === "desc" ? (
              <ArrowDown className="ml-2 h-4 w-4 text-blue-600" />
            ) : (
              <ArrowUpDown className="ml-2 h-4 w-4 text-gray-400" />
            )}
          </Button>
        )
      },
      cell: ({ row, column }) => {
        return (
          <div className={cn(column.getIsSorted() && "bg-blue-50/50")}>
            {row.getValue("name")}
          </div>
        )
      },
    },
    {
      accessorKey: "profession",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className={cn(
              "hover:bg-blue-100",
              column.getIsSorted() && "bg-blue-50 hover:bg-blue-100"
            )}
          >
            Profession
            {column.getIsSorted() === "asc" ? (
              <ArrowUp className="ml-2 h-4 w-4 text-blue-600" />
            ) : column.getIsSorted() === "desc" ? (
              <ArrowDown className="ml-2 h-4 w-4 text-blue-600" />
            ) : (
              <ArrowUpDown className="ml-2 h-4 w-4 text-gray-400" />
            )}
          </Button>
        )
      },
      cell: ({ row, column }) => {
        return (
          <div className={cn(column.getIsSorted() && "bg-blue-50/50")}>
            {row.getValue("profession")}
          </div>
        )
      },
    },
    {
      accessorKey: "status",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className={cn(
              "hover:bg-blue-100",
              column.getIsSorted() && "bg-blue-50 hover:bg-blue-100"
            )}
          >
            Status
            {column.getIsSorted() === "asc" ? (
              <ArrowUp className="ml-2 h-4 w-4 text-blue-600" />
            ) : column.getIsSorted() === "desc" ? (
              <ArrowDown className="ml-2 h-4 w-4 text-blue-600" />
            ) : (
              <ArrowUpDown className="ml-2 h-4 w-4 text-gray-400" />
            )}
          </Button>
        )
      },
      cell: ({ row, column }) => {
        const status = row.getValue("status") as string
        return (
          <div className={cn(column.getIsSorted() && "bg-blue-50/50")}>
            <Badge
              variant={status === "Active" ? "default" : status === "Pending" ? "secondary" : "outline"}
            >
              {status}
            </Badge>
          </div>
        )
      },
    },
    {
      accessorKey: "revenue",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className={cn(
              "hover:bg-blue-100",
              column.getIsSorted() && "bg-blue-50 hover:bg-blue-100"
            )}
          >
            Revenue
            {column.getIsSorted() === "asc" ? (
              <ArrowUp className="ml-2 h-4 w-4 text-blue-600" />
            ) : column.getIsSorted() === "desc" ? (
              <ArrowDown className="ml-2 h-4 w-4 text-blue-600" />
            ) : (
              <ArrowUpDown className="ml-2 h-4 w-4 text-gray-400" />
            )}
          </Button>
        )
      },
      cell: ({ row, column }) => {
        const amount = parseFloat(row.getValue("revenue"))
        const formatted = new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
        }).format(amount)
        return (
          <div className={cn("font-medium", column.getIsSorted() && "bg-blue-50/50")}>
            {formatted}
          </div>
        )
      },
    },
  ]

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
    },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  })

  return (
    <div className="space-y-4">
      <div className="text-sm text-gray-600 bg-blue-50 border border-blue-200 rounded p-3">
        <strong>Visual Feedback:</strong> Sorted columns are highlighted with a blue background for better visibility.
      </div>
      <div className="rounded-md border">
        <table className="w-full">
          <thead className="bg-gray-50">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className={cn(
                      "px-4 py-3 text-left text-sm font-medium text-gray-700",
                      header.column.getIsSorted() && "bg-blue-100"
                    )}
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(header.column.columnDef.header, header.getContext())}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody className="divide-y divide-gray-200">
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="hover:bg-gray-50">
                {row.getVisibleCells().map((cell) => (
                  <td
                    key={cell.id}
                    className={cn(
                      "px-4 py-3 text-sm text-gray-900",
                      cell.column.getIsSorted() && "bg-blue-50/30"
                    )}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
