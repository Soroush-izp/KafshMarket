import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { formatPrice } from '@/lib/utils';

export interface CartItemData {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

interface CartItemProps {
  item: CartItemData;
  onUpdateQuantity?: (id: number, quantity: number) => void;
  onRemove?: (id: number) => void;
}

export default function CartItem({ item, onUpdateQuantity, onRemove }: CartItemProps) {
  return (
    <Card className="p-4">
      <div className="flex gap-4">
        <div className="w-24 h-24 rounded-lg overflow-hidden bg-muted flex-shrink-0">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
            data-testid={`img-cart-item-${item.id}`}
          />
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="font-medium mb-2" data-testid={`text-cart-item-name-${item.id}`}>
            {item.name}
          </h3>
          <p className="text-lg font-bold text-primary mb-3" data-testid={`text-cart-item-price-${item.id}`}>
            {formatPrice(item.price)}
          </p>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Button
                size="icon"
                variant="outline"
                className="h-8 w-8"
                onClick={() => onUpdateQuantity?.(item.id, Math.max(1, item.quantity - 1))}
                data-testid={`button-decrease-${item.id}`}
              >
                <Minus className="h-4 w-4" />
              </Button>
              <span className="w-12 text-center font-medium" data-testid={`text-quantity-${item.id}`}>
                {item.quantity}
              </span>
              <Button
                size="icon"
                variant="outline"
                className="h-8 w-8"
                onClick={() => onUpdateQuantity?.(item.id, item.quantity + 1)}
                data-testid={`button-increase-${item.id}`}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>

            <Button
              size="icon"
              variant="ghost"
              onClick={() => onRemove?.(item.id)}
              data-testid={`button-remove-${item.id}`}
            >
              <Trash2 className="h-4 w-4 text-destructive" />
            </Button>
          </div>
        </div>

        <div className="text-left hidden sm:block">
          <p className="text-sm text-muted-foreground mb-1">جمع:</p>
          <p className="text-xl font-bold" data-testid={`text-cart-item-total-${item.id}`}>
            {formatPrice(item.price * item.quantity)}
          </p>
        </div>
      </div>
    </Card>
  );
}
