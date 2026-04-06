
import React from 'react';
import { motion } from 'framer-motion';
import { theme } from '../constants/colors';
import { 
  MessageSquare,
  Zap, 
  Settings, 
  Video, 
  Users, 
  ShoppingBag, 
  Footprints, 
  Camera, 
  Brain, 
  BookOpen, 
  Eye, 
  EyeOff,
  Layers, 
  Link as LinkIcon, 
  Clock, 
  Gamepad2, 
  Type,
  CheckCircle2,
  AlertCircle,
  Mic,
  Rotate3d
} from 'lucide-react';

interface FeatureIntroProps {
  onTabChange?: (tab: any) => void;
}

const FeatureIntroModule: React.FC<FeatureIntroProps> = ({ onTabChange }) => {
  const features = [
    {
      id: 'chatbot',
      title: 'Chatbot Studio',
      description: 'Tự động tạo kịch bản hoặc phân tích, bóc tách cấu trúc của video gốc (từ hook mở đầu, nhịp nội dung, điểm cao trào cho tới CTA), sau đó chuẩn hóa thành một “bộ khung nội dung” có thể tái sử dụng ngay lập tức.',
      icon: <MessageSquare className="w-6 h-6" />,
      color: 'bg-blue-500',
    },
    {
      id: 'koc2',
      title: 'KOC Review (Viral Hook)',
      description: 'Hệ thống hơn 100 câu Hook kinh điển và bố cục kịch bản đã được chứng minh hiệu quả. Tùy chỉnh sâu từ tư thế nhân vật, góc máy đến đồng bộ khuôn mặt và trang phục mẫu.',
      icon: <Zap className="w-6 h-6" />,
      color: theme.colors.primaryBg,
    },
    {
      id: 'nonface',
      title: 'Review Non-face',
      description: 'Làm video AI mà không cần lộ mặt. Tập trung tối đa vào các nội dung quay cận cảnh (Macro), thao tác tay (Hands-on) và trải nghiệm sử dụng thực tế của sản phẩm.',
      icon: <EyeOff className="w-6 h-6" />,
      color: 'bg-slate-600',
    },
    {
      id: 'nonface2',
      title: 'Review Cận Chân',
      description: 'Module chuyên biệt cho ngành hàng thời trang giày dép, váy vóc... AI hiểu rõ form dáng, chất liệu và các góc quay bám sát bước chân thực tế.',
      icon: <Footprints className="w-6 h-6" />,
      color: 'bg-emerald-500',
    },
    {
      id: 'videopov',
      title: 'Kiến Thức - Dịch Vụ',
      description: 'Chuyên tạo video AI dạng giới thiệu, giải thích và chia sẻ kinh nghiệm. Tự động xây dựng kịch bản, nhân vật AI và video hoàn chỉnh từ thông tin đầu vào.',
      icon: <Eye className="w-6 h-6" />,
      color: 'bg-indigo-500',
    },
    {
      id: 'carousel',
      title: 'Ảnh Cuộn Tiktok',
      description: 'Thiết kế các bộ slide ảnh (Carousel) có tính kể chuyện cao. Tối ưu hóa cho hành vi vuốt của người dùng, tăng tỷ lệ tương tác vượt trội.',
      icon: <Layers className="w-6 h-6" />,
      color: 'bg-pink-500',
    },
    {
      id: 'personification',
      title: 'Nhân Hóa Review',
      description: 'Biến những sản phẩm vô tri thành những nhân vật có linh hồn. Sử dụng 10 công thức tâm lý độc đáo để kể những câu chuyện thú vị, hài hước về sản phẩm.',
      icon: <Brain className="w-6 h-6" />,
      color: 'bg-yellow-500',
    },
    {
      id: 'personification2',
      title: 'Nhân Hóa (Kiến thức)',
      description: 'Truyền tải kiến thức khô khan một cách sinh động qua các cuộc đối thoại thông minh giữa các nhân vật nhân hóa. Hiệu quả cho ngành sức khỏe, mỹ phẩm...',
      icon: <BookOpen className="w-6 h-6" />,
      color: 'bg-teal-500',
    },
    {
      id: 'fashiontracking',
      title: 'Fashion Tracking',
      description: 'Thước phim thời trang phong cách \'Paparazzi\' với 12 góc máy chuyên dụng. Thay đổi hàng loạt trang phục trên cùng một gương mặt mẫu mà vẫn nhất quán.',
      icon: <Camera className="w-6 h-6" />,
      color: 'bg-purple-500',
    },
    {
      id: 'timelapse',
      title: 'Timelapse (Tua nhanh)',
      description: 'Hiệu ứng tua nhanh thời gian cực kỳ phù hợp để trình diễn các quá trình biến đổi cho không gian nội ngoại thất, decor.',
      icon: <Clock className="w-6 h-6" />,
      color: 'bg-orange-400',
    },
    {
      id: 'shopee8s',
      title: 'Shopee Video',
      description: 'Clip ngắn 8-16 giây có tính chuyển đổi cực cao. Phô diễn sản phẩm ngay từ giây đầu tiên, tương thích hoàn hảo với thuật toán Shopee.',
      icon: <Video className="w-6 h-6" />,
      color: 'bg-[#EE4D2D]',
    },
    {
      id: 'coverlink',
      title: 'Cover Link Shopee',
      description: 'Chuyển đổi hàng loạt các đường link Affiliate của người khác thành của mình trong 1 nốt nhạc. Tiết kiệm thời gian và mang lại giá trị cực cao.',
      icon: <LinkIcon className="w-6 h-6" />,
      color: 'bg-cyan-500',
    },
    {
      id: 'dhbc',
      title: 'Đuổi Hình Bắt Chữ',
      description: 'Mini-game thông minh và hài hước liên quan đến sản phẩm. Tăng tương tác hai chiều và xây dựng cộng đồng fan trung thành.',
      icon: <Gamepad2 className="w-6 h-6" />,
      color: 'bg-rose-500',
    },
    {
      id: 'vuatv',
      title: 'Vua Tiếng Việt',
      description: 'Tạo nội dung thử thách tiếng Việt thú vị và mang tính giáo dục, giúp video của bạn trở nên viral hơn.',
      icon: <Type className="w-6 h-6" />,
      color: 'bg-slate-700',
    },
    {
      id: 'texttoaudio',
      title: 'Text to Audio',
      description: 'Chuyển đổi văn bản thành giọng nói đa quốc gia với ngữ điệu tự nhiên, phù hợp cho nhiều thị trường khác nhau.',
      icon: <Mic className="w-6 h-6" />,
      color: 'bg-red-500',
    },
    {
      id: 'camera360',
      title: 'Camera 360',
      description: 'Thay đổi góc chụp linh hoạt mà vẫn giữ nguyên nhân vật hoặc vật thể, tạo ra những thước phim đa góc nhìn chuyên nghiệp.',
      icon: <Rotate3d className="w-6 h-6" />,
      color: 'bg-emerald-600',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
      {/* Hero Section removed */}

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
        {features.map((feature, index) => (
          <motion.div
            key={feature.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ y: -5 }}
            className="bg-white rounded-[2rem] p-8 shadow-xl shadow-slate-100 border border-slate-100 flex flex-col group transition-all"
          >
            <div className={`w-14 h-14 ${feature.color} rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg transform group-hover:rotate-6 transition-transform`}>
              {feature.icon}
            </div>
            <h3 
              className="text-xl font-black text-slate-900 uppercase tracking-tight mb-4 cursor-pointer hover:text-[var(--primary-color)] transition-colors"
              onClick={() => onTabChange?.(feature.id)}
            >
              {feature.title}
            </h3>
            <div className="text-slate-500 text-sm leading-relaxed whitespace-pre-line">
              {feature.description}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Conclusion Section removed */}

      <div className="mt-20 text-center">
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.5em] koc-studio-footer">
          AI CREATIVE ENGINE
        </p>
      </div>
    </div>
  );
};

export default FeatureIntroModule;

