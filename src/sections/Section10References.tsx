import React from 'react';
import { motion } from 'framer-motion';
import { SectionTitle } from '../components/SectionTitle';
import { REFERENCES_DATA } from '../data/presentationData';
import { ExternalLink, BookOpen, Cpu, Sparkles, CheckCircle2, Heart } from 'lucide-react';

export const Section10References: React.FC = () => {
  const articles = REFERENCES_DATA.filter((r) => r.type === 'article');
  const aiTool = REFERENCES_DATA.find((r) => r.type === 'tool');

  return (
    <section
      id="section-10"
      className="presentation-section flex flex-col justify-between p-6 md:p-12 lg:p-16 max-w-7xl mx-auto pt-24 pb-28 min-h-screen"
    >
      <div>
        <SectionTitle
          sectionNumber={10}
          categoryTag="DANH MỤC NGUỒN TRÍCH DẪN & CÔNG CỤ"
          title="TÀI LIỆU THAM KHẢO & CÔNG CỤ THỰC HIỆN"
          subtitle="Các văn kiện Đảng, công trình nghiên cứu lý luận chính trị Mác – Lênin và công nghệ trí tuệ nhân tạo hỗ trợ xây dựng bài thuyết trình."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-6">
          
          {/* Left Column: Academic Articles & Political Documents (4 Items) */}
          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-center space-x-2 text-xs font-mono font-bold text-burgundy uppercase mb-2">
              <BookOpen className="w-4 h-4" />
              <span>NỘI DUNG TÀI LIỆU VĂN KIỆN & LÝ LUẬN CHÍNH TRỊ TRÍCH DẪN:</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {articles.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="bg-paper-light border border-academic-border p-4 rounded-xl shadow-academic hover:border-ochre transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-mono mb-2">
                      <span className="font-bold text-burgundy bg-burgundy/10 px-2 py-0.5 rounded border border-burgundy/20">
                        NGUỒN 0{item.id}
                      </span>
                      <span className="text-academic-gray truncate max-w-[180px]" title={item.source}>
                        {item.source}
                      </span>
                    </div>

                    <h4 className="font-bold font-sans text-sm text-charcoal leading-snug group-hover:text-burgundy transition-colors mb-2">
                      {item.title}
                    </h4>

                    {item.description && (
                      <p className="text-xs text-academic-gray leading-relaxed mb-3">
                        {item.description}
                      </p>
                    )}
                  </div>

                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1.5 text-xs font-mono font-semibold text-ochre hover:text-ochre-dark transition-colors border-t border-academic-border/40 pt-2 mt-1"
                    >
                      <span>Xem bài viết gốc</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: AI Tool Highlight (Google Antigravity) */}
          <div className="lg:col-span-4">
            <div className="flex items-center space-x-2 text-xs font-mono font-bold text-ochre uppercase mb-2">
              <Cpu className="w-4 h-4" />
              <span>CÔNG CỤ PHÁT TRIỂN & CÔNG NGHỆ HỖ TRỢ:</span>
            </div>

            {aiTool && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="bg-paper-light border-2 border-burgundy/50 p-6 rounded-xl shadow-academic h-full flex flex-col justify-between relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-3 text-burgundy/10">
                  <Sparkles className="w-24 h-24" />
                </div>

                <div>
                  <div className="flex items-center space-x-2 text-xs font-mono font-bold text-burgundy uppercase mb-3">
                    <span className="px-2.5 py-1 bg-burgundy text-white rounded font-bold">AI TOOL</span>
                    <span>•</span>
                    <span>GOOGLE DEEPMIND</span>
                  </div>

                  <h3 className="text-xl font-extrabold font-sans text-charcoal uppercase leading-tight mb-3">
                    {aiTool.title}
                  </h3>

                  <div className="p-3 bg-burgundy/5 border border-burgundy/20 rounded-lg text-xs md:text-sm font-sans text-charcoal leading-relaxed mb-4">
                    {aiTool.description}
                  </div>
                </div>

                <div className="space-y-2 border-t border-academic-border/60 pt-4">
                  <div className="flex items-center space-x-2 text-xs text-academic-gray font-sans">
                    <CheckCircle2 className="w-4 h-4 text-burgundy flex-shrink-0" />
                    <span>Hỗ trợ xây dựng giao diện trình chiếu tương tác hiện đại</span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs text-academic-gray font-sans">
                    <CheckCircle2 className="w-4 h-4 text-burgundy flex-shrink-0" />
                    <span>Tối ưu hóa lập luận lý luận Mác – Lênin chuẩn khoa học</span>
                  </div>
                </div>
              </motion.div>
            )}
          </div>

        </div>
      </div>

      {/* Thank you End Slide Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="mt-10 mb-10 text-center border-t border-academic-border/60 pt-6"
      >
        <div className="inline-flex items-center space-x-2 text-base md:text-xl font-bold font-sans text-charcoal tracking-wide uppercase">
          <Heart className="w-5 h-5 text-burgundy fill-burgundy" />
          <span>Xin cảm ơn cô và các bạn đã lắng nghe</span>
        </div>
        <p className="text-xs text-academic-gray mt-1 font-mono">
          TRẦN TRỌNG NGHĨA KHOA HỌC & LÝ LUẬN CHÍNH TRỊ
        </p>
      </motion.div>
    </section>
  );
};
