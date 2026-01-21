// ============================================================================
// 📚 LEARNING NOTE: InstantDB Setup
//
// InstantDB is a real-time database (like Firebase) that syncs data instantly
// across all connected clients. No need for REST APIs or manual fetching!
//
// Key concepts:
// 1. Schema - Defines what data you can store (like database tables)
// 2. init() - Connects to your InstantDB app
// 3. db.useQuery() - React hook that fetches + subscribes to data
// 4. db.transact() - Creates, updates, or deletes data
// ============================================================================

import { init, i } from "@instantdb/react";

// ============================================================================
// 📚 LEARNING NOTE: Schema Definition
//
// The schema tells InstantDB what "entities" (like database tables) exist
// and what fields each entity has. This provides:
// - TypeScript autocomplete when querying
// - Type safety for your data
// - Documentation of your data structure
//
// i.string(), i.number(), i.boolean() define the field types
// ============================================================================
const schema = i.schema({
  entities: {
    // Products table - items in our shop
    products: i.entity({
      name: i.string(),        // Product name
      description: i.string(), // Product description
      price: i.number(),       // Price in dollars
      imageUrl: i.string(),    // URL to product image
      category: i.string(),    // Category for filtering
      inStock: i.boolean(),    // Is it available?
      createdAt: i.number(),   // Timestamp when created
    }),

    // Orders table - customer purchases
    orders: i.entity({
      customerName: i.string(),
      customerEmail: i.string(),
      totalAmount: i.number(),
      status: i.string(),      // "pending", "processing", "shipped", "delivered"
      createdAt: i.number(),
    }),

    // Order items - links orders to products
    orderItems: i.entity({
      quantity: i.number(),
      price: i.number(),       // Price at time of purchase
    }),
  },
});

// TypeScript type derived from our schema
type Schema = typeof schema;

// ============================================================================
// 📚 LEARNING NOTE: Initialize InstantDB
//
// init<Schema>() creates a "db" object with typed methods:
//
// READING DATA (in components):
//   const { data, isLoading, error } = db.useQuery({ products: {} })
//   // data.products is now typed as Product[]!
//
// WRITING DATA:
//   // Create a new product
//   db.transact([
//     db.tx.products[id()].update({ name: "New Product", price: 99 })
//   ])
//
//   // Delete a product
//   db.transact([
//     db.tx.products["some-id"].delete()
//   ])
//
// The appId connects to YOUR specific InstantDB database.
// Get your own at: https://instantdb.com
// ============================================================================
export const db = init<Schema>({
  appId: "e0efc3a5-52c8-43b1-806d-591661fcae9a",
});

// ============================================================================
// 📚 USAGE EXAMPLES:
//
// In a component:
//
//   import { db } from "@/lib/db";
//   import { id } from "@instantdb/react";
//
//   function MyComponent() {
//     // Fetch all products
//     const { data } = db.useQuery({ products: {} });
//
//     // Add a product
//     const addProduct = () => {
//       db.transact([
//         db.tx.products[id()].update({
//           name: "Cool Gadget",
//           price: 49.99,
//           category: "Electronics",
//           inStock: true,
//           createdAt: Date.now(),
//         })
//       ]);
//     };
//
//     // Delete a product
//     const deleteProduct = (productId: string) => {
//       db.transact([
//         db.tx.products[productId].delete()
//       ]);
//     };
//   }
// ============================================================================
