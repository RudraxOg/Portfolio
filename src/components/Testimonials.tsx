import { motion } from "motion/react";
import { Quote, User } from "lucide-react";

const testimonials = [
  {
    quote: "Rudra is a highly skilled developer who delivered our project ahead of schedule with exceptional quality. His attention to detail in the frontend is unmatched.",
    author: "John Doe",
    position: "CTO at TechCorp"
  },
  {
    quote: "Working with Rudra was a breeze. He took our complex requirements and turned them into a seamless, high-performance application that our users love.",
    author: "Sarah Smith",
    position: "Product Manager, InnovateIO"
  },
  {
    quote: "The CLI tool Rudra built has saved our team countless hours of setup time. His ability to build robust, developer-centric tools is truly impressive.",
    author: "David Chen",
    position: "Lead Engineer, DevStream"
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="w-full max-w-7xl mx-auto px-8 py-32 flex flex-col gap-16 relative overflow-hidden">
      <div className="flex flex-col gap-4 text-center items-center">
        <h2 className="text-6xl md:text-7xl font-bold">Testimonials<span className="text-primary">.</span></h2>
        <p className="font-mono text-secondary text-sm uppercase tracking-widest">Kind words from people I've worked with</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map((t, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="p-8 rounded-xl glass glass-hover flex flex-col gap-8 relative"
          >
            <Quote size={40} className="text-primary opacity-20 absolute top-6 right-6" />
            <p className="text-secondary text-base italic leading-relaxed relative z-10">
              "{t.quote}"
            </p>
            <div className="flex items-center gap-4 mt-auto">
              <div className="w-12 h-12 rounded-full bg-surface-variant flex items-center justify-center border border-outline-variant/20">
                <User size={24} className="text-secondary" />
              </div>
              <div>
                <h4 className="text-on-surface font-bold text-sm tracking-tight">{t.author}</h4>
                <p className="text-primary text-[10px] font-mono uppercase tracking-widest">{t.position}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Decorative Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-primary/5 rounded-full blur-[80px] pointer-events-none z-0"></div>
    </section>
  );
}
