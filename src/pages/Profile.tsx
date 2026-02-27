import { 
  ChevronRight, 
  CreditCard, 
  Gift, 
  MapPin, 
  MessageSquare, 
  Settings, 
  User,
  QrCode
} from 'lucide-react';

export default function Profile() {
  return (
    <div className="bg-gray-50 min-h-screen pb-24">
      {/* Header */}
      <div className="bg-[#D32F2F] pt-12 pb-24 px-6 text-white relative overflow-hidden">
        <div className="flex items-center gap-4 relative z-10">
          <div className="w-16 h-16 bg-white rounded-full p-1 shadow-lg">
            <div className="w-full h-full bg-gray-200 rounded-full overflow-hidden flex items-center justify-center text-gray-400">
              <User size={32} />
            </div>
          </div>
          <div>
            <h1 className="text-xl font-bold">HI,微信用户</h1>
            <div className="flex items-center gap-2 mt-1">
              <span className="bg-red-700/50 text-xs px-2 py-0.5 rounded-full border border-red-400/30">
                白银会员
              </span>
            </div>
          </div>
          <div className="ml-auto">
            <QrCode size={24} className="opacity-80" />
          </div>
        </div>
        
        {/* Decorative Circles */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-10 -mt-10" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full -ml-10 -mb-10" />
      </div>

      {/* Stats Card */}
      <div className="mx-4 -mt-12 bg-white rounded-xl shadow-lg p-6 relative z-10 grid grid-cols-3 divide-x divide-gray-100">
        <div className="flex flex-col items-center gap-1">
          <span className="text-xl font-bold text-red-600">0</span>
          <span className="text-xs text-gray-500">大刀币</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <span className="text-xl font-bold text-red-600">0</span>
          <span className="text-xs text-gray-500">优惠券</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <span className="text-xl font-bold text-red-600">0</span>
          <span className="text-xs text-gray-500">余额</span>
        </div>
      </div>

      {/* Growth Progress */}
      <div className="mx-4 mt-4 bg-white rounded-xl p-4 shadow-sm">
        <div className="flex justify-between items-end mb-2">
          <span className="text-sm font-bold text-gray-700">当前成长值</span>
          <span className="text-xs text-gray-400">51.8 / 150</span>
        </div>
        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
          <div className="h-full bg-red-500 w-1/3 rounded-full" />
        </div>
        <div className="flex justify-between mt-2 text-[10px] text-gray-400">
          <span>白银</span>
          <span>黄金</span>
        </div>
      </div>

      {/* Functions Grid */}
      <div className="mx-4 mt-4 bg-white rounded-xl p-4 shadow-sm">
        <h3 className="font-bold text-gray-800 mb-4 text-sm">我的功能</h3>
        <div className="grid grid-cols-4 gap-y-6">
          {[
            { icon: CreditCard, label: '我的代金券' },
            { icon: MapPin, label: '我的地址' },
            { icon: MessageSquare, label: '联系客服' },
            { icon: Gift, label: '建议反馈' },
          ].map((item, idx) => (
            <div key={idx} className="flex flex-col items-center gap-2">
              <item.icon size={24} className="text-gray-600" strokeWidth={1.5} />
              <span className="text-xs text-gray-600">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
      
      {/* Footer */}
      <div className="mt-8 text-center">
        <span className="text-xs text-gray-300 font-bold tracking-widest">中原大刀肉饼</span>
        <div className="text-[10px] text-gray-300 mt-1">企迈提供技术支持</div>
      </div>
    </div>
  );
}
