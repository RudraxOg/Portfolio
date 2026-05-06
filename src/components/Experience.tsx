import { motion } from "motion/react";
import { ExternalLink, MapPin } from "lucide-react";

const experiences = [
  {
    title: "Freelance Full-Stack Developer",
    company: "Freelance",
    location: "Remote",
    period: "Jan 2026 — Present",
    description: [
      "Developed a dynamic web platform for a 3D rendering studio, implementing a custom support chatbot and a responsive, modern UI with glassmorphism effects.",
      "Engineered client-centric professional portfolio applications using the MERN stack, prioritizing cross-browser compatibility and frontend performance optimization."
    ],
    tags: ["MERN", "React", "Node.js", "MongoDB", "Express", "UI/UX"],
    isCurrent: true
  },
  {
    title: "Technical Projects",
    company: "Independent",
    location: "Remote",
    period: "Ongoing",
    description: [
      "Real-Time Productivity App: Built a full-stack study platform with live focus modes and Pomodoro timers. Integrated WebSockets for real-time state synchronization and engineered a companion Chrome extension.",
      "Property Booking Platform: Developed a comprehensive Airbnb-style application. Designed robust MongoDB schemas, constructed scalable RESTful APIs via Express, and structured a maintainable MVC architecture.",
      "Kubernetes Infrastructure: Deployed and managed NGINX applications within a local Minikube cluster. Orchestrated rolling updates and configured LoadBalancer services to ensure high availability and network efficiency.",
      "Hackathon Prototyping: Actively competed in technical hackathons to rapidly prototype scalable web applications, optimizing complex state management under strict time constraints."
    ],
    tags: ["WebSockets", "MongoDB", "Express", "Kubernetes", "Minikube", "NGINX"],
    isCurrent: false
  }
];

export default function Experience() {
  return (
    <section id="experience" className="w-full max-w-7xl mx-auto px-8 py-32 flex flex-col gap-16 relative">
      <div className="flex flex-col gap-4 text-center items-center">
        <h2 className="text-6xl md:text-7xl font-bold">Experience<span className="text-primary">.</span></h2>
        <p className="font-mono text-secondary text-sm uppercase tracking-widest">My professional journey</p>
      </div>

      <div className="relative max-w-4xl mx-auto w-full">
        {/* Timeline Line */}
        <div className="absolute left-0 lg:left-0 top-0 bottom-0 w-[1px] bg-outline-variant/30 ml-4 lg:ml-0"></div>
        
        {experiences.map((exp, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative pl-12 lg:pl-16 mb-20 last:mb-0"
          >
            {/* Timeline Dot */}
            <div className={`
              absolute left-[11px] lg:left-[-5.5px] top-8 w-3 h-3 rounded-full border-2 bg-background z-10
              ${exp.isCurrent ? 'border-primary ring-4 ring-primary/20' : 'border-outline-variant'}
            `}></div>

            <div className="p-8 rounded-xl glass glass-hover backdrop-blur-sm">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                <h3 className="text-2xl md:text-3xl font-bold">{exp.title}</h3>
                <span className="font-mono text-xs text-secondary bg-surface-variant/20 px-3 py-1 rounded-full uppercase tracking-wider">{exp.period}</span>
              </div>

              <div className="flex flex-wrap items-center gap-4 mb-8">
                <span className="text-primary font-bold text-lg">{exp.company}</span>
                <ExternalLink size={16} className="text-secondary cursor-pointer hover:text-primary" />
                <span className="text-outline-variant">•</span>
                <div className="flex items-center gap-1.5 text-secondary text-sm">
                  <MapPin size={14} />
                  {exp.location}
                </div>
              </div>

              <ul className="flex flex-col gap-4 mb-8">
                {exp.description.map((item, iIdx) => (
                  <li key={iIdx} className="flex gap-4 text-secondary text-sm md:text-base leading-relaxed">
                    <span className="text-primary mt-1.5 font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {exp.tags.map(tag => (
                  <span key={tag} className="px-4 py-1.5 rounded-full bg-surface-variant/10 border border-outline-variant/20 text-[10px] font-mono text-secondary uppercase tracking-widest">{tag}</span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
