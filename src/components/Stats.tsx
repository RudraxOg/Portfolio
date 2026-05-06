import { motion } from "motion/react";

export default function Stats() {
  return (
    <section className="w-full max-w-7xl mx-auto px-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-y border-outline-variant/10 py-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center md:items-start gap-2"
        >
          <span className="font-display text-7xl text-primary font-black">01+</span>
          <span className="font-mono text-xs text-secondary uppercase tracking-[0.2em]">Years Experience</span>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="flex flex-col items-center md:items-start gap-2"
        >
          <span className="font-display text-7xl text-primary font-black">40+</span>
          <span className="font-mono text-xs text-secondary uppercase tracking-[0.2em]">Projects Delivered</span>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col justify-center"
        >
          <p className="text-secondary text-sm md:text-base text-center md:text-left leading-relaxed">
            Specialized in React, Node.js, and MongoDB ecosystems. Passionate about clean code, robust architecture, and delivering seamless user interfaces.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
