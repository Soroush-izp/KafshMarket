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

export default function Checkout() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  //todo: remove mock functionality
  const total = 5280000;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      setIsCompleted(true);
      toast({
        title: 'سفارش شما با موفقیت ثبت شد',
        description: 'کد پیگیری: ۱۲۳۴۵۶۷۸',
      });
    }, 2000);
  };

  if (isCompleted) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        
        <main className="flex-1 flex items-center justify-center">
          <div className="max-w-md mx-auto px-4 text-center">
            <CheckCircle className="h-24 w-24 text-green-500 mx-auto mb-6" />
            <h1 className="text-3xl font-bold mb-4">سفارش شما ثبت شد!</h1>
            <p className="text-muted-foreground mb-2">
              کد پیگیری: <strong className="text-foreground">۱۲۳۴۵۶۷۸</strong>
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
                        required
                        placeholder="نام و نام خانوادگی خود را وارد کنید"
                        data-testid="input-name"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">شماره تماس *</Label>
                      <Input
                        id="phone"
                        required
                        placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                        data-testid="input-phone"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">ایمیل (اختیاری)</Label>
                      <Input
                        id="email"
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
                          required
                          placeholder="۱۲۳۴۵۶۷۸۹۰"
                          data-testid="input-postal"
                        />
                      </div>
                      <div>
                        <Label htmlFor="unit">واحد</Label>
                        <Input
                          id="unit"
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
                      <span>۴ عدد</span>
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
                    disabled={isProcessing}
                    data-testid="button-submit-order"
                  >
                    {isProcessing ? 'در حال پردازش...' : 'پرداخت نهایی'}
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
