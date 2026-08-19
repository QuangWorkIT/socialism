import React from 'react';
import { motion } from 'framer-motion';
import { SectionTitle } from '../components/SectionTitle';
import { ArrowDown, Check, X, RefreshCw } from 'lucide-react';

export const Section07ProductionRelations: React.FC = () => {
  return (
    <section
      id="section-7"
      className="presentation-section flex flex-col justify-center p-6 md:p-12 lg:p-16 max-w-7xl mx-auto pt-24 pb-20"
    >
      <SectionTitle
        sectionNumber={7}
        categoryTag="QUY LUẬT BIỆN CHỨNG"
        title="KHÔNG THỂ XÂY DỰNG QUAN HỆ SẢN XUẤT TÁCH RỜI LỰC LƯỢNG SẢN XUẤT"
        subtitle="Quy luật về sự phù hợp của quan hệ sản xuất với trình độ phát triển của lực lượng sản xuất."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

        {/* Central Core Diagram */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 bg-paper-light border border-academic-border p-6 md:p-8 rounded-xl shadow-academic text-center flex flex-col justify-between"
        >
          <div>
            <div className="text-xs font-mono font-bold text-academic-gray uppercase mb-4 tracking-widest">
              SƠ ĐỒ QUY LUẬT BIỆN CHỨNG TRONG KINH TẾ CHÍNH TRỊ:
            </div>

            {/* Visual Image Banner for Diagram */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="relative overflow-hidden rounded-xl border border-academic-border/80 bg-paper-dark aspect-[16/10] group shadow-sm">
                <img
                  src="/luc_luong.jpg"
                  alt="Lực lượng sản xuất"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-95"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-transparent to-transparent p-2.5 flex items-end justify-center">
                  <span className="font-mono text-[10px] font-bold text-ochre-light uppercase tracking-wider">
                    LỰC LƯỢNG SẢN XUẤT
                  </span>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-xl border border-academic-border/80 bg-paper-dark aspect-[16/10] group shadow-sm">
                <img
                  src="/quan_he_sx.jpg"
                  alt="Quan hệ sản xuất"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-95"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-transparent to-transparent p-2.5 flex items-end justify-center">
                  <span className="font-mono text-[10px] font-bold text-burgundy-light uppercase tracking-wider">
                    QUAN HỆ SẢN XUẤT
                  </span>
                </div>
              </div>
            </div>

            {/* Node 1: LLSX */}
            <div className="p-3 bg-paper border-2 border-charcoal/80 rounded-lg max-w-xs mx-auto font-bold font-sans text-sm md:text-base text-charcoal shadow-sm uppercase">
              LỰC LƯỢNG SẢN XUẤT (LLSX)
            </div>

            <div className="flex justify-center text-charcoal my-10">
              <ArrowDown className="w-7 h-7" />
            </div>

            {/* Node 2: QHSX */}
            <div className="p-3 bg-paper border-2 border-ochre rounded-lg max-w-xs mx-auto font-bold font-sans text-sm md:text-base text-charcoal shadow-sm uppercase">
              QUAN HỆ SẢN XUẤT (QHSX)
            </div>

            <div className="flex justify-center text-charcoal my-10">
              <ArrowDown className="w-7 h-7" />
            </div>
          </div>

          {/* Branching Nodes */}
          <div className="grid grid-cols-2 gap-4 mt-2">
            {/* Suitable path */}
            <div className="p-3.5 bg-burgundy/5 border border-burgundy/30 rounded-lg flex flex-col items-center">
              <div className="flex items-center space-x-1 text-xs font-mono font-bold text-burgundy mb-1">
                <Check className="w-4 h-4" />
                <span>PHÙ HỢP</span>
              </div>
              <ArrowDown className="w-4 h-4 text-burgundy my-1" />
              <span className="font-bold text-xs md:text-sm text-burgundy uppercase font-sans">
                THÚC ĐẨY LLSX PHÁT TRIỂN
              </span>
            </div>

            {/* Unsuitable path */}
            <div className="p-3.5 bg-paper border border-academic-border rounded-lg flex flex-col items-center">
              <div className="flex items-center space-x-1 text-xs font-mono font-bold text-academic-gray mb-1">
                <X className="w-4 h-4" />
                <span>KHÔNG PHÙ HỢP</span>
              </div>
              <ArrowDown className="w-4 h-4 text-academic-gray my-1" />
              <span className="font-bold text-xs md:text-sm text-academic-gray uppercase font-sans">
                KÌM HÃM LLSX PHÁT TRIỂN
              </span>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Pre-Doi Moi Historical Experience */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-5 bg-paper-light border-l-4 border-l-burgundy border-y border-r border-academic-border p-6 rounded-xl shadow-academic flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center space-x-2 text-xs font-mono font-bold text-burgundy uppercase mb-3">
              <RefreshCw className="w-4 h-4" />
              <span>BÀI HỌC THỰC TIỄN VIỆT NAM GIAI ĐOẠN TIỀN ĐỔI MỚI</span>
            </div>

            <h3 className="text-lg md:text-xl font-bold font-sans text-charcoal mb-4 uppercase">
              SỰ ĐIỀU CHỈNH NHẬN THỨC THEO QUY LUẬT
            </h3>

            {/* Image Illustration */}
            <div className="overflow-hidden rounded-xl border border-academic-border/80 bg-paper-dark mb-4 aspect-[16/9] relative group shadow-sm">
              <img
                src="/nong_nghiep.jpg"
                alt="Bài học thực tiễn Tiền Đổi mới"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-transparent to-transparent p-3 flex items-end">
                <span className="text-xs font-bold text-white uppercase font-sans">
                  Thực tiễn LLSX & QHSX Tiền Đổi mới
                </span>
              </div>
            </div>

            <div className="space-y-3 font-sans text-xs md:text-sm">
              <div className="p-3 bg-paper border border-academic-border/60 rounded">
                <span className="font-semibold text-charcoal">Trình độ LLSX thực tế còn thấp</span>
              </div>
              <div className="p-3 bg-paper border border-academic-border/60 rounded">
                <span className="font-semibold text-academic-gray">Quan hệ kinh tế vội vã vượt quá trình độ LLSX</span>
              </div>
              <div className="p-3 bg-paper border border-academic-border/60 rounded">
                <span className="font-semibold text-academic-gray">Hiệu quả kinh tế chưa đạt kỳ vọng mong muốn</span>
              </div>
              <div className="p-3 bg-burgundy/10 border border-burgundy/30 rounded font-bold text-burgundy uppercase">
                YÊU CẦU TẤT YẾU PHẢI TIẾN HÀNH ĐỔI MỚI
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-academic-border/60 text-xs font-normal text-academic-gray leading-relaxed">
            “Một trong những bài học quan trọng trước Đổi mới là yêu cầu phải điều chỉnh quan hệ sản xuất phù hợp hơn với trình độ phát triển của lực lượng sản xuất.”
          </div>
        </motion.div>

      </div>
    </section>
  );
};

