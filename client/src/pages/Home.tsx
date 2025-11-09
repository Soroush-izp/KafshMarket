import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ProductCard, { Product } from '@/components/ProductCard';
import CategoryCard from '@/components/CategoryCard';
import Footer from '@/components/Footer';
import { useToast } from '@/hooks/use-toast';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchProducts, fetchCategories, fetchCart, addToCart } from '@/lib/api';

import whiteBlueImg from '@assets/generated_images/White_blue_running_shoes_2e1255b0.png';
import blackLeatherImg from '@assets/generated_images/Black_leather_casual_sneakers_7bd70c85.png';
import redWhiteImg from '@assets/generated_images/Red_white_athletic_shoes_07fafa74.png';
import beigeCanvasImg from '@assets/generated_images/Beige_canvas_casual_shoes_96e159a1.png';
import graySuedeImg from '@assets/generated_images/Gray_suede_fashion_sneakers_3f51b106.png';
import navyBlueImg from '@assets/generated_images/Navy_blue_running_shoes_04aac18b.png';
import sportCatImg from '@assets/generated_images/Sport_shoes_category_banner_2dc158c6.png';
import casualCatImg from '@assets/generated_images/Casual_shoes_category_banner_a7e4c6a1.png';

// Image mapping for products
const imageMap: Record<string, string> = {
  '/assets/product1.jpg': whiteBlueImg,
  '/assets/product2.jpg': blackLeatherImg,
  '/assets/product3.jpg': redWhiteImg,
  '/assets/product4.jpg': beigeCanvasImg,
  '/assets/product5.jpg': graySuedeImg,
  '/assets/product6.jpg': navyBlueImg,
  '/assets/sport-category.jpg': sportCatImg,
  '/assets/casual-category.jpg': casualCatImg,
};

export default function Home() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: products = [], isLoading: productsLoading } = useQuery({
    queryKey: ['/api/products'],
    queryFn: fetchProducts,
  });

  const { data: categories = [], isLoading: categoriesLoading } = useQuery({
    queryKey: ['/api/categories'],
    queryFn: fetchCategories,
  });

  const { data: cart = [] } = useQuery({
    queryKey: ['/api/cart'],
    queryFn: fetchCart,
  });

  const addToCartMutation = useMutation({
    mutationFn: addToCart,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/cart'] });
    },
    onError: () => {
      toast({
        title: 'خطا',
        description: 'افزودن به سبد خرید با مشکل مواجه شد',
        variant: 'destructive',
      });
    },
  });

  const handleAddToCart = (product: Product) => {
    addToCartMutation.mutate({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
    });
    toast({
      title: 'به سبد خرید اضافه شد',
      description: product.name,
    });
  };

  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header cartItemCount={cartItemCount} />
      
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <HeroSection />

          <section className="mt-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">دسته‌بندی‌ها</h2>
            {categoriesLoading ? (
              <div className="text-center py-8">در حال بارگذاری...</div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {categories.map(category => (
                  <CategoryCard
                    key={category.id}
                    name={category.name}
                    image={imageMap[category.image] || category.image}
                    productCount={category.productCount}
                    slug={category.slug}
                  />
                ))}
              </div>
            )}
          </section>

          <section className="mt-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl md:text-3xl font-bold">محصولات پیشنهادی</h2>
            </div>
            {productsLoading ? (
              <div className="text-center py-8">در حال بارگذاری...</div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {products.map(product => (
                  <ProductCard
                    key={product.id}
                    product={{
                      ...product,
                      image: imageMap[product.image] || product.image
                    }}
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
