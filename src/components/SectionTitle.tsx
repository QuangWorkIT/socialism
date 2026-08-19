import React from 'react';
import { motion } from 'framer-motion';

interface SectionTitleProps {
  sectionNumber: string | number;
  categoryTag?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
  sectionNumber,
  categoryTag = "LÝ LUẬN & THỰC TIỄN",
  title,
  subtitle,
  centered = false,
}) => {
  const numStr = String(sectionNumber).padStart(2, '0');

  return (
    <div className={`md:mb-12 ${centered ? 'text-center max-w-4xl mx-auto' : 'max-w-4xl'}`}>
      {/* Category tag & Section number */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className={`flex items-center space-x-3 text-xs font-mono tracking-widest text-academic-gray uppercase mb-3 ${
          centered ? 'justify-center' : ''
        }`}
      >
        <span className="font-bold text-burgundy bg-burgundy/10 px-2 py-0.5 rounded border border-burgundy/20">
          PHẦN {numStr}
        </span>
        <span className="text-academic-border">•</span>
        <span>{categoryTag}</span>
      </motion.div>

      {/* Main Title */}
      <motion.h2
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="text-2xl md:text-4xl lg:text-5xl lg:leading-snug mt-8 font-extrabold text-charcoal font-sans tracking-tight leading-normal uppercase"
      >
        {title}
      </motion.h2>

      {/* Editorial Thin Line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className={`h-[1px] bg-academic-border my-4 origin-left ${centered ? 'w-32 mx-auto origin-center' : 'w-24'}`}
      />

      {/* Subtitle */}
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-base md:text-lg text-academic-gray font-normal font-sans leading-relaxed max-w-3xl"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
};