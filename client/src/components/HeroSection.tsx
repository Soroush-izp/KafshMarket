import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import heroImage from '@assets/generated_images/Hero_banner_lifestyle_sneakers_16d8ba53.png';

export default function HeroSection() {
  return (
    <section className="relative h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden rounded-lg">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-l from-black/60 to-black/30" />
      </div>
      
      <div className="relative h-full max-w-7xl mx-auto px-4 flex items-center">
        <div className="max-w-2xl text-white text-right">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            جدیدترین کالکشن
            <br />
            کفش‌های ورزشی
          </h2>
          <p className="text-lg md:text-xl mb-8 text-white/90">
            با بهترین قیمت و کیفیت عالی
          </p>
          <Link href="/products" data-testid="link-shop-now">
            <Button
              size="lg"
              className="backdrop-blur-md bg-white/90 text-foreground hover:bg-white border border-white/20"
              data-testid="button-shop-now"
            >
              مشاهده محصولات
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
