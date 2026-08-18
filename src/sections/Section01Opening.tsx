import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

export const Section01Opening: React.FC = () => {
  return (
    <section
      id="section-1"
      className="presentation-section relative flex flex-col justify-between px-6 md:px-12 lg:px-16 max-w-7xl mx-auto pt-24 md:pb-36 min-h-screen"
    >
      {/* Top Academic Tag */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center space-x-3 text-xs font-mono tracking-widest text-academic-gray uppercase mt-2 mb-2"
      >
        <span className="px-2.5 py-1 bg-burgundy/10 text-burgundy font-bold rounded border border-burgundy/20">
          BÀI THUYẾT TRÌNH KHOA HỌC
        </span>
        <span>•</span>
        <span>TRIẾT HỌC & CHỦ NGHĨA XÃ HỘI KHOA HỌC</span>
      </motion.div>

      {/* Main Hero Header */}
      <div data-section-title="true" className="my-auto max-w-5xl">
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-2xl md:text-5xl lg:text-5xl font-extrabold text-charcoal font-sans tracking-tight leading-snug md:leading-[1.35] uppercase"
        >
          VIỆT NAM ĐI LÊN CHỦ NGHĨA XÃ HỘI
          <span className="block text-burgundy mt-5 mb-2">
            CÓ PHẢI LÀ “ĐI TẮT” TRÁI QUY LUẬT?
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-4 text-sm md:text-xl text-academic-gray font-normal font-sans leading-loose md:leading-[2] border-l-2 border-ochre pl-4 py-1"
        >
          Nhìn từ lý luận Mác – Ăngghen, tư tưởng Lênin và thực tiễn Việt Nam
        </motion.p>

        {/* Conceptual Path Visual: MÁC -> LÊNIN -> VIỆT NAM */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-5 md:mt-6 p-4 md:p-5 bg-paper-light border border-academic-border rounded-xl shadow-academic max-w-2xl"
        >
          <div className="text-[11px] md:text-xs font-mono font-bold text-academic-gray uppercase tracking-widest mb-2.5">
            TIẾN TRÌNH LÝ LUẬN & THỰC TIỄN:
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between space-y-2.5 sm:space-y-0 sm:space-x-3">
            {/* Step 1: MÁC */}
            <div className="flex items-center space-x-2 bg-paper px-3 py-1.5 rounded-lg border border-academic-border/70 w-full sm:w-auto justify-center">
              <span className="w-2 h-2 rounded-full bg-burgundy" />
              <span className="font-bold font-mono text-xs md:text-sm tracking-wider">MÁC – ĂNGGHEN</span>
            </div>

            {/* Connector Arrow 1 */}
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.0 }}
              className="text-ochre"
            >
              <ArrowDown className="w-4 h-4 sm:-rotate-90" />
            </motion.div>

            {/* Step 2: LÊNIN */}
            <div className="flex items-center space-x-2 bg-paper px-3 py-1.5 rounded-lg border border-academic-border/70 w-full sm:w-auto justify-center">
              <span className="w-2 h-2 rounded-full bg-ochre" />
              <span className="font-bold font-mono text-xs md:text-sm tracking-wider">V.I. LÊNIN</span>
            </div>

            {/* Connector Arrow 2 */}
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.2 }}
              className="text-ochre"
            >
              <ArrowDown className="w-4 h-4 sm:-rotate-90" />
            </motion.div>

            {/* Step 3: VIỆT NAM */}
            <div className="flex items-center space-x-2 bg-burgundy/10 px-3 py-1.5 rounded-lg border border-burgundy/30 w-full sm:w-auto justify-center">
              <span className="w-2 h-2 rounded-full bg-burgundy animate-pulse" />
              <span className="font-bold font-mono text-xs md:text-sm tracking-wider text-burgundy">THỰC TIỄN VIỆT NAM</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Statement Note */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.4 }}
        className="mt-4 pt-3 border-t border-academic-border/60 text-xs md:text-sm font-medium text-academic-gray"
      >
        <span className="font-mono text-burgundy font-bold uppercase mr-2">VẤN ĐỀ TRỌNG TÂM:</span>
        Một câu hỏi về quy luật, thời kỳ quá độ và cách hiểu “bỏ qua chế độ tư bản chủ nghĩa”.
      </motion.div>
    </section>
  );
};
