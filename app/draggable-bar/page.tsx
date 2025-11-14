"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  ChevronUp, 
  GripHorizontal, 
  Minus, 
  X,
  Menu,
  MoreHorizontal,
  MoveVertical,
  ChevronsUp
} from "lucide-react"

export default function DraggableBarTestPage() {
  const [openSheet1, setOpenSheet1] = useState(false)
  const [openSheet2, setOpenSheet2] = useState(false)
  const [openSheet3, setOpenSheet3] = useState(false)
  const [openSheet4, setOpenSheet4] = useState(false)
  const [openSheet5, setOpenSheet5] = useState(false)
  const [openSheet6, setOpenSheet6] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Draggable Bar Designs for Mobile
          </h1>
          <p className="mt-2 text-base text-gray-600">
            Various handle designs for bottom sheets and draggable panels
          </p>
        </div>

        {/* Trigger Buttons */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Button onClick={() => setOpenSheet1(!openSheet1)} variant="outline">
            Classic Handle Bar
          </Button>
          <Button onClick={() => setOpenSheet2(!openSheet2)} variant="outline">
            Pill Handle
          </Button>
          <Button onClick={() => setOpenSheet3(!openSheet3)} variant="outline">
            Icon Handle
          </Button>
          <Button onClick={() => setOpenSheet4(!openSheet4)} variant="outline">
            Minimal Dots
          </Button>
          <Button onClick={() => setOpenSheet5(!openSheet5)} variant="outline">
            Header with Actions
          </Button>
          <Button onClick={() => setOpenSheet6(!openSheet6)} variant="outline">
            Notched Handle
          </Button>
        </div>

        {/* Design 1: Classic Handle Bar */}
        {openSheet1 && (
          <div className="fixed inset-0 z-50 bg-black/50" onClick={() => setOpenSheet1(false)}>
            <div 
              className="absolute bottom-0 left-0 right-0 rounded-t-3xl bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Classic horizontal bar */}
              <div className="flex cursor-grab items-center justify-center py-4 active:cursor-grabbing">
                <div className="h-1.5 w-12 rounded-full bg-gray-300" />
              </div>
              <div className="p-6">
                <h3 className="mb-2 text-xl font-semibold">Classic Handle Bar</h3>
                <p className="text-gray-600">
                  The most common design - a simple horizontal bar that indicates draggability.
                  Clean and minimal.
                </p>
                <div className="mt-4 h-64 rounded-lg bg-gray-100" />
              </div>
            </div>
          </div>
        )}

        {/* Design 2: Pill Handle */}
        {openSheet2 && (
          <div className="fixed inset-0 z-50 bg-black/50" onClick={() => setOpenSheet2(false)}>
            <div 
              className="absolute bottom-0 left-0 right-0 rounded-t-3xl bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Pill-shaped handle */}
              <div className="flex cursor-grab items-center justify-center py-4 active:cursor-grabbing">
                <div className="flex h-6 w-16 items-center justify-center rounded-full bg-gray-200">
                  <GripHorizontal className="h-4 w-4 text-gray-500" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="mb-2 text-xl font-semibold">Pill Handle</h3>
                <p className="text-gray-600">
                  A pill-shaped handle with an icon inside. More prominent and easier to grab.
                </p>
                <div className="mt-4 h-64 rounded-lg bg-gray-100" />
              </div>
            </div>
          </div>
        )}

        {/* Design 3: Icon Handle */}
        {openSheet3 && (
          <div className="fixed inset-0 z-50 bg-black/50" onClick={() => setOpenSheet3(false)}>
            <div 
              className="absolute bottom-0 left-0 right-0 rounded-t-3xl bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Icon-based handle */}
              <div className="flex cursor-grab items-center justify-center py-3 active:cursor-grabbing">
                <div className="rounded-full bg-gray-100 p-2 hover:bg-gray-200">
                  <ChevronUp className="h-5 w-5 text-gray-600" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="mb-2 text-xl font-semibold">Icon Handle</h3>
                <p className="text-gray-600">
                  Uses a chevron icon to indicate the drag direction. More intuitive for users.
                </p>
                <div className="mt-4 h-64 rounded-lg bg-gray-100" />
              </div>
            </div>
          </div>
        )}

        {/* Design 4: Minimal Dots */}
        {openSheet4 && (
          <div className="fixed inset-0 z-50 bg-black/50" onClick={() => setOpenSheet4(false)}>
            <div 
              className="absolute bottom-0 left-0 right-0 rounded-t-3xl bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Three dots handle */}
              <div className="flex cursor-grab items-center justify-center gap-1.5 py-4 active:cursor-grabbing">
                <div className="h-1.5 w-1.5 rounded-full bg-gray-400" />
                <div className="h-1.5 w-1.5 rounded-full bg-gray-400" />
                <div className="h-1.5 w-1.5 rounded-full bg-gray-400" />
              </div>
              <div className="p-6">
                <h3 className="mb-2 text-xl font-semibold">Minimal Dots</h3>
                <p className="text-gray-600">
                  Three dots in a row - subtle and minimal design that doesn't take much space.
                </p>
                <div className="mt-4 h-64 rounded-lg bg-gray-100" />
              </div>
            </div>
          </div>
        )}

        {/* Design 5: Header with Actions */}
        {openSheet5 && (
          <div className="fixed inset-0 z-50 bg-black/50" onClick={() => setOpenSheet5(false)}>
            <div 
              className="absolute bottom-0 left-0 right-0 rounded-t-3xl bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Handle bar */}
              <div className="flex cursor-grab items-center justify-center py-3 active:cursor-grabbing">
                <div className="h-1 w-12 rounded-full bg-gray-300" />
              </div>
              {/* Header with actions */}
              <div className="border-b border-gray-200 px-6 pb-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold">Sheet Title</h3>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-8 w-8"
                      onClick={() => setOpenSheet5(false)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-600">
                  Combines a drag handle with a header bar containing title and action buttons.
                </p>
                <div className="mt-4 h-64 rounded-lg bg-gray-100" />
              </div>
            </div>
          </div>
        )}

        {/* Design 6: Notched Handle */}
        {openSheet6 && (
          <div className="fixed inset-0 z-50 bg-black/50" onClick={() => setOpenSheet6(false)}>
            <div 
              className="absolute bottom-0 left-0 right-0 rounded-t-3xl bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Notched design */}
              <div className="flex cursor-grab items-center justify-center py-4 active:cursor-grabbing">
                <div className="flex flex-col items-center gap-1">
                  <ChevronsUp className="h-5 w-5 text-gray-400" />
                  <div className="h-1 w-16 rounded-full bg-gray-300" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="mb-2 text-xl font-semibold">Notched Handle</h3>
                <p className="text-gray-600">
                  Combines chevron icon with a bar for a more prominent draggable indicator.
                </p>
                <div className="mt-4 h-64 rounded-lg bg-gray-100" />
              </div>
            </div>
          </div>
        )}

        {/* Static Examples Section */}
        <div className="mt-12">
          <h2 className="mb-6 text-2xl font-bold text-gray-900">
            Static Examples & Variations
          </h2>
          
          <div className="grid gap-6 md:grid-cols-2">
            {/* Example 1: iOS Style */}
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
              <div className="border-b border-gray-100 bg-gray-50 p-4">
                <p className="text-sm font-medium text-gray-700">iOS Style</p>
              </div>
              <div className="p-4">
                <div className="flex cursor-grab items-center justify-center py-2 active:cursor-grabbing">
                  <div className="h-1 w-10 rounded-full bg-gray-400" />
                </div>
              </div>
            </div>

            {/* Example 2: Material Design */}
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
              <div className="border-b border-gray-100 bg-gray-50 p-4">
                <p className="text-sm font-medium text-gray-700">Material Design</p>
              </div>
              <div className="p-4">
                <div className="flex cursor-grab items-center justify-center py-2 active:cursor-grabbing">
                  <div className="h-1 w-8 rounded-sm bg-gray-500" />
                </div>
              </div>
            </div>

            {/* Example 3: Thick Bar */}
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
              <div className="border-b border-gray-100 bg-gray-50 p-4">
                <p className="text-sm font-medium text-gray-700">Thick Bar</p>
              </div>
              <div className="p-4">
                <div className="flex cursor-grab items-center justify-center py-2 active:cursor-grabbing">
                  <div className="h-2 w-16 rounded-full bg-gray-300" />
                </div>
              </div>
            </div>

            {/* Example 4: Colored Handle */}
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
              <div className="border-b border-gray-100 bg-gray-50 p-4">
                <p className="text-sm font-medium text-gray-700">Colored Handle</p>
              </div>
              <div className="p-4">
                <div className="flex cursor-grab items-center justify-center py-2 active:cursor-grabbing">
                  <div className="h-1.5 w-12 rounded-full bg-blue-500" />
                </div>
              </div>
            </div>

            {/* Example 5: Double Bar */}
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
              <div className="border-b border-gray-100 bg-gray-50 p-4">
                <p className="text-sm font-medium text-gray-700">Double Bar</p>
              </div>
              <div className="p-4">
                <div className="flex cursor-grab flex-col items-center gap-1.5 py-2 active:cursor-grabbing">
                  <div className="h-0.5 w-10 rounded-full bg-gray-300" />
                  <div className="h-0.5 w-10 rounded-full bg-gray-300" />
                </div>
              </div>
            </div>

            {/* Example 6: Badge Style */}
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
              <div className="border-b border-gray-100 bg-gray-50 p-4">
                <p className="text-sm font-medium text-gray-700">Badge Style</p>
              </div>
              <div className="p-4">
                <div className="flex cursor-grab items-center justify-center py-2 active:cursor-grabbing">
                  <Badge variant="secondary" className="cursor-grab px-4">
                    <MoveVertical className="mr-1 h-3 w-3" />
                    Drag
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Best Practices Section */}
        <div className="mt-12 rounded-xl border border-blue-200 bg-blue-50 p-6">
          <h3 className="mb-4 text-lg font-semibold text-blue-900">
            Design Best Practices
          </h3>
          <ul className="space-y-2 text-sm text-blue-800">
            <li className="flex items-start gap-2">
              <span className="mt-1 text-blue-600">•</span>
              <span>Make the handle at least 44x44px for easy touch targets</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 text-blue-600">•</span>
              <span>Use sufficient contrast (3:1 minimum) for visibility</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 text-blue-600">•</span>
              <span>Add cursor-grab and active:cursor-grabbing for desktop users</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 text-blue-600">•</span>
              <span>Consider adding haptic feedback on mobile devices</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 text-blue-600">•</span>
              <span>Position handles in the center for balanced dragging</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

