import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import { Link } from 'wouter';

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  inStock: boolean;
  category: string;
}

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <Card className="hover-elevate overflow-hidden h-full flex flex-col">
      <Link href={`/product/${product.id}`} data-testid={`link-product-${product.id}`}>
        <div className="aspect-square overflow-hidden bg-muted cursor-pointer">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            data-testid={`img-product-${product.id}`}
          />
        </div>
      </Link>
      <CardContent className="p-4 flex-1">
        <Badge className="mb-2" variant="secondary" data-testid={`badge-category-${product.id}`}>
          {product.category}
        </Badge>
        <Link href={`/product/${product.id}`}>
          <h3 className="font-medium text-base mb-2 cursor-pointer hover:text-primary" data-testid={`text-name-${product.id}`}>
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-primary" data-testid={`text-price-${product.id}`}>
            {formatPrice(product.price)}
          </span>
          <Badge variant={product.inStock ? 'default' : 'destructive'} data-testid={`badge-stock-${product.id}`}>
            {product.inStock ? 'موجود' : 'ناموجود'}
          </Badge>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button
          className="w-full gap-2"
          disabled={!product.inStock}
          onClick={() => onAddToCart?.(product)}
          data-testid={`button-add-to-cart-${product.id}`}
        >
          <ShoppingCart className="h-4 w-4" />
          افزودن به سبد خرید
        </Button>
      </CardFooter>
    </Card>
  );
}
