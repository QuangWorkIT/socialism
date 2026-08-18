import React from 'react';
import { motion } from 'framer-motion';
import { SectionTitle } from '../components/SectionTitle';
import { ArrowDown, CheckCircle } from 'lucide-react';

export const Section03Transition: React.FC = () => {
  return (
    <section
      id="section-3"
      className="presentation-section flex flex-col justify-center p-6 md:p-12 lg:px-16 max-w-7xl mx-auto pt-24 pb-20"
    >
      <SectionTitle
        sectionNumber={3}
        categoryTag="THỜI KỲ QUÁ ĐỘ"
        title="CÁC QUỐC GIA KHÔNG CÓ CÙNG ĐIỂM XUẤT PHÁT"
        subtitle="Sự phân hóa về hình thức và thời gian của thời kỳ quá độ lên chủ nghĩa xã hội."
      />

      {/* Two Column Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        
        {/* LEFT COLUMN: CNTB PHÁT TRIỂN CAO */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-paper-light border border-academic-border p-6 md:p-8 rounded-xl shadow-academic relative flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between border-b border-academic-border pb-3 mb-4">
              <span className="text-xs font-mono font-bold text-academic-gray uppercase">
                TRƯỜNG HỢP 01
              </span>
              <span className="text-xs font-mono bg-academic-border/40 text-charcoal px-2 py-0.5 rounded">
                QUÁ ĐỘ TRỰC TIẾP
              </span>
            </div>

            <h3 className="text-xl md:text-2xl font-bold font-sans text-charcoal mb-4 uppercase">
              CNTB PHÁT TRIỂN CAO
            </h3>

            {/* Vertical Flow */}
            <div className="space-y-3 font-sans text-sm">
              <div className="p-3 bg-paper border border-academic-border/60 rounded">
                <span className="font-semibold text-charcoal block">LLSX phát triển</span>
              </div>
              <div className="flex justify-center text-academic-gray">
                <ArrowDown className="w-4 h-4" />
              </div>

              <div className="p-3 bg-paper border border-academic-border/60 rounded">
                <span className="font-semibold text-charcoal block">Công nghiệp phát triển</span>
              </div>
              <div className="flex justify-center text-academic-gray">
                <ArrowDown className="w-4 h-4" />
              </div>

              <div className="p-3 bg-paper border border-academic-border/60 rounded">
                <span className="font-semibold text-charcoal block">Cơ sở vật chất – kỹ thuật cao</span>
              </div>
              <div className="flex justify-center text-academic-gray">
                <ArrowDown className="w-4 h-4" />
              </div>

              <div className="p-3 bg-academic-border/40 border border-academic-border rounded font-bold text-charcoal text-center">
                QUÁ ĐỘ NGHỊCH BIẾN NHANH LÊN CNXH
              </div>
            </div>
          </div>

          <div className="mt-6 pt-3 border-t border-academic-border/60 text-xs text-academic-gray">
            * Áp dụng lý thuyết thuần túy cho các nước tư bản công nghiệp tiên tiến.
          </div>
        </motion.div>

        {/* RIGHT COLUMN: CHƯA TRẢI QUA CNTB PHÁT TRIỂN */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-paper-light border-2 border-burgundy/60 p-6 md:p-8 rounded-xl shadow-academic relative flex flex-col justify-between"
        >
          {/* Highlight Badge */}
          <div className="absolute -top-3 right-6 bg-burgundy text-white text-[11px] font-mono font-bold uppercase px-3 py-1 rounded-full shadow-sm flex items-center space-x-1">
            <CheckCircle className="w-3.5 h-3.5" />
            <span>VIỆT NAM THUỘC TRƯỜNG HỢP NÀY</span>
          </div>

          <div>
            <div className="flex items-center justify-between border-b border-academic-border pb-3 mb-4">
              <span className="text-xs font-mono font-bold text-burgundy uppercase">
                TRƯỜNG HỢP 02
              </span>
              <span className="text-xs font-mono bg-burgundy/10 text-burgundy px-2 py-0.5 rounded font-bold">
                QUÁ ĐỘ GIÁN TIẾP
              </span>
            </div>

            <h3 className="text-xl md:text-2xl font-bold font-sans text-burgundy mb-4 uppercase">
              CHƯA TRẢI QUA CNTB PHÁT TRIỂN
            </h3>

            {/* Vertical Flow */}
            <div className="space-y-2.5 font-sans text-sm">
              <div className="p-2.5 bg-paper border border-burgundy/20 rounded">
                <span className="font-semibold text-charcoal block">LLSX thấp & Nền kinh tế lạc hậu</span>
              </div>
              <div className="flex justify-center text-burgundy">
                <ArrowDown className="w-3.5 h-3.5" />
              </div>

              <div className="p-2.5 bg-burgundy/5 border border-burgundy/20 rounded">
                <span className="font-bold text-burgundy block">Thời kỳ quá độ lâu dài</span>
              </div>
              <div className="flex justify-center text-burgundy">
                <ArrowDown className="w-3.5 h-3.5" />
              </div>

              <div className="p-2.5 bg-paper border border-burgundy/20 rounded">
                <span className="font-semibold text-charcoal block">Phát triển LLSX & Xây dựng cơ sở vật chất - kỹ thuật</span>
              </div>
              <div className="flex justify-center text-burgundy">
                <ArrowDown className="w-3.5 h-3.5" />
              </div>

              <div className="p-2.5 bg-burgundy text-white border border-burgundy rounded font-bold text-center uppercase tracking-wider">
                Từng bước xây dựng CNXH
              </div>
            </div>
          </div>

          <div className="mt-6 pt-3 border-t border-burgundy/20 text-xs font-semibold text-burgundy">
            Việt Nam lựa chọn con đường quá độ gián tiếp xuất phát từ bối cảnh lịch sử thực tế.
          </div>
        </motion.div>

      </div>

      {/* Explanatory Banner */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="p-5 bg-ochre/10 border border-ochre/30 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4"
      >
        <div>
          <h4 className="text-base md:text-lg font-bold text-charcoal font-sans">
            “Chưa trải qua CNTB phát triển” không đồng nghĩa với “không thể quá độ lên CNXH”.
          </h4>
          <p className="text-xs md:text-sm text-academic-gray mt-1 font-sans">
            Hình thức và thời gian của thời kỳ quá độ phụ thuộc vào điều kiện lịch sử cụ thể và xuất phát điểm của mỗi quốc gia.
          </p>
        </div>

        <div className="text-xs font-mono font-bold text-ochre bg-paper px-3 py-2 rounded border border-ochre/30 flex-shrink-0 self-start md:self-auto">
          QUY LUẬT TÍNH ĐA DẠNG CỦA LỊCH SỬ
        </div>
      </motion.div>
    </section>
  );
};
