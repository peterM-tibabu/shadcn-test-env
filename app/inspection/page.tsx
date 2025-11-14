// app/inspection-management/page.tsx
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { EmptyState } from "@/components/inspection/EmptyState";
import { FolderIcon } from "lucide-react";

export default function InspectionManagementPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Inspection Management
          </h1>
          <p className="mt-2 text-base text-gray-600">
            Schedule & View Facility Inspections
          </p>
        </div>

        {/* Tabs and Action Button */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <Tabs defaultValue="scheduled" className="w-full md:w-auto">
            <TabsList className="grid w-full grid-cols-2 md:w-auto">
              <TabsTrigger
                value="scheduled"
                className="data-[state=active]:border-b-2 data-[state=active]:border-blue-600 data-[state=active]:text-blue-600"
              >
                Scheduled Inspections
              </TabsTrigger>
              <TabsTrigger
                value="findings"
                className="data-[state=active]:border-b-2 data-[state=active]:border-blue-600 data-[state=active]:text-blue-600"
              >
                Inspection Findings
              </TabsTrigger>
            </TabsList>

            <TabsContent value="scheduled" className="mt-8">
              <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-900">
                  List View of Scheduled Inspections
                </h2>
              </div>
              <EmptyState />
            </TabsContent>

            <TabsContent value="findings" className="mt-8">
              <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-900">
                  Inspection Findings
                </h2>
              </div>
              {/* Add findings content here */}
            </TabsContent>
          </Tabs>

          <Button
            size="lg"
            className="bg-blue-600 px-8 py-3 text-white hover:bg-blue-700 md:ml-auto"
          >
            Schedule Inspection
          </Button>
        </div>
      </div>
    </div>
  );
}

export function EmptyState() {
  return (
    <div className="flex min-h-[400px] flex-col items-center justify-center rounded-lg bg-white p-12">
      <div className="mb-6">
        <FolderIcon />
      </div>
      <h3 className="mb-2 text-xl font-semibold text-gray-900">
        No Scheduled Inspections found
      </h3>
      <p className="text-center text-base text-gray-600">
        Click on &quot;Schedule Inspection&quot; to input new records
      </p>
    </div>
  );
}

// // components/icons/FolderIcon.tsx
// export function FolderIcon() {
//   return (
//     <svg
//       width="96"
//       height="96"
//       viewBox="0 0 96 96"
//       fill="none"
//       xmlns="http://www.w3.org/2000/svg"
//       aria-hidden="true"
//     >
//       <rect width="96" height="96" rx="8" fill="#5B7FE8" />
//       <path
//         d="M32 38C32 36.8954 32.8954 36 34 36H44L48 40H62C63.1046 40 64 40.8954 64 42V58C64 59.1046 63.1046 60 62 60H34C32.8954 60 32 59.1046 32 58V38Z"
//         stroke="white"
//         strokeWidth="2"
//         strokeLinecap="round"
//         strokeLinejoin="round"
//       />
//     </svg>
//   );
// }

// // components/ui/button.tsx
// import * as React from "react";
// import { Slot } from "@radix-ui/react-slot";
// import { cva, type VariantProps } from "class-variance-authority";
// import { cn } from "@/lib/utils";

// const buttonVariants = cva(
//   "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-950 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
//   {
//     variants: {
//       variant: {
//         default: "bg-gray-900 text-gray-50 hover:bg-gray-900/90",
//         destructive: "bg-red-500 text-gray-50 hover:bg-red-500/90",
//         outline:
//           "border border-gray-200 bg-white hover:bg-gray-100 hover:text-gray-900",
//         secondary: "bg-gray-100 text-gray-900 hover:bg-gray-100/80",
//         ghost: "hover:bg-gray-100 hover:text-gray-900",
//         link: "text-gray-900 underline-offset-4 hover:underline",
//       },
//       size: {
//         default: "h-10 px-4 py-2",
//         sm: "h-9 rounded-md px-3",
//         lg: "h-11 rounded-md px-8",
//         icon: "h-10 w-10",
//       },
//     },
//     defaultVariants: {
//       variant: "default",
//       size: "default",
//     },
//   }
// );

// export interface ButtonProps
//   extends React.ButtonHTMLAttributes<HTMLButtonElement>,
//     VariantProps<typeof buttonVariants> {
//   asChild?: boolean;
// }

// const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
//   ({ className, variant, size, asChild = false, ...props }, ref) => {
//     const Comp = asChild ? Slot : "button";
//     return (
//       <Comp
//         className={cn(buttonVariants({ variant, size, className }))}
//         ref={ref}
//         {...props}
//       />
//     );
//   }
// );
// Button.displayName = "Button";

// export { Button, buttonVariants };

// // lib/utils.ts
// import { type ClassValue, clsx } from "clsx";
// import { twMerge } from "tailwind-merge";

// export function cn(...inputs: ClassValue[]) {
//   return twMerge(clsx(inputs));
// }