import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionTitle } from '../components/SectionTitle';
import { Eye } from 'lucide-react';

export const Section09Conclusion: React.FC = () => {
  const [revealed, setRevealed] = useState<boolean>(false);

  const conclusions = [
    "Các quốc gia có xuất phát điểm lịch sử khác nhau.",
    "Vì vậy, hình thức và thời gian của thời kỳ quá độ có thể khác nhau.",
    "“Bỏ qua chế độ TBCN” không có nghĩa là “bỏ qua quá trình phát triển”.",
    "Việt Nam vẫn phải phát triển lực lượng sản xuất và xây dựng cơ sở vật chất – kỹ thuật.",
    "Việt Nam đồng thời phải tiếp thu những thành tựu khoa học, công nghệ và văn minh nhân loại."
  ];

  return (
    <section
      id="section-9"
      className="presentation-section flex flex-col justify-between p-6 md:p-12 lg:p-16 max-w-7xl mx-auto pt-24 pb-20 min-h-screen"
    >
      <div>
        <SectionTitle
          sectionNumber={9}
          categoryTag="KẾT LUẬN TOÀN BÀI"
          title="VẬY MÁC CÓ “SAI” KHÔNG?"
          subtitle="Tổng kết lập luận giải đáp câu hỏi nền tảng của bài thuyết trình."
          centered
        />

        {/* Interactive Reveal Area */}
        <div className="max-w-4xl mx-auto my-6">
          {!revealed ? (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="p-12 bg-paper-light border-2 border-dashed border-academic-border rounded-2xl text-center flex flex-col items-center justify-center cursor-pointer hover:border-burgundy transition-all group shadow-academic"
              onClick={() => setRevealed(true)}
            >
              <div className="w-20 h-20 rounded-full bg-burgundy/10 border-2 border-burgundy flex items-center justify-center text-4xl font-extrabold font-mono text-burgundy mb-4 group-hover:scale-110 transition-transform">
                ?
              </div>
              <span className="text-base font-bold font-sans text-charcoal uppercase tracking-wider">
                BẤM ĐỂ HIỂN THỊ 5 KẾT LUẬN LÝ LUẬN VÀ THỰC TIỄN
              </span>
              <span className="text-xs text-academic-gray mt-2 flex items-center space-x-1">
                <Eye className="w-3.5 h-3.5" />
                <span>Hoặc slide tự động mở khi tới phần kết luận</span>
              </span>
            </motion.div>
          ) : (
            <AnimatePresence>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="space-y-3 mb-8"
              >
                {conclusions.map((text, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: idx * 0.15 }}
                    className="p-3.5 bg-paper-light border border-academic-border rounded-lg shadow-sm flex items-start space-x-3 text-sm font-semibold text-charcoal"
                  >
                    <span className="font-mono text-xs font-bold text-burgundy bg-burgundy/10 px-2 py-0.5 rounded flex-shrink-0 mt-0.5">
                      0{idx + 1}
                    </span>
                    <span>{text}</span>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          )}

          {/* Large Final Statement Banner */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-8 p-8 bg-burgundy text-white rounded-2xl text-center shadow-xl border-2 border-burgundy-dark"
          >
            <span className="text-xs font-mono font-bold tracking-widest text-ochre-light uppercase block mb-2">
              KẾT LUẬN CUỐI CÙNG CỦA NGHUYÊN LÝ BIỆN CHỨNG
            </span>

            <h3 className="text-2xl md:text-4xl font-black font-sans uppercase leading-snug tracking-tight">
              KHÔNG THỂ ĐỒNG NHẤT
              <span className="block text-ochre-light my-1">“BỎ QUA CHẾ ĐỘ TBCN”</span>
              VỚI “ĐI TẮT TRÁI QUY LUẬT”.
            </h3>

            <p className="mt-4 text-xs md:text-sm font-sans font-normal opacity-90 leading-relaxed max-w-3xl mx-auto border-t border-white/20 pt-4">
              Con đường đi lên CNXH ở Việt Nam là một quá trình quá độ lâu dài, từng bước, xuất phát từ điều kiện lịch sử cụ thể và đòi hỏi phát triển lực lượng sản xuất, xây dựng cơ sở vật chất – kỹ thuật và kế thừa những thành tựu của nhân loại.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
