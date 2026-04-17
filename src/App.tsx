/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Gamepad2, Headphones, Sparkles, Terminal, Activity, ChevronRight } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen relative flex flex-col bg-slate-950 overflow-hidden">
      
      {/* Cinematic Background Layer */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="atmosphere absolute inset-0 opacity-60" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 contrast-150 brightness-100 mix-blend-overlay" />
      </div>

      {/* Global Navigation - Distinctive Hierarchy */}
      <header className="fixed top-0 left-0 w-full p-6 flex justify-between items-center z-50">
        <div className="flex items-center gap-4">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="p-3 bg-brand-cyan/10 rounded-2xl border border-brand-cyan/30 text-brand-cyan shadow-[0_0_20px_rgba(6,182,212,0.15)]"
          >
            <Gamepad2 size={24} />
          </motion.div>
          <div className="flex flex-col">
            <h1 className="display-text text-2xl uppercase italic text-white">
              Neural<span className="text-brand-cyan">Grid</span>
            </h1>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-pulse shadow-[0_0_8px_#06b6d4]" />
              <span className="micro-label">Arcade Engine v4.0</span>
            </div>
          </div>
        </div>

        <nav className="hidden lg:flex items-center gap-12">
          <NavLink icon={<Headphones size={16} />} label="Soundscape" active />
          <NavLink icon={<Terminal size={16} />} label="Log" />
          <NavLink icon={<Sparkles size={16} />} label="Augment" />
        </nav>

        <div className="flex items-center gap-5">
          <div className="h-10 w-[1px] bg-slate-800" />
          <div className="hidden sm:flex flex-col items-end">
            <span className="micro-label text-[8px]">Network State</span>
            <span className="font-mono text-[10px] text-green-400 font-bold uppercase tracking-widest">Optimized Pulse</span>
          </div>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 p-0.5"
          >
            <img src="https://picsum.photos/seed/designer/100/100" alt="Avatar" className="w-full h-full rounded-[14px] object-cover grayscale opacity-80" referrerPolicy="no-referrer" />
          </motion.button>
        </div>
      </header>

      {/* Layout Grid - Purposeful Spacing */}
      <main className="flex-1 relative z-10 container mx-auto px-6 pt-32 pb-16 grid grid-cols-12 gap-8 items-center">
        
        {/* Left Wing - Metadata & Stats */}
        <motion.section 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="hidden xl:flex xl:col-span-3 flex-col gap-8 self-center"
        >
          <div className="glass-surface rounded-[32px] p-8 space-y-6">
            <div className="flex items-center gap-3 border-b border-white/5 pb-4">
              <Activity className="text-brand-cyan" size={18} />
              <h2 className="micro-label text-slate-100 underline underline-offset-8">Neural Status</h2>
            </div>
            <div className="space-y-5">
              <StatusBadge label="Synapse" status="Locked" color="bg-brand-cyan" />
              <StatusBadge label="Frequency" status="440Hz" color="bg-brand-amber" />
              <StatusBadge label="Grid Load" status="Minimal" color="bg-green-500" />
            </div>
          </div>

          <div className="p-1 rounded-[32px] bg-gradient-to-br from-white/10 to-transparent">
            <div className="bg-slate-900 rounded-[31px] p-8 space-y-4">
              <p className="text-xs text-slate-400 leading-relaxed font-medium">
                "Precision is not just about coordinates; it's about the rhythm of the move."
              </p>
              <div className="flex items-center gap-2 group cursor-pointer text-slate-200 hover:text-white transition-colors">
                <span className="micro-label !text-inherit">View Analytics</span>
                <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        </motion.section>

        {/* Center Stage - The Experience */}
        <section className="col-span-12 xl:col-span-6 flex flex-col items-center justify-center">
          <SnakeGame />
        </section>

        {/* Right Wing - Control Center */}
        <motion.section 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="col-span-12 xl:col-span-3 flex justify-center xl:justify-end"
        >
          <MusicPlayer />
        </motion.section>
      </main>

      {/* Footer Rail */}
      <footer className="relative z-10 w-full px-8 py-6 flex flex-col md:flex-row justify-between items-center gap-6 border-t border-white/5 bg-slate-900/20 backdrop-blur-md">
        <p className="micro-label opacity-40">System Protocol Active © MMXXVI Neural Grid Dev.</p>
        <div className="flex gap-10">
          <FooterLink label="Interface Specs" />
          <FooterLink label="Legacy Logs" />
          <div className="h-3 w-[1px] bg-white/10 self-center" />
          <p className="micro-label text-brand-cyan font-bold">Node.Asia.10B</p>
        </div>
      </footer>
    </div>
  );
}

const NavLink = ({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) => (
  <a 
    href="#" 
    className={`
      flex items-center gap-3 transition-all duration-300
      ${active ? 'text-white' : 'text-slate-500 hover:text-slate-200'}
    `}
  >
    <div className={`
      p-1.5 rounded-lg border transition-all duration-300
      ${active ? 'bg-brand-cyan shadow-[0_0_15px_rgba(6,182,212,0.4)] border-brand-cyan text-slate-950' : 'bg-white/5 border-white/10 text-slate-500'}
    `}>
      {icon}
    </div>
    <span className="micro-label !text-inherit">{label}</span>
  </a>
);

const StatusBadge = ({ label, status, color }: { label: string, status: string, color: string }) => (
  <div className="flex justify-between items-center group">
    <span className="micro-label text-[9px] !tracking-widest group-hover:text-slate-200 transition-colors uppercase">{label}</span>
    <div className="flex items-center gap-2.5">
      <span className="font-mono text-[10px] text-white font-bold">{status}</span>
      <div className={`w-1 h-3 ${color} rounded-full animate-pulse opacity-80`} />
    </div>
  </div>
);

const FooterLink = ({ label }: { label: string }) => (
  <a href="#" className="micro-label !text-[8px] hover:text-slate-100 transition-colors">{label}</a>
);
