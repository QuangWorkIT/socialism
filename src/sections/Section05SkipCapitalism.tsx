import React from 'react';
import { motion } from 'framer-motion';
import { SectionTitle } from '../components/SectionTitle';
import { XSquare, CheckSquare, Sparkles } from 'lucide-react';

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

          <ul className="space-y-4 font-sans text-sm text-charcoal">
            <li className="p-3 bg-paper border border-academic-border/60 rounded flex items-start space-x-3">
              <span className="w-2 h-2 rounded-full bg-burgundy mt-1.5 flex-shrink-0" />
              <div>
                <strong className="block font-bold">Không xác lập vị trí thống trị của Quan hệ sản xuất TBCN</strong>
                <span className="text-xs text-academic-gray">Không để quan hệ bóc lột lao động làm thuê giữ vai trò chủ đạo toàn bộ nền kinh tế.</span>
              </div>
            </li>

            <li className="p-3 bg-paper border border-academic-border/60 rounded flex items-start space-x-3">
              <span className="w-2 h-2 rounded-full bg-burgundy mt-1.5 flex-shrink-0" />
              <div>
                <strong className="block font-bold">Không xác lập Kiến trúc thượng tầng TBCN</strong>
                <span className="text-xs text-academic-gray">Phủ định thể chế chính trị và tư tưởng phục vụ cho quyền lợi của giai cấp tư sản.</span>
              </div>
            </li>
          </ul>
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

          <div className="grid grid-cols-2 gap-3 font-sans text-xs md:text-sm font-semibold">
            {[
              "Khoa học tiên tiến",
              "Công nghệ hiện đại",
              "Kỹ thuật sản xuất",
              "Kinh nghiệm quản lý",
              "Tổ chức sản xuất",
              "Văn minh nhân loại"
            ].map((item, idx) => (
              <div key={idx} className="p-3 bg-ochre/10 border border-ochre/20 rounded flex items-center space-x-2 text-charcoal">
                <Sparkles className="w-3.5 h-3.5 text-ochre flex-shrink-0" />
                <span>{item}</span>
              </div>
            ))}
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
