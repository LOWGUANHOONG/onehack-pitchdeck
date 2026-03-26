import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Music, Brain, Users, Shield } from 'lucide-react';

export function SolutionSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const steps = [
    {
      icon: Music,
      title: "Spotify Auth",
      description: "Connect your music taste",
      color: "from-green-500 to-emerald-500",
      delay: 0.2
    },
    {
      icon: Brain,
      title: "Gemini AI Analysis",
      description: "AI analyzes your listening habits",
      color: "from-blue-500 to-indigo-500",
      delay: 0.4
    },
    {
      icon: Users,
      title: "Squad Formation",
      description: "Match with 4-5 compatible fans",
      color: "from-purple-500 to-pink-500",
      delay: 0.6
    },
    {
      icon: Shield,
      title: "Sui Ticket Minting",
      description: "Secure, non-transferable tickets",
      color: "from-cyan-500 to-blue-500",
      delay: 0.8
    }
  ];

  return (
    <section ref={ref} className="min-h-screen flex items-center justify-center px-4 py-20 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-[#050505]" />
      
      <div className="relative z-10 max-w-7xl w-full">
        <motion.h2
          className="text-5xl md:text-6xl font-bold text-center mb-8 bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          The Solution
        </motion.h2>

        <motion.p
          className="text-xl text-gray-400 text-center mb-16 max-w-3xl mx-auto"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          A seamless flow that connects fans, builds communities, and eliminates scalpers
        </motion.p>

        {/* Horizontal flow */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connection lines for desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-green-500 via-purple-500 to-cyan-500 -translate-y-1/2" />

          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              className="relative"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: step.delay }}
            >
              <div className="relative group">
                {/* Glow */}
                <div className={`absolute inset-0 bg-gradient-to-br ${step.color} rounded-2xl blur-xl opacity-20 group-hover:opacity-40 transition-all`} />
                
                {/* Card */}
                <div className="relative backdrop-blur-xl bg-black/50 border border-white/10 rounded-2xl p-6 h-full">
                  {/* Step number */}
                  <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-gradient-to-br from-violet-600 to-cyan-600 flex items-center justify-center text-white font-bold text-sm">
                    {index + 1}
                  </div>

                  {/* Icon */}
                  <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${step.color} mb-4`}>
                    <step.icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-gray-400">{step.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom text */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 1 }}
        >
          <p className="text-lg text-cyan-300">
            From <span className="font-semibold text-cyan-400">lonely fan</span> to <span className="font-semibold text-violet-400">concert squad</span> in minutes
          </p>
        </motion.div>
      </div>
    </section>
  );
}
