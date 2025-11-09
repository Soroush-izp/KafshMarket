import ProductCard from '../ProductCard';
import productImage from '@assets/generated_images/White_blue_running_shoes_2e1255b0.png';

export default function ProductCardExample() {
  const product = {
    id: 1,
    name: 'کتانی اسپرت مردانه',
    price: 1250000,
    image: productImage,
    inStock: true,
    category: 'ورزشی'
  };

  return (
    <div className="max-w-sm">
      <ProductCard product={product} onAddToCart={(p) => console.log('Added to cart:', p.name)} />
    </div>
  );
}
