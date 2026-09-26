import { motion } from 'motion/react';
import { Sparkles, Cloud, Code2, ArrowUpRight } from 'lucide-react';

const HIGHLIGHTS = [
  {
    icon: Sparkles,
    tag: 'AI & Innovation',
    title: 'Google Build with AI',
    desc: 'Participating in roadshows and building next-gen applications with Gemini and modern AI architectures.',
    link: 'https://github.com/abeldanwilson-cyber',
  },
  {
    icon: Cloud,
    tag: 'Community',
    title: 'GDG Cloud Bengaluru',
    desc: 'Active developer community member engaging in cloud engineering, backend scaling, and developer meetups.',
    link: 'https://www.linkedin.com/in/abel-dan-wilson-b0b043395',
  },
  {
    icon: Code2,
    tag: 'Open Source',
    title: 'Open Source Work',
    desc: 'Crafting open-source software, experimental full-stack projects, and secure communication tools on GitHub.',
    link: 'https://github.com/abeldanwilson-cyber',
  },
  {
    icon: Sparkles,
    tag: 'Artificial Intelligence',
    title: 'NOKE AI Assistant',
    desc: 'Built a 100% offline, privacy-first personal AI assistant named NOKE, capable of controlling PC, self-coding, and autonomous web research.',
    link: 'https://github.com/abeldanwilson-cyber/NOKE-AI',
  }
];

export default function Builder() {
  return (
    <section id="builder" className="py-32 md:py-40 px-6 md:px-12 max-w-7xl mx-auto border-t border-white/5">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
        className="text-center mb-16 md:mb-20"
      >
        <p className="text-amber-500 text-xs uppercase tracking-widest font-semibold mb-3">Ecosystem & Community</p>
        <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-6">
          Builder <span className="text-neutral-700">&</span> Community
        </h2>
        
        <p className="text-lg md:text-xl text-neutral-400 max-w-3xl mx-auto font-light leading-relaxed">
          Active contributor across developer communities, AI hackathons, and open-source initiatives.
        </p>
      </motion.div>

      {/* Feature Cards Grid with Staggered Fade-in and Slide-up */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {HIGHLIGHTS.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.a
              key={item.title}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ 
                duration: 0.7, 
                delay: index * 0.15, 
                ease: [0.21, 0.47, 0.32, 0.98] 
              }}
              whileHover={{ 
                y: -6, 
                borderColor: 'rgba(245, 158, 11, 0.3)',
                boxShadow: '0 20px 40px -15px rgba(245, 158, 11, 0.12)' 
              }}
              className="group p-8 rounded-3xl bg-neutral-900/40 border border-white/5 transition-all duration-300 flex flex-col justify-between relative overflow-hidden backdrop-blur-sm"
            >
              <div className="absolute top-0 right-0 p-6 text-neutral-600 group-hover:text-amber-400 transition-colors">
                <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>

              <div>
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-6 h-6" />
                </div>
                <span className="text-xs uppercase tracking-widest text-amber-500 font-semibold mb-2 block">{item.tag}</span>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-amber-400 transition-colors">{item.title}</h3>
                <p className="text-sm text-neutral-400 font-light leading-relaxed">{item.desc}</p>
              </div>

              <div className="mt-8 pt-4 border-t border-white/5 flex items-center text-xs font-semibold uppercase tracking-wider text-neutral-400 group-hover:text-white transition-colors">
                <span>View Contribution</span>
              </div>
            </motion.a>
          );
        })}
      </div>
    </section>
  );
}

