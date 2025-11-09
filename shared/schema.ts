import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const products = {
  id: 0,
  name: "",
  description: "",
  price: 0,
  image: "",
  images: [] as string[],
  category: "",
  inStock: true,
  sizes: [] as string[],
  features: [] as string[],
};

export const categories = {
  id: 0,
  name: "",
  slug: "",
  image: "",
  productCount: 0,
};

export const cartItems = {
  id: 0,
  productId: 0,
  name: "",
  price: 0,
  image: "",
  quantity: 0,
};

export const orders = {
  id: 0,
  customerName: "",
  phone: "",
  email: "" as string | undefined,
  address: "",
  postalCode: "",
  unit: "" as string | undefined,
  items: [] as Array<{ productId: number; name: string; price: number; quantity: number }>,
  total: 0,
  status: "",
  trackingCode: "",
  createdAt: "",
};

export type Product = typeof products;
export type Category = typeof categories;
export type CartItem = typeof cartItems;
export type Order = typeof orders;

export const insertProductSchema = z.object({
  name: z.string(),
  description: z.string(),
  price: z.number(),
  image: z.string(),
  images: z.array(z.string()),
  category: z.string(),
  inStock: z.boolean(),
  sizes: z.array(z.string()),
  features: z.array(z.string()),
});

export const insertCategorySchema = z.object({
  name: z.string(),
  slug: z.string(),
  image: z.string(),
  productCount: z.number(),
});

export const insertCartItemSchema = z.object({
  productId: z.number(),
  name: z.string(),
  price: z.number(),
  image: z.string(),
  quantity: z.number(),
});

export const insertOrderSchema = z.object({
  customerName: z.string(),
  phone: z.string(),
  email: z.string().optional(),
  address: z.string(),
  postalCode: z.string(),
  unit: z.string().optional(),
  items: z.array(z.object({
    productId: z.number(),
    name: z.string(),
    price: z.number(),
    quantity: z.number(),
  })),
  total: z.number(),
});

export type InsertProduct = z.infer<typeof insertProductSchema>;
export type InsertCategory = z.infer<typeof insertCategorySchema>;
export type InsertCartItem = z.infer<typeof insertCartItemSchema>;
export type InsertOrder = z.infer<typeof insertOrderSchema>;
