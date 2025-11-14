"use client";

// components/ui/currency-input.tsx
"use client";

import * as React from "react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface CurrencyInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange" | "value"> {
  value?: number;
  onChange?: (value: number | undefined) => void;
  currency?: string;
}

const CurrencyInput = React.forwardRef<HTMLInputElement, CurrencyInputProps>(
  ({ className, value, onChange, currency = "Ksh", ...props }, ref) => {
    const [displayValue, setDisplayValue] = React.useState("");

    // Format number to display with commas
    const formatNumber = (num: number): string => {
      return num.toLocaleString("en-US");
    };

    // Parse formatted string back to number
    const parseNumber = (str: string): number | undefined => {
      // Remove currency prefix and commas
      const cleaned = str.replace(new RegExp(`^${currency}\\s*`), "").replace(/,/g, "");
      const parsed = parseInt(cleaned, 10);
      return isNaN(parsed) ? undefined : parsed;
    };

    // Update display when value prop changes
    React.useEffect(() => {
      if (value !== undefined && value !== null) {
        setDisplayValue(`${currency} ${formatNumber(value)}`);
      } else {
        setDisplayValue("");
      }
    }, [value, currency]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const input = e.target.value;

      // Allow only numbers, commas, and the currency prefix
      const sanitized = input.replace(new RegExp(`^${currency}\\s*`), "");
      const numbersOnly = sanitized.replace(/[^\d]/g, "");

      if (numbersOnly === "") {
        setDisplayValue("");
        onChange?.(undefined);
        return;
      }

      const numericValue = parseInt(numbersOnly, 10);
      if (!isNaN(numericValue)) {
        setDisplayValue(`${currency} ${formatNumber(numericValue)}`);
        onChange?.(numericValue);
      }
    };

    const handleBlur = () => {
      // Ensure proper formatting on blur
      if (value !== undefined && value !== null) {
        setDisplayValue(`${currency} ${formatNumber(value)}`);
      }
    };

    return (
      <Input
        ref={ref}
        type="text"
        inputMode="numeric"
        value={displayValue}
        onChange={handleChange}
        onBlur={handleBlur}
        className={cn("text-lg", className)}
        {...props}
      />
    );
  }
);

CurrencyInput.displayName = "CurrencyInput";

export { CurrencyInput };

// // app/example-usage.tsx
// "use client";

// import { useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import * as z from "zod";
// import {
//   Form,
//   FormControl,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage,
// } from "@/components/ui/form";
// import { CurrencyInput } from "@/components/ui/currency-input";
// import { Button } from "@/components/ui/button";

// const formSchema = z.object({
//   amount: z.number().min(1, "Amount must be greater than 0"),
// });

// type FormValues = z.infer<typeof formSchema>;

// export default function ExamplePage() {
//   const { toast } = useToast();
//   const form = useForm<FormValues>({
//     resolver: zodResolver(formSchema),
//     defaultValues: {
//       amount: 8000,
//     },
//   });

//   const onSubmit = async (data: FormValues) => {
//     try {
//       console.log("Submitted value:", data.amount); // This will be the integer: 8000
//       toast({
//         title: "Success",
//         description: `Amount submitted: ${data.amount}`,
//       });
//     } catch (error) {
//       toast({
//         title: "Error",
//         description: "Something went wrong",
//         variant: "destructive",
//       });
//     }
//   };

//   return (
//     <div className="container mx-auto max-w-md py-8">
//       <Form {...form}>
//         <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
//           <FormField
//             control={form.control}
//             name="amount"
//             render={({ field }) => (
//               <FormItem>
//                 <FormLabel>Amount</FormLabel>
//                 <FormControl>
//                   <CurrencyInput
//                     value={field.value}
//                     onChange={field.onChange}
//                     currency="Ksh"
//                     placeholder="Ksh 0"
//                   />
//                 </FormControl>
//                 <FormMessage />
//               </FormItem>
//             )}
//           />

//           <Button type="submit" className="w-full">
//             Submit
//           </Button>
//         </form>
//       </Form>
//     </div>
//   );
// }

export default function ExamplePage() {
  return <div><CurrencyInput /></div>;
}
