import React from 'react';
import { motion } from 'framer-motion';
import { SectionTitle } from '../components/SectionTitle';
import { Timeline } from '../components/Timeline';
import { Plus, ArrowDown } from 'lucide-react';

export const Section08DoiMoi: React.FC = () => {
  return (
    <section
      id="section-8"
      className="presentation-section flex flex-col justify-center p-6 md:p-12 lg:p-16 max-w-7xl mx-auto pt-24 pb-20"
    >
      <SectionTitle
        sectionNumber={8}
        categoryTag="BƯỚC NGOẶT THỰC TIỄN"
        title="TỪ KINH NGHIỆM THỰC TIỄN ĐẾN ĐỔI MỚI"
        subtitle="Quá trình nhận thức lại quy luật khách quan qua các kỳ Đại hội Đảng toàn quốc."
      />

      {/* Interactive Congress Timeline */}
      <Timeline />

      {/* Main Synthesis Formula Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mt-6 p-6 bg-paper-light border-2 border-ochre rounded-xl shadow-academic"
      >
        <div className="text-xs font-mono font-bold text-ochre uppercase tracking-widest mb-4 text-center md:text-left">
          CÔNG THỨC KHÁI QUÁT ĐƯỜNG LỐI ĐỔI MỚI VIỆT NAM:
        </div>

        <div className="grid grid-cols-1 md:grid-cols-7 gap-3 items-center text-center font-sans font-bold text-xs md:text-sm text-charcoal">
          
          <div className="p-3 bg-paper border border-academic-border rounded-lg uppercase">
            BỎ QUA CHẾ ĐỘ TBCN
          </div>

          <div className="text-ochre flex justify-center">
            <Plus className="w-5 h-5" />
          </div>

          <div className="p-3 bg-paper border border-academic-border rounded-lg uppercase">
            TIẾP THU THÀNH TỰU NHÂN LOẠI
          </div>

          <div className="text-ochre flex justify-center">
            <Plus className="w-5 h-5" />
          </div>

          <div className="p-3 bg-paper border border-academic-border rounded-lg uppercase">
            PHÁT TRIỂN LLSX
          </div>

          <div className="text-burgundy flex justify-center col-span-1 md:col-span-1">
            <ArrowDown className="w-5 h-5 md:-rotate-90" />
          </div>

          <div className="p-4 bg-burgundy text-white rounded-lg uppercase font-extrabold text-base shadow-md">
            ĐỔI MỚI
          </div>

        </div>

        <div className="mt-4 pt-3 border-t border-academic-border/60 text-center text-xs md:text-sm font-semibold text-charcoal font-sans">
          “Đi lên CNXH không đồng nghĩa với phủ nhận kinh tế thị trường hay phủ nhận vai trò của mọi thành phần kinh tế.”
        </div>
      </motion.div>
    </section>
  );
};
