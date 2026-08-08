import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export default function Founder() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  return (
    <section id="about" ref={containerRef} className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
        
        {/* Sticky Left Column for Image */}
        <div className="sticky top-32 h-[70vh] rounded-[2.5rem] overflow-hidden glass-panel group hidden lg:block border border-white/5">
          <motion.div style={{ y: imgY }} className="absolute inset-0 bg-neutral-900 flex items-center justify-center h-[140%] -top-[20%]">
             <img src="/portrait.jpg" alt="Abel Dan Wilson" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700" />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
          <div className="absolute bottom-10 left-10 text-white">
            <p className="text-3xl font-bold">Abel Dan Wilson</p>
            <p className="text-accent font-medium mt-1">Founder @ AURA</p>
          </div>
        </div>

        {/* Scrolling Right Column for Text */}
        <div className="space-y-12 py-10 lg:py-32">
          
          <div className="lg:hidden h-[60vh] rounded-3xl overflow-hidden glass-panel relative mb-12">
            <div className="absolute inset-0 bg-neutral-900 flex items-center justify-center">
               <img src="/portrait.jpg" alt="Abel Dan Wilson" className="w-full h-full object-cover opacity-80" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
            <div className="absolute bottom-8 left-8 text-white">
              <p className="text-2xl font-bold">Abel Dan Wilson</p>
              <p className="text-accent font-medium">Founder @ AURA</p>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="text-5xl md:text-6xl font-black tracking-tighter mb-8 leading-tight">
              About <br/><span className="text-gradient">Me.</span>
            </h2>
            <p className="text-2xl text-neutral-400 leading-relaxed font-light mb-12">
              Second-year BCA student at Koshys Institute of Management Studies, Bengaluru. Originally from Pathanamthitta, Kerala. Building AURA while engaging with developer communities like GDG and Google Build with AI.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="px-6 py-3 rounded-full bg-neutral-900/50 border border-white/10 text-white font-medium text-sm tracking-wide shadow-inner"
              >
                2nd Year BCA
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="px-6 py-3 rounded-full bg-neutral-900/50 border border-white/10 text-white font-medium text-sm tracking-wide shadow-inner"
              >
                Bengaluru, India
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="px-6 py-3 rounded-full bg-neutral-900/50 border border-white/10 text-accent font-medium text-sm tracking-wide shadow-inner"
              >
                Founder @ AURA
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
