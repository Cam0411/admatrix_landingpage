
import React, { memo } from 'react';

// FIX: Add explicit type `React.FC` to the `Highlight` component to allow it to accept React's special `key` prop.
const Highlight: React.FC<{ children: React.ReactNode }> = ({ children }) => <span className="font-bold text-amber-500">{children}</span>;

const painPoints = [
  {
    icon: 'fa-user-tie',
    persona: 'Founder/CEO',
    title: 'Ra quyết định thiếu cơ sở',
    description: [
      'Trăn trở về lợi nhuận thực tế sau chi phí? Lo ngại rủi ro khi quy trình và dữ liệu phụ thuộc vào nhân sự?',
      'Admatrix MDP biến ma trận số liệu thành bảng điều khiển trực quan, giúp bạn ra quyết định nhanh chóng dựa trên dữ liệu toàn cảnh.'
    ],
  },
  {
    icon: 'fa-file-excel',
    persona: 'Marketing/Operation Manager',
    title: 'Quá tải với báo cáo thủ công',
    description: [
      'Bắt đầu ngày mới với việc tổng hợp số liệu thủ công? Chi tiêu ngân sách quảng cáo nhưng không đo lường được hiệu quả thực tế?',
      'Hãy để chúng tôi tự động hóa 95% báo cáo Marketing, giải phóng đội ngũ của bạn khỏi các tác vụ lặp lại.'
    ],
  },
   {
    icon: 'fa-briefcase',
    persona: 'Agency & Enabler',
    title: 'Thách thức chứng minh hiệu quả',
    description: [
      'Tốn nhiều nguồn lực cho việc báo cáo thủ công với khách hàng? Gặp khó khăn trong việc chứng minh ROI để duy trì hợp đồng?',
      'Một hệ thống báo cáo minh bạch, tự động chính là công cụ bạn cần để chứng minh năng lực và giữ chân khách hàng.'
    ],
  }
];

const ProblemCard: React.FC<{ point: typeof painPoints[0] }> = memo(({ point }) => (
  <div className="bg-slate-50 border border-gray-200/80 rounded-2xl p-8 transform hover:-translate-y-2 transition-transform duration-300 h-full flex flex-col shadow-sm hover:shadow-xl">
    <div className="flex items-center mb-4">
      <i className={`fas ${point.icon} text-3xl text-blue-600 mr-4`}></i>
      <div>
        <h3 className="text-lg md:text-xl font-bold text-slate-900">{point.persona}</h3>
        <p className="text-blue-700">{point.title}</p>
      </div>
    </div>
    <div className="text-gray-800 flex-grow space-y-3 font-semibold text-base leading-relaxed">
      {point.description.map((p, i) => (
        <p key={i} className="flex items-start">
            <span className="mr-2 mt-1">-</span>
            <span>{p}</span>
        </p>
      ))}
    </div>
  </div>
));

const ProblemSection: React.FC = () => {
  return (
    <section id="problem" className="py-16 md:py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">Doanh nghiệp của bạn có đang đối mặt?</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Doanh nghiệp E-commerce của bạn đang mất phương hướng giữa ma trận dữ liệu? <br />Đây là những thách thức chung mà nhiều nhà lãnh đạo đang đối mặt.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {painPoints.map((point, index) => (
            <ProblemCard key={index} point={point} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
