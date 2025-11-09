import {
  type Product,
  type Category,
  type CartItem,
  type Order,
  type InsertProduct,
  type InsertCategory,
  type InsertCartItem,
  type InsertOrder,
} from "@shared/schema";

export interface IStorage {
  // Products
  getAllProducts(): Promise<Product[]>;
  getProductById(id: number): Promise<Product | undefined>;
  getProductsByCategory(category: string): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;

  // Categories
  getAllCategories(): Promise<Category[]>;
  getCategoryBySlug(slug: string): Promise<Category | undefined>;

  // Cart
  getCart(): Promise<CartItem[]>;
  addToCart(item: InsertCartItem): Promise<CartItem>;
  updateCartItemQuantity(id: number, quantity: number): Promise<CartItem | undefined>;
  removeFromCart(id: number): Promise<boolean>;
  clearCart(): Promise<void>;

  // Orders
  createOrder(order: InsertOrder): Promise<Order>;
  getOrderByTrackingCode(trackingCode: string): Promise<Order | undefined>;
}

export class MemStorage implements IStorage {
  private products: Map<number, Product>;
  private categories: Map<number, Category>;
  private cart: Map<number, CartItem>;
  private orders: Map<number, Order>;
  private productIdCounter: number;
  private cartIdCounter: number;
  private orderIdCounter: number;

  constructor() {
    this.products = new Map();
    this.categories = new Map();
    this.cart = new Map();
    this.orders = new Map();
    this.productIdCounter = 1;
    this.cartIdCounter = 1;
    this.orderIdCounter = 1;

    this.initializeData();
  }

  private initializeData() {
    // Initialize categories
    const sportCategory: Category = {
      id: 1,
      name: 'کفش‌های ورزشی',
      slug: 'sport',
      image: '/assets/sport-category.jpg',
      productCount: 48,
    };
    const casualCategory: Category = {
      id: 2,
      name: 'کفش‌های راحتی',
      slug: 'casual',
      image: '/assets/casual-category.jpg',
      productCount: 36,
    };
    this.categories.set(1, sportCategory);
    this.categories.set(2, casualCategory);

    // Initialize products with sample data
    const sampleProducts: InsertProduct[] = [
      {
        name: 'کتانی اسپرت مردانه آبی سفید',
        description: 'کتانی اسپرت با کیفیت بالا و طراحی مدرن، مناسب برای فعالیت‌های ورزشی و روزمره.',
        price: 1250000,
        image: '/assets/product1.jpg',
        images: ['/assets/product1.jpg', '/assets/product1-2.jpg'],
        category: 'ورزشی',
        inStock: true,
        sizes: ['۳۹', '۴۰', '۴۱', '۴۲', '۴۳', '۴۴'],
        features: [
          'جنس رویه: مش و چرم مصنوعی',
          'نوع زیره: EVA با قابلیت جذب شوک',
          'قابل شستشو',
          'وزن سبک',
          'مناسب برای دویدن و پیاده‌روی'
        ]
      },
      {
        name: 'کفش چرم مشکی کلاسیک',
        description: 'کفش چرم طبیعی با دوام بالا، مناسب برای استفاده روزمره و مراسم.',
        price: 1850000,
        image: '/assets/product2.jpg',
        images: ['/assets/product2.jpg'],
        category: 'رسمی',
        inStock: true,
        sizes: ['۴۰', '۴۱', '۴۲', '۴۳', '۴۴'],
        features: [
          'جنس: چرم طبیعی',
          'زیره PU',
          'راحتی بالا',
          'طراحی کلاسیک'
        ]
      },
      {
        name: 'کفش ورزشی قرمز و سفید',
        description: 'کفش ورزشی سبک و راحت با طراحی جذاب.',
        price: 980000,
        image: '/assets/product3.jpg',
        images: ['/assets/product3.jpg'],
        category: 'ورزشی',
        inStock: true,
        sizes: ['۳۹', '۴۰', '۴۱', '۴۲', '۴۳'],
        features: [
          'وزن سبک',
          'تهویه مناسب',
          'زیره فوم'
        ]
      },
      {
        name: 'کتانی کتان بژ راحتی',
        description: 'کتانی کتان سبک و راحت برای استفاده روزانه.',
        price: 750000,
        image: '/assets/product4.jpg',
        images: ['/assets/product4.jpg'],
        category: 'راحتی',
        inStock: false,
        sizes: ['۴۰', '۴۱', '۴۲', '۴۳'],
        features: [
          'جنس کتان',
          'تنفس پذیر',
          'سبک وزن'
        ]
      },
      {
        name: 'کفش اسپرت خاکستری جیر',
        description: 'کفش اسپرت با جنس جیر مرغوب و طراحی مدرن.',
        price: 1450000,
        image: '/assets/product5.jpg',
        images: ['/assets/product5.jpg'],
        category: 'اسپرت',
        inStock: true,
        sizes: ['۴۰', '۴۱', '۴۲', '۴۳', '۴۴'],
        features: [
          'جنس جیر',
          'کیفیت بالا',
          'طراحی شیک'
        ]
      },
      {
        name: 'کفش دویدن سرمه‌ای',
        description: 'کفش دویدن حرفه‌ای با تکنولوژی جذب ضربه.',
        price: 1350000,
        image: '/assets/product6.jpg',
        images: ['/assets/product6.jpg'],
        category: 'ورزشی',
        inStock: true,
        sizes: ['۳۹', '۴۰', '۴۱', '۴۲', '۴۳', '۴۴'],
        features: [
          'مخصوص دویدن',
          'جذب ضربه عالی',
          'تهویه مناسب'
        ]
      }
    ];

    sampleProducts.forEach(product => {
      this.createProduct(product);
    });
  }

  // Products
  async getAllProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProductById(id: number): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    return Array.from(this.products.values()).filter(
      p => p.category === category
    );
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = this.productIdCounter++;
    const product: Product = { ...insertProduct, id };
    this.products.set(id, product);
    return product;
  }

  // Categories
  async getAllCategories(): Promise<Category[]> {
    return Array.from(this.categories.values());
  }

  async getCategoryBySlug(slug: string): Promise<Category | undefined> {
    return Array.from(this.categories.values()).find(c => c.slug === slug);
  }

  // Cart
  async getCart(): Promise<CartItem[]> {
    return Array.from(this.cart.values());
  }

  async addToCart(insertItem: InsertCartItem): Promise<CartItem> {
    // Check if item already exists in cart
    const existing = Array.from(this.cart.values()).find(
      item => item.productId === insertItem.productId
    );

    if (existing) {
      existing.quantity += insertItem.quantity;
      this.cart.set(existing.id, existing);
      return existing;
    }

    const id = this.cartIdCounter++;
    const item: CartItem = { ...insertItem, id };
    this.cart.set(id, item);
    return item;
  }

  async updateCartItemQuantity(id: number, quantity: number): Promise<CartItem | undefined> {
    const item = this.cart.get(id);
    if (item) {
      item.quantity = quantity;
      this.cart.set(id, item);
      return item;
    }
    return undefined;
  }

  async removeFromCart(id: number): Promise<boolean> {
    return this.cart.delete(id);
  }

  async clearCart(): Promise<void> {
    this.cart.clear();
  }

  // Orders
  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const id = this.orderIdCounter++;
    const trackingCode = Math.random().toString(36).substring(2, 10).toUpperCase();
    const order: Order = {
      id,
      customerName: insertOrder.customerName,
      phone: insertOrder.phone,
      email: insertOrder.email,
      address: insertOrder.address,
      postalCode: insertOrder.postalCode,
      unit: insertOrder.unit,
      items: insertOrder.items,
      total: insertOrder.total,
      trackingCode,
      status: 'در حال پردازش',
      createdAt: new Date().toISOString(),
    };
    this.orders.set(id, order);
    
    // Clear cart after order
    this.clearCart();
    
    return order;
  }

  async getOrderByTrackingCode(trackingCode: string): Promise<Order | undefined> {
    return Array.from(this.orders.values()).find(o => o.trackingCode === trackingCode);
  }
}

export const storage = new MemStorage();
