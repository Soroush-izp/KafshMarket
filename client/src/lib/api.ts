import type { Product, Category, CartItem as CartItemType, Order } from '@shared/schema';

export async function fetchProducts(): Promise<Product[]> {
  const response = await fetch('/api/products');
  if (!response.ok) throw new Error('Failed to fetch products');
  return response.json();
}

export async function fetchProductById(id: number): Promise<Product> {
  const response = await fetch(`/api/products/${id}`);
  if (!response.ok) throw new Error('Failed to fetch product');
  return response.json();
}

export async function fetchCategories(): Promise<Category[]> {
  const response = await fetch('/api/categories');
  if (!response.ok) throw new Error('Failed to fetch categories');
  return response.json();
}

export async function fetchCart(): Promise<CartItemType[]> {
  const response = await fetch('/api/cart');
  if (!response.ok) throw new Error('Failed to fetch cart');
  return response.json();
}

export async function addToCart(item: {
  productId: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
}): Promise<CartItemType> {
  const response = await fetch('/api/cart/add', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(item),
  });
  if (!response.ok) throw new Error('Failed to add to cart');
  return response.json();
}

export async function updateCartItemQuantity(id: number, quantity: number): Promise<CartItemType> {
  const response = await fetch(`/api/cart/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ quantity }),
  });
  if (!response.ok) throw new Error('Failed to update cart item');
  return response.json();
}

export async function removeFromCart(id: number): Promise<void> {
  const response = await fetch(`/api/cart/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('Failed to remove from cart');
}

export async function createOrder(orderData: {
  customerName: string;
  phone: string;
  email?: string;
  address: string;
  postalCode: string;
  unit?: string;
  items: Array<{ productId: number; name: string; price: number; quantity: number }>;
  total: number;
}): Promise<Order> {
  const response = await fetch('/api/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(orderData),
  });
  if (!response.ok) throw new Error('Failed to create order');
  return response.json();
}
