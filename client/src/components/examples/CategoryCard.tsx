import CategoryCard from '../CategoryCard';
import categoryImage from '@assets/generated_images/Sport_shoes_category_banner_2dc158c6.png';

export default function CategoryCardExample() {
  return (
    <div className="max-w-md">
      <CategoryCard
        name="کفش‌های ورزشی"
        image={categoryImage}
        productCount={48}
        slug="sport"
      />
    </div>
  );
}
