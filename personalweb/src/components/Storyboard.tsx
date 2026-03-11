import React from 'react';
import { motion } from 'motion/react';
import { Terminal, Sparkles } from 'lucide-react';

const prompts = [
  {
    scene: "场景一：低垂的佛目",
    prompt: "特写。巨大的金色佛像脸部，双目微垂，带着慈悲却令人压抑的俯视感。佛像表面有细微的斑驳和香火熏黑的痕迹。镜头极缓慢地垂直下移（Tilt Down），佛像也在缓缓低头。摇曳的烛光在佛像脸上投下不稳定的阴影。",
    duration: "00:00 - 00:03"
  },
  {
    scene: "场景二：禁忌的供桌",
    prompt: "镜头移至红漆供桌。特写：精致的青花瓷碗里，一只毛茸茸的土拨鼠正睡觉，蜷缩成一个圆球，肚皮随呼吸微微起伏。它身边堆满了明艳的红苹果、澄黄的香蕉和散发热气的糕点。逐渐由远及近的推镜头（Zoom In）。",
    duration: "00:03 - 00:07"
  },
  {
    scene: "场景三：荒诞的觉醒",
    prompt: "土拨鼠惊醒过来，表情从迷茫瞬间转为惊恐——它发现供桌四周站满了身披深橘色袈裟的僧侣，他们面无表情，双手合十，正俯视着它。采用土拨鼠的第一人称视角（POV）。镜头环视一圈。",
    duration: "00:07 - 00:10"
  },
  {
    scene: "场景四：凝固的瞬间",
    prompt: "中景。土拨鼠惊恐地僵直身体，怀里还抱着半颗咬过的葡萄。它与面前的老僧侣对视。老僧侣微微低头，眼神深邃得像一口枯井。极慢的环绕镜头（Orbit）。佛像背后的光圈开始微微扭曲。",
    duration: "00:10 - 00:15"
  }
];

export const Storyboard = () => {
  return (
    <section className="py-24 px-6 max-w-5xl mx-auto">
      <div className="mb-12">
        <h2 className="text-sm font-mono text-orange-500 uppercase tracking-widest mb-2">02 / 生产管线</h2>
        <h3 className="text-4xl font-serif italic mb-4">分镜 Prompt & 视觉 DNA</h3>
        <p className="text-stone-500 font-mono text-sm max-w-xl">
          基于gemini，即梦，可灵生成。每一帧都经过多次迭代以确保视觉叙事的一致性。
        </p>
      </div>

      <div className="grid gap-6">
        {prompts.map((item, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
            className="group relative glass-card p-6 hover:bg-white/10 transition-colors"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Terminal size={14} className="text-orange-500" />
                  <span className="font-mono text-xs text-orange-500 uppercase tracking-wider">{item.scene}</span>
                </div>
                <p className="text-stone-300 font-mono text-sm leading-relaxed">
                  {item.prompt}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <span className="block text-[10px] text-stone-500 uppercase font-mono">时长</span>
                  <span className="text-stone-300 font-mono">{item.duration}</span>
                </div>
                <Sparkles size={20} className="text-stone-700 group-hover:text-orange-500/50 transition-colors" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
