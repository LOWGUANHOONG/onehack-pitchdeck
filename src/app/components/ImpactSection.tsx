import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Heart, Ticket, Users, Shield } from 'lucide-react';

export function ImpactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="min-h-screen flex items-center justify-center px-4 py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#050505]">
        {/* Radial gradient overlay */}
        <div className="absolute inset-0 bg-gradient-radial from-violet-950/30 via-transparent to-transparent" />
      </div>
      
      <div className="relative z-10 max-w-7xl w-full">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-violet-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
            The Impact
          </h2>
        </motion.div>

        {/* Two large impact blocks */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Block 1: Returning concerts to fans */}
          <motion.div
            className="relative group"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-3xl blur-2xl opacity-20 group-hover:opacity-40 transition-all" />
            
            {/* Card */}
            <div className="relative backdrop-blur-xl bg-gradient-to-br from-cyan-950/40 to-blue-950/40 border border-cyan-500/30 rounded-3xl p-10 md:p-12 h-full flex flex-col items-center justify-center text-center">
              <div className="inline-flex p-6 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 mb-6 shadow-2xl">
                <Ticket className="w-12 h-12 text-white" />
              </div>
              
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Returning Concerts to Fans
              </h3>
              
              <p className="text-xl text-cyan-100/80 leading-relaxed">
                We are returning concerts to the fans, ensuring{' '}
                <span className="text-cyan-300 font-semibold">fair prices</span> through{' '}
                <span className="text-cyan-300 font-semibold">decentralized tech</span>
              </p>

              {/* Decorative element */}
              <div className="mt-8 flex items-center gap-3">
                <Shield className="w-6 h-6 text-cyan-400" />
                <span className="text-sm text-cyan-400 font-semibold">Powered by Blockchain</span>
              </div>
            </div>
          </motion.div>

          {/* Block 2: Forging friendships */}
          <motion.div
            className="relative group"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {/* Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500 to-pink-600 rounded-3xl blur-2xl opacity-20 group-hover:opacity-40 transition-all" />
            
            {/* Card */}
            <div className="relative backdrop-blur-xl bg-gradient-to-br from-violet-950/40 to-pink-950/40 border border-violet-500/30 rounded-3xl p-10 md:p-12 h-full flex flex-col items-center justify-center text-center">
              <div className="inline-flex p-6 rounded-2xl bg-gradient-to-br from-violet-500 to-pink-600 mb-6 shadow-2xl">
                <Users className="w-12 h-12 text-white" />
              </div>
              
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Forging Real Friendships
              </h3>
              
              <p className="text-xl text-violet-100/80 leading-relaxed">
                Using <span className="text-violet-300 font-semibold">artificial intelligence</span> to forge{' '}
                <span className="text-pink-300 font-semibold">real-world friendships</span>
              </p>

              {/* Decorative element */}
              <div className="mt-8 flex items-center gap-3">
                <Heart className="w-6 h-6 text-pink-400 fill-pink-400" />
                <span className="text-sm text-pink-400 font-semibold">Powered by AI</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Emotional message */}
        <motion.div
          className="relative group"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {/* Animated glow */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-violet-600 via-pink-600 to-cyan-600 rounded-3xl blur-2xl"
            animate={{
              opacity: [0.2, 0.4, 0.2],
              scale: [1, 1.05, 1]
            }}
            transition={{ duration: 3, repeat: Infinity }}
          />
          
          <div className="relative backdrop-blur-xl bg-gradient-to-br from-violet-950/40 to-cyan-950/40 border border-violet-400/30 rounded-3xl p-10 md:p-12">
            <div className="flex items-center justify-center mb-6">
              <Heart className="w-12 h-12 text-pink-400 fill-pink-400" />
            </div>
            
            <h3 className="text-3xl md:text-4xl font-bold text-center text-white mb-6">
              More Than Just Tickets
            </h3>
            
            <p className="text-xl text-gray-300 text-center leading-relaxed max-w-3xl mx-auto">
              We're not just solving scalping—we're <span className="text-violet-400 font-semibold">rebuilding communities</span>. 
              Every squad formed is a chance for fans to connect over shared passion, turn strangers into friends, 
              and make memories that last long after the final encore.
            </p>
            
            <div className="mt-8 flex items-center justify-center gap-4 text-sm text-gray-400">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-violet-500" />
              <span className="text-violet-400 font-semibold">Powered by Decentralized Tech</span>
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-cyan-500" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}