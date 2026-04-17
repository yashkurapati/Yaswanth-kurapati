import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Music, Waves, Volume2 } from 'lucide-react';
import { TRACKS } from '../constants';
import { motion, AnimatePresence } from 'motion/react';

const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(() => setIsPlaying(false));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setProgress(0);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setProgress(0);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const total = audioRef.current.duration;
      if (total) {
        setProgress((current / total) * 100);
      }
    }
  };

  const handleEnded = () => {
    handleNext();
  };

  return (
    <div className="w-full max-w-sm glass-surface rounded-[40px] p-8 space-y-8 relative group overflow-hidden">
      
      {/* Internal "Hardware" Glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-brand-cyan/10 blur-[60px] pointer-events-none group-hover:bg-brand-cyan/20 transition-colors" />

      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />

      {/* Track Identity Section */}
      <div className="flex flex-col items-center gap-6 text-center">
        <motion.div 
          key={currentTrack.id}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative w-40 h-40"
        >
          {/* Hardware Track Styling */}
          <div className="absolute inset-0 rounded-full border border-dashed border-white/20 animate-[spin_20s_linear_infinite] pointer-events-none" />
          <div className="absolute inset-4 rounded-full border border-white/5" />
          
          <img 
            src={currentTrack.cover} 
            alt={currentTrack.title} 
            className={`w-full h-full rounded-full object-cover p-2 border-2 border-white/10 ${isPlaying ? 'animate-[spin_10s_linear_infinite]' : 'opacity-60 grayscale'}`}
            referrerPolicy="no-referrer"
          />
          
          {/* Active indicator */}
          <AnimatePresence>
            {isPlaying && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute -top-1 -right-1"
              >
                <div className="w-4 h-4 rounded-full bg-brand-cyan shadow-[0_0_15px_#06b6d4] animate-pulse" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
        
        <div className="space-y-1">
          <h3 className="text-white font-bold text-xl tracking-tight leading-none truncate w-full px-4">{currentTrack.title}</h3>
          <div className="flex items-center justify-center gap-2">
            <Waves size={12} className="text-slate-500" />
            <p className="micro-label !text-slate-500 italic">{currentTrack.artist}</p>
          </div>
        </div>
      </div>

      {/* Progress & Metering */}
      <div className="space-y-3">
        <div className="flex justify-between items-end mb-1">
          <div className="flex flex-col">
            <span className="micro-label !text-[8px] opacity-40">System Bus</span>
            <span className="font-mono text-[10px] text-brand-cyan font-bold">STREAM_ACTIVE</span>
          </div>
          <span className="font-mono text-xs text-white tabular-nums">
            {Math.floor(progress)}%
          </span>
        </div>
        
        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden cursor-pointer">
          <motion.div 
            className="h-full bg-brand-cyan shadow-[0_0_15px_rgba(6,182,212,0.5)]"
            animate={{ width: `${progress}%` }}
            transition={{ type: 'spring', damping: 20, stiffness: 100 }}
          />
        </div>
      </div>

      {/* Control Pane */}
      <div className="flex items-center justify-between px-4">
        <ControlButton icon={<SkipBack size={20} />} onClick={handlePrev} />
        
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={togglePlay}
          className="w-16 h-16 rounded-full bg-white text-slate-950 flex items-center justify-center shadow-[0_8px_32px_rgba(255,255,255,0.2)]"
        >
          {isPlaying ? <Pause fill="currentColor" size={24} /> : <Play fill="currentColor" className="ml-1" size={24} />}
        </motion.button>

        <ControlButton icon={<SkipForward size={20} />} onClick={handleNext} />
      </div>

      {/* Console Input: Track Selector */}
      <div className="pt-6 border-t border-white/5">
        <div className="flex items-center justify-between mb-4">
          <h4 className="micro-label !text-[9px]">Input Sequence</h4>
          <Volume2 size={12} className="text-slate-600" />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {TRACKS.map((track, idx) => (
            <motion.button
              key={track.id}
              whileHover={{ scale: 1.05 }}
              onClick={() => {
                setCurrentTrackIndex(idx);
                setIsPlaying(true);
              }}
              className={`
                flex-shrink-0 w-12 h-12 rounded-xl border transition-all duration-300
                ${idx === currentTrackIndex ? 'border-brand-cyan ring-4 ring-brand-cyan/20' : 'border-white/10 opacity-40 hover:opacity-100'}
              `}
            >
              <img src={track.cover} alt="" className="w-full h-full rounded-lg object-cover" referrerPolicy="no-referrer" />
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
};

const ControlButton = ({ icon, onClick }: { icon: React.ReactNode, onClick: () => void }) => (
  <button 
    onClick={onClick}
    className="p-3 text-slate-500 hover:text-white transition-colors active:scale-90"
  >
    {icon}
  </button>
);

export default MusicPlayer;
