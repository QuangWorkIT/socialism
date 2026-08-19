import React from 'react';
import { motion } from 'framer-motion';
import { SectionTitle } from '../components/SectionTitle';
import { XSquare, CheckSquare } from 'lucide-react';

export const Section05SkipCapitalism: React.FC = () => {
  return (
    <section
      id="section-6"
      className="presentation-section flex flex-col justify-center p-6 md:p-12 lg:p-16 max-w-7xl mx-auto pt-24 pb-20"
    >
      <SectionTitle
        sectionNumber={6}
        categoryTag="BẢN CHẤT LÝ LUẬN KHOA HỌC"
        title="“BỎ QUA CHẾ ĐỘ TBCN” NGHĨA LÀ GÌ?"
        subtitle="Phân định khoa học giữa việc phủ định quan hệ bóc lột với việc kế thừa thành tựu văn minh nhân loại."
        centered
      />

      {/* Visually Dominant Inequality Formula */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-paper-light border-2 border-burgundy p-6 md:p-10 rounded-2xl shadow-academic text-center mb-10 relative overflow-hidden"
      >
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12">
          
          {/* Concept A */}
          <div className="bg-burgundy/10 border border-burgundy/30 px-6 py-4 rounded-xl text-burgundy font-extrabold font-sans text-xl md:text-3xl tracking-tight uppercase">
            BỎ QUA CHẾ ĐỘ TBCN
          </div>

          {/* Animated Not Equal Sign */}
          <motion.div
            initial={{ scale: 0, rotate: -45 }}
            whileInView={{ scale: 1.2, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4, type: 'spring' }}
            className="text-4xl md:text-6xl font-black text-burgundy font-mono bg-paper p-3 rounded-full shadow-md border-2 border-burgundy my-2 md:my-0"
          >
            ≠
          </motion.div>

          {/* Concept B */}
          <div className="bg-academic-border/40 border border-academic-border px-6 py-4 rounded-xl text-charcoal font-extrabold font-sans text-xl md:text-3xl tracking-tight uppercase">
            BỎ QUA MỌI THÀNH TỰU CỦA CNTB
          </div>
        </div>

        <p className="mt-6 text-xs md:text-sm font-mono text-academic-gray uppercase tracking-widest">
          SỰ ĐỒNG NHẤT SAI LẦM VỀ MẶT KHÁI NIỆM SẼ DẪN ĐẾN SAI LẦM TRONG THỰC TIỄN
        </p>
      </motion.div>

      {/* Split Two-Side Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        
        {/* LEFT SIDE: BỎ QUA */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-paper-light border-l-4 border-l-burgundy border-y border-r border-academic-border p-6 rounded-xl shadow-academic"
        >
          <div className="flex items-center space-x-2 text-burgundy font-mono font-bold text-xs uppercase mb-4 border-b border-academic-border/60 pb-2">
            <XSquare className="w-4 h-4" />
            <span>NỘI DUNG NGHĨA LÀ “BỎ QUA”</span>
          </div>

          <h3 className="text-xl font-bold font-sans text-burgundy mb-4 uppercase">
            CÁC YẾU TỐ PHẢI BỎ QUA:
          </h3>

          <div className="flex flex-col space-y-3">
            {/* Card 1: Quan hệ sản xuất */}
            <div className="flex items-center space-x-3.5 p-3 rounded-xl bg-paper border border-academic-border/70 hover:border-burgundy/50 shadow-sm transition-all group">
              <div className="w-24 h-16 sm:w-28 sm:h-20 rounded-lg overflow-hidden flex-shrink-0 border border-academic-border/60 bg-paper-dark">
                <img
                  src="/quan_he.png"
                  alt="Quan hệ sản xuất TBCN"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold text-burgundy uppercase tracking-wider block mb-0.5">
                  1. QUAN HỆ SẢN XUẤT TBCN
                </span>
                <h4 className="font-bold text-xs sm:text-sm text-charcoal uppercase leading-snug">
                  Không xác lập vị trí thống trị của QHSX TBCN
                </h4>
                <p className="text-[11px] text-academic-gray mt-1 leading-normal">
                  Không để quan hệ bóc lột lao động làm thuê giữ vai trò chủ đạo toàn bộ nền kinh tế.
                </p>
              </div>
            </div>

            {/* Card 2: Kiến trúc thượng tầng */}
            <div className="flex items-center space-x-3.5 p-3 rounded-xl bg-paper border border-academic-border/70 hover:border-burgundy/50 shadow-sm transition-all group">
              <div className="w-24 h-16 sm:w-28 sm:h-20 rounded-lg overflow-hidden flex-shrink-0 border border-academic-border/60 bg-paper-dark">
                <img
                  src="/kien_truc.jpg"
                  alt="Kiến trúc thượng tầng TBCN"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold text-burgundy uppercase tracking-wider block mb-0.5">
                  2. KIẾN TRÚC THƯỢNG TẦNG TBCN
                </span>
                <h4 className="font-bold text-xs sm:text-sm text-charcoal uppercase leading-snug">
                  Không xác lập Kiến trúc thượng tầng TBCN
                </h4>
                <p className="text-[11px] text-academic-gray mt-1 leading-normal">
                  Phủ định thể chế chính trị và tư tưởng phục vụ cho quyền lợi của giai cấp tư sản.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* RIGHT SIDE: KHÔNG BỎ QUA */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-paper-light border-l-4 border-l-ochre border-y border-r border-academic-border p-6 rounded-xl shadow-academic"
        >
          <div className="flex items-center space-x-2 text-ochre font-mono font-bold text-xs uppercase mb-4 border-b border-academic-border/60 pb-2">
            <CheckSquare className="w-4 h-4 text-ochre" />
            <span>NỘI DUNG BẮT BUỘC “KẾ THỪA”</span>
          </div>

          <h3 className="text-xl font-bold font-sans text-ochre-dark mb-4 uppercase">
            THÀNH TỰU BẮC CẦU KẾ THỪA:
          </h3>

          {/* 3 Featured Image Row Cards */}
          <div className="flex flex-col space-y-3">
            {/* Card 1 */}
            <div className="flex items-center space-x-3.5 p-3 rounded-xl bg-paper border border-academic-border/70 hover:border-ochre/50 shadow-sm transition-all group">
              <div className="w-24 h-16 sm:w-28 sm:h-20 rounded-lg overflow-hidden flex-shrink-0 border border-academic-border/60 bg-paper-dark">
                <img
                  src="/khoa_hoc.jpg"
                  alt="Khoa học & Công nghệ"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold text-ochre uppercase tracking-wider block mb-0.5">
                  1. KHOA HỌC & CÔNG NGHỆ
                </span>
                <h4 className="font-bold text-xs sm:text-sm text-charcoal uppercase leading-snug">
                  Khoa học tiên tiến & Công nghệ hiện đại
                </h4>
                <p className="text-[11px] text-academic-gray mt-1 leading-normal">
                  Tiếp thu các phát minh khoa học, công nghệ tự động hóa và tri thức tiên tiến.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="flex items-center space-x-3.5 p-3 rounded-xl bg-paper border border-academic-border/70 hover:border-ochre/50 shadow-sm transition-all group">
              <div className="w-24 h-16 sm:w-28 sm:h-20 rounded-lg overflow-hidden flex-shrink-0 border border-academic-border/60 bg-paper-dark">
                <img
                  src="/san_xuat.jpg"
                  alt="Sản xuất & Quản lý"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold text-ochre uppercase tracking-wider block mb-0.5">
                  2. SẢN XUẤT & QUẢN LÝ
                </span>
                <h4 className="font-bold text-xs sm:text-sm text-charcoal uppercase leading-snug">
                  Kỹ thuật & Kinh nghiệm quản lý
                </h4>
                <p className="text-[11px] text-academic-gray mt-1 leading-normal">
                  Vận hành lực lượng sản xuất hiện đại, phương thức tổ chức và quản trị tiên tiến.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="flex items-center space-x-3.5 p-3 rounded-xl bg-paper border border-academic-border/70 hover:border-ochre/50 shadow-sm transition-all group">
              <div className="w-24 h-16 sm:w-28 sm:h-20 rounded-lg overflow-hidden flex-shrink-0 border border-academic-border/60 bg-paper-dark">
                <img
                  src="/van_minh.webp"
                  alt="Văn minh nhân loại"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold text-ochre uppercase tracking-wider block mb-0.5">
                  3. VĂN MINH NHÂN LOẠI
                </span>
                <h4 className="font-bold text-xs sm:text-sm text-charcoal uppercase leading-snug">
                  Giá trị văn minh & Thành tựu xã hội
                </h4>
                <p className="text-[11px] text-academic-gray mt-1 leading-normal">
                  Kế thừa thành tựu phát triển xã hội, văn hóa và văn minh mà loài người tạo ra.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Bottom Key Highlight Quote */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="p-4 bg-burgundy text-white rounded-xl text-center font-serif italic text-base md:text-lg tracking-wide shadow-md"
      >
        “Bỏ qua một chế độ xã hội không có nghĩa là bỏ qua những giá trị văn minh mà nhân loại đã sáng tạo ra trong chế độ đó.”
      </motion.div>
    </section>
  );
};
