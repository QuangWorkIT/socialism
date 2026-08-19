import React from 'react';
import { SectionTitle } from '../components/SectionTitle';
import { ConceptCard } from '../components/ConceptCard';

export const Section04VietnamContext: React.FC = () => {
  return (
    <section
      id="section-4"
      className="presentation-section flex flex-col justify-center p-6 md:p-12 lg:p-16 max-w-7xl mx-auto pt-24 pb-20"
    >
      <SectionTitle
        sectionNumber={4}
        categoryTag="THỰC TIỄN VIỆT NAM"
        title="VIỆT NAM BƯỚC VÀO THỜI KỲ QUÁ ĐỘ VỚI ĐIỂM XUẤT PHÁT THẤP"
        subtitle="Đặc trưng nền tảng chi phối quy luật và tốc độ bước đi của thời kỳ quá độ tại Việt Nam."
      />

      {/* 3 Minimal Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <ConceptCard
          number="THỰC TRẠNG 01"
          title="LỰC LƯỢNG SẢN XUẤT THẤP"
          description="Nền kinh tế chủ yếu là nông nghiệp, sản xuất nhỏ chiếm tỷ trọng lớn, trình độ công nghệ và kỹ thuật sản xuất còn nhiều lạc hậu."
          highlight="Nông nghiệp tự cung tự cấp chiếm đa số"
          delay={0.1}
        />

        <ConceptCard
          number="THỰC TRẠNG 02"
          title="CƠ SỞ VẬT CHẤT HẠN CHẾ"
          description="Công nghiệp nhỏ bé, hệ thống cơ sở hạ tầng giao thông, năng lượng và năng lực sản xuất chưa đáp ứng được yêu cầu phát triển hiện đại."
          highlight="Cơ sở hạ tầng yếu kém"
          delay={0.2}
        />

        <ConceptCard
          number="THỰC TRẠNG 03"
          title="HẬU QUẢ CHIẾN TRANH"
          description="Trải qua nhiều năm chiến tranh kéo dài, để lại những tổn thất nghiêm trọng về nguồn lực, cơ sở vật chất và năng lực sản xuất của đất nước."
          highlight="Tổn thất lớn về tiềm lực"
          delay={0.3}
        />
      </div>
    </section>
  );
};
