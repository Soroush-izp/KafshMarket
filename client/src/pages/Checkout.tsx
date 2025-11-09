import { useState } from 'react';
import { useLocation } from 'wouter';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { useQuery, useMutation } from '@tanstack/react-query';
import { fetchCart, createOrder } from '@/lib/api';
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

export default function Checkout() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [trackingCode, setTrackingCode] = useState<string>('');

  const { data: cart = [], isLoading } = useQuery({
    queryKey: ['/api/cart'],
    queryFn: fetchCart,
  });

  const createOrderMutation = useMutation({
    mutationFn: createOrder,
    onSuccess: (order) => {
      setTrackingCode(order.trackingCode);
      queryClient.invalidateQueries({ queryKey: ['/api/cart'] });
      toast({
        title: 'سفارش شما با موفقیت ثبت شد',
        description: `کد پیگیری: ${order.trackingCode}`,
      });
    },
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const orderData = {
      customerName: formData.get('name') as string,
      phone: formData.get('phone') as string,
      email: formData.get('email') as string || undefined,
      address: formData.get('address') as string,
      postalCode: formData.get('postal') as string,
      unit: formData.get('unit') as string || undefined,
      items: cart.map(item => ({
        productId: item.productId,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      })),
      total,
    };

    createOrderMutation.mutate(orderData);
  };

  const cartItems = cart.map(item => ({
    ...item,
    image: imageMap[item.image] || item.image,
  }));

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = 50000;
  const total = subtotal + shipping;
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  if (trackingCode) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        
        <main className="flex-1 flex items-center justify-center">
          <div className="max-w-md mx-auto px-4 text-center">
            <CheckCircle className="h-24 w-24 text-green-500 mx-auto mb-6" />
            <h1 className="text-3xl font-bold mb-4">سفارش شما ثبت شد!</h1>
            <p className="text-muted-foreground mb-2">
              کد پیگیری: <strong className="text-foreground">{trackingCode}</strong>
            </p>
            <p className="text-muted-foreground mb-8">
              سفارش شما با موفقیت ثبت شد و به زودی برای شما ارسال خواهد شد.
            </p>
            <Button onClick={() => setLocation('/')} data-testid="button-continue-shopping">
              بازگشت به صفحه اصلی
            </Button>
          </div>
        </main>

        <Footer />
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1">
          <div className="max-w-4xl mx-auto px-4 py-6">
            <div className="text-center py-12">در حال بارگذاری...</div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <Button
            variant="ghost"
            className="mb-6 gap-2"
            onClick={() => setLocation('/cart')}
            data-testid="button-back"
          >
            <ArrowRight className="h-4 w-4" />
            بازگشت به سبد خرید
          </Button>

          <h1 className="text-3xl md:text-4xl font-bold mb-8">تسویه حساب</h1>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <Card className="p-6">
                  <h2 className="text-xl font-bold mb-4">اطلاعات تماس</h2>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="name">نام و نام خانوادگی *</Label>
                      <Input
                        id="name"
                        name="name"
                        required
                        placeholder="نام و نام خانوادگی خود را وارد کنید"
                        data-testid="input-name"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">شماره تماس *</Label>
                      <Input
                        id="phone"
                        name="phone"
                        required
                        placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                        data-testid="input-phone"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">ایمیل (اختیاری)</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="email@example.com"
                        data-testid="input-email"
                      />
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <h2 className="text-xl font-bold mb-4">آدرس تحویل</h2>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="address">آدرس کامل *</Label>
                      <Input
                        id="address"
                        name="address"
                        required
                        placeholder="استان، شهر، خیابان، کوچه، پلاک"
                        data-testid="input-address"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="postal">کد پستی *</Label>
                        <Input
                          id="postal"
                          name="postal"
                          required
                          placeholder="۱۲۳۴۵۶۷۸۹۰"
                          data-testid="input-postal"
                        />
                      </div>
                      <div>
                        <Label htmlFor="unit">واحد</Label>
                        <Input
                          id="unit"
                          name="unit"
                          placeholder="شماره واحد"
                          data-testid="input-unit"
                        />
                      </div>
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <h2 className="text-xl font-bold mb-4">روش پرداخت</h2>
                  <p className="text-muted-foreground text-sm">
                    پرداخت اینترنتی (شبیه‌سازی شده)
                  </p>
                </Card>
              </div>

              <div>
                <Card className="p-6 sticky top-20">
                  <h2 className="text-xl font-bold mb-6">خلاصه سفارش</h2>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between text-muted-foreground">
                      <span>تعداد اقلام:</span>
                      <span>{itemCount} عدد</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>جمع کل:</span>
                      <span>{formatPrice(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>هزینه ارسال:</span>
                      <span>{formatPrice(shipping)}</span>
                    </div>
                    <div className="pt-3 border-t">
                      <div className="flex justify-between text-lg font-bold">
                        <span>مبلغ قابل پرداخت:</span>
                        <span className="text-primary" data-testid="text-total">{formatPrice(total)}</span>
                      </div>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full"
                    disabled={createOrderMutation.isPending || cartItems.length === 0}
                    data-testid="button-submit-order"
                  >
                    {createOrderMutation.isPending ? 'در حال پردازش...' : 'پرداخت نهایی'}
                  </Button>
                </Card>
              </div>
            </div>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
}
