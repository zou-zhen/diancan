import { useState } from 'react';
import { ORDERS } from '@/lib/data';
import { cn } from '@/lib/utils';
import { ChevronRight, RefreshCw, Star, X } from 'lucide-react';

export default function Orders() {
  const [activeTab, setActiveTab] = useState('全部订单');
  const [ratingOrder, setRatingOrder] = useState<string | null>(null);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  
  const tabs = ['全部订单', '门店订单', '买单订单', '储值订单'];

  const handleRate = (orderId: string) => {
    setRatingOrder(orderId);
    setRating(0);
    setComment('');
  };

  const submitRating = () => {
    // In a real app, this would send data to backend
    alert('评价提交成功！');
    setRatingOrder(null);
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-24 relative">
      {/* Header */}
      <div className="bg-white px-4 py-3 shadow-sm sticky top-0 z-10">
        <h1 className="text-lg font-bold text-center">我的订单</h1>
      </div>

      {/* Tabs */}
      <div className="flex overflow-x-auto px-4 py-2 gap-4 bg-white border-b border-gray-100 no-scrollbar">
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "whitespace-nowrap pb-2 text-sm font-medium transition-colors relative",
              activeTab === tab ? "text-red-600" : "text-gray-500 hover:text-gray-900"
            )}
          >
            {tab}
            {activeTab === tab && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-600 rounded-full" />
            )}
          </button>
        ))}
      </div>

      {/* Orders List */}
      <div className="p-4 space-y-4">
        {ORDERS.map(order => (
          <div key={order.id} className="bg-white rounded-xl p-4 shadow-sm">
            {/* Order Header */}
            <div className="flex justify-between items-center mb-3 pb-3 border-b border-gray-50">
              <div className="flex items-center gap-2">
                <span className="font-bold text-gray-800 text-sm">{order.storeName}</span>
                <ChevronRight size={14} className="text-gray-400" />
              </div>
              <span className="text-xs text-gray-500">{order.status}</span>
            </div>

            {/* Order Items */}
            <div className="flex gap-3 mb-3">
              <div className="w-16 h-16 rounded-lg bg-gray-100 overflow-hidden shrink-0">
                <img src={order.image} alt="Order" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-sm mb-1">
                    <span className="text-gray-700 line-clamp-1">{item.name}</span>
                    <span className="text-gray-900 font-medium">x{item.quantity}</span>
                  </div>
                ))}
                <div className="text-xs text-gray-400 mt-1">{order.date}</div>
              </div>
              <div className="flex flex-col justify-end items-end">
                <span className="text-sm font-bold">¥{order.total}</span>
                <span className="text-[10px] text-gray-400">共 {order.items.length} 件</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-2 mt-2 pt-2 border-t border-gray-50">
              <button className="px-3 py-1.5 rounded-full border border-gray-200 text-xs font-medium text-gray-600 hover:bg-gray-50 flex items-center gap-1">
                <RefreshCw size={12} />
                再来一单
              </button>
              <button 
                onClick={() => handleRate(order.id)}
                className="px-3 py-1.5 rounded-full bg-red-50 border border-red-100 text-xs font-medium text-red-600 hover:bg-red-100 flex items-center gap-1"
              >
                <Star size={12} />
                立即评价
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Rating Modal */}
      {ratingOrder && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm rounded-t-2xl sm:rounded-2xl p-6 animate-in slide-in-from-bottom-10 fade-in duration-200">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold">评价订单</h3>
              <button onClick={() => setRatingOrder(null)} className="text-gray-400 hover:text-gray-600">
                <X size={24} />
              </button>
            </div>
            
            <div className="flex flex-col items-center gap-4 mb-6">
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setRating(star)}
                    className={cn(
                      "transition-colors",
                      rating >= star ? "text-yellow-400 fill-yellow-400" : "text-gray-200"
                    )}
                  >
                    <Star size={32} fill={rating >= star ? "currentColor" : "none"} />
                  </button>
                ))}
              </div>
              <p className="text-sm text-gray-500">
                {rating === 0 ? '请点击星星评分' : rating === 5 ? '非常满意' : '感谢您的评价'}
              </p>
            </div>

            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="写下您的用餐感受，帮助我们改进..."
              className="w-full bg-gray-50 rounded-xl p-3 text-sm min-h-[100px] mb-6 focus:outline-none focus:ring-2 focus:ring-red-500/20"
            />

            <button
              onClick={submitRating}
              disabled={rating === 0}
              className="w-full bg-red-600 text-white py-3 rounded-full font-bold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              提交评价
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
