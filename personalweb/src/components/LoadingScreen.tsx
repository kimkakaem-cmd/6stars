import React from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';

export const LoadingScreen = () => {
  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] bg-[#050505] flex flex-col items-center justify-center"
    >
      <div className="flowing-bg opacity-50" />
      
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative flex flex-col items-center"
      >
        <div className="relative mb-8">
          <motion.div
            animate={{ 
              rotate: 360,
              scale: [1, 1.1, 1],
            }}
            transition={{ 
              rotate: { duration: 20, repeat: Infinity, ease: "linear" },
              scale: { duration: 4, repeat: Infinity, ease: "easeInOut" }
            }}
            className="w-24 h-24 border border-orange-500/20 rounded-full flex items-center justify-center"
          >
            <Sparkles className="text-orange-500 w-8 h-8" />
          </motion.div>
          <div className="absolute inset-0 bg-orange-500/10 blur-2xl rounded-full -z-10" />
        </div>

        <div className="text-center space-y-4">
          <motion.h2 
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-stone-300 font-serif italic text-2xl tracking-widest"
          >
            正在登陆永生大陆...
          </motion.h2>
          
          <div className="w-48 h-[1px] bg-stone-800 mx-auto relative overflow-hidden">
            <motion.div 
              initial={{ x: "-100%" }}
              animate={{ x: "100%" }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-orange-500/50 to-transparent"
            />
          </div>
          
          <p className="text-[10px] font-mono text-stone-600 uppercase tracking-[0.5em]">
            Initializing Generative Synthesis
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};
