import React from 'react';
import { motion } from 'framer-motion';
import { SectionTitle } from '../components/SectionTitle';
import { QuoteBlock } from '../components/QuoteBlock';
import { Layers, Sprout, GitFork, AlertTriangle, CheckCircle2, TrendingUp } from 'lucide-react';

export const Section06LeninBridge: React.FC = () => {
  const staircaseSteps = [
    {
      stepNum: "BƯỚC 1",
      title: "NỀN KINH TẾ TIỂU NÔNG",
      desc: "Xuất phát điểm nông nghiệp lạc hậu, sản xuất nhỏ lẻ.",
      bg: "bg-paper border-academic-border text-charcoal",
      badge: "bg-academic-gray/10 text-academic-gray border-academic-border",
      indent: "lg:ml-0",
    },
    {
      stepNum: "BƯỚC 2",
      title: "HÌNH THỨC KINH TẾ TRUNG GIAN",
      desc: "Sử dụng Chủ nghĩa tư bản nhà nước & chính sách NEP.",
      bg: "bg-ochre/5 border-ochre/30 text-charcoal",
      badge: "bg-ochre/15 text-ochre-dark border-ochre/30",
      indent: "lg:ml-6 md:ml-10",
    },
    {
      stepNum: "BƯỚC 3",
      title: "PHÁT TRIỂN LỰC LƯỢNG SẢN XUẤT",
      desc: "Hiện đại hóa công nghệ, kỹ thuật & kinh nghiệm quản lý.",
      bg: "bg-paper-light border-ochre/50 text-charcoal",
      badge: "bg-ochre/20 text-ochre-dark border-ochre/40",
      indent: "lg:ml-12 md:ml-20",
    },
    {
      stepNum: "BƯỚC 4",
      title: "CƠ SỞ VẬT CHẤT – KỸ THUẬT",
      desc: "Tạo tiền đề kinh tế - kỹ thuật vững chắc cho xã hội.",
      bg: "bg-burgundy/5 border-burgundy/30 text-charcoal",
      badge: "bg-burgundy/15 text-burgundy border-burgundy/30",
      indent: "lg:ml-18 md:ml-28",
    },
    {
      stepNum: "BƯỚC 5",
      title: "CHỦ NGHĨA XÃ HỘI",
      desc: "Mục tiêu định hướng phát triển đất nước phồn vinh.",
      bg: "bg-burgundy text-white border-2 border-ochre shadow-lg",
      badge: "bg-ochre text-charcoal font-bold border-ochre",
      indent: "lg:ml-24 md:ml-36",
    },
  ];

  const vietnamContextExamples = [
    {
      icon: Sprout,
      title: "1. Nông nghiệp nghèo nàn, lạc hậu",
      image: "/nong_nghiep.jpg",
      quote: "“Trong nông nghiệp thì sản xuất nhỏ chiếm đại bộ phận, kỹ thuật canh tác vô cùng lạc hậu. Công nghiệp thì rất nhỏ bé và lẻ tẻ”",
      analysis: "Bức tranh điển hình của một \"nước tiểu nông\" mà Lênin chỉ ra, đòi hỏi các bước đi trung gian thích hợp thay vì chủ quan nóng vội.",
      highlightBg: "border-l-burgundy bg-paper-light",
      badgeColor: "bg-burgundy/10 text-burgundy border-burgundy/20"
    },
    {
      icon: GitFork,
      title: "2. Đất nước bị chia cắt (1954 – 1975)",
      image: "/khang_chien.jpg",
      desc: "Miền Bắc bắt đầu quá độ lên CNXH, vừa xây dựng KT-XH vừa làm hậu phương cho miền Nam. Trong khi miền Nam đấu tranh chống chế độ lệ thuộc, không cùng lúc bước vào xây dựng CNXH như miền Bắc.",
      analysis: "Sự không đồng bộ về hoàn cảnh hai miền đòi hỏi chính sách quá độ phải linh hoạt và vững chắc.",
      highlightBg: "border-l-ochre bg-paper-light",
      badgeColor: "bg-ochre/10 text-ochre-dark border-ochre/20"
    },
    {
      icon: AlertTriangle,
      title: "3. Hậu quả chiến tranh tàn khốc",
      image: "/hau_qua.jpg",
      desc: "30 năm chiến tranh (1945 – 1975), >15 triệu tấn bom mìn vật liệu nổ; 5,6 triệu ha đất bị ô nhiễm bom mìn (~17,71% diện tích đất tự nhiên).",
      analysis: "Tiềm lực và LLSX bị tàn phá nặng nề, bắt buộc phải dùng các hình thức kinh tế trung gian để phục hồi năng lực sản xuất.",
      highlightBg: "border-l-burgundy bg-paper-light",
      badgeColor: "bg-burgundy/10 text-burgundy border-burgundy/20"
    }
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

      {/* SƠ ĐỒ CON ĐƯỜNG BẮC CẦU TRUNG GIAN (CONTAINER WITH LENIN IMAGE ON RIGHT & STAIRCASE STEPS ON LEFT) */}
      <div className="my-8">
        <div className="flex items-center space-x-2 text-xs font-mono font-bold text-academic-gray uppercase mb-4">
          <Layers className="w-4 h-4 text-burgundy" />
          <span>SƠ ĐỒ CON ĐƯỜNG BẮC CẦU TRUNG GIAN:</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-paper-light border border-academic-border p-5 md:p-8 rounded-2xl shadow-academic">
          {/* LEFT SIDE: STAIRCASE STEPS (FROM STEP 1 TO 5) */}
          <div className="lg:col-span-7 xl:col-span-8 flex flex-col space-y-3 relative">
            <div className="flex items-center space-x-2 text-xs font-mono font-bold text-ochre uppercase mb-1">
              <TrendingUp className="w-4 h-4" />
              <span>NẤC THANG TRẮNG TIẾN TỪ BƯỚC 1 ĐẾN BƯỚC 5:</span>
            </div>

            {staircaseSteps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                className={`relative p-3.5 md:p-4 rounded-xl border shadow-sm transition-all duration-300 max-w-xl ${step.bg} ${step.indent}`}
              >
                <div className="flex items-center justify-between space-x-3">
                  <div className="flex items-center space-x-3">
                    <span className={`px-2.5 py-0.5 font-mono text-[11px] font-bold rounded border ${step.badge}`}>
                      {step.stepNum}
                    </span>
                    <h4 className="font-bold font-sans text-xs md:text-sm uppercase tracking-wide">
                      {step.title}
                    </h4>
                  </div>
                </div>

                <p className="text-[11px] md:text-xs opacity-80 mt-1.5 font-sans leading-relaxed">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>

          {/* RIGHT SIDE: LENIN PORTRAIT CARD */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="lg:col-span-5 xl:col-span-4 flex justify-center lg:justify-end"
          >
            <div className="relative group max-w-xs sm:max-w-sm w-full bg-paper border-2 border-academic-border p-3.5 md:p-4 rounded-2xl shadow-academic hover:shadow-academic-hover transition-all duration-300">
              <div className="relative overflow-hidden rounded-xl aspect-[3/4] w-full bg-paper-dark border border-academic-border/70">
                <img
                  src="/lenin.jpg"
                  alt="V.I. Lênin (1870 - 1924)"
                  className="w-full h-full object-cover object-top filter grayscale contrast-[1.05] brightness-95 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent opacity-85 group-hover:opacity-70 transition-opacity duration-300" />
                
                <div className="absolute bottom-0 inset-x-0 p-3.5 text-paper-light">
                  <span className="inline-block px-2 py-0.5 bg-ochre text-charcoal font-mono text-[10px] font-bold rounded mb-1 uppercase tracking-wider">
                    LÝ LUẬN LÊNIN
                  </span>
                  <p className="font-mono text-xs font-bold text-ochre-light uppercase tracking-wider">
                    V.I. LÊNIN (1870 – 1924)
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Key Takeaway Banner */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="p-4 bg-ochre/10 border-l-4 border-l-ochre rounded-r-lg text-xs md:text-sm font-semibold text-charcoal flex items-center justify-between mb-10"
      >
        <span>
          <strong className="text-ochre-dark uppercase font-mono mr-2">NHẬN THỨC CỐT LÕI:</strong>
          Chủ nghĩa tư bản nhà nước là một hình thức kinh tế trung gian cần thiết trong thời kỳ quá độ, không phải là mục tiêu cuối cùng.
        </span>
      </motion.div>

      {/* VIETNAM REAL-WORLD EXAMPLES SECTION (EXPLAINING LENIN'S QUOTE) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-paper border-2 border-burgundy/30 rounded-2xl p-6 md:p-8 shadow-academic"
      >
        <div className="flex items-center space-x-3 mb-6 border-b border-academic-border pb-4">
          <div className="p-2.5 bg-burgundy text-white rounded-lg shadow-sm">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-mono font-bold text-burgundy uppercase tracking-wider block">
              MINH CHỨNG THỰC TIỄN
            </span>
            <h3 className="text-lg md:text-xl font-bold font-sans text-charcoal uppercase">
              Hoàn cảnh ở Việt Nam
            </h3>
          </div>
        </div>

        <p className="text-xs md:text-sm text-academic-gray mb-6 italic">
          Việt Nam bước vào thời kỳ quá độ lên CNXH trong hoàn cảnh đặc thù, là minh chứng thực tiễn làm rõ vì sao phải “bắc những chiếc cầu nhỏ vững chắc”:
        </p>

        {/* 3 Context Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          {vietnamContextExamples.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className={`border-l-4 ${item.highlightBg} border-y border-r border-academic-border p-5 rounded-xl flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow group`}
              >
                <div>
                  <div className="flex items-center space-x-2.5 mb-3">
                    <div className={`p-2 rounded-md ${item.badgeColor}`}>
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <h4 className="font-bold font-sans text-sm md:text-base text-charcoal uppercase">
                      {item.title}
                    </h4>
                  </div>

                  {item.image && (
                    <div className="overflow-hidden rounded-lg mb-3 aspect-[16/10] border border-academic-border/70 bg-paper-dark shadow-inner">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-95"
                      />
                    </div>
                  )}

                  {item.quote ? (
                    <blockquote className="text-xs font-serif italic text-burgundy bg-burgundy/5 p-3 rounded border-l-2 border-burgundy mb-3 leading-relaxed">
                      {item.quote}
                    </blockquote>
                  ) : (
                    <p className="text-xs font-sans text-charcoal mb-3 leading-relaxed">
                      {item.desc}
                    </p>
                  )}
                </div>

                <div className="pt-3 border-t border-academic-border/60 text-[11px] text-academic-gray">
                  <strong className="text-charcoal block font-mono uppercase mb-0.5">Ý NGHĨA GIẢI THÍCH:</strong>
                  {item.analysis}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Summary takeaway block */}
        <div className="p-4 bg-burgundy/10 border border-burgundy/30 rounded-xl text-xs md:text-sm text-charcoal leading-relaxed font-sans">
          <strong className="text-burgundy uppercase font-mono mr-1">TỔNG KẾT THỰC TIỄN:</strong>
          Hoàn cảnh lịch sử xuất phát điểm của Việt Nam đòi hỏi con đường quá độ gián tiếp phải đi xuyên qua những nấc thang trung gian. Việc vận dụng tư tưởng Lênin — <strong className="text-burgundy font-serif">“bắc những chiếc cầu nhỏ vững chắc”</strong> — đã giúp Việt Nam phát triển lực lượng sản xuất, từng bước tạo dựng tiền đề vững chắc đi lên CNXH.
        </div>
      </motion.div>
    </section>
  );
};

