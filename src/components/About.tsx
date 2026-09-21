import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-32 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        
        {/* Left Column Image Card */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="h-[480px] sm:h-[540px] lg:h-[620px] rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden glass-panel group relative border border-white/10 shadow-2xl"
        >
          <div className="absolute inset-0 bg-neutral-900 flex items-center justify-center">
             <img 
               src="/portrait.jpg" 
               alt="Abel Dan Wilson" 
               className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out" 
             />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
          <div className="absolute bottom-6 sm:bottom-10 left-6 sm:left-10 text-white z-10">
            <p className="text-2xl sm:text-3xl font-bold">Abel Dan Wilson</p>
            <p className="text-amber-500 font-medium text-sm sm:text-base mt-1">Building AURA</p>
          </div>
        </motion.div>

        {/* Right Column Text */}
        <div className="space-y-8 lg:space-y-10">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="text-amber-500 text-xs uppercase tracking-widest font-semibold mb-3"
            >
              Background
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter mb-6 leading-tight"
            >
              About <br/><span className="text-gradient">Me.</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="text-lg sm:text-2xl text-neutral-300 leading-relaxed font-light mb-8"
            >
              Second-year BCA student at Koshys Institute of Management Studies, Bengaluru. Originally from Pathanamthitta, Kerala. Building AURA while actively engaging with developer communities like GDG Cloud Bengaluru and Google Build with AI.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="flex flex-wrap gap-3 sm:gap-4"
            >
              <div className="px-5 py-2.5 rounded-full bg-neutral-900/80 border border-white/10 text-white font-medium text-xs sm:text-sm tracking-wide">
                2nd Year BCA
              </div>
              <div className="px-5 py-2.5 rounded-full bg-neutral-900/80 border border-white/10 text-white font-medium text-xs sm:text-sm tracking-wide">
                Bengaluru, India
              </div>
              <div className="px-5 py-2.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 font-medium text-xs sm:text-sm tracking-wide">
                Building AURA
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
