"use client";
// ============================================================================
// 📚 LEARNING NOTE: Product Card Component
// This is a reusable component that displays a single product.
// It demonstrates how to compose multiple shadcn components together:
// - Card (with CardHeader, CardContent, CardFooter)
// - Badge
// - Button
// ============================================================================

import Image from "next/image";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// ============================================================================
// 📚 LEARNING NOTE: TypeScript Interfaces
// These define the "shape" of our data. TypeScript will warn us if we try
// to use a product without these required fields.
// ============================================================================
interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
  inStock: boolean;
}

interface ProductCardProps {
  product: Product;
}

// ============================================================================
// 📚 LEARNING NOTE: Function Component with Props
// This component receives a "product" prop and renders a card for it.
// The { product } syntax is called "destructuring" - it extracts product
// from the props object.
// ============================================================================
export function ProductCard({ product }: ProductCardProps) {

  // Helper function to format price as currency
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);
  };

  return (
    // ========================================================================
    // 📚 LEARNING NOTE: shadcn Card Component
    // The Card is made up of composable parts:
    // - Card: the outer container
    // - CardHeader: top section (usually title + description)
    // - CardContent: main content area
    // - CardFooter: bottom section (usually actions)
    //
    // You can also use CardTitle and CardDescription inside CardHeader.
    // This composition pattern is common in shadcn!
    // ========================================================================
    <Card className="flex flex-col overflow-hidden transition-shadow hover:shadow-lg">
      {/* 👆 Extra Tailwind classes customize the card:
          - flex flex-col: makes children stack vertically
          - overflow-hidden: clips the image to card boundaries
          - transition-shadow hover:shadow-lg: adds shadow on hover */}

      {/* ================================================================
          🖼️ SECTION: Product Image
          ================================================================ */}
      <div className="relative aspect-square bg-muted">
        {/* 👆 aspect-square keeps the image area as a perfect square */}

        {product.imageUrl ? (
          // Next.js Image component for optimized images
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill  // 👈 Makes image fill the parent container
            className="object-cover"  // 👈 Crops image to fit without stretching
          />
        ) : (
          // Fallback when no image URL is provided
          <div className="flex h-full w-full items-center justify-center bg-muted text-muted-foreground">
            No image
          </div>
        )}

        {/* ================================================================
            📚 LEARNING NOTE: shadcn Badge Component
            Badges are small labels. They have variants like Button:
            - default: primary colored
            - secondary: muted background
            - destructive: red/danger
            - outline: just a border

            Here we show "Out of Stock" badge only when inStock is false
            ================================================================ */}
        {!product.inStock && (
          <Badge
            variant="destructive"
            className="absolute right-2 top-2"  // 👈 Positioned in top-right corner
          >
            Out of Stock
          </Badge>
        )}
      </div>

      {/* ================================================================
          📦 SECTION: Card Header (Title & Description)
          ================================================================ */}
      <CardHeader className="flex-1">
        {/* 👆 flex-1 makes this section grow to fill available space */}

        <div className="flex items-start justify-between">
          {/* ================================================================
              📚 LEARNING NOTE: CardTitle
              This is a pre-styled heading for cards. It uses appropriate
              font sizes and weights. line-clamp-1 truncates long titles.
              ================================================================ */}
          <CardTitle className="line-clamp-1">{product.name}</CardTitle>

          {/* Category badge in secondary style (muted) */}
          <Badge variant="secondary">{product.category}</Badge>
        </div>

        {/* ================================================================
            📚 LEARNING NOTE: CardDescription
            Pre-styled text for card subtitles/descriptions.
            Uses muted-foreground color for visual hierarchy.
            line-clamp-2 limits to 2 lines with ellipsis.
            ================================================================ */}
        <CardDescription className="line-clamp-2">
          {product.description}
        </CardDescription>
      </CardHeader>

      {/* ================================================================
          🛒 SECTION: Card Footer (Price & Action)
          ================================================================ */}
      <CardFooter className="flex items-center justify-between">
        <span className="text-lg font-bold">{formatPrice(product.price)}</span>

        {/* ================================================================
            📚 LEARNING NOTE: Button with disabled state
            When disabled={true}, the button:
            - Gets reduced opacity (see button.tsx: disabled:opacity-50)
            - Becomes non-clickable (disabled:pointer-events-none)
            - This is built into the shadcn Button component
            ================================================================ */}
        <Button size="sm" disabled={!product.inStock}>
          <ShoppingCart className="mr-2 h-4 w-4" />
          {/* 👆 Icons go inside buttons! mr-2 adds margin-right */}
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}
