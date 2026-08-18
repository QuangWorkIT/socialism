import React from 'react';
import { motion } from 'framer-motion';

interface ConceptCardProps {
  number?: string;
  title: string;
  description: string;
  highlight?: string;
  accent?: 'burgundy' | 'ochre' | 'default';
  delay?: number;
}

export const ConceptCard: React.FC<ConceptCardProps> = ({
  number,
  title,
  description,
  highlight,
  accent = 'default',
  delay = 0,
}) => {
  const accentClasses = {
    burgundy: 'border-l-4 border-l-burgundy bg-burgundy/5',
    ochre: 'border-l-4 border-l-ochre bg-ochre/5',
    default: 'border-academic-border/80 bg-paper-light hover:border-ochre/60',
  }[accent];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className={`p-6 rounded-lg border shadow-academic transition-all hover:shadow-academic-hover flex flex-col justify-between ${accentClasses}`}
    >
      <div>
        {number && (
          <span className="text-xs font-mono font-bold tracking-widest text-burgundy bg-burgundy/10 px-2 py-0.5 rounded inline-block mb-3">
            {number}
          </span>
        )}
        
        <h3 className="text-lg md:text-xl font-bold font-sans text-charcoal mb-3 uppercase tracking-tight">
          {title}
        </h3>
        
        <p className="text-sm text-academic-gray leading-relaxed font-normal">
          {description}
        </p>
      </div>

      {highlight && (
        <div className="mt-4 pt-3 border-t border-academic-border/40 text-xs font-semibold text-charcoal flex items-center space-x-2">
          <span className="w-1.5 h-1.5 rounded-full bg-burgundy flex-shrink-0" />
          <span>{highlight}</span>
        </div>
      )}
    </motion.div>
  );
};
