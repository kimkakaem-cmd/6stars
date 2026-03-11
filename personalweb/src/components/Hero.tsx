import React from 'react';
import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative h-screen flex flex-col items-center justify-center px-6">
      <div className="flowing-bg" />
      <div className="atmosphere-glow" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="text-center"
      >
        <h1 className="text-8xl md:text-[10rem] font-serif italic mb-8 tracking-tighter">
          刘可鑫
        </h1>
        
        <div className="max-w-2xl mx-auto">
          <p className="text-stone-400 text-lg md:text-xl font-light leading-relaxed tracking-wide">
            以黄金真菌缝合时间的衰变<br/>
            让算法菌丝在碳基的记忆里重获新生
          </p>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-12 flex flex-col items-center gap-3"
      >
        <span className="text-[10px] font-mono text-stone-600 uppercase tracking-[0.5em]">Project Showcase</span>
        <ChevronDown className="text-stone-700 animate-bounce" size={20} />
      </motion.div>
    </section>
  );
};
