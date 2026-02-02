import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export function Cart() {
  const { items, removeFromCart, updateQuantity, clearCart, totalPrice } =
    useCart();

  const handleCheckout = () => {
    toast.success('Checkout functionality coming soon!');
  };

  if (items.length === 0) {
    return (
      <div className="py-20 px-4">
        <div className="max-w-md mx-auto text-center">
          <ShoppingBag className="w-20 h-20 text-[#2a2a2a] mx-auto mb-6" />
          <h1 className="text-3xl font-bold text-white mb-4">
            Your Cart is Empty
          </h1>
          <p className="text-[#b0b0b0] mb-8">
            Looks like you haven't added any items yet. Browse our shop to find
            amazing products!
          </p>
          <Link to="/shop">
            <Button className="bg-[#00d4ff] hover:bg-[#00b8d4] text-[#0a0a0a] font-semibold px-8 py-6">
              Browse Products
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white">
            Shopping Cart
          </h1>
          <Button
            onClick={clearCart}
            variant="outline"
            className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Clear Cart
          </Button>
        </div>

        {/* Cart Items */}
        <div className="space-y-4 mb-8">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-4 md:p-6"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                {/* Product Info */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-medium text-[#00d4ff] bg-[#00d4ff]/10 px-2 py-0.5 rounded">
                      {item.category}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-white">
                    {item.name}
                  </h3>
                  <p className="text-sm text-[#7a7a7a]">{item.description}</p>
                </div>

                {/* Price */}
                <div className="text-xl font-bold text-[#ff006e] md:text-right md:min-w-[100px]">
                  ${item.price.toFixed(2)}
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={() =>
                      updateQuantity(item.id, item.quantity - 1)
                    }
                    className="w-8 h-8 flex items-center justify-center bg-[#2a2a2a] hover:bg-[#3a3a3a] rounded text-white transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="text-white font-semibold w-8 text-center">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() =>
                      updateQuantity(item.id, item.quantity + 1)
                    }
                    disabled={item.quantity >= item.stock}
                    className="w-8 h-8 flex items-center justify-center bg-[#2a2a2a] hover:bg-[#3a3a3a] disabled:opacity-50 disabled:cursor-not-allowed rounded text-white transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Subtotal */}
                <div className="text-lg font-bold text-white md:text-right md:min-w-[100px]">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>

                {/* Remove Button */}
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="p-2 text-red-500 hover:bg-red-500/10 rounded transition-colors"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p className="text-[#b0b0b0] mb-1">
                {items.reduce((sum, item) => sum + item.quantity, 0)} items in
                cart
              </p>
              <div className="text-3xl font-bold text-white">
                Total:{' '}
                <span className="text-[#ff006e]">${totalPrice.toFixed(2)}</span>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
              <Link to="/shop" className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  className="w-full border-[#2a2a2a] text-[#b0b0b0] hover:border-[#00d4ff] hover:text-[#00d4ff]"
                >
                  Continue Shopping
                </Button>
              </Link>
              <Button
                onClick={handleCheckout}
                className="w-full sm:w-auto bg-[#ff006e] hover:bg-[#d4004b] text-white font-semibold px-8"
              >
                Proceed to Checkout
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap justify-center gap-8 mt-8">
          <div className="flex items-center gap-2 text-[#7a7a7a]">
            <div className="w-2 h-2 bg-green-500 rounded-full" />
            <span className="text-sm">Secure Checkout</span>
          </div>
          <div className="flex items-center gap-2 text-[#7a7a7a]">
            <div className="w-2 h-2 bg-green-500 rounded-full" />
            <span className="text-sm">Instant Delivery</span>
          </div>
          <div className="flex items-center gap-2 text-[#7a7a7a]">
            <div className="w-2 h-2 bg-green-500 rounded-full" />
            <span className="text-sm">24/7 Support</span>
          </div>
        </div>
      </div>
    </div>
  );
}
