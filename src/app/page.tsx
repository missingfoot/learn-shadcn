"use client";
// ============================================================================
// 📚 LEARNING NOTE: "use client"
// This directive tells Next.js this is a Client Component. We need this because
// we're using React hooks (useState) and browser interactivity.
// Server Components (the default) can't use hooks or browser APIs.
// ============================================================================

import { db } from "@/lib/db";
import { Nav } from "@/components/nav";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";  // 👈 shadcn Button component
import { Input } from "@/components/ui/input";    // 👈 shadcn Input component
import { Badge } from "@/components/ui/badge";    // 👈 shadcn Badge component
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, Filter, BookOpen, X } from "lucide-react";   // 👈 Icons from Lucide (shadcn's icon library)
import { useState } from "react";

// ============================================================================
// 📚 LEARNING NOTE: Component Imports
// - shadcn components live in @/components/ui/ (we created these)
// - Lucide React provides the icons that shadcn recommends
// - The @/ alias maps to the src/ folder (configured in tsconfig.json)
// ============================================================================

export default function Home() {
  // ============================================================================
  // 📚 LEARNING NOTE: React State with useState
  // These create reactive variables that re-render the component when changed.
  // - searchQuery: tracks what user types in search box
  // - selectedCategory: tracks which filter button is active (null = "All")
  // - showLearningPanel: toggles the educational sidebar
  // ============================================================================
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showLearningPanel, setShowLearningPanel] = useState(true);

  // ============================================================================
  // 📚 LEARNING NOTE: InstantDB Query
  // db.useQuery() fetches data from InstantDB in real-time!
  // - isLoading: true while fetching
  // - error: contains error info if something went wrong
  // - data: the actual data once loaded
  // The { products: {} } means "give me all products"
  // ============================================================================
  const { isLoading, error, data } = db.useQuery({
    products: {},
  });

  const products = data?.products ?? [];

  // Get unique categories from products for filter buttons
  const categories = Array.from(new Set(products.map((p) => p.category)));

  // Filter products based on search and category selection
  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      !selectedCategory || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* ================================================================
          📚 LEARNING NOTE: Tailwind CSS Classes
          - min-h-screen: minimum height of 100vh (full viewport)
          - bg-background: uses our CSS variable --background from globals.css
          These semantic color names (background, foreground, primary, etc.)
          are the shadcn theming system!
          ================================================================ */}

      <Nav />

      <main className="container py-8">
        {/* ================================================================
            📚 LEARNING NOTE: The "container" class
            This is a Tailwind utility that centers content and adds
            responsive max-widths. py-8 adds padding top/bottom.
            ================================================================ */}

        <div className="flex flex-col gap-8">

          {/* ============================================================
              🏷️ SECTION: Page Header
              Just regular HTML with Tailwind classes for styling
              ============================================================ */}
          <div className="flex flex-col gap-4">
            <h1 className="text-4xl font-bold tracking-tight">Our Products</h1>
            <p className="text-muted-foreground">
              {/* 👆 text-muted-foreground is a shadcn color for subtle text */}
              Browse our collection of amazing products
            </p>
          </div>

          {/* ============================================================
              🏷️ SECTION: Search & Filter Bar
              This demonstrates shadcn's Input and Button components
              ============================================================ */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            {/* 👆 sm: prefix means "on small screens and up" (responsive!) */}

            {/* 🔍 Search Input with Icon */}
            <div className="relative w-full sm:w-72">
              {/* The icon is positioned absolutely inside the input wrapper */}
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />

              {/* ================================================================
                  📚 LEARNING NOTE: shadcn Input Component
                  This is our Input from @/components/ui/input.tsx
                  - It's a styled <input> with consistent focus states
                  - className="pl-8" adds left padding for the search icon
                  - value + onChange makes it a "controlled input"
                  ================================================================ */}
              <Input
                placeholder="Search products..."
                className="pl-8"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* 🏷️ Category Filter Buttons */}
            <div className="flex flex-wrap gap-2">
              {/* ================================================================
                  📚 LEARNING NOTE: shadcn Button Variants
                  The Button component has multiple "variants":
                  - default: solid background (primary color)
                  - outline: just a border
                  - ghost: no background until hover
                  - destructive: red/danger color
                  - secondary: muted background
                  - link: looks like a link

                  And multiple "sizes": default, sm, lg, icon
                  ================================================================ */}
              <Button
                variant={selectedCategory === null ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(null)}
              >
                <Filter className="mr-1 h-4 w-4" />
                All
              </Button>

              {/* Dynamically render a button for each category */}
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          {/* ============================================================
              🏷️ SECTION: Conditional Rendering States
              React pattern: show different UI based on data state
              ============================================================ */}

          {/* Loading State */}
          {isLoading && (
            <div className="flex items-center justify-center py-12">
              <div className="text-muted-foreground">Loading products...</div>
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="flex items-center justify-center py-12">
              <div className="text-destructive">
                {/* 👆 text-destructive is shadcn's "danger" color */}
                Error loading products: {error.message}
              </div>
            </div>
          )}

          {/* Empty State - No products exist yet */}
          {!isLoading && !error && products.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12 gap-4">
              <div className="text-muted-foreground text-center">
                <p className="text-lg font-medium">No products yet</p>
                <p className="text-sm">
                  Head over to the admin section to add some products.
                </p>
              </div>
              {/* ================================================================
                  📚 LEARNING NOTE: Button with asChild
                  When you use asChild, the Button doesn't render a <button>.
                  Instead, it passes its styles to the child element (the <a>).
                  This is useful for links that should look like buttons!
                  ================================================================ */}
              <Button asChild>
                <a href="/admin">Go to Admin</a>
              </Button>
            </div>
          )}

          {/* ============================================================
              🏷️ SECTION: Products Grid
              CSS Grid layout that's responsive using Tailwind
              ============================================================ */}
          {!isLoading && !error && filteredProducts.length > 0 && (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {/* ================================================================
                  📚 LEARNING NOTE: Responsive Grid
                  - grid-cols-1: 1 column on mobile
                  - sm:grid-cols-2: 2 columns on small screens (640px+)
                  - lg:grid-cols-3: 3 columns on large screens (1024px+)
                  - xl:grid-cols-4: 4 columns on extra large (1280px+)
                  ================================================================ */}
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {/* No search results */}
          {!isLoading &&
            !error &&
            products.length > 0 &&
            filteredProducts.length === 0 && (
              <div className="flex items-center justify-center py-12">
                <div className="text-muted-foreground">
                  No products match your search.
                </div>
              </div>
            )}
        </div>
      </main>

      {/* ====================================================================
          🎓 LEARNING PANEL
          This floating panel helps you understand what's on the screen!
          Toggle it with the button in the bottom-right corner.
          ==================================================================== */}

      {/* Toggle Button - Always visible */}
      <Button
        className="fixed bottom-4 right-4 z-50 shadow-lg"
        size="icon"
        onClick={() => setShowLearningPanel(!showLearningPanel)}
      >
        {showLearningPanel ? <X className="h-4 w-4" /> : <BookOpen className="h-4 w-4" />}
      </Button>

      {/* Learning Panel - Slides in from right */}
      {showLearningPanel && (
        <div className="fixed bottom-16 right-4 z-40 w-80 max-h-[70vh] overflow-y-auto">
          <Card className="shadow-xl border-2 border-primary/20">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <BookOpen className="h-5 w-5" />
                Components on this Page
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              {/* Nav Component */}
              <div className="space-y-1">
                <div className="font-medium flex items-center gap-2">
                  <Badge variant="outline" className="text-xs">Custom</Badge>
                  Nav
                </div>
                <p className="text-muted-foreground text-xs">
                  Header with navigation links. Uses shadcn Button for the cart icon.
                </p>
                <code className="text-xs bg-muted px-1 py-0.5 rounded">src/components/nav.tsx</code>
              </div>

              <hr className="border-border" />

              {/* Input */}
              <div className="space-y-1">
                <div className="font-medium flex items-center gap-2">
                  <Badge className="text-xs">shadcn</Badge>
                  Input
                </div>
                <p className="text-muted-foreground text-xs">
                  The search box. A styled &lt;input&gt; with focus ring.
                </p>
                <code className="text-xs bg-muted px-1 py-0.5 rounded">src/components/ui/input.tsx</code>
              </div>

              <hr className="border-border" />

              {/* Button */}
              <div className="space-y-1">
                <div className="font-medium flex items-center gap-2">
                  <Badge className="text-xs">shadcn</Badge>
                  Button
                </div>
                <p className="text-muted-foreground text-xs">
                  Filter buttons use <code className="bg-muted px-1 rounded">variant</code> prop: &quot;default&quot; (filled) or &quot;outline&quot; (bordered).
                </p>
                <code className="text-xs bg-muted px-1 py-0.5 rounded">src/components/ui/button.tsx</code>
              </div>

              <hr className="border-border" />

              {/* Card */}
              <div className="space-y-1">
                <div className="font-medium flex items-center gap-2">
                  <Badge className="text-xs">shadcn</Badge>
                  Card
                </div>
                <p className="text-muted-foreground text-xs">
                  Each product is a Card with CardHeader, CardContent, CardFooter.
                </p>
                <code className="text-xs bg-muted px-1 py-0.5 rounded">src/components/ui/card.tsx</code>
              </div>

              <hr className="border-border" />

              {/* Badge */}
              <div className="space-y-1">
                <div className="font-medium flex items-center gap-2">
                  <Badge className="text-xs">shadcn</Badge>
                  Badge
                </div>
                <p className="text-muted-foreground text-xs">
                  Small labels showing categories. Variants: default, secondary, destructive, outline.
                </p>
                <code className="text-xs bg-muted px-1 py-0.5 rounded">src/components/ui/badge.tsx</code>
              </div>

              <hr className="border-border" />

              {/* InstantDB */}
              <div className="space-y-1">
                <div className="font-medium flex items-center gap-2">
                  <Badge variant="secondary" className="text-xs">Database</Badge>
                  InstantDB
                </div>
                <p className="text-muted-foreground text-xs">
                  Products are fetched with <code className="bg-muted px-1 rounded">db.useQuery()</code>. Data syncs in real-time!
                </p>
                <code className="text-xs bg-muted px-1 py-0.5 rounded">src/lib/db.ts</code>
              </div>

              <hr className="border-border" />

              <div className="pt-2 text-xs text-muted-foreground">
                <strong>Tip:</strong> Open the code files to see detailed comments explaining each part!
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
