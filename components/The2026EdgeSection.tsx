
import React from 'react';
import BoldQuotes from './BoldQuotes';

const edgeData = [
  {
    icon: 'fa-search-dollar',
    title: 'Đối Soát Hiệu Quả Đa Kênh',
    subtitle: 'Ads to Order Attribution',
    description: [
      'Bạn có chắc tiền quảng cáo Facebook mỗi ngày đang thực sự mang về đơn hàng trên sàn?',
      'Admatrix MDP sẽ soi rõ từng đồng chi phí, tự động hóa 95% quy trình đối soát, giúp bạn biết chính xác kênh nào hiệu quả để tự tin rót tiền vào.'
    ],
  },
  {
    icon: 'fa-tachometer-alt',
    title: 'Quản Trị Near Real-time',
    subtitle: 'Gần như thời gian thực',
    description: [
      'Bạn có thấy bất lực khi phải chờ báo cáo cuối ngày mới biết chiến dịch thất bại?',
      'Với dữ liệu cập nhật gần như tức thời (trễ 30 giây - 1 phút), bạn có thể "tắt/bật" chiến dịch ngay trong giờ vàng, xoay chuyển tình thế trong nháy mắt.'
    ],
  },
  {
    icon: 'fa-user-shield',
    title: 'Data Ownership & Legal Compliance',
    subtitle: 'Sở hữu & Tuân thủ',
    description: [
      'Bạn có luôn lo lắng vì sàn TMĐT và luật pháp ngày càng siết chặt?',
      'Hãy chuyển sang sở hữu dữ liệu khách hàng (Customer Profile 360) để xây dựng tài sản của riêng mình và tự động tuân thủ pháp lý, giúp bạn phát triển bền vững.'
    ],
  }
];

const The2026EdgeSection: React.FC = () => {
  return (
    <section id="edge" className="py-16 md:py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">3 Năng Lực Cốt Lõi Chinh Phục Thị Trường 2026</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Đây là 3 năng lực thực chiến, là chìa khóa để bứt phá trong bối cảnh thị trường không ngừng biến đổi.
          </p>
        </div>
        <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8">
          {edgeData.map((item, index) => (
            <div key={index} className="bg-slate-50 border border-gray-200/80 rounded-2xl p-8 flex flex-col hover:shadow-xl transition-shadow duration-300 h-full">
              <div className="flex items-center mb-6">
                <div className="bg-blue-100 rounded-lg p-4 mr-4">
                  <i className={`fas ${item.icon} text-3xl text-blue-600`}></i>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{item.title}</h3>
                  <p className="font-semibold text-blue-700">{item.subtitle}</p>
                </div>
              </div>
              <div className="text-gray-800 leading-relaxed space-y-3 font-semibold text-base">
                {item.description.map((p, i) => (
                    <p key={i} className="flex items-start">
                        <span className="mr-2 mt-1">-</span>
                        <span><BoldQuotes text={p} /></span>
                    </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default The2026EdgeSection;
