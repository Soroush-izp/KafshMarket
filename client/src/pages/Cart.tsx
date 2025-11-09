import { useLocation } from 'wouter';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CartItem, { CartItemData } from '@/components/CartItem';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import { useQuery, useMutation } from '@tanstack/react-query';
import { fetchCart, updateCartItemQuantity, removeFromCart } from '@/lib/api';
import { queryClient } from '@/lib/queryClient';

import whiteBlueImg from '@assets/generated_images/White_blue_running_shoes_2e1255b0.png';
import blackLeatherImg from '@assets/generated_images/Black_leather_casual_sneakers_7bd70c85.png';
import redWhiteImg from '@assets/generated_images/Red_white_athletic_shoes_07fafa74.png';
import beigeCanvasImg from '@assets/generated_images/Beige_canvas_casual_shoes_96e159a1.png';
import graySuedeImg from '@assets/generated_images/Gray_suede_fashion_sneakers_3f51b106.png';
import navyBlueImg from '@assets/generated_images/Navy_blue_running_shoes_04aac18b.png';

const imageMap: Record<string, string> = {
  '/assets/product1.jpg': whiteBlueImg,
  '/assets/product2.jpg': blackLeatherImg,
  '/assets/product3.jpg': redWhiteImg,
  '/assets/product4.jpg': beigeCanvasImg,
  '/assets/product5.jpg': graySuedeImg,
  '/assets/product6.jpg': navyBlueImg,
};

export default function Cart() {
  const [, setLocation] = useLocation();

  const { data: cart = [], isLoading } = useQuery({
    queryKey: ['/api/cart'],
    queryFn: fetchCart,
  });

  const updateQuantityMutation = useMutation({
    mutationFn: ({ id, quantity }: { id: number; quantity: number }) =>
      updateCartItemQuantity(id, quantity),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/cart'] });
    },
  });

  const removeMutation = useMutation({
    mutationFn: removeFromCart,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/cart'] });
    },
  });

  const handleUpdateQuantity = (id: number, quantity: number) => {
    updateQuantityMutation.mutate({ id, quantity });
  };

  const handleRemove = (id: number) => {
    removeMutation.mutate(id);
  };

  const cartItems: CartItemData[] = cart.map(item => ({
    ...item,
    image: imageMap[item.image] || item.image,
  }));

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = 50000;
  const total = subtotal + shipping;
  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header cartItemCount={0} />
        <main className="flex-1">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="text-center py-12">در حال بارگذاری...</div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header cartItemCount={cartItemCount} />
      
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
