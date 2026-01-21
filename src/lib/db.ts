import { init, i } from "@instantdb/react";

// InstantDB schema for our shop
const schema = i.schema({
  entities: {
    products: i.entity({
      name: i.string(),
      description: i.string(),
      price: i.number(),
      imageUrl: i.string(),
      category: i.string(),
      inStock: i.boolean(),
      createdAt: i.number(),
    }),
    orders: i.entity({
      customerName: i.string(),
      customerEmail: i.string(),
      totalAmount: i.number(),
      status: i.string(),
      createdAt: i.number(),
    }),
    orderItems: i.entity({
      quantity: i.number(),
      price: i.number(),
    }),
  },
});

type Schema = typeof schema;

// Initialize InstantDB with your app ID
export const db = init<Schema>({
  appId: "e0efc3a5-52c8-43b1-806d-591661fcae9a",
});
