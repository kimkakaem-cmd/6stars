import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Settings, Link as LinkIcon, RefreshCw, AlertCircle, Youtube } from 'lucide-react';

export const Showcase = () => {
  const [videoSrc, setVideoSrc] = useState('https://youtu.be/LPXsAEwZFDY?si=0u3rNbS6dw1Mmi_M');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [inputUrl, setInputUrl] = useState('https://youtu.be/LPXsAEwZFDY?si=0u3rNbS6dw1Mmi_M');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const savedSrc = localStorage.getItem('custom_video_src');
    if (savedSrc) {
      setVideoSrc(savedSrc);
      setInputUrl(savedSrc);
    }
  }, []);

  const getYoutubeEmbedUrl = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? `https://www.youtube.com/embed/${match[2]}` : null;
  };

  const isYoutube = videoSrc.includes('youtube.com') || videoSrc.includes('youtu.be');
  const youtubeEmbedUrl = isYoutube ? getYoutubeEmbedUrl(videoSrc) : null;

  const handleUpdateUrl = () => {
    if (!inputUrl.trim()) {
      setVideoSrc('/opening.mp4');
      localStorage.removeItem('custom_video_src');
      setError(null);
      return;
    }
    
    if (!inputUrl.startsWith('http') && !inputUrl.startsWith('/')) {
      setError('请输入有效的视频 URL (以 http 或 / 开头)');
      return;
    }

    setVideoSrc(inputUrl);
    localStorage.setItem('custom_video_src', inputUrl);
    setError(null);
    setIsSettingsOpen(false);
  };

  return (
    <section className="py-24 px-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-sm font-mono text-orange-500 uppercase tracking-widest mb-2">Portfolio / Case Study</h2>
          <h3 className="text-4xl md:text-5xl font-serif italic mb-2">Groundhog Time Adventure</h3>
          <p className="text-stone-500 font-mono text-xs uppercase tracking-widest">
            Opening Animation / 开场动画
          </p>
        </div>
        <button 
          onClick={() => setIsSettingsOpen(!isSettingsOpen)}
          className="flex items-center gap-2 px-4 py-2 border border-white/10 rounded-full text-xs font-mono text-stone-400 hover:bg-white/5 transition-colors"
        >
          <Settings size={14} />
          {isSettingsOpen ? '关闭设置' : '更换视频源'}
        </button>
      </div>

      {isSettingsOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 p-6 bg-stone-900/50 border border-white/5 rounded-2xl"
        >
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3 text-stone-300 mb-2">
              <Youtube size={16} className="text-red-500" />
              <span className="text-sm font-medium">支持 YouTube 或 视频直链</span>
            </div>
            <p className="text-xs text-stone-500 mb-2">
              你可以粘贴 YouTube 视频链接，或者其他视频文件的直链。
            </p>
            <div className="flex gap-2">
              <input 
                type="text" 
                value={inputUrl}
                onChange={(e) => setInputUrl(e.target.value)}
                placeholder="粘贴 YouTube 链接 或 视频直链"
                className="flex-1 bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-sm font-mono text-stone-200 focus:outline-none focus:border-orange-500/50"
              />
              <button 
                onClick={handleUpdateUrl}
                className="px-6 py-2 bg-orange-600 hover:bg-orange-500 text-white text-sm font-medium rounded-lg transition-colors"
              >
                应用
              </button>
            </div>
            {error && (
              <div className="flex items-center gap-2 text-red-400 text-xs mt-1">
                <AlertCircle size={12} />
                {error}
              </div>
            )}
          </div>
        </motion.div>
      )}

      <div className="relative aspect-video glass-card overflow-hidden group border border-white/5 rounded-3xl">
        <div className="relative w-full h-full bg-stone-950 flex items-center justify-center">
          {isYoutube && youtubeEmbedUrl ? (
            <iframe
              src={youtubeEmbedUrl}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              title="YouTube video player"
            />
          ) : (
            <video 
              key={videoSrc}
              src={videoSrc} 
              controls
              poster="https://picsum.photos/seed/chrono/1920/1080"
              className="w-full h-full object-cover"
              onError={(e) => {
                const target = e.target as HTMLVideoElement;
                if (videoSrc === '/opening.mp4') {
                  target.src = 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';
                } else {
                  setError('无法加载该视频链接，请确保它是直链且格式正确。');
                }
              }}
            >
              您的浏览器不支持 video 标签。
            </video>
          )}
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none">
          <p className="text-stone-400 text-xs font-mono tracking-wider">
            RENDERED VIA AI GENERATIVE TOOLS • 2026
          </p>
        </div>
      </div>
    </section>
  );
};
