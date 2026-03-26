import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Sparkles, MessageCircle, Lock } from 'lucide-react';

export function WowFactorsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    {
      icon: Sparkles,
      title: "AI Matchmaker",
      description: "Google Gemini Flash ingests your Spotify listening habits to create perfect 4-5 person Concert Squads. No more solo shows—just vibes with people who actually love your music.",
      tech: "Powered by Google Gemini Flash",
      color: "violet",
      gradient: "from-violet-500 to-purple-600"
    },
    {
      icon: MessageCircle,
      title: "AI Concierge",
      description: "Your personal Discord bot that provides real-time weather updates, hotel recommendations via Geoapify, and curated icebreakers to get your squad hyped before the show.",
      tech: "Live Discord Integration",
      color: "cyan",
      gradient: "from-cyan-500 to-blue-600"
    },
    {
      icon: Lock,
      title: "OneChain Security",
      description: "Tickets are minted as non-transferable digital assets using Move Smart Contracts on Sui Blockchain. Scalpers are locked out, and tickets stay with real fans.",
      tech: "Built on Sui via OneChain",
      color: "emerald",
      gradient: "from-emerald-500 to-green-600"
    }
  ];

  return (
    <section ref={ref} className="min-h-screen flex items-center justify-center px-4 py-20 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-[#050505]">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-950/10 to-transparent" />
      </div>
      
      <div className="relative z-10 max-w-7xl w-full">
        <motion.h2
          className="text-5xl md:text-6xl font-bold text-center mb-8 bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-400 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          The Wow Factors
        </motion.h2>

        <motion.p
          className="text-xl text-gray-400 text-center mb-16 max-w-3xl mx-auto"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Three game-changing innovations that redefine live music
        </motion.p>

        <div className="space-y-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="relative group"
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.2 }}
            >
              {/* Glow effect */}
              <div className={`absolute inset-0 bg-gradient-to-r ${feature.gradient} rounded-3xl blur-2xl opacity-10 group-hover:opacity-20 transition-all`} />
              
              {/* Card */}
              <div className="relative backdrop-blur-xl bg-gradient-to-br from-black/60 to-black/40 border border-white/10 rounded-3xl p-8 md:p-10">
                <div className="flex flex-col md:flex-row items-start gap-6">
                  {/* Icon */}
                  <div className={`flex-shrink-0 p-5 rounded-2xl bg-gradient-to-br ${feature.gradient} shadow-lg`}>
                    <feature.icon className="w-10 h-10 text-white" />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between flex-wrap gap-4 mb-4">
                      <h3 className="text-3xl font-bold text-white">{feature.title}</h3>
                      <span className={`px-4 py-1.5 rounded-full text-sm font-semibold bg-gradient-to-r ${feature.gradient} text-white`}>
                        {feature.tech}
                      </span>
                    </div>
                    
                    <p className="text-lg text-gray-300 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom highlight */}
        <motion.div
          className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-violet-600/20 to-cyan-600/20 border border-violet-500/30 backdrop-blur-xl"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <p className="text-center text-xl text-gray-300">
            Powered by <span className="font-bold text-violet-400">cutting-edge AI</span> and <span className="font-bold text-cyan-400">blockchain security</span> to create the ultimate concert experience
          </p>
        </motion.div>
      </div>
    </section>
  );
}
