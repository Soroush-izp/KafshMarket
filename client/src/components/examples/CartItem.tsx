import CartItem from '../CartItem';
import productImage from '@assets/generated_images/Black_leather_casual_sneakers_7bd70c85.png';

export default function CartItemExample() {
  const item = {
    id: 2,
    name: 'کفش چرم مشکی مردانه',
    price: 1850000,
    image: productImage,
    quantity: 2
  };

  return (
    <div className="max-w-2xl">
      <CartItem
        item={item}
        onUpdateQuantity={(id, qty) => console.log('Update quantity:', id, qty)}
        onRemove={(id) => console.log('Remove item:', id)}
      />
    </div>
  );
}
