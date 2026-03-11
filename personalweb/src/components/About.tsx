import React from 'react';
import { motion } from 'motion/react';
import { Cpu, Zap, Layers, Palette } from 'lucide-react';

export const About = () => {
  const skills = [
    { icon: <Cpu size={20} />, title: "AI 模型调优", desc: "精通 Midjourney, Stable Diffusion 的提示词工程与模型微调。" },
    { icon: <Zap size={20} />, title: "动态生成", desc: "熟练运用 Runway, Luma, Pika 等视频生成工具进行动态叙事。" },
    { icon: <Layers size={20} />, title: "后期合成", desc: "结合传统剪辑与 AI 修复技术，提升生成视频的工业化水准。" },
    { icon: <Palette size={20} />, title: "审美把控", desc: "深厚的设计背景，确保 AI 生成内容符合商业级视觉标准。" }
  ];

  return (
    <section className="py-24 px-6 max-w-6xl mx-auto border-t border-white/5">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        <div className="lg:col-span-1">
          <h2 className="text-sm font-mono text-orange-500 uppercase tracking-widest mb-4">About Me</h2>
          <h3 className="text-4xl font-serif italic mb-6">关于刘可鑫</h3>
          <p className="text-stone-400 leading-relaxed font-light">
            我是一名 AIGC 视觉艺术家，致力于探索人工智能在影视动画领域的边界。
            我不认为 AI 是对创造力的替代，而是对人类想象力的无限延伸。
            我的目标是利用最前沿的生成技术，构建前所未有的沉浸式视觉体验。
          </p>
        </div>
        
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
          {skills.map((skill, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-orange-500/30 transition-colors"
            >
              <div className="text-orange-500 mb-4">{skill.icon}</div>
              <h4 className="text-lg font-medium mb-2">{skill.title}</h4>
              <p className="text-sm text-stone-500 leading-relaxed">{skill.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
