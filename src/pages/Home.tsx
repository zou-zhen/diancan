import { ChevronRight, QrCode, ShoppingBag, Truck, Utensils } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="bg-gray-50 min-h-screen pb-24">
      {/* Header / Banner Area */}
      <div className="relative bg-[#D32F2F] h-48 rounded-b-[2rem] px-4 pt-4 text-white overflow-hidden">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-xl font-bold italic tracking-wider">中原大刀肉饼</h1>
          <div className="flex gap-2">
            <span className="bg-white/20 p-1 rounded-full">●●●</span>
          </div>
        </div>
        
        <div className="mt-2">
          <h2 className="text-3xl font-black leading-tight">
            人在江湖漂<br />
            <span className="text-yellow-300">肉饼吃大刀</span>
          </h2>
        </div>

        {/* Panda Mascot (Placeholder) */}
        <img 
          src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=200" 
          alt="Mascot"
          className="absolute right-4 bottom-0 w-32 h-32 object-cover rounded-full border-4 border-white shadow-lg transform translate-y-4"
        />
      </div>

      {/* Main Actions */}
      <div className="mx-4 -mt-12 relative z-10 grid grid-cols-3 gap-4">
        <Link to="/menu" className="bg-white p-4 rounded-xl shadow-sm flex flex-col items-center gap-2 hover:bg-red-50 transition-colors">
          <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600">
            <Utensils size={24} />
          </div>
          <span className="font-bold text-gray-800">堂食就餐</span>
          <span className="text-[10px] text-gray-400">开卡送好礼</span>
        </Link>
        <Link to="/menu" className="bg-white p-4 rounded-xl shadow-sm flex flex-col items-center gap-2 hover:bg-red-50 transition-colors">
          <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-red-600">
            <ShoppingBag size={24} />
          </div>
          <span className="font-bold text-gray-800">打包</span>
          <span className="text-[10px] text-gray-400">团餐更优惠</span>
        </Link>
        <Link to="/menu" className="bg-white p-4 rounded-xl shadow-sm flex flex-col items-center gap-2 hover:bg-red-50 transition-colors">
          <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600">
            <Truck size={24} />
          </div>
          <span className="font-bold text-gray-800">外卖</span>
          <span className="text-[10px] text-gray-400">下单送好礼</span>
        </Link>
      </div>

      {/* Marketing Grid */}
      <div className="mx-4 mt-6 grid grid-cols-4 gap-2 text-center">
        {[
          { icon: '💬', label: '关注公众号', sub: '每周有惊喜' },
          { icon: '🏠', label: '门店社群', sub: '门店天天见' },
          { icon: '🎁', label: '会员开卡礼', sub: '惊喜在等你' },
          { icon: '👑', label: '会员权益卡', sub: '美味更划算' },
        ].map((item, idx) => (
          <div key={idx} className="flex flex-col items-center gap-1">
            <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center text-white text-lg shadow-md border-2 border-red-200">
              {item.icon}
            </div>
            <span className="text-xs font-bold text-gray-700 mt-1">{item.label}</span>
            <span className="text-[10px] text-gray-400 scale-90">{item.sub}</span>
          </div>
        ))}
      </div>

      {/* Featured Banner */}
      <div className="mx-4 mt-8 bg-[#E6D5B8] rounded-xl p-4 relative overflow-hidden">
        <div className="relative z-10">
          <h3 className="text-2xl font-black text-[#5D4037] mb-1">中原大刀 超有料!</h3>
          <p className="text-[#5D4037] text-sm mb-4 opacity-80">人气担当，一起吃鸡</p>
        </div>
        
        <div className="grid grid-cols-4 gap-2 mt-2">
           {[
             { name: '肉饼', img: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&q=80&w=200' },
             { name: '红油鸡丁', img: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&q=80&w=200' },
             { name: '红烧牛肉', img: 'https://images.unsplash.com/photo-1603064752734-4c48eff53d05?auto=format&fit=crop&q=80&w=200' },
             { name: '酸辣笋尖', img: 'https://images.unsplash.com/photo-1573080496987-a199f8cd75c5?auto=format&fit=crop&q=80&w=200' },
           ].map((item, i) => (
             <div key={i} className="flex flex-col items-center">
               <div className="w-14 h-14 rounded-full border-2 border-white overflow-hidden shadow-sm bg-white">
                 <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
               </div>
               <span className="text-[10px] font-bold text-[#5D4037] mt-1 bg-white/50 px-2 py-0.5 rounded-full">{item.name}</span>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
}
