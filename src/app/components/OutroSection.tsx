import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Trophy, Heart, Sparkles } from 'lucide-react';

export function OutroSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="min-h-screen flex items-center justify-center px-4 py-20 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-[#050505]">
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-violet-600/20 via-transparent to-cyan-600/20"
          animate={{
            opacity: [0.3, 0.6, 0.3],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-violet-400/30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>
      
      <div className="relative z-10 max-w-5xl w-full">
        {/* Main content */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* Trophy icon */}
          <motion.div
            className="inline-flex mb-8"
            initial={{ opacity: 0, y: -50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative">
              <motion.div
                className="absolute inset-0 bg-yellow-500 rounded-full blur-2xl opacity-50"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 0.8, 0.5]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <Trophy className="w-20 h-20 text-yellow-400 relative z-10" />
            </div>
          </motion.div>

          {/* Main message */}
          <motion.h2
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <span className="bg-gradient-to-r from-violet-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
              Thank You
            </span>
          </motion.h2>

          <motion.div
            className="text-3xl md:text-5xl font-bold mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <span className="text-white">OneChain</span>
            <span className="text-gray-400 mx-4">for</span>
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              OneHack Hackathon
            </span>
          </motion.div>

          {/* Decorative elements */}
          <motion.div
            className="flex items-center justify-center gap-6 mb-12"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <div className="h-px w-20 bg-gradient-to-r from-transparent to-violet-500" />
            <Sparkles className="w-6 h-6 text-violet-400" />
            <Heart className="w-6 h-6 text-pink-400 fill-pink-400" />
            <Sparkles className="w-6 h-6 text-cyan-400" />
            <div className="h-px w-20 bg-gradient-to-l from-transparent to-cyan-500" />
          </motion.div>

          {/* Closing message */}
          <motion.div
            className="relative group inline-block"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.9 }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-cyan-600 rounded-2xl blur-xl opacity-50" />
            <div className="relative backdrop-blur-xl bg-gradient-to-br from-black/70 to-black/50 border border-white/20 rounded-2xl px-10 py-6">
              <p className="text-2xl text-gray-300">
                Built with <span className="text-pink-400 font-semibold">passion</span> during OneHack
              </p>
              <p className="text-lg text-gray-400 mt-2">
                Reclaiming concerts, one squad at a time
              </p>
            </div>
          </motion.div>

          {/* Project name footer */}
          <motion.div
            className="mt-16"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 1.1 }}
          >
            <motion.p
              className="text-6xl font-bold bg-gradient-to-r from-violet-400 via-cyan-400 to-violet-400 bg-clip-text text-transparent"
              animate={{
                backgroundPosition: ['0%', '100%', '0%']
              }}
              transition={{ duration: 5, repeat: Infinity }}
              style={{ backgroundSize: '200%' }}
            >
              TiX-One
            </motion.p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
