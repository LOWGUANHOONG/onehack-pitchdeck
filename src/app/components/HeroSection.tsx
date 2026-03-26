import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated background grid */}
      <div className="absolute inset-0 bg-[#050505]">
        <div className="absolute inset-0 bg-gradient-to-b from-violet-500/5 via-transparent to-cyan-500/5" />
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(139, 92, 246, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(139, 92, 246, 0.05) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }} />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-block mb-6"
            animate={{
              textShadow: [
                '0 0 20px rgba(139, 92, 246, 0.5)',
                '0 0 40px rgba(139, 92, 246, 0.8)',
                '0 0 20px rgba(139, 92, 246, 0.5)',
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <h1 className="text-8xl md:text-9xl font-bold bg-gradient-to-r from-violet-400 via-cyan-400 to-violet-400 bg-clip-text text-transparent relative">
              TiX-One
              {/* Scanline effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-transparent"
                animate={{ y: ['0%', '200%'] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                style={{ height: '30%' }}
              />
            </h1>
          </motion.div>

          <motion.p
            className="text-2xl md:text-3xl text-cyan-300/80 mb-12 font-light"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Reclaiming the Concert Experience
          </motion.p>

          <motion.div
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <div className="relative group">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-violet-600/30 to-cyan-600/30 rounded-2xl blur-2xl opacity-50 group-hover:opacity-75 transition-all" />
              
              {/* Description box */}
              <div className="relative backdrop-blur-xl bg-gradient-to-br from-black/60 to-black/40 border border-violet-500/30 rounded-2xl p-8 md:p-10">
                <p className="text-lg md:text-xl text-gray-300 leading-relaxed text-center">
                  <span className="text-white font-semibold">TiX-One</span> is a next-generation concert ticketing ecosystem designed to solve the modern industry's most pressing issues: the <span className="text-violet-400 font-semibold">isolation of solo fans</span> and the <span className="text-red-400 font-semibold">predatory scalper market</span>. Built for the <span className="text-cyan-400 font-semibold">OneHack</span>, the platform merges <span className="text-blue-400 font-semibold">Sui Blockchain security</span> with <span className="text-purple-400 font-semibold">Google Gemini AI</span> to transform a simple ticket purchase into an <span className="text-pink-400 font-semibold">end-to-end social journey</span>.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          
        </motion.div>
      </div>
    </section>
  );
}