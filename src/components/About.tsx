import { motion } from "motion/react";
import aboutImage from "../assets/images/regenerated_image_1778095689021.png";

export default function About() {
  return (
    <section id="about" className="w-full max-w-7xl mx-auto px-6 md:px-12 py-32 relative overflow-hidden">
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        
        {/* Profile Image Column */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative w-full h-full max-h-[700px] flex justify-center lg:justify-end"
        >
          <img 
            alt="Rudra Pratap Singh" 
            className="w-full max-w-md lg:max-w-full h-auto object-cover mix-blend-lighten contrast-[1.2] brightness-90 [mask-image:radial-gradient(ellipse_at_center,black_50%,transparent_100%)]" 
            src={aboutImage}
          />
        </motion.div>

        {/* Content Column */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex flex-col justify-center"
        >
          <div className="mb-8 text-center lg:text-left">
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold tracking-tight mb-2">
              About Me<span className="text-[#e35d28]">.</span>
            </h2>
            <h3 className="text-[#e35d28] text-xs md:text-sm font-semibold tracking-[0.2em] uppercase mt-4 mb-6">
              Get to know me better
            </h3>
          </div>
          
          <div className="text-[#a1a1aa] leading-relaxed space-y-6 text-sm md:text-base font-light mb-10 text-center lg:text-left">
            <p>
              I'm a passionate full-stack developer with expertise in building scalable web
              applications. I specialize in React, Next.js, and Node.js ecosystems, delivering
              clean code and exceptional user experiences.
            </p>
            <p>
              With a keen eye for detail and a love for elegant solutions, I transform complex
              problems into simple, beautiful, and intuitive designs. My goal is to build
              software that not only works perfectly but also feels great to use.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            <div className="bg-[#161618] border border-[#27272a] rounded-xl p-8 flex flex-col items-center justify-center text-center transition-transform hover:-translate-y-1 duration-300">
              <span className="text-3xl font-display mb-2 text-white">1<sup className="text-xl">+</sup></span>
              <span className="text-[10px] tracking-widest text-[#71717a] uppercase font-medium">Years Experience</span>
            </div>

            <div className="bg-[#161618] border border-[#27272a] rounded-xl p-8 flex flex-col items-center justify-center text-center transition-transform hover:-translate-y-1 duration-300">
              <span className="text-3xl font-display mb-2 text-white">20<sup className="text-xl">+</sup></span>
              <span className="text-[10px] tracking-widest text-[#71717a] uppercase font-medium">Projects Delivered</span>
            </div>

            <div className="bg-[#161618] border border-[#27272a] rounded-xl p-8 flex flex-col items-center justify-center text-center transition-transform hover:-translate-y-1 duration-300">
              <span className="text-3xl font-display mb-2 text-white">20<sup className="text-xl">+</sup></span>
              <span className="text-[10px] tracking-widest text-[#71717a] uppercase font-medium">Happy Clients</span>
            </div>

            <div className="bg-[#161618] border border-[#27272a] rounded-xl p-8 flex flex-col items-center justify-center text-center transition-transform hover:-translate-y-1 duration-300">
              <svg className="w-8 h-8 text-[#e35d28] mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547l-2.46 2.46a2.62 2.62 0 103.705 3.705l2.46-2.46a2 2 0 00.547-1.806l-.517-2.387a6 6 0 01.517-3.86l.158-.318a6 6 0 00.517-3.86l-.477-2.387a2 2 0 00-.547-1.022L6.47 2.22a2.62 2.62 0 113.705-3.705l2.46 2.46a2 2 0 001.022.547l2.387.477a6 6 0 003.86-.517l.318-.158a6 6 0 013.86-.517l1.932 1.932a2 2 0 001.806-.547l2.46-2.46a2.62 2.62 0 11-3.705-3.705l-2.46 2.46a2 2 0 00-.547 1.806l.517 2.387a6 6 0 01-.517 3.86l-.158.318a6 6 0 00-.517 3.86l.477 2.387a2 2 0 00.547 1.022l1.678 1.678z"></path>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v8L20 10h-7z" stroke="transparent" fill="currentColor"></path>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.5 14.5L16 21m-2.5-1.5l3-3M13.5 10.5l-4-4m-1.5 2.5l3-3m-6.5 4.5a2.121 2.121 0 013-3l3.5 3.5a2.121 2.121 0 01-3 3l-3.5-3.5z"></path>
              </svg>
              <span className="text-[10px] tracking-widest text-[#71717a] uppercase font-medium">Building Useful Tools</span>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
