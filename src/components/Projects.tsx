import { motion } from "motion/react";
import { ExternalLink, Terminal, Package, Brain, CheckCircle, FileText, Users } from "lucide-react";

const projects = [
  {
    id: "zen",
    title: "Zen | Real-Time Productivity",
    description: "A collaborative study platform featuring live syncing and browser automation. Implements real-time focus modes, integrated Pomodoro timers, and a companion Chrome extension bridge for workflow automation.",
    tags: ["MongoDB", "Express.js", "React.js", "Node.js", "WebSockets"],
    links: [
      { icon: <ExternalLink size={16} />, label: "Live Demo", url: "#" },
      { icon: <Terminal size={16} />, label: "GitHub Code", url: "#" }
    ],
    large: false
  },
  {
    id: "wanderlust",
    title: "Wanderlust | Property Booking",
    description: "A full-stack, Airbnb-style rental application built with a scalable MVC architecture. Features robust NoSQL database schemas, modular UI partials, and optimized frontend rendering.",
    tags: ["MERN Stack", "RESTful APIs", "Node.js", "Express"],
    links: [
      { icon: <ExternalLink size={16} />, label: "Live Demo", url: "#" },
      { icon: <Terminal size={16} />, label: "GitHub Code", url: "#" }
    ],
    large: false
  },
  {
    id: "pulse-renders",
    title: "Pulse Renders | 3D Studio",
    description: "A client-centric platform designed for a motion graphics and rendering studio. Delivers a modern dark-themed UI, advanced hover effects, and a bespoke automated support chatbot.",
    tags: ["React", "CSS", "Node.js", "Bot Integration"],
    links: [
      { icon: <ExternalLink size={16} />, label: "Live Demo", url: "#" },
      { icon: <Terminal size={16} />, label: "GitHub Code", url: "#" }
    ],
    large: false
  }
];

export default function Projects() {
  return (
    <section id="work" className="w-full max-w-7xl mx-auto px-8 py-32 flex flex-col gap-16">
      <div className="flex flex-col gap-4 text-center">
        <h2 className="text-6xl md:text-7xl font-bold">Projects<span className="text-primary">.</span></h2>
        <p className="font-mono text-secondary text-sm uppercase tracking-widest">A selection of my recent work</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {projects.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className={`
              ${project.large ? 'lg:col-span-8' : 'lg:col-span-4'}
              p-8 rounded-xl glass glass-hover relative group
              ${project.comingSoon ? 'opacity-50' : 'opacity-100'}
            `}
          >
            {project.comingSoon && (
              <span className="absolute top-4 right-4 px-2 py-0.5 rounded border border-outline-variant/30 text-[10px] text-secondary font-mono">SOON</span>
            )}
            
            <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
            <p className="text-secondary text-sm md:text-base mb-8 leading-relaxed">{project.description}</p>
            
            {project.features && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {project.features.map((feature, fIdx) => (
                  <div key={fIdx} className="p-4 rounded-lg bg-surface-variant/20 border border-outline-variant/10 flex gap-4 items-start">
                    <span className="text-primary">{feature.icon}</span>
                    <div>
                      <h4 className="text-on-surface font-semibold text-sm">{feature.title}</h4>
                      <p className="text-secondary text-xs mt-1 leading-relaxed">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="flex flex-wrap gap-2 mb-8">
              {project.tags.map(tag => (
                <span key={tag} className="px-3 py-1 rounded-full border border-outline-variant/30 text-[10px] font-mono text-secondary uppercase tracking-wider">
                  {tag}
                </span>
              ))}
            </div>

            {project.links && (
              <div className="flex flex-wrap gap-6">
                {project.links.map((link, lIdx) => (
                  <a key={lIdx} href={link.url} className="flex items-center gap-2 text-secondary hover:text-primary transition-colors font-mono text-xs uppercase tracking-widest">
                    {link.icon} {link.label}
                  </a>
                ))}
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
