import React from 'react';
import { motion } from 'framer-motion';
import { SectionTitle } from '../components/SectionTitle';
import { ConceptCard } from '../components/ConceptCard';
import { ArrowRight, AlertCircle } from 'lucide-react';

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
        subtitle="Ba đặc trưng nền tảng chi phối quy luật và tốc độ bước đi của thời kỳ quá độ tại Việt Nam."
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

      {/* Bottom Synthesis Path */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="p-6 bg-paper-light border-2 border-burgundy/40 rounded-xl shadow-academic flex flex-col md:flex-row items-center justify-between gap-6"
      >
        <div className="flex items-center space-x-4">
          <div className="p-3 bg-burgundy/10 rounded-full text-burgundy flex-shrink-0">
            <AlertCircle className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-mono font-bold text-burgundy uppercase block mb-1">
              RÚT RA KẾT LUẬN QUY LUẬT
            </span>
            <h4 className="text-lg md:text-xl font-bold font-sans text-charcoal uppercase">
              XUẤT PHÁT ĐIỂM THẤP
            </h4>
          </div>
        </div>

        <div className="hidden md:flex items-center text-ochre">
          <ArrowRight className="w-8 h-8" />
        </div>

        <div className="bg-burgundy text-white p-4 rounded-lg text-center font-extrabold font-sans text-sm md:text-base tracking-wide uppercase w-full md:w-auto">
          KHÔNG THỂ “NHẢY CÓC” MỌI QUÁ TRÌNH PHÁT TRIỂN
        </div>
      </motion.div>
    </section>
  );
};
