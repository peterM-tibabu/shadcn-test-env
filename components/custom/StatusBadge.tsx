// components/ui/status-badge.tsx

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const statusBadgeVariants = cva(
  // Base styles for all badges
  // Added 'space-x-1.5' to create space between the dot and the text
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 space-x-1.5",
  {
    variants: {
      status: {
        success:
          "border-transparent bg-green-100 text-green-800 dark:bg-green-800/20 dark:text-green-300",
        warning:
          "border-transparent bg-amber-100 text-amber-800 dark:bg-amber-800/20 dark:text-amber-300",
        error:
          "border-transparent bg-red-100 text-red-800 dark:bg-red-800/20 dark:text-red-300",
        info:
          "border-transparent bg-sky-100 text-sky-800 dark:bg-sky-800/20 dark:text-sky-300",
        action:
          "border-pink-300 bg-pink-100 text-pink-800 dark:border-pink-700 dark:bg-pink-800/20 dark:text-pink-300",
        default:
          "border-transparent bg-gray-100 text-gray-800 dark:bg-gray-800/20 dark:text-gray-300",
      },
    },
    defaultVariants: {
      status: "default",
    },
  }
)

// New cva for the dot's background color
const dotVariants = cva("h-2 w-2 mr-1 md:mr-2 rounded-full", {
  variants: {
    status: {
      success: "bg-green-500", // Darker green for the dot
      warning: "bg-amber-500", // Darker amber for the dot
      error: "bg-red-500",     // Darker red for the dot
      info: "bg-sky-500",       // Darker sky for the dot
      action: "bg-pink-500",    // Darker pink for the dot
      default: "bg-gray-500",   // Darker gray for the dot
    },
  },
  defaultVariants: {
    status: "default",
  },
});


export interface StatusBadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof statusBadgeVariants> {}

function StatusBadge({ className, status, ...props }: StatusBadgeProps) {
  return (
    // The dot will be rendered first, before the children (text)
    <div className={cn(statusBadgeVariants({ status }), className)} {...props}>
      <span className={cn(dotVariants({ status }))} /> {/* The Dot */}
      {props.children} {/* The badge text */}
    </div>
  )
}

export { StatusBadge, statusBadgeVariants }
