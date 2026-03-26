import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Cpu, Database, Music, Cloud, MessageSquare } from 'lucide-react';

export function TechStackSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const technologies = [
    {
      icon: Cpu,
      name: "Sui / OneChain",
      description: "Move Smart Contracts for non-transferable tickets",
      color: "from-blue-500 to-cyan-500",
      badge: "Blockchain"
    },
    {
      icon: Cpu,
      name: "Google Gemini",
      description: "Gemini Flash for AI-powered music analysis & matching",
      color: "from-violet-500 to-purple-500",
      badge: "AI"
    },
    {
      icon: Database,
      name: "Supabase",
      description: "Real-time database & authentication",
      color: "from-emerald-500 to-green-500",
      badge: "Backend"
    },
    {
      icon: Music,
      name: "Spotify API",
      description: "Deep listening habit analysis",
      color: "from-green-400 to-emerald-500",
      badge: "Integration"
    },
    {
      icon: Cloud,
      name: "Railway",
      description: "Node.js/Express hosting & Discord automation",
      color: "from-purple-500 to-pink-500",
      badge: "Infrastructure"
    },
    {
      icon: MessageSquare,
      name: "Discord Bot",
      description: "AI Concierge with Geoapify integration",
      color: "from-indigo-500 to-blue-500",
      badge: "Social"
    }
  ];

  return (
    <section ref={ref} className="min-h-screen flex items-center justify-center px-4 py-20 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-[#050505]">
        {/* Circuit board pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <pattern id="circuit" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <circle cx="50" cy="50" r="2" fill="#8b5cf6" />
              <line x1="50" y1="0" x2="50" y2="50" stroke="#8b5cf6" strokeWidth="1" />
              <line x1="50" y1="50" x2="100" y2="50" stroke="#06b6d4" strokeWidth="1" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#circuit)" />
          </svg>
        </div>
      </div>
      
      <div className="relative z-10 max-w-7xl w-full">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-cyan-400 via-violet-400 to-pink-400 bg-clip-text text-transparent">
              Tech Stack
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Built with cutting-edge technology to deliver <span className="text-violet-400 font-semibold">enterprise-grade</span> performance
          </p>
        </motion.div>

        {/* Tech grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {technologies.map((tech, index) => (
            <motion.div
              key={tech.name}
              className="relative group"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
            >
              {/* Glow effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${tech.color} rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-all duration-500`} />
              
              {/* Card */}
              <div className="relative backdrop-blur-xl bg-gradient-to-br from-black/70 to-black/50 border border-white/10 rounded-2xl p-6 h-full hover:border-white/20 transition-all duration-300">
                {/* Badge */}
                <div className="absolute -top-3 right-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r ${tech.color} text-white shadow-lg`}>
                    {tech.badge}
                  </span>
                </div>

                {/* Icon */}
                <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${tech.color} mb-4 shadow-lg`}>
                  <tech.icon className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-white mb-3">{tech.name}</h3>
                <p className="text-gray-400 leading-relaxed">{tech.description}</p>

                {/* Animated underline */}
                <motion.div
                  className={`h-1 rounded-full bg-gradient-to-r ${tech.color} mt-4`}
                  initial={{ width: 0 }}
                  animate={isInView ? { width: '100%' } : {}}
                  transition={{ duration: 0.8, delay: 0.3 + index * 0.1 }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom highlight */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <div className="inline-flex items-center gap-4 px-8 py-4 rounded-2xl bg-gradient-to-r from-violet-600/20 to-cyan-600/20 border border-violet-500/30 backdrop-blur-xl">
            <Cpu className="w-6 h-6 text-violet-400" />
            <p className="text-lg text-gray-300">
              <span className="font-bold text-violet-400">Fully integrated</span> and <span className="font-bold text-cyan-400">production-ready</span> stack
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
