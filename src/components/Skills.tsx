import { motion } from "motion/react";
import { 
  Code2, Database, Layout, Settings, Cpu, HardDrive, 
  Terminal, ShieldCheck, Zap, Layers, Figma, Cloud 
} from "lucide-react";

const skillCategories = [
  {
    title: "Languages",
    skills: [
      { name: "JavaScript", icon: <Code2 size={18} /> },
      { name: "TypeScript", icon: <Settings size={18} /> },
      { name: "Java", icon: <Terminal size={18} /> },
      { name: "C", icon: <Code2 size={18} /> },
      { name: "HTML5", icon: <Layout size={18} /> },
      { name: "CSS3", icon: <Zap size={18} /> },
    ]
  },
  {
    title: "Frameworks & Libraries",
    skills: [
      { name: "React", icon: <Cpu size={18} /> },
      { name: "Next.js", icon: <Layers size={18} /> },
      { name: "Node.js", icon: <Code2 size={18} /> },
      { name: "Tailwind CSS", icon: <Zap size={18} /> },
      { name: "Framer Motion", icon: <Zap size={18} /> },
    ]
  },
  {
    title: "Databases",
    skills: [
      { name: "PostgreSQL", icon: <Database size={18} /> },
      { name: "MongoDB", icon: <HardDrive size={18} /> },
    ]
  },
  {
    title: "Tools & Platforms",
    skills: [
      { name: "Git", icon: <Terminal size={18} /> },
      { name: "Docker", icon: <Layers size={18} /> },
      { name: "Kubernetes", icon: <Cloud size={18} /> },
      { name: "Vercel", icon: <Zap size={18} /> },
      { name: "Figma", icon: <Figma size={18} /> },
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="w-full max-w-7xl mx-auto px-8 py-32 flex flex-col gap-16">
      <div className="flex flex-col gap-4 text-center">
        <h2 className="text-6xl md:text-7xl font-bold">Skills & Expertise<span className="text-primary">.</span></h2>
        <p className="font-mono text-secondary text-sm uppercase tracking-widest">A collection of technologies I'm proficient with</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
        {skillCategories.map((category, catIdx) => (
          <motion.div 
            key={catIdx}
            initial={{ opacity: 0, x: catIdx % 2 === 0 ? -20 : 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >
            <h3 className="text-2xl font-bold flex items-center gap-3">
              <span className="w-8 h-[2px] bg-primary"></span>
              {category.title}
            </h3>
            <div className="flex flex-wrap gap-3">
              {category.skills.map((skill, sIdx) => (
                <div 
                  key={sIdx}
                  className="flex items-center gap-3 px-5 py-2.5 rounded-full glass glass-hover group"
                >
                  <span className="text-primary group-hover:scale-110 transition-transform">{skill.icon}</span>
                  <span className="font-mono text-sm text-secondary uppercase tracking-wider">{skill.name}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
