import { motion } from "motion/react";
import { Download } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-8 py-3 bg-surface/30 backdrop-blur-xl border border-outline-variant/10 shadow-[0_0_15px_rgba(0,0,0,0.3)] rounded-full mt-6 mx-auto w-[95%] max-w-5xl">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="font-display text-2xl font-black text-on-surface tracking-tighter"
      >
        Rudra<span className="text-primary">.</span>
      </motion.div>
      
      <div className="hidden lg:flex items-center gap-8">
        {[
          { name: "Home", href: "#home" },
          { name: "About", href: "#about" },
          { name: "Projects", href: "#work" },
          { name: "Skills", href: "#skills" },
          { name: "Experience", href: "#experience" },
          { name: "Contact", href: "#contact" },
        ].map((item) => (
          <motion.a
            key={item.href}
            href={item.href}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-secondary hover:text-on-surface transition-colors font-medium text-sm"
          >
            {item.name}
          </motion.a>
        ))}
      </div>

      <motion.a 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        href="/resume.pdf"
        download="Rudra_Pratap_Singh_Resume.pdf"
        className="text-primary font-mono text-sm px-4 py-1.5 hover:text-white transition-colors flex items-center gap-2"
      >
        <Download size={16} />
        Resume
      </motion.a>
    </nav>
  );
}
