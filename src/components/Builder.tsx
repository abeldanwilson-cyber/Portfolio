import { motion } from 'motion/react';

export default function Builder() {
  return (
    <section id="builder" className="py-40 px-6 md:px-12 max-w-7xl mx-auto border-t border-white/5">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="text-center"
      >
        <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-10 uppercase">
          Builder <span className="text-neutral-700">&</span> Community
        </h2>
        
        <p className="text-2xl text-neutral-400 max-w-4xl mx-auto font-light leading-relaxed mb-20">
          Google Build with AI Roadshow (Bengaluru), GDG Cloud Bengaluru, open-source work on GitHub.
        </p>
      </motion.div>
    </section>
  );
}
