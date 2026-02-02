import { useState } from 'react';
import { ShoppingCart, Check, Search } from 'lucide-react';
import { products } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

export function Shop() {
  const { addToCart, items } = useCart();
  const [searchTerm, setSearchTerm] = useState('');
  const [addedProducts, setAddedProducts] = useState<Set<string>>(new Set());

  const handleAddToCart = (product: typeof products[0]) => {
    addToCart(product);
    setAddedProducts((prev) => new Set(prev).add(product.id));
    toast.success(`${product.name} added to cart!`);
    
    setTimeout(() => {
      setAddedProducts((prev) => {
        const newSet = new Set(prev);
        newSet.delete(product.id);
        return newSet;
      });
    }, 2000);
  };

  const getItemQuantityInCart = (productId: string) => {
    const item = items.find((item) => item.id === productId);
    return item?.quantity || 0;
  };

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const categories = [...new Set(products.map((p) => p.category))];

  return (
    <div className="py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Shop
          </h1>
          <p className="text-[#b0b0b0] max-w-2xl mx-auto">
            Browse our collection of premium digital products. All items come
            with instant automated delivery.
          </p>
        </div>

        {/* Search */}
        <div className="max-w-md mx-auto mb-12">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#7a7a7a]" />
            <Input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-[#1a1a1a] border-[#2a2a2a] text-white placeholder:text-[#7a7a7a] focus:border-[#00d4ff]"
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          <Button
            variant={searchTerm === '' ? 'default' : 'outline'}
            onClick={() => setSearchTerm('')}
            className={
              searchTerm === ''
                ? 'bg-[#00d4ff] text-[#0a0a0a]'
                : 'border-[#2a2a2a] text-[#b0b0b0] hover:border-[#00d4ff] hover:text-[#00d4ff]'
            }
          >
            All
          </Button>
          {categories.map((category) => (
            <Button
              key={category}
              variant={searchTerm === category ? 'default' : 'outline'}
              onClick={() =>
                setSearchTerm(searchTerm === category ? '' : category)
              }
              className={
                searchTerm === category
                  ? 'bg-[#00d4ff] text-[#0a0a0a]'
                  : 'border-[#2a2a2a] text-[#b0b0b0] hover:border-[#00d4ff] hover:text-[#00d4ff]'
              }
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => {
            const quantityInCart = getItemQuantityInCart(product.id);
            const isAdded = addedProducts.has(product.id);

            return (
              <div
                key={product.id}
                className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-6 hover:border-[#00d4ff] hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-2">
                  <span className="text-xs font-medium text-[#00d4ff] bg-[#00d4ff]/10 px-2 py-1 rounded">
                    {product.category}
                  </span>
                  {quantityInCart > 0 && (
                    <span className="text-xs font-medium text-[#ff006e] bg-[#ff006e]/10 px-2 py-1 rounded">
                      {quantityInCart} in cart
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-semibold text-white mb-2">
                  {product.name}
                </h3>

                <p className="text-sm text-[#7a7a7a] mb-4 line-clamp-2">
                  {product.description}
                </p>

                <div className="text-3xl font-bold text-[#ff006e] mb-2">
                  ${product.price.toFixed(2)}
                </div>

                <p className="text-sm text-[#7a7a7a] mb-4">
                  {product.stock.toLocaleString()} available
                </p>

                <Button
                  onClick={() => handleAddToCart(product)}
                  disabled={isAdded}
                  className={`w-full font-semibold transition-all ${
                    isAdded
                      ? 'bg-green-500 hover:bg-green-500'
                      : 'bg-[#00d4ff] hover:bg-[#00b8d4] text-[#0a0a0a]'
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="w-4 h-4 mr-2" />
                      Added!
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Add to Cart
                    </>
                  )}
                </Button>
              </div>
            );
          })}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-[#7a7a7a] text-lg">
              No products found matching "{searchTerm}"
            </p>
            <Button
              onClick={() => setSearchTerm('')}
              variant="outline"
              className="mt-4 border-[#00d4ff] text-[#00d4ff] hover:bg-[#00d4ff] hover:text-[#0a0a0a]"
            >
              Clear Search
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
