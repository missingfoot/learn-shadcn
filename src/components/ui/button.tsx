// ============================================================================
// 📚 LEARNING NOTE: shadcn Button Component
//
// This is a typical shadcn component structure. Key concepts:
//
// 1. CVA (Class Variance Authority) - Creates variant-based class names
// 2. cn() utility - Merges Tailwind classes intelligently
// 3. forwardRef - Allows parent components to access the DOM element
// 4. Radix UI Slot - Enables the "asChild" pattern
//
// shadcn components are meant to be COPIED into your project and customized.
// That's why they live in your codebase, not node_modules!
// ============================================================================

import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// ============================================================================
// 📚 LEARNING NOTE: CVA (Class Variance Authority)
//
// cva() creates a function that returns different CSS classes based on props.
// First argument: BASE classes (always applied)
// Second argument: VARIANTS object defining options
//
// This pattern lets you do: <Button variant="destructive" size="lg">
// And it automatically applies the right Tailwind classes!
// ============================================================================
const buttonVariants = cva(
  // BASE CLASSES - applied to ALL buttons
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      // ================================================================
      // VARIANT options - controls the button's color/style
      // ================================================================
      variant: {
        // Default: solid primary background
        default:
          "bg-primary text-primary-foreground shadow hover:bg-primary/90",

        // Destructive: red/danger style
        destructive:
          "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",

        // Outline: transparent with border
        outline:
          "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",

        // Secondary: muted background
        secondary:
          "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",

        // Ghost: no background, just hover effect
        ghost: "hover:bg-accent hover:text-accent-foreground",

        // Link: looks like a text link
        link: "text-primary underline-offset-4 hover:underline",
      },

      // ================================================================
      // SIZE options - controls height and padding
      // ================================================================
      size: {
        default: "h-9 px-4 py-2",       // Normal size
        sm: "h-8 rounded-md px-3 text-xs",  // Small
        lg: "h-10 rounded-md px-8",     // Large
        icon: "h-9 w-9",                // Square (for icon-only buttons)
      },
    },

    // Default values if not specified
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

// ============================================================================
// 📚 LEARNING NOTE: TypeScript Interface
//
// ButtonProps extends the native button props AND adds:
// - variant/size from CVA (VariantProps)
// - asChild: boolean for the Slot pattern
// ============================================================================
export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

// ============================================================================
// 📚 LEARNING NOTE: forwardRef
//
// This lets parent components get a reference to the actual <button> element.
// Example: const buttonRef = useRef(); <Button ref={buttonRef}>
//
// It's needed for things like focusing the button programmatically.
// ============================================================================
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {

    // ================================================================
    // 📚 LEARNING NOTE: The asChild Pattern (Radix Slot)
    //
    // When asChild={true}, instead of rendering a <button>, we render
    // a Slot. The Slot passes all button styles to its child element.
    //
    // This lets you do:
    //   <Button asChild>
    //     <a href="/somewhere">Link that looks like button</a>
    //   </Button>
    //
    // The <a> tag gets all the button's classes!
    // ================================================================
    const Comp = asChild ? Slot : "button"

    return (
      <Comp
        // cn() merges the variant classes with any custom className
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}  // Spreads onClick, disabled, children, etc.
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
