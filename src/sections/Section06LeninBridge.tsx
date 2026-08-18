import React from 'react';
import { motion } from 'framer-motion';
import { SectionTitle } from '../components/SectionTitle';
import { QuoteBlock } from '../components/QuoteBlock';
import { ArrowRight, Layers } from 'lucide-react';

export const Section06LeninBridge: React.FC = () => {
  const bridgeSteps = [
    { title: "NỀN KINH TẾ TIỂU NÔNG", desc: "Xuất phát điểm lạc hậu", bg: "bg-paper" },
    { title: "HÌNH THỨC KINH TẾ TRUNG GIAN", desc: "Sử dụng CNTB Nhà nước", bg: "bg-ochre/10 border-ochre/30" },
    { title: "PHÁT TRIỂN SẢN XUẤT", desc: "Tăng cường năng lực hàng hóa", bg: "bg-paper" },
    { title: "PHÁT TRIỂN LỰC LƯỢNG SẢN XUẤT", desc: "Hiện đại hóa công nghệ", bg: "bg-paper" },
    { title: "CƠ SỞ VẬT CHẤT – KỸ THUẬT", desc: "Tạo tiền đề vững chắc", bg: "bg-paper" },
    { title: "CHỦ NGHĨA XÃ HỘI", desc: "Mục tiêu định hướng", bg: "bg-burgundy text-white" },
  ];

  return (
    <section
      id="section-5"
      className="presentation-section flex flex-col justify-center p-6 md:p-12 lg:p-16 max-w-7xl mx-auto pt-24 pb-20"
    >
      <SectionTitle
        sectionNumber={5}
        categoryTag="TƯ TƯỞNG LÊNIN"
        title="VÌ SAO LÊNIN NÓI PHẢI “BẮC NHỮNG CHIẾC CẦU NHỎ VỮNG CHẮC”?"
        subtitle="Lý luận về các nấc thang trung gian và chủ nghĩa tư bản nhà nước trong thời kỳ quá độ."
      />

      {/* Quote Block */}
      <QuoteBlock
        quote="Trong một nước tiểu nông, trước hết các đồng chí phải bắc những chiếc cầu nhỏ vững chắc, đi xuyên qua chủ nghĩa tư bản nhà nước, tiến lên chủ nghĩa xã hội."
        source="V.I. Lênin Toàn tập, Tập 44, tr. 89"
        contextNote="Chính sách Kinh tế mới (NEP) năm 1921"
      />

      {/* Abstract Animated Sequential Bridge Path */}
      <div className="my-8">
        <div className="flex items-center space-x-2 text-xs font-mono font-bold text-academic-gray uppercase mb-4">
          <Layers className="w-4 h-4 text-burgundy" />
          <span>SƠ ĐỒ CON ĐƯỜNG BẮC CẦU TRUNG GIAN (ABSTRACT PATH METAPHOR):</span>
        </div>

        {/* Path Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {bridgeSteps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.15 }}
              className="relative flex flex-col justify-between"
            >
              <div className={`p-4 rounded-xl border border-academic-border/70 shadow-sm h-full flex flex-col justify-between ${step.bg}`}>
                <div>
                  <span className="text-[10px] font-mono font-bold opacity-60 block mb-1">
                    BƯỚC 0{idx + 1}
                  </span>
                  <h4 className="font-bold font-sans text-xs md:text-sm uppercase leading-tight">
                    {step.title}
                  </h4>
                </div>

                <span className="text-[11px] opacity-75 font-sans mt-3 block border-t border-current/10 pt-2">
                  {step.desc}
                </span>
              </div>

              {/* Connecting line / arrow for larger screens */}
              {idx < bridgeSteps.length - 1 && (
                <div className="hidden lg:block absolute -right-2 top-1/2 -translate-y-1/2 z-10 text-ochre">
                  <ArrowRight className="w-4 h-4" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Key Takeaway Banner */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="p-4 bg-ochre/10 border-l-4 border-l-ochre rounded-r-lg text-xs md:text-sm font-semibold text-charcoal flex items-center justify-between"
      >
        <span>
          <strong className="text-ochre-dark uppercase font-mono mr-2">NHẬN THỨC CỐT LÕI:</strong>
          Chủ nghĩa tư bản nhà nước là một hình thức kinh tế trung gian cần thiết trong thời kỳ quá độ, không phải là mục tiêu cuối cùng.
        </span>
      </motion.div>
    </section>
  );
};
