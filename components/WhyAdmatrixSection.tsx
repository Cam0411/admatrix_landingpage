
import React from 'react';
import BoldQuotes from './BoldQuotes';

const FeaturePoint: React.FC<{ icon: string; title: string; text: string }> = ({ icon, title, text }) => (
  <div className="flex items-start">
    <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center mr-4 shrink-0">
      <i className={`fas ${icon} text-2xl text-blue-600`}></i>
    </div>
    <div>
      <h4 className="font-bold text-xl text-gray-800">{title}</h4>
      <p className="text-gray-700 font-semibold"><BoldQuotes text={text} /></p>
    </div>
  </div>
);

const WhyAdmatrixSection: React.FC = () => {
  return (
    <section id="why-admatrix" className="py-16 md:py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Từ Vận Hành Thủ Công sang <span className="text-blue-600">Giám Sát Bằng AI</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Vai trò của bạn không phải là <BoldQuotes text='"chạy ads"' />, mà là cung cấp nhiên liệu cho AI.<br />Nhiên liệu đó chính là <span className="font-bold text-gray-700">Dữ liệu nội bộ chính xác</span>.
          </p>
        </div>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column: Image */}
          <div>
            <img 
              src="https://ik.imagekit.io/39wvgoqre/Landing%20page%20lead%20magnet/MDP-717x400.png?updatedAt=1769687245873" 
              alt="Admatrix MDP Architecture Diagram"
              className="rounded-2xl shadow-xl w-full h-auto"
            />
          </div>
          {/* Right Column: Text Content */}
          <div className="space-y-6">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900">Admatrix MDP: Nền Tảng Dữ Liệu Hợp Nhất Cho Doanh Nghiệp Bán Lẻ</h3>
            <p className="text-gray-800 text-lg leading-relaxed font-semibold">
              Thay vì những file Excel rời rạc, kiến trúc MDP (Marketing Data Platform) hoạt động như một trung tâm dữ liệu tập trung, hợp nhất mọi nguồn dữ liệu, mang lại cho bạn một nguồn sự thật duy nhất.
            </p>
            <div className="space-y-6 pt-4">
              <FeaturePoint 
                icon="fa-brain"
                title='Quyết định dựa trên sự thật'
                text='Không còn chỗ cho "ước lượng". Lỗ là lỗ, lãi là lãi. Ra quyết định dựa trên sự thật, không phải cảm tính.'
              />
              <FeaturePoint 
                icon="fa-bullseye"
                title='Tư duy tối ưu hóa lợi nhuận'
                text='Dùng dữ liệu để tìm ra kênh/sản phẩm hiệu quả nhất và dồn lực vào đó để tối ưu hóa lợi nhuận.'
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyAdmatrixSection;
