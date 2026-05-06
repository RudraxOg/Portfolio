import { motion } from "motion/react";
import { Mail, MapPin, Github, Linkedin, Twitter, FileText, Send } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="w-full max-w-7xl mx-auto px-8 py-32 flex flex-col items-center relative">
      {/* Resume CTA */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="w-full max-w-4xl p-12 rounded-2xl bg-surface-lowest border border-outline-variant/20 flex flex-col items-center text-center gap-8 mb-40 relative overflow-hidden group"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent pointer-events-none group-hover:opacity-100 transition-opacity"></div>
        
        <h3 className="text-4xl md:text-5xl font-bold relative z-10">Want to know more<span className="text-primary">?</span></h3>
        <p className="text-secondary text-base md:text-lg max-w-xl relative z-10">
          Download my resume for a detailed look at my experience, skills, and education.
        </p>
        
        <motion.a 
          href="/resume.pdf"
          download="Rudra_Pratap_Singh_Resume.pdf"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center gap-3 px-8 py-4 rounded-xl border border-primary/30 bg-primary/5 text-on-surface hover:bg-primary hover:text-black transition-all relative z-10 font-mono text-sm uppercase tracking-widest font-bold"
        >
          <FileText size={20} />
          View Resume
        </motion.a>
      </motion.div>

      {/* Main Contact Section */}
      <div className="flex flex-col items-center text-center gap-6 mb-12">
        <h2 className="text-6xl md:text-7xl font-bold">Get in Touch<span className="text-primary">.</span></h2>
        <p className="text-secondary text-base">Have a project in mind or just want to say hello?</p>
      </div>

      <div className="flex flex-col items-center gap-6 mb-16">
        <div className="flex items-center gap-4 text-secondary hover:text-primary transition-all group">
          <div className="p-3 rounded-full bg-surface glass group-hover:bg-primary/10 transition-colors">
            <Mail size={24} className="text-primary" />
          </div>
          <span className="font-mono text-lg md:text-xl font-medium tracking-tight">rudra.wizzard@gmail.com</span>
        </div>
        
        <div className="flex items-center gap-4 text-secondary group">
          <div className="p-3 rounded-full bg-surface glass">
            <MapPin size={24} className="text-primary" />
          </div>
          <span className="font-mono text-lg md:text-xl font-medium tracking-tight">India</span>
        </div>
      </div>

      {/* Socials */}
      <div className="flex flex-wrap justify-center gap-6 mb-16">
        {[
          { icon: <Github size={20} />, label: "GitHub", href: "https://github.com/RudraxOg" },
          { icon: <Linkedin size={20} />, label: "LinkedIn", href: "https://www.linkedin.com/in/rudra-pratap-singh-23ab11406" },
          { icon: <Twitter size={20} />, label: "Twitter", href: "#" },
        ].map((social, idx) => (
          <motion.a
            key={idx}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -5 }}
            className="flex items-center gap-3 px-6 py-3 rounded-xl glass glass-hover font-mono text-xs uppercase tracking-widest text-secondary group"
          >
            <span className="group-hover:text-primary transition-colors">{social.icon}</span>
            {social.label}
          </motion.a>
        ))}
      </div>

      <motion.a 
        href="mailto:rudra.wizzard@gmail.com"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="inline-flex items-center gap-4 px-12 py-5 rounded-2xl bg-primary text-black font-mono font-black text-sm uppercase tracking-widest hover:shadow-[0_10px_40px_-10px_rgba(249,115,22,0.5)] transition-all"
      >
        <Send size={20} />
        Send me an email
      </motion.a>

      {/* Background Decorative Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none z-0"></div>
    </section>
  );
}
