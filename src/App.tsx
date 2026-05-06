import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Stats from "./components/Stats";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-background relative selection:bg-primary selection:text-black">
      {/* Ambient Grid Background */}
      <div 
        className="fixed inset-0 pointer-events-none z-0 opacity-20" 
        style={{ 
          backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)`, 
          backgroundSize: '60px 60px' 
        }}
      ></div>

      <Navbar />
      
      <main className="relative z-10 flex flex-col">
        <Hero />
        <About />
        <Stats />
        <Projects />
        <Skills />
        <Experience />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
