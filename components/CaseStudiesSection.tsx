
import React, { useState } from 'react';

// FIX: Add explicit type `React.FC` to the `Highlight` component to allow it to accept React's special `key` prop.
const Highlight: React.FC<{ children: React.ReactNode }> = ({ children }) => <span className="font-bold text-amber-500">{children}</span>;

// An advanced parser to highlight numbers and bold text in quotes.
const RichTextParser: React.FC<{ text: string }> = ({ text }) => {
    if (!text) return null;

    // Regex to find numbers to highlight OR text in quotes to bold.
    const regex = /(\b\d[\d,.]*[%]?\b tỷ?|~\d+ triệu\/tháng|\d+-\d+%?|".*?"|'.*?')/g;
    const parts = text.split(regex);

    return (
        <>
            {parts.map((part, i) => {
                if (!part) return null;
                const isNumber = /(\b\d[\d,.]*[%]?\b tỷ?|~\d+ triệu\/tháng|\d+-\d+%?)/.test(part);
                const isQuote = (part.startsWith('"') && part.endsWith('"')) || (part.startsWith("'") && part.endsWith("'"));

                if (isNumber) {
                    return <Highlight key={i}>{part}</Highlight>;
                } else if (isQuote) {
                    return <strong key={i}>{part.slice(1, -1)}</strong>;
                } else {
                    return part;
                }
            })}
        </>
    );
};

const caseStudiesData = [
  {
    id: 'drpong',
    name: 'Dr.Pong',
    title: 'Mô hình tăng trưởng tinh gọn',
    story: [
      'Là một thương hiệu mới, Dr.Pong phải tối ưu chi phí ngay từ đầu. Thay vì dàn trải, họ dùng dữ liệu từ MDP để tìm ra kênh và sản phẩm hiệu quả nhất rồi dồn toàn lực vào đó.',
      'Kết quả? Tăng trưởng từ 0 lên 10 tỷ/tháng trong 3 năm với đội ngũ chỉ 15-18 người.'
    ],
  },
  {
    id: 'somehow',
    name: 'Somehow',
    title: 'Tối ưu chi phí Marketing',
    story: [
      'Somehow từng chi ~300 triệu/tháng cho quảng cáo Facebook nhưng không đo lường được hiệu quả ra đơn.',
      'Sau khi dùng Admatrix MDP để so khớp chi phí và doanh thu, họ đã tự tin cắt giảm các chiến dịch "đốt tiền", giúp chi phí quảng cáo giảm 40-50% mà doanh thu vẫn giữ vững.'
    ],
  },
  {
    id: '160store',
    name: '160 Store',
    title: 'Quản trị vận hành toàn diện',
    story: [
      'Với quy mô lớn và nhiều cửa hàng, 160 Store cần một giải pháp quản trị chặt chẽ.',
      'Họ đã sử dụng toàn bộ phân hệ của MDP (Kho, Marketing, CSKH, KPI) và xây dựng thành công văn hóa "nói chuyện bằng dữ liệu", giúp kiểm soát tốt dòng tiền và duy trì vị thế vững chắc trên thị trường.'
    ],
  },
  {
    id: 'nshop',
    name: 'N-shop',
    title: 'Bài học về tự xây dựng hệ thống',
    story: [
      'Ban đầu, N-shop cho rằng việc xây dựng hệ thống dữ liệu là đơn giản và quyết định tự làm in-house. Họ đã tuyển 2 nhân sự IT (~60 triệu/tháng) nhưng sau 5 tháng, hệ thống vẫn không thể vận hành.',
      'Cuối cùng, họ đã phải quay lại sử dụng MDP sau khi nhận ra sự phức tạp của việc xử lý dữ liệu đa sàn.'
    ],
  },
  {
    id: 'stella',
    name: 'Stella',
    title: 'Phân tích và tái cấu trúc mô hình kinh doanh',
    story: [
      'Stella có doanh thu lớn nhưng tỷ lệ khách hàng quay lại rất thấp (Shopee 8%, TikTok 0%).',
      'MDP đã phân tích và chỉ ra rủi ro "doanh thu cao nhưng lợi nhuận âm": chỉ cần sàn tăng phí hoặc ads đắt lên là sẽ lỗ. Bức tranh này đã giúp họ thay đổi chiến lược từ tìm kiếm khách hàng mới sang giữ chân và phát triển khách hàng hiện tại.'
    ],
  },
];

const CaseStudiesSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState(caseStudiesData[0].id);
  const activeCase = caseStudiesData.find(cs => cs.id === activeTab);

  return (
    <section id="casestudy" className="py-16 md:py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Câu Chuyện Thành Công</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Tham khảo các case study thực tế từ những doanh nghiệp đã triển khai thành công Admatrix MDP.
          </p>
        </div>
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Tabs */}
          <div className="lg:w-1/4 flex lg:flex-col overflow-x-auto lg:overflow-visible pb-4 lg:pb-0">
            {caseStudiesData.map(cs => (
              <button
                key={cs.id}
                onClick={() => setActiveTab(cs.id)}
                className={`text-left w-full p-4 rounded-lg text-base md:text-lg font-semibold whitespace-nowrap transition-colors duration-300 ${
                  activeTab === cs.id
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:bg-slate-100'
                }`}
              >
                {cs.name}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="lg:w-3/4">
            {activeCase && (
              <div className="bg-white border border-gray-200/80 rounded-2xl p-8 animate-fade-in shadow-lg min-h-[300px]">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">{activeCase.title}</h3>
                <p className="text-purple-600 text-xl font-semibold mb-6">{activeCase.name}</p>
                <div className="text-gray-800 leading-relaxed space-y-3 font-semibold text-lg">
                    {activeCase.story.map((p, i) => (
                        <p key={i} className="flex items-start">
                            <span className="mr-3 mt-1.5">-</span>
                            <span><RichTextParser text={p} /></span>
                        </p>
                    ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
       <style>{`
        .animate-fade-in {
            animation: fadeIn 0.5s ease-in-out;
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
       `}</style>
    </section>
  );
};

export default CaseStudiesSection;
