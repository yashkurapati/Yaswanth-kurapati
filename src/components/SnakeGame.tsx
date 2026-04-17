import React, { useRef, useEffect } from 'react';
import { useSnake } from '../hooks/useSnake';
import { CANVAS_SIZE, GRID_SIZE } from '../constants';
import { motion, AnimatePresence } from 'motion/react';
import { Activity, RefreshCw, ChevronUp, ChevronDown, ChevronLeft, ChevronRight, Trophy, Target } from 'lucide-react';

const SnakeGame: React.FC = () => {
  const { gameState, resetGame, setManualDirection } = useSnake();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const blockSize = CANVAS_SIZE / GRID_SIZE;

    // Deep Canvas Base
    ctx.fillStyle = '#020617';
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    // Grid (Precise & Muted)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
        ctx.beginPath(); ctx.moveTo(i * blockSize, 0); ctx.lineTo(i * blockSize, CANVAS_SIZE); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, i * blockSize); ctx.lineTo(CANVAS_SIZE, i * blockSize); ctx.stroke();
    }

    // Food (High Definition Pulse)
    const time = Date.now() / 1000;
    const pulse = Math.sin(time * 5) * 0.5 + 0.5;
    
    ctx.shadowBlur = 10 + pulse * 10;
    ctx.shadowColor = '#f43f5e';
    ctx.fillStyle = '#f43f5e';
    ctx.beginPath();
    ctx.arc(
      gameState.food.x * blockSize + blockSize / 2,
      gameState.food.y * blockSize + blockSize / 2,
      (blockSize / 2.5) * (0.8 + pulse * 0.2),
      0, Math.PI * 2
    );
    ctx.fill();

    // Snake (Gradient Fluidity)
    gameState.snake.forEach((segment, index) => {
      const isHead = index === 0;
      const progress = 1 - (index / gameState.snake.length);
      
      ctx.shadowBlur = isHead ? 20 : 5;
      ctx.shadowColor = isHead ? '#06b6d4' : 'rgba(6, 182, 212, 0.3)';
      ctx.fillStyle = isHead ? '#06b6d4' : `rgba(6, 182, 212, ${0.3 + progress * 0.5})`;
      
      const x = segment.x * blockSize + 2;
      const y = segment.y * blockSize + 2;
      const size = blockSize - 4;
      
      ctx.beginPath();
      ctx.roundRect(x, y, size, size, isHead ? 6 : 4);
      ctx.fill();

      if (isHead) {
          ctx.fillStyle = '#ffffff';
          // Eyes
          ctx.beginPath(); ctx.arc(x + size/4, y + size/3, 1.5, 0, Math.PI*2); ctx.fill();
          ctx.beginPath(); ctx.arc(x + size*0.75, y + size/3, 1.5, 0, Math.PI*2); ctx.fill();
      }
    });

    ctx.shadowBlur = 0;

  }, [gameState]);

  return (
    <div className="flex flex-col items-center gap-8">
      
      {/* Hardware Telemetry Top Bar */}
      <div className="w-full max-w-[400px] flex justify-between items-end px-2">
        <div className="flex flex-col gap-1">
          <span className="micro-label">Active_Score</span>
          <div className="flex items-center gap-3">
             <div className="w-2 h-2 rounded-full bg-brand-cyan shadow-[0_0_8px_#06b6d4]" />
             <span className="text-3xl font-bold tracking-tighter text-white tabular-nums">
               {gameState.score.toString().padStart(4, '0')}
             </span>
          </div>
        </div>
        
        <div className="flex flex-col items-end gap-1">
          <span className="micro-label">High_Metric</span>
          <div className="flex items-center gap-2 text-brand-amber">
            <Trophy size={14} className="glow-amber" />
            <span className="font-mono text-xs font-bold">{gameState.highScore}</span>
          </div>
        </div>
      </div>

      {/* Gaming Canvas Stage */}
      <div className="relative p-1.5 glass-surface rounded-[40px] shadow-2xl">
        <canvas
          ref={canvasRef}
          width={CANVAS_SIZE}
          height={CANVAS_SIZE}
          className="rounded-[34px] bg-slate-950"
          style={{ width: '400px', height: '400px' }}
        />

        <AnimatePresence>
          {gameState.isGameOver && (
            <motion.div
              initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
              animate={{ opacity: 1, backdropFilter: 'blur(8px)' }}
              exit={{ opacity: 0 }}
              className="absolute inset-4 bg-slate-950/80 rounded-[30px] flex flex-col items-center justify-center p-8 z-20 overflow-hidden"
            >
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="flex flex-col items-center text-center space-y-6"
              >
                <div className="w-16 h-16 rounded-3xl bg-brand-rose/10 border border-brand-rose/20 flex items-center justify-center text-brand-rose mb-2">
                  <Target size={32} />
                </div>
                <div className="space-y-1">
                    <h2 className="display-text text-4xl uppercase italic text-brand-rose">Protocol_Halt</h2>
                    <p className="micro-label opacity-60">Sequence Terminated at {gameState.score}</p>
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={resetGame}
                  className="flex items-center gap-3 px-10 py-4 bg-white text-slate-950 rounded-2xl font-bold transition-all shadow-xl group"
                >
                  <RefreshCw size={18} className="group-hover:rotate-180 transition-transform duration-500" />
                  RESTART_CORE
                </motion.button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Industrial Directional Controls */}
      <div className="grid grid-cols-3 gap-3 p-4 glass-surface rounded-[32px]">
        <div />
        <DpadButton icon={<ChevronUp size={24} />} onClick={() => setManualDirection('UP')} active={gameState.direction === 'UP'} />
        <div />
        <DpadButton icon={<ChevronLeft size={24} />} onClick={() => setManualDirection('LEFT')} active={gameState.direction === 'LEFT'} />
        <DpadButton icon={<RefreshCw size={18} />} onClick={resetGame} isUtility />
        <DpadButton icon={<ChevronRight size={24} />} onClick={() => setManualDirection('RIGHT')} active={gameState.direction === 'RIGHT'} />
        <div />
        <DpadButton icon={<ChevronDown size={24} />} onClick={() => setManualDirection('DOWN')} active={gameState.direction === 'DOWN'} />
        <div />
      </div>
    </div>
  );
};

interface DpadButtonProps {
  icon: React.ReactNode;
  onClick: () => void;
  active?: boolean;
  isUtility?: boolean;
}

const DpadButton: React.FC<DpadButtonProps> = ({ icon, onClick, active, isUtility }) => (
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    onClick={onClick}
    className={`
      w-14 h-14 rounded-2xl flex items-center justify-center border transition-all duration-300
      ${isUtility ? 'bg-white/5 border-white/5 text-slate-500 hover:text-white' : 
        active ? 'bg-brand-cyan border-brand-cyan text-slate-950 shadow-[0_0_20px_rgba(6,182,212,0.4)]' : 
        'bg-slate-800/50 border-white/10 text-slate-400 hover:bg-slate-700 hover:text-white hover:border-white/20'}
    `}
  >
    {icon}
  </motion.button>
);

export default SnakeGame;
