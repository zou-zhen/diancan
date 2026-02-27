import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Plus, Minus, ShoppingBag } from 'lucide-react';
import { CATEGORIES, MENU_ITEMS } from '@/lib/data';
import { cn } from '@/lib/utils';

export default function Menu() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0].id);
  const [cart, setCart] = useState<Record<string, number>>({});

  const addToCart = (itemId: string) => {
    setCart(prev => ({ ...prev, [itemId]: (prev[itemId] || 0) + 1 }));
  };

  const removeFromCart = (itemId: string) => {
    setCart(prev => {
      const newCount = (prev[itemId] || 0) - 1;
      if (newCount <= 0) {
        const { [itemId]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [itemId]: newCount };
    });
  };

  const totalItems = (Object.values(cart) as number[]).reduce((a, b) => a + b, 0);
  const totalPrice = Object.entries(cart).reduce((total, [itemId, count]) => {
    const item = MENU_ITEMS.find(i => i.id === itemId);
    return total + (item?.price || 0) * (count as number);
  }, 0);

  return (
    <div className="flex flex-col h-screen bg-white pb-16">
      {/* Header */}
      <div className="px-4 py-3 bg-white shadow-sm z-10">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input 
            type="text" 
            placeholder="搜索肉饼、凉皮..." 
            className="w-full bg-gray-100 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20"
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar Categories */}
        <div className="w-24 bg-gray-50 overflow-y-auto pb-20">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                "w-full px-2 py-4 text-xs font-medium text-gray-600 flex flex-col items-center gap-1 transition-colors relative",
                activeCategory === cat.id ? "bg-white text-red-600 font-bold" : "hover:bg-gray-100"
              )}
            >
              {activeCategory === cat.id && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-600" />
              )}
              <span className="text-xl">{cat.icon}</span>
              <span className="text-center leading-tight">{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto p-4 pb-24 bg-white">
          <h2 className="font-bold text-gray-800 mb-4 sticky top-0 bg-white py-2 z-10">
            {CATEGORIES.find(c => c.id === activeCategory)?.name}
          </h2>
          
          <div className="space-y-6">
            {MENU_ITEMS.filter(item => item.categoryId === activeCategory).map(item => (
              <div key={item.id} className="flex gap-3">
                <div className="w-24 h-24 rounded-lg overflow-hidden bg-gray-100 shrink-0 relative">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  {item.tag && (
                    <span className="absolute top-0 left-0 bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-br-lg font-bold">
                      {item.tag}
                    </span>
                  )}
                </div>
                <div className="flex-1 flex flex-col justify-between py-0.5">
                  <div>
                    <h3 className="font-bold text-gray-900 leading-tight">{item.name}</h3>
                    <p className="text-xs text-gray-500 mt-1 line-clamp-2">{item.description}</p>
                  </div>
                  <div className="flex justify-between items-end">
                    <div className="flex items-baseline gap-1">
                      <span className="text-xs text-red-600 font-bold">¥</span>
                      <span className="text-lg text-red-600 font-bold">{item.price}</span>
                    </div>
                    
                    {/* Add to Cart Controls */}
                    <div className="flex items-center gap-2">
                      {(() => {
                        const count = Number((cart as any)[item.id] || 0);
                        return count > 0 && (
                          <>
                            <button 
                              onClick={() => removeFromCart(item.id)}
                              className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 active:bg-gray-100"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="text-sm font-medium w-4 text-center">{count}</span>
                          </>
                        );
                      })()}
                      <button 
                        onClick={() => addToCart(item.id)}
                        className="w-6 h-6 rounded-full bg-red-500 flex items-center justify-center text-white active:bg-red-600 shadow-sm"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            
            {MENU_ITEMS.filter(item => item.categoryId === activeCategory).length === 0 && (
              <div className="text-center py-10 text-gray-400 text-sm">
                该分类下暂无商品
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Cart Summary */}
      {totalItems > 0 && (
        <div className="fixed bottom-20 left-4 right-4 z-40">
          <div className="bg-gray-900 text-white rounded-full p-3 shadow-xl flex items-center justify-between pr-6">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center border-4 border-gray-900 -mt-6 ml-2">
                  <ShoppingBag size={24} className="text-white" />
                </div>
                <div className="absolute -top-6 -right-1 bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-gray-900">
                  {totalItems}
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg">¥{totalPrice.toFixed(1)}</span>
                <span className="text-[10px] text-gray-400">不含配送费</span>
              </div>
            </div>
            <button 
              onClick={() => navigate('/order-confirmation', { state: { cart } })}
              className="bg-red-500 text-white px-6 py-2 rounded-full font-bold text-sm hover:bg-red-600 transition-colors"
            >
              去结算
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
