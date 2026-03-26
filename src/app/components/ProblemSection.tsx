import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { UserX, TrendingUp } from 'lucide-react';

export function ProblemSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="min-h-screen flex items-center justify-center px-4 py-20 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-[#050505]" />
      
      <div className="relative z-10 max-w-6xl w-full">
        <motion.h2
          className="text-5xl md:text-6xl font-bold text-center mb-16 bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          The Problem
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Card 1: Solo Dilemma */}
          <motion.div
            className="relative group"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-violet-600/20 to-purple-900/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all" />
            <div className="relative backdrop-blur-xl bg-gradient-to-br from-violet-950/40 to-purple-950/40 border border-violet-500/30 rounded-2xl p-8 h-full">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 rounded-xl bg-violet-500/20">
                  <UserX className="w-8 h-8 text-violet-400" />
                </div>
                <h3 className="text-3xl font-bold text-violet-300">The Solo Dilemma</h3>
              </div>
              
              <p className="text-lg text-gray-300 leading-relaxed">
                Fans are missing out on incredible shows because they're <span className="text-violet-400 font-semibold">attending solo</span>. The isolation kills the vibe, and people skip concerts they'd love just because their friends can't make it.
              </p>

              <div className="mt-6 pt-6 border-t border-violet-500/20">
                <div className="text-4xl font-bold text-violet-400">43%</div>
                <div className="text-sm text-gray-400 mt-1">of fans skip concerts due to isolation</div>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Scalper Crisis */}
          <motion.div
            className="relative group"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 to-orange-900/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all" />
            <div className="relative backdrop-blur-xl bg-gradient-to-br from-red-950/40 to-orange-950/40 border border-red-500/30 rounded-2xl p-8 h-full">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 rounded-xl bg-red-500/20">
                  <TrendingUp className="w-8 h-8 text-red-400" />
                </div>
                <h3 className="text-3xl font-bold text-red-300">The Scalper Crisis</h3>
              </div>
              
              <p className="text-lg text-gray-300 leading-relaxed">
                Bots are snatching up tickets and reselling them at <span className="text-red-400 font-semibold">500% markups</span>. Real fans are priced out while scalpers profit, destroying the entire ticketing ecosystem.
              </p>

              <div className="mt-6 pt-6 border-t border-red-500/20">
                <div className="text-4xl font-bold text-red-400">500%</div>
                <div className="text-sm text-gray-400 mt-1">average scalper markup on popular shows</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
