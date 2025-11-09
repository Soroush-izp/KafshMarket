import { useState } from 'react';
import { useLocation } from 'wouter';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CartItem, { CartItemData } from '@/components/CartItem';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import { formatPrice } from '@/lib/utils';

import whiteBlueImg from '@assets/generated_images/White_blue_running_shoes_2e1255b0.png';
import blackLeatherImg from '@assets/generated_images/Black_leather_casual_sneakers_7bd70c85.png';
import redWhiteImg from '@assets/generated_images/Red_white_athletic_shoes_07fafa74.png';

//todo: remove mock functionality
const INITIAL_CART: CartItemData[] = [
  { id: 1, name: 'کتانی اسپرت مردانه آبی سفید', price: 1250000, image: whiteBlueImg, quantity: 2 },
  { id: 2, name: 'کفش چرم مشکی کلاسیک', price: 1850000, image: blackLeatherImg, quantity: 1 },
  { id: 3, name: 'کفش ورزشی قرمز و سفید', price: 980000, image: redWhiteImg, quantity: 1 },
];

export default function Cart() {
  const [, setLocation] = useLocation();
  const [cartItems, setCartItems] = useState<CartItemData[]>(INITIAL_CART);

  const handleUpdateQuantity = (id: number, quantity: number) => {
    setCartItems(items =>
      items.map(item => item.id === id ? { ...item, quantity } : item)
    );
  };

  const handleRemove = (id: number) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = 50000;
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)} />
      
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <Button
            variant="ghost"
            className="mb-6 gap-2"
            onClick={() => setLocation('/')}
            data-testid="button-back"
          >
            <ArrowRight className="h-4 w-4" />
            بازگشت به خرید
          </Button>

          <h1 className="text-3xl md:text-4xl font-bold mb-8">سبد خرید</h1>

          {cartItems.length === 0 ? (
            <Card className="p-12 text-center">
              <ShoppingBag className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
              <h2 className="text-xl font-medium mb-2">سبد خرید شما خالی است</h2>
              <p className="text-muted-foreground mb-6">هنوز محصولی به سبد خرید اضافه نکرده‌اید.</p>
              <Button onClick={() => setLocation('/')} data-testid="button-shop-now">
                شروع خرید
              </Button>
            </Card>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-4">
                {cartItems.map(item => (
                  <CartItem
                    key={item.id}
                    item={item}
                    onUpdateQuantity={handleUpdateQuantity}
                    onRemove={handleRemove}
                  />
                ))}
              </div>

              <div>
                <Card className="p-6 sticky top-20">
                  <h2 className="text-xl font-bold mb-6">خلاصه سفارش</h2>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between text-muted-foreground">
                      <span>جمع کل:</span>
                      <span data-testid="text-subtotal">{formatPrice(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>هزینه ارسال:</span>
                      <span data-testid="text-shipping">{formatPrice(shipping)}</span>
                    </div>
                    <div className="pt-3 border-t">
                      <div className="flex justify-between text-lg font-bold">
                        <span>مبلغ قابل پرداخت:</span>
                        <span className="text-primary" data-testid="text-total">{formatPrice(total)}</span>
                      </div>
                    </div>
                  </div>

                  <Button
                    size="lg"
                    className="w-full"
                    onClick={() => setLocation('/checkout')}
                    data-testid="button-checkout"
                  >
                    تسویه حساب
                  </Button>
                </Card>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
