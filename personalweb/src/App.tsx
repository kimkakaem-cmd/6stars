import React, { useState, useEffect } from 'react';
import { Hero } from './components/Hero';
import { Showcase } from './components/Showcase';
import { Whitepaper } from './components/Whitepaper';
import { Storyboard } from './components/Storyboard';
import { motion, AnimatePresence } from 'motion/react';
import { LoadingScreen } from './components/LoadingScreen';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // 模拟一个较短的加载时间，提升体验
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="min-h-screen selection:bg-orange-500/30">
      <AnimatePresence mode="wait">
        {isLoading ? (
          <LoadingScreen key="loading" />
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <Hero />
            
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
            >
              <Showcase />
              <Whitepaper />
              <Storyboard />
            </motion.div>

            <footer className="py-12 px-6 border-t border-white/5 text-center">
              <p className="text-stone-600 font-mono text-xs tracking-widest uppercase">
                © 永生大陆
              </p>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
