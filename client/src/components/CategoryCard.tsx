import { Card } from '@/components/ui/card';
import { Link } from 'wouter';

interface CategoryCardProps {
  name: string;
  image: string;
  productCount: number;
  slug: string;
}

export default function CategoryCard({ name, image, productCount, slug }: CategoryCardProps) {
  return (
    <Link href={`/category/${slug}`} data-testid={`link-category-${slug}`}>
      <Card className="hover-elevate overflow-hidden cursor-pointer h-full">
        <div className="relative h-48 md:h-64 overflow-hidden bg-muted">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            data-testid={`img-category-${slug}`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-0 right-0 left-0 p-6 text-white">
            <h3 className="text-2xl font-bold mb-1" data-testid={`text-category-name-${slug}`}>
              {name}
            </h3>
            <p className="text-sm text-white/90" data-testid={`text-product-count-${slug}`}>
              {productCount} محصول
            </p>
          </div>
        </div>
      </Card>
    </Link>
  );
}
