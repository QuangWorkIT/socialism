import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

interface QuoteBlockProps {
  quote: string;
  source: string;
  contextNote?: string;
  highlightText?: string;
}

export const QuoteBlock: React.FC<QuoteBlockProps> = ({
  quote,
  source,
  contextNote,
  highlightText,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative bg-paper-light border-l-4 border-burgundy p-6 md:p-8 rounded-r-xl shadow-academic border-y border-r border-academic-border/70 my-6"
    >
      <Quote className="w-8 h-8 text-ochre/40 absolute top-4 right-4 pointer-events-none" />

      <p className="font-serif italic text-lg md:text-2xl text-charcoal leading-relaxed font-normal mb-4">
        “{quote}”
      </p>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-t border-academic-border/50 pt-4 text-xs font-mono">
        <span className="font-semibold text-burgundy tracking-wide uppercase">
          — {source}
        </span>

        {contextNote && (
          <span className="text-academic-gray mt-1 sm:mt-0 italic font-sans">
            {contextNote}
          </span>
        )}
      </div>

      {highlightText && (
        <div className="mt-4 p-3 bg-ochre/10 border border-ochre/20 rounded text-xs font-medium text-charcoal flex items-start space-x-2">
          <span className="inline-block w-2 h-2 rounded-full bg-ochre mt-1 flex-shrink-0" />
          <span>{highlightText}</span>
        </div>
      )}
    </motion.div>
  );
};
