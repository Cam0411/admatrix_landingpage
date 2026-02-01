
import React, { useState, memo, useCallback } from 'react';
import BoldQuotes from './BoldQuotes';

const faqItems = [
    { question: "Dữ liệu của tôi nằm ở đâu? (Data Ownership)", answer: [
        "Dữ liệu thuộc toàn quyền sở hữu của bạn và được lưu trữ trong kho dữ liệu của bạn (BigQuery, Snowflake, AWS).",
        "Hệ thống Admatrix hỗ trợ kiến trúc Zero-copy, cho phép xử lý dữ liệu trực tiếp tại nguồn mà không cần sao chép, đảm bảo an toàn và bảo mật."
    ]},
    { question: "Khả năng 'Identity Resolution' (Hợp nhất định danh) hoạt động như thế nào?", answer: "Admatrix sử dụng thuật toán hợp nhất định danh đa điểm để xây dựng hồ sơ khách hàng 360 độ (Customer 360) từ các nguồn dữ liệu phân mảnh, giúp bạn thấu hiểu hành trình khách hàng một cách toàn diện." },
    { question: "Nền tảng có sẵn sàng cho kỷ nguyên Agentic AI không?", answer: [
        "Admatrix được xây dựng với API mở và lớp ngữ nghĩa thông minh, cho phép các AI Agent thế hệ mới có thể truy cập, 'hiểu' và tự động thực thi chiến dịch, giúp đội ngũ của bạn rảnh tay để tập trung vào sáng tạo."
    ]},
    { question: "Độ trễ của dữ liệu từ khi phát sinh đến khi kích hoạt là bao lâu?", answer: [
        "Nền tảng Admatrix có khả năng xử lý ở mức Real-time (mili giây) hoặc Near Real-time. Khách hàng vừa rời web, một ưu đãi cá nhân hóa đã có thể được gửi đi tức thì."
    ]},
    { question: "Giải pháp đáp ứng Nghị định 13 (Việt Nam) và các tiêu chuẩn bảo mật 2026 ra sao?", answer: [
        "Chúng tôi tích hợp sẵn cơ chế quản lý sự đồng ý (Consent Management), mã hóa đầu cuối và các giao thức bảo mật cấp doanh nghiệp, giúp bạn kinh doanh an toàn và tuân thủ tuyệt đối các quy định về dữ liệu."
    ]},
    { question: "Marketer (không biết code) có tự sử dụng được không?", answer: [
        "Với giao diện kéo thả (No-code) và khả năng truy vấn bằng ngôn ngữ tự nhiên, bất kỳ Marketer nào cũng có thể tự khai thác insight mà không cần biết một dòng code."
    ]},
    { question: "Bạn đo lường 'Incremental Lift' (Tăng trưởng thực tế) như thế nào?", answer: [
        "Hệ thống hỗ trợ thử nghiệm A/B Testing ở cấp độ dữ liệu, giúp bạn đo lường và chứng minh được sự tăng trưởng doanh thu thực tế đến từ việc triển khai các hoạt động trên nền tảng MDP."
    ]},
    { question: "Chi phí sẽ tăng trưởng như thế nào theo quy mô dữ liệu?", answer: [
        "Mô hình giá của chúng tôi tách biệt rõ ràng giữa chi phí nền tảng và chi phí hạ tầng (cloud của bạn), giúp bạn kiểm soát ngân sách hiệu quả và có thể dự đoán được."
    ]},
    { question: "Khả năng kết nối (Activation) với hệ sinh thái quảng cáo hiện có?", answer: [
        "Giá trị của MDP thể hiện qua khả năng tích hợp liền mạch với hệ sinh thái công nghệ của bạn. Admatrix có sẵn các đầu nối (Connector) hai chiều mạnh mẽ tới Facebook, Google, Tiktok, CRM, Email... để đảm bảo dòng dữ liệu luôn thông suốt."
    ]},
    { question: "Thời gian để thấy được giá trị đầu tiên (Time to Value) là bao lâu?", answer: [
        "Lộ trình triển khai của chúng tôi được chia thành các giai đoạn 'thắng nhanh' (Quick-wins), giúp bạn thấy được kết quả đo lường được trong vòng 3-6 tháng đầu tiên."
    ]}
];

const AccordionItem: React.FC<{ item: typeof faqItems[0]; isOpen: boolean; onClick: (index: number) => void; index: number; }> = memo(({ item, isOpen, onClick, index }) => {
    const handleClick = useCallback(() => onClick(index), [index, onClick]);

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200/80 overflow-hidden transition-all duration-300 hover:shadow-lg">
            <button
                className="w-full flex justify-between items-center text-left py-5 px-6 gap-4"
                onClick={handleClick}
                aria-expanded={isOpen}
            >
                <span className="text-base md:text-lg font-semibold text-gray-800">{item.question}</span>
                <span className="rounded-full border border-gray-300 w-8 h-8 flex items-center justify-center shrink-0">
                    <i className={`fas fa-chevron-down text-gray-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}></i>
                </span>
            </button>
            <div
                className={`grid transition-all duration-500 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
            >
                <div className="overflow-hidden">
                    <div className="px-6 pb-5 text-gray-800 space-y-3 font-semibold leading-relaxed text-base">
                        {Array.isArray(item.answer)
                            ? item.answer.map((p, i) => <p key={i}><BoldQuotes text={p} /></p>)
                            : <p><BoldQuotes text={item.answer} /></p>}
                    </div>
                </div>
            </div>
        </div>
    );
});

const FaqSection: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);
    const [showAll, setShowAll] = useState(false);

    const handleToggle = useCallback((index: number) => {
        setOpenIndex(openIndex => openIndex === index ? null : index);
    }, []);

    const displayedItems = showAll ? faqItems : faqItems.slice(0, 5);

  return (
    <section id="faq" className="py-16 md:py-20 bg-slate-50/70">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Những Câu Hỏi Quan Trọng Về Nền Tảng Dữ Liệu Marketing (MDP)</h2>
           <p className="text-lg text-gray-600 max-w-3xl mx-auto mt-4 leading-relaxed">
               Đây là những câu hỏi cốt lõi giúp bạn đánh giá và lựa chọn nhà cung cấp giải pháp dữ liệu phù hợp với doanh nghiệp của mình.
           </p>
        </div>
        
        <div className="max-w-3xl mx-auto space-y-4">
            {displayedItems.map((item, index) => (
                <AccordionItem
                    key={index}
                    item={item}
                    isOpen={openIndex === index}
                    onClick={handleToggle}
                    index={index}
                />
            ))}
        </div>
        
        {faqItems.length > 5 && (
            <div className="mt-8 text-center">
                <button 
                    onClick={() => setShowAll(!showAll)}
                    className="font-semibold text-blue-600 hover:text-blue-800 transition-colors"
                >
                    {showAll ? 'Thu gọn' : 'Xem thêm 5 câu hỏi'}
                    <i className={`fas fa-chevron-down ml-2 transition-transform duration-300 ${showAll ? 'rotate-180' : ''}`}></i>
                </button>
            </div>
        )}
      </div>
    </section>
  );
};

export default FaqSection;
