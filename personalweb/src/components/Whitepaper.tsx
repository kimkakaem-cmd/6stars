import React from 'react';
import ReactMarkdown from 'react-markdown';
import { motion } from 'motion/react';

const whitepaperContent = `
# Groundhog Time Adventure: 世界观白皮书

## 核心概念 (Core Concept)

### 梦境空间的本质
梦境是独立于我们时间维度之外的另一个空间，在这里，不同时间线的人可能随机相聚。这种“非线性叙事”是 AIGC 视频创作的核心灵感来源。

**核心规则：**
- **唯一性**：梦境空间中不会有重复的两个“我”同时存在。
- **角色扮演**：每个人获得随机身份，必须遵循身份逻辑，否则会被踢出梦境。
- **遗忘机制**：梦醒后遗忘，防止未来对现在的“剧透”。

---

## 叙事结构 (Narrative)

### 角色背景
用户是一个过劳的社畜，在昏厥边缘进入梦境，化身为一只**土拨鼠**。这种物种的转换象征着从“社会机器”向“自然本能”的回归。

### 核心冲突
**强制醒来 = 猝死。**
作为土拨鼠，用户必须在梦境中拼凑真相，并引导现实中的人救助自己。

### 结局设定
1. **时间线修正**：在过去的时间线解决过劳根源。
2. **意识永存**：肉体消亡，意识在梦境空间中作为土拨鼠获得永生。

---

## 视觉风格与地图 (Visuals & Map)

### 梦境世界地图
随着梦境逐级坠落，视觉风格从古典向未来演变：
- **第一层**：庙宇楼阁 
- **第二层**：古代街市
- **第三层**：宫廷建筑
- **第四层**：现代化商场
- **第五层**：西方宫殿
- **第六层**：赛博朋克 

### 坠落美学
通过 Midjourney 生成具有宗教感与赛博感交织的场景，利用 Runway Gen-2 的流体动力学模拟“梦境坠落”的视觉体验。
`;

export const Whitepaper = () => {
  return (
    <section className="py-24 px-6 max-w-5xl mx-auto">
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="glass-card p-8 md:p-16"
      >
        <div className="flex items-center gap-4 mb-12">
          <div className="h-px flex-1 bg-stone-800" />
          <span className="font-mono text-xs text-stone-500 uppercase tracking-widest">项目文档</span>
          <div className="h-px flex-1 bg-stone-800" />
        </div>
        
        <div className="markdown-body">
          <ReactMarkdown>{whitepaperContent}</ReactMarkdown>
        </div>
      </motion.div>
    </section>
  );
};
