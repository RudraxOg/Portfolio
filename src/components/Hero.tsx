import { motion } from "motion/react";
import { ArrowRight, Copy } from "lucide-react";

export default function Hero() {
  const copyEmail = () => {
    navigator.clipboard.writeText("hi@rudra.wizzard@gmail.com");
    // Could add a toast here
  };

  return (
    <section id="home" className="min-h-screen flex flex-col items-center justify-center relative px-8 overflow-hidden pt-20">
      {/* Central Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none z-0"></div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 flex flex-col items-center text-center max-w-4xl gap-6"
      >
        <span className="text-secondary font-sans text-lg tracking-wide mb-2">Hey, I'm</span>
        
        <h1 className="font-display text-5xl sm:text-7xl md:text-[6.5rem] lg:text-[7.5rem] text-white tracking-tight leading-none uppercase font-bold mb-4">
          Rudra Pratap Singh
        </h1>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="inline-flex items-center px-5 py-2 rounded-xl bg-primary text-white font-sans text-xs tracking-widest uppercase mb-12"
        >
          Full Stack Developer
        </motion.div>
        
        <p className="font-sans text-xl md:text-2xl text-secondary max-w-2xl leading-relaxed font-light tracking-wide">
          I build and craft digital experiences that deliver <span className="italic text-primary">real impact</span>
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-8 mt-12">
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-primary text-white font-sans text-[15px] px-8 py-3.5 rounded-xl transition-all flex items-center gap-2 hover:brightness-110 tracking-wide"
          >
            Let's Connect
            <ArrowRight size={18} strokeWidth={1.5} />
          </motion.a>
          
          <div className="flex items-center gap-3 text-secondary font-sans text-[15px]">
            <span className="font-light tracking-wide">hi@rudra.wizzard@gmail.com</span>
            <button 
              onClick={copyEmail}
              className="hover:text-white transition-colors cursor-pointer text-secondary"
              title="Copy Email"
            >
              <Copy size={18} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
