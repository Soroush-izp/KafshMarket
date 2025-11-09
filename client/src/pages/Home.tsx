import { useState } from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ProductCard, { Product } from '@/components/ProductCard';
import CategoryCard from '@/components/CategoryCard';
import Footer from '@/components/Footer';
import { useToast } from '@/hooks/use-toast';

import whiteBlueImg from '@assets/generated_images/White_blue_running_shoes_2e1255b0.png';
import blackLeatherImg from '@assets/generated_images/Black_leather_casual_sneakers_7bd70c85.png';
import redWhiteImg from '@assets/generated_images/Red_white_athletic_shoes_07fafa74.png';
import beigeCanvasImg from '@assets/generated_images/Beige_canvas_casual_shoes_96e159a1.png';
import graySuedeImg from '@assets/generated_images/Gray_suede_fashion_sneakers_3f51b106.png';
import navyBlueImg from '@assets/generated_images/Navy_blue_running_shoes_04aac18b.png';
import sportCatImg from '@assets/generated_images/Sport_shoes_category_banner_2dc158c6.png';
import casualCatImg from '@assets/generated_images/Casual_shoes_category_banner_a7e4c6a1.png';

//todo: remove mock functionality
const MOCK_PRODUCTS: Product[] = [
  { id: 1, name: 'کتانی اسپرت مردانه آبی سفید', price: 1250000, image: whiteBlueImg, inStock: true, category: 'ورزشی' },
  { id: 2, name: 'کفش چرم مشکی کلاسیک', price: 1850000, image: blackLeatherImg, inStock: true, category: 'رسمی' },
  { id: 3, name: 'کفش ورزشی قرمز و سفید', price: 980000, image: redWhiteImg, inStock: true, category: 'ورزشی' },
  { id: 4, name: 'کتانی کتان بژ راحتی', price: 750000, image: beigeCanvasImg, inStock: false, category: 'راحتی' },
  { id: 5, name: 'کفش اسپرت خاکستری جیر', price: 1450000, image: graySuedeImg, inStock: true, category: 'اسپرت' },
  { id: 6, name: 'کفش دویدن سرمه‌ای', price: 1350000, image: navyBlueImg, inStock: true, category: 'ورزشی' },
];

export default function Home() {
  const { toast } = useToast();
  const [cartCount, setCartCount] = useState(0);

  const handleAddToCart = (product: Product) => {
    //todo: remove mock functionality
    setCartCount(prev => prev + 1);
    toast({
      title: 'به سبد خرید اضافه شد',
      description: product.name,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header cartItemCount={cartCount} />
      
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <HeroSection />

          <section className="mt-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">دسته‌بندی‌ها</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <CategoryCard
                name="کفش‌های ورزشی"
                image={sportCatImg}
                productCount={48}
                slug="sport"
              />
              <CategoryCard
                name="کفش‌های راحتی"
                image={casualCatImg}
                productCount={36}
                slug="casual"
              />
            </div>
          </section>

          <section className="mt-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl md:text-3xl font-bold">محصولات پیشنهادی</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {MOCK_PRODUCTS.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
