import { motion } from 'motion/react';
import { Mail, Sparkles, ChevronDown } from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';
import Countdown from './components/Countdown';
import Guestbook from './components/Guestbook';
import YearInReview from './components/YearInReview';

export default function App() {
  return (
    <div className="min-h-screen bg-black overflow-x-hidden selection:bg-orange-500/30 selection:text-orange-500">
      
      {/* 1. Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 pb-10 px-4 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 inset-x-0 h-[50vh] bg-gradient-to-b from-orange-600/20 to-transparent blur-[100px] -z-10" />
        <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-orange-500/10 blur-[120px] rounded-full -z-10 animate-pulse" />
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-4xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-sm">
            <Sparkles size={14} className="text-orange-500" />
            <span className="text-[10px] uppercase tracking-widest font-mono text-white/60">May 14, 2026 Edition</span>
          </div>
          
          <h1 className="text-6xl md:text-9xl font-display font-medium tracking-tight leading-[0.8] mb-8 text-white">
            Leveling <br /> <span className="text-orange-500">Up</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/50 font-sans max-w-2xl mx-auto mb-16 leading-relaxed">
            Another year of growth, another year of magic. <br className="hidden md:block" /> 
            Celebrating the 2026 chapter of <span className="text-white font-medium">Abdul Baasit</span>.
          </p>
        </motion.div>

        {/* Countdown Widget */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Countdown />
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="mt-auto flex flex-col items-center gap-2 text-white/20 hover:text-white/40 transition-colors cursor-pointer"
          onClick={() => document.getElementById('letter')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <span className="text-[10px] uppercase tracking-[0.3em] font-mono">Scroll</span>
          <ChevronDown size={16} />
        </motion.div>
      </section>

      {/* 2. A Letter to Myself */}
      <section id="letter" className="py-32 px-4 relative">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white/5 border border-white/10 rounded-[3rem] p-12 md:p-20 relative overflow-hidden backdrop-blur-sm shadow-2xl"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Mail size={120} className="text-orange-500" />
            </div>
            
            <div className="relative">
              <span className="text-orange-500 font-mono text-xs tracking-[0.2em] uppercase mb-8 block">A letter to myself</span>
              <h2 className="text-3xl md:text-5xl font-display font-medium text-white mb-10 leading-tight">
                "Keep dreaming, keep building, and never dim your light."
              </h2>
              
              <div className="space-y-6 text-white/70 font-sans text-lg md:text-xl leading-relaxed italic">
                <p>
                  To the version of me reading this on May 14th: You have navigated the last year with resilience. You've learned that your pace is the right pace.
                </p>
                <p>
                  Today, we celebrate the wins—big and small—and the person you are becoming.
                </p>
                <p>
                  Keep dreaming, keep building, and never dim your light for the sake of the room. The world needs the exact version of magic that only you can provide.
                </p>
              </div>
              
              <div className="mt-12 flex items-center gap-4">
                <div className="h-px flex-1 bg-white/10" />
                <span className="text-white/40 font-mono text-xs tracking-widest uppercase">Love, AB</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. The Year in Review Gallery */}
      <YearInReview />

      {/* 4. Guestbook: Send Some Love */}
      <section className="relative overflow-hidden">
        {/* Glow effect */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-orange-600/10 blur-[120px] rounded-full -z-10" />
        <Guestbook />
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start gap-2">
            <h3 className="font-display font-bold text-2xl tracking-tighter">AB<span className="text-orange-500">.</span></h3>
            <p className="text-white/40 text-xs font-mono uppercase tracking-[0.2em]">© 2026 Abdul Baasit</p>
          </div>
          <div className="flex gap-8 text-white/40 text-[10px] uppercase tracking-[0.2em] font-mono">
            <span className="hover:text-white transition-colors cursor-pointer">ISHOLA</span>
            <span className="hover:text-white transition-colors cursor-pointer">ABDUL BAASIT</span>
            <span className="hover:text-white transition-colors cursor-pointer">AMOBI</span>
          </div>
          <div className="text-white/20 text-[10px] font-mono">
            فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ
          </div>
        </div>
      </footer>
      <Analytics />
    </div>
  );
}
