import { useState } from 'react';
import { useParams, useLocation } from 'wouter';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { ShoppingCart, Minus, Plus, ArrowRight } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchProductById, fetchCart, addToCart } from '@/lib/api';

import whiteBlueImg from '@assets/generated_images/White_blue_running_shoes_2e1255b0.png';
import blackLeatherImg from '@assets/generated_images/Black_leather_casual_sneakers_7bd70c85.png';
import redWhiteImg from '@assets/generated_images/Red_white_athletic_shoes_07fafa74.png';
import beigeCanvasImg from '@assets/generated_images/Beige_canvas_casual_shoes_96e159a1.png';
import graySuedeImg from '@assets/generated_images/Gray_suede_fashion_sneakers_3f51b106.png';
import navyBlueImg from '@assets/generated_images/Navy_blue_running_shoes_04aac18b.png';

const imageMap: Record<string, string> = {
  '/assets/product1.jpg': whiteBlueImg,
  '/assets/product1-2.jpg': blackLeatherImg,
  '/assets/product2.jpg': blackLeatherImg,
  '/assets/product3.jpg': redWhiteImg,
  '/assets/product4.jpg': beigeCanvasImg,
  '/assets/product5.jpg': graySuedeImg,
  '/assets/product6.jpg': navyBlueImg,
};

export default function ProductDetail() {
  const { id } = useParams();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('۴۲');
  const [selectedImage, setSelectedImage] = useState(0);

  const { data: product, isLoading } = useQuery({
    queryKey: ['/api/products', id],
    queryFn: () => fetchProductById(parseInt(id!)),
    enabled: !!id,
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
  });

  const handleAddToCart = () => {
    if (!product) return;
    addToCartMutation.mutate({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity,
    });
    toast({
      title: 'به سبد خرید اضافه شد',
      description: `${quantity} عدد ${product.name}`,
    });
  };

  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header cartItemCount={cartItemCount} />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center py-12">در حال بارگذاری...</div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header cartItemCount={cartItemCount} />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center py-12">محصول یافت نشد</div>
        </main>
        <Footer />
      </div>
    );
  }

  const productImages = product.images.map(img => imageMap[img] || img);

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
            بازگشت
          </Button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <div className="aspect-square rounded-lg overflow-hidden bg-muted mb-4">
                <img
                  src={productImages[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  data-testid="img-product-main"
                />
              </div>
              <div className="grid grid-cols-4 gap-4">
                {productImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`aspect-square rounded-lg overflow-hidden border-2 transition-colors ${
                      selectedImage === idx ? 'border-primary' : 'border-transparent'
                    }`}
                    data-testid={`button-thumbnail-${idx}`}
                  >
                    <img
                      src={img}
                      alt={`تصویر ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <Badge className="mb-2" data-testid="badge-category">
                {product.category}
              </Badge>
              <h1 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-product-name">
                {product.name}
              </h1>
              <div className="flex items-center gap-4 mb-6">
                <span className="text-4xl font-bold text-primary" data-testid="text-product-price">
                  {formatPrice(product.price)}
                </span>
                <Badge variant={product.inStock ? 'default' : 'destructive'} data-testid="badge-stock">
                  {product.inStock ? 'موجود' : 'ناموجود'}
                </Badge>
              </div>

              <Card className="p-6 mb-6">
                <div className="mb-6">
                  <h3 className="font-medium mb-3">سایز:</h3>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map(size => (
                      <Button
                        key={size}
                        variant={selectedSize === size ? 'default' : 'outline'}
                        className="w-12 h-12"
                        onClick={() => setSelectedSize(size)}
                        data-testid={`button-size-${size}`}
                      >
                        {size}
                      </Button>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="font-medium mb-3">تعداد:</h3>
                  <div className="flex items-center gap-2">
                    <Button
                      size="icon"
                      variant="outline"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      data-testid="button-decrease-quantity"
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="w-16 text-center font-medium text-xl" data-testid="text-quantity">
                      {quantity}
                    </span>
                    <Button
                      size="icon"
                      variant="outline"
                      onClick={() => setQuantity(quantity + 1)}
                      data-testid="button-increase-quantity"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <Button
                  size="lg"
                  className="w-full gap-2"
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  data-testid="button-add-to-cart"
                >
                  <ShoppingCart className="h-5 w-5" />
                  افزودن به سبد خرید
                </Button>
              </Card>

              <div>
                <h3 className="text-xl font-bold mb-3">توضیحات محصول</h3>
                <p className="text-muted-foreground leading-relaxed mb-6" data-testid="text-description">
                  {product.description}
                </p>

                <h3 className="text-xl font-bold mb-3">ویژگی‌ها</h3>
                <ul className="space-y-2">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-muted-foreground" data-testid={`text-feature-${idx}`}>
                      <span className="text-primary mt-1">•</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
