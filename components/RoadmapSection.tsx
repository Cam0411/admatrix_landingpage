
import React from 'react';
import BoldQuotes from './BoldQuotes';

const roadmapSteps = [
  {
    stage: 'Giai đoạn 1',
    duration: 'Week 1-2',
    title: 'Kết nối & Minh bạch hóa',
    description: 'Kết nối mọi kênh bán hàng và quảng cáo. Lần đầu tiên, bạn sẽ có một bức tranh toàn cảnh, sáng rõ về sức khỏe doanh nghiệp.',
    icon: 'fa-plug',
  },
  {
    stage: 'Giai đoạn 2',
    duration: 'Month 1',
    title: 'Tối ưu hóa Vận hành & Chi phí',
    description: 'Dùng dashboard thông minh để tìm và bịt những "lỗ hổng" tiền bạc đang âm thầm bào mòn lợi nhuận của bạn.',
    icon: 'fa-cogs',
  },
  {
    stage: 'Giai đoạn 3',
    duration: 'Month 2-3',
    title: 'Tối ưu hóa Marketing & Tăng trưởng',
    description: 'Tìm ra đâu là "gà đẻ trứng vàng" để tự tin dồn ngân sách vào những kênh thực sự mang lại hiệu quả.',
    icon: 'fa-rocket',
  },
  {
    stage: 'Giai đoạn 4',
    duration: 'Month 6+',
    title: 'Khai thác giá trị trọn đời (LTV)',
    description: 'Biến khách hàng mua một lần thành fan trung thành, khai phá "mỏ vàng" LTV bằng các chiến dịch chăm sóc tự động.',
    icon: 'fa-crown',
  },
];

const RoadmapSection: React.FC = () => {
  return (
    <section id="roadmap" className="py-16 md:py-20 bg-slate-50/70">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Lộ Trình Triển Khai Cùng Admatrix</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">4 Giai Đoạn Triển Khai Nền Tảng Dữ Liệu và khai mở tiềm năng tăng trưởng bền vững.</p>
        </div>
        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-blue-200 -translate-y-1/2"></div>

          <div className="grid md:grid-cols-4 gap-8 md:gap-16">
            {roadmapSteps.map((step, index) => (
              <div key={index} className="relative text-center bg-white p-6 rounded-lg border border-gray-200/80 transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-2xl">
                <div className="flex justify-center items-center mb-4">
                  <div className="bg-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl z-10">
                    <i className={`fas ${step.icon}`}></i>
                  </div>
                </div>
                <p className="text-blue-600 font-bold">{step.stage} <span className="text-gray-500 font-normal">({step.duration})</span></p>
                <h3 className="text-xl font-bold text-gray-900 my-2">{step.title}</h3>
                <p className="text-gray-800 font-semibold leading-relaxed"><BoldQuotes text={step.description} /></p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default RoadmapSection;
