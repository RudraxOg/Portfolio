import { motion } from "motion/react";

export default function Footer() {
  return (
    <footer className="w-full max-w-7xl mx-auto px-8 py-16 flex flex-col md:flex-row justify-between items-center gap-8 border-t border-outline-variant/10 text-xs font-mono uppercase tracking-widest text-secondary">
      <div className="font-display text-2xl font-black text-on-surface tracking-tighter">
        Rudra<span className="text-primary">.</span>
      </div>
      
      <div className="flex gap-8">
        <a href="https://github.com/RudraxOg" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Github</a>
        <a href="https://www.linkedin.com/in/rudra-pratap-singh-23ab11406" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">LinkedIn</a>
        <a href="#" className="hover:text-primary transition-colors">Twitter</a>
        <a href="/resume.pdf" download="Rudra_Pratap_Singh_Resume.pdf" className="hover:text-primary transition-colors">Resume</a>
      </div>
      
      <div className="text-secondary/50">
        © 2024 Rudra Pratap Singh. Built with Precision.
      </div>
    </footer>
  );
}
