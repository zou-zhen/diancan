import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ChevronLeft, MapPin, Utensils, ShoppingBag, ChevronRight, Ticket, Gift, Check } from 'lucide-react';
import { MENU_ITEMS } from '@/lib/data';
import { cn } from '@/lib/utils';

export default function OrderConfirmation() {
  const navigate = useNavigate();
  const location = useLocation();
  const cart = location.state?.cart || {};
  const [diningMode, setDiningMode] = useState<'dine-in' | 'takeout'>('dine-in');

  // Calculate items and total
  const cartItems = Object.entries(cart).map(([id, quantity]) => {
    const item = MENU_ITEMS.find(i => i.id === id);
    return item ? { ...item, quantity: Number(quantity) } : null;
  }).filter(Boolean) as (typeof MENU_ITEMS[0] & { quantity: number })[];

  const totalCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
        <p className="text-gray-500 mb-4">购物车是空的</p>
        <button onClick={() => navigate(-1)} className="bg-red-500 text-white px-6 py-2 rounded-full">
          返回点餐
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 flex justify-center">
      <div className="w-full max-w-md bg-gray-50 min-h-screen relative shadow-2xl pb-24">
        {/* Header */}
        <div className="bg-white px-4 py-3 flex items-center sticky top-0 z-10">
          <button onClick={() => navigate(-1)} className="p-1 -ml-2">
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-lg font-bold flex-1 text-center mr-6">确认订单</h1>
        </div>

        <div className="p-4 space-y-4">
          {/* Store Info */}
        <div className="bg-white rounded-xl p-4 shadow-sm relative overflow-hidden">
          <div className="flex justify-between items-start mb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h2 className="text-lg font-bold">章丘和谐广场店</h2>
                <ChevronRight size={16} className="text-gray-400" />
              </div>
              <div className="flex items-center text-xs text-gray-500">
                <MapPin size={12} className="mr-1" />
                <span>章丘区双山大街路1688号和谐广场</span>
              </div>
            </div>
            <div className="bg-gray-100 px-2 py-1 rounded text-[10px] text-gray-500">
              距您383.1km
            </div>
          </div>

          {/* Dining Mode Toggle */}
          <div className="flex gap-4">
            <button
              onClick={() => setDiningMode('dine-in')}
              className={cn(
                "flex-1 h-16 rounded-lg border-2 flex items-center justify-center gap-2 relative transition-all",
                diningMode === 'dine-in' 
                  ? "border-red-500 bg-red-50/50 text-red-600" 
                  : "border-gray-100 bg-white text-gray-600"
              )}
            >
              <Utensils size={20} />
              <span className="font-bold">堂食</span>
              {diningMode === 'dine-in' && (
                <div className="absolute bottom-0 right-0 bg-red-500 text-white rounded-tl-lg px-1 pt-0.5">
                  <Check size={10} strokeWidth={4} />
                </div>
              )}
            </button>
            <button
              onClick={() => setDiningMode('takeout')}
              className={cn(
                "flex-1 h-16 rounded-lg border-2 flex items-center justify-center gap-2 relative transition-all",
                diningMode === 'takeout' 
                  ? "border-red-500 bg-red-50/50 text-red-600" 
                  : "border-gray-100 bg-white text-gray-600"
              )}
            >
              <ShoppingBag size={20} />
              <span className="font-bold">外带</span>
              {diningMode === 'takeout' && (
                <div className="absolute bottom-0 right-0 bg-red-500 text-white rounded-tl-lg px-1 pt-0.5">
                  <Check size={10} strokeWidth={4} />
                </div>
              )}
            </button>
          </div>
        </div>

        {/* Order Items */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="space-y-6 mb-6">
            {cartItems.map((item) => (
              <div key={item.id} className="flex gap-3">
                <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover bg-gray-100" />
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-gray-800">{item.name}</h3>
                    <span className="font-bold">¥{item.price}</span>
                  </div>
                  <div className="text-xs text-gray-400 mt-1 space-y-0.5">
                    <p>{item.description}</p>
                    <p>x{item.quantity}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Coupon Row */}
          <div className="flex justify-between items-center py-3 border-t border-gray-50">
            <div className="flex items-center gap-2">
              <div className="bg-red-500 text-white text-[10px] px-1 rounded">券</div>
              <span className="text-sm font-medium">可用优惠券</span>
            </div>
            <div className="flex items-center gap-1 text-gray-400 text-sm">
              <span>暂无可用优惠券</span>
              <ChevronRight size={14} />
            </div>
          </div>

          {/* Total Row */}
          <div className="flex justify-end items-baseline gap-2 pt-4 border-t border-gray-50">
            <span className="text-sm text-gray-500">合计</span>
            <span className="text-xl font-bold text-gray-900">¥{totalPrice.toFixed(1)}</span>
          </div>
        </div>

        {/* Marketing Card */}
        <div className="bg-white rounded-xl p-4 shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center text-orange-500">
              <Gift size={20} />
            </div>
            <div>
              <div className="font-bold text-sm text-gray-800">消费有礼，下单返券</div>
              <div className="text-[10px] text-gray-400">实际消费满5元(包含)，完成取餐后可获赠礼品</div>
            </div>
          </div>
          <div className="flex items-center gap-1 text-red-500 text-xs font-medium">
            <span>1张券</span>
            <ChevronRight size={12} />
          </div>
        </div>

        {/* Additional Info */}
        <div className="bg-white rounded-xl overflow-hidden shadow-sm">
          <div className="flex justify-between items-center p-4 border-b border-gray-50">
            <span className="text-sm font-medium text-gray-800">预留电话</span>
            <span className="text-sm text-gray-400">选填，便于订单异常时联系</span>
          </div>
          <div className="flex justify-between items-center p-4">
            <span className="text-sm font-medium text-gray-800">备注</span>
            <div className="flex items-center gap-1 text-gray-400 text-sm">
              <span>口味、偏好等要求</span>
              <ChevronRight size={14} />
            </div>
          </div>
        </div>
      </div>

        {/* Bottom Bar */}
        <div className="fixed bottom-0 left-0 right-0 mx-auto max-w-md bg-white border-t border-gray-100 p-4 flex items-center justify-between z-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
          <div className="flex items-baseline gap-1">
            <span className="text-sm text-gray-500">共{totalCount}件 合计</span>
            <span className="text-xl font-bold text-red-600">¥{totalPrice.toFixed(1)}</span>
          </div>
          <button 
            onClick={() => {
              alert('支付功能开发中...');
              navigate('/orders');
            }}
            className="bg-red-600 text-white px-8 py-3 rounded-full font-bold text-sm hover:bg-red-700 transition-colors shadow-lg shadow-red-200"
          >
            提交支付
          </button>
        </div>
      </div>
    </div>
  );
}
