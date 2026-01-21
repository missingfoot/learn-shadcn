// ============================================================================
// 📚 LEARNING NOTE: The cn() Utility Function
//
// This tiny function is the HEART of shadcn's styling system!
// It combines two libraries:
//
// 1. clsx - Handles conditional class names
//    clsx("foo", false && "bar", "baz") → "foo baz"
//    clsx({ active: true, disabled: false }) → "active"
//
// 2. tailwind-merge - Intelligently merges Tailwind classes
//    twMerge("px-4 px-8") → "px-8" (last one wins)
//    twMerge("text-red-500 text-blue-500") → "text-blue-500"
//
// Combined, cn() lets you:
// - Pass conditional classes safely
// - Override Tailwind classes without conflicts
// - Keep your component styling flexible
// ============================================================================

import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

// ============================================================================
// 📚 LEARNING NOTE: How cn() is Used
//
// In components, you'll see patterns like:
//
//   <div className={cn(
//     "base-classes here",           // Always applied
//     isActive && "active-classes",  // Conditionally applied
//     className                      // Allow override from props
//   )}>
//
// Example from Button component:
//
//   <button className={cn(
//     buttonVariants({ variant, size }),  // Get variant classes
//     className                            // Allow custom classes
//   )}>
//
// This means users can do: <Button className="mt-4"> to add margin!
// The twMerge part ensures their "mt-4" won't conflict with base styles.
// ============================================================================
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// ============================================================================
// 📚 PRACTICAL EXAMPLES:
//
// cn("p-4", "p-8")
// → "p-8" (tailwind-merge picks the last padding)
//
// cn("text-red-500", isError && "text-red-700")
// → "text-red-700" if isError is true, else "text-red-500"
//
// cn("rounded-md", className)
// → Merges base rounded-md with whatever className the user passes
//
// cn({ "opacity-50": isDisabled, "cursor-pointer": !isDisabled })
// → Applies classes based on object keys being truthy
// ============================================================================
