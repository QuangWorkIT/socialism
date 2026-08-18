import React from 'react';
import { motion } from 'framer-motion';
import { SectionTitle } from '../components/SectionTitle';
import { ArrowDown, AlertTriangle, XCircle, CheckCircle2 } from 'lucide-react';

export const Section02Problem: React.FC = () => {
  return (
    <section
      id="section-2"
      className="presentation-section flex flex-col justify-center p-6 md:p-12 max-w-7xl mx-auto pt-24 lg:pb-10"
    >
      <SectionTitle
        sectionNumber={2}
        categoryTag="VẤN ĐỀ LOGIC HỌC"
        title="VẤN ĐỀ NẰM Ở ĐÂU?"
        subtitle="Phân tích ngụy biện logic khi đồng nhất tiền đề lý luận chung với con đường lịch sử cụ thể."
      />

      {/* Logical Chain Diagram */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Column: False Deduction Chain */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6 bg-paper-light border border-academic-border p-6 rounded-xl shadow-academic flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between text-xs font-mono font-bold text-academic-gray uppercase mb-4 border-b border-academic-border/50 pb-2">
              <span>CHUỖI LOGIC ĐANG BỊ NGỢI NGHI</span>
              <span className="text-burgundy">LỖI SUY LUẬN</span>
            </div>

            <div className="space-y-3 font-sans text-sm">
              <div className="p-3 bg-paper border border-academic-border/60 rounded flex items-start space-x-3">
                <span className="font-mono text-xs font-bold text-academic-gray mt-0.5">01</span>
                <div>
                  <span className="font-semibold text-charcoal block">Mác phân tích CNTB phát triển</span>
                  <span className="text-xs text-academic-gray">Mác nghiên cứu các quy luật phát triển tại Tây Âu nơi công nghiệp hóa cao.</span>
                </div>
              </div>

              <div className="flex justify-center text-academic-gray">
                <ArrowDown className="w-4 h-4" />
              </div>

              <div className="p-3 bg-paper border border-academic-border/60 rounded flex items-start space-x-3">
                <span className="font-mono text-xs font-bold text-academic-gray mt-0.5">02</span>
                <div>
                  <span className="font-semibold text-charcoal block">CNXH cần tiền đề LLSX phát triển</span>
                  <span className="text-xs text-academic-gray">CNXH đòi hỏi cơ sở vật chất - kỹ thuật hiện đại.</span>
                </div>
              </div>

              <div className="flex justify-center text-academic-gray">
                <ArrowDown className="w-4 h-4" />
              </div>

              <div className="p-3 bg-paper border border-academic-border/60 rounded flex items-start space-x-3">
                <span className="font-mono text-xs font-bold text-academic-gray mt-0.5">03</span>
                <div>
                  <span className="font-semibold text-charcoal block">Nga / Trung Quốc / Việt Nam</span>
                  <span className="text-xs text-academic-gray">Chưa trải qua giai đoạn phát triển tư bản chủ nghĩa hoàn chỉnh.</span>
                </div>
              </div>

              <div className="flex justify-center text-burgundy">
                <ArrowDown className="w-4 h-4 animate-bounce" />
              </div>

              <div className="p-3 bg-burgundy/10 border border-burgundy/30 rounded flex items-center justify-between text-burgundy">
                <div className="flex items-center space-x-2 font-bold font-mono">
                  <XCircle className="w-4 h-4" />
                  <span>KẾT LUẬN VỘI VÃ: “VẬY MÁC SAI?”</span>
                </div>
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 bg-burgundy text-white rounded">
                  NGỤY BIỆN
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Dynamic Reveal of Real Problem */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-6 bg-paper-light border-2 border-burgundy/40 p-6 md:p-8 rounded-xl shadow-academic flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center space-x-2 text-xs font-mono font-bold text-burgundy uppercase mb-4">
              <AlertTriangle className="w-4 h-4 text-burgundy" />
              <span>BẢN CHẤT LỖI TƯ DUY</span>
            </div>

            <h3 className="text-2xl md:text-3xl font-extrabold font-sans text-burgundy leading-snug uppercase mb-4">
              KHÔNG THỂ SUY RA TRỰC TIẾP NHƯ VẬY.
            </h3>

            <p className="text-base text-charcoal font-sans leading-relaxed mb-6">
              Chuỗi suy luận trên đã vi phạm nguyên tắc triết học khi <strong className="text-burgundy">đồng nhất hai khái niệm khác nhau</strong> trong lịch sử:
            </p>

            <div className="space-y-4">
              <div className="p-4 bg-paper border-l-4 border-l-burgundy rounded-r shadow-sm">
                <span className="text-xs font-mono font-bold text-burgundy uppercase block mb-1">
                  VẤN ĐỀ 01
                </span>
                <span className="text-lg font-bold font-sans text-charcoal block">
                  Tiền đề lý luận chung
                </span>
                <span className="text-xs text-academic-gray mt-1 block">
                  Quy luật chung về sự phát triển của các hình thái kinh tế - xã hội loài người.
                </span>
              </div>

              <div className="p-4 bg-paper border-l-4 border-l-ochre rounded-r shadow-sm">
                <span className="text-xs font-mono font-bold text-ochre uppercase block mb-1">
                  VẤN ĐỀ 02
                </span>
                <span className="text-lg font-bold font-sans text-charcoal block">
                  Con đường lịch sử cụ thể
                </span>
                <span className="text-xs text-academic-gray mt-1 block">
                  Điều kiện kinh tế, chính trị, văn hóa và bối cảnh quốc tế riêng biệt của từng quốc gia.
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-academic-border/60 flex items-center space-x-2 text-xs font-medium text-charcoal">
            <CheckCircle2 className="w-4 h-4 text-burgundy flex-shrink-0" />
            <span>Việc không trải qua CNTB phát triển không hề bác bỏ quy luật vận động của lịch sử.</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
