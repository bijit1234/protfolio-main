import { useState } from "react";
import { motion } from "motion/react";
import { FlipWords } from "../components/FlipWords";

const Projects = () => {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <section className="relative c-space section-spacing" id="work">
      <h2 className="text-heading">Selected Projects</h2>
      <div className="bg-gradient-to-r from-transparent via-neutral-700 to-transparent mt-12 h-[1px] w-full" />
      
      <div className="mt-16 flex justify-center">
        <motion.div
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative overflow-hidden w-full max-w-4xl p-10 md:p-16 rounded-3xl border border-white/10 bg-black/40 backdrop-blur-lg group transition-all duration-300 hover:border-purple-500/30"
          style={{
            background: isHovered
              ? `radial-gradient(circle 250px at ${coords.x}px ${coords.y}px, rgba(168, 85, 247, 0.12), transparent 80%)`
              : "rgba(0,0,0,0.2)",
          }}
          whileHover={{ y: -5 }}
        >
          {/* Spotlight background animation */}
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-purple-500/5 via-transparent to-lavender/5" />
          
          <div className="relative z-10 flex flex-col items-center text-center gap-6">
            <div className="relative w-20 h-20 flex items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-purple-500/20 shadow-inner group-hover:scale-110 transition-transform duration-300">
              <span className="text-4xl animate-pulse">✨</span>
            </div>
            
            <h3 className="text-3xl md:text-4xl font-semibold text-white tracking-wide">
              Interactive Projects
            </h3>
            
            <div className="text-xl md:text-2xl text-neutral-400 font-light flex flex-wrap justify-center items-center gap-x-2 h-12">
              <span>I'm currently</span>
              <FlipWords
                words={["building", "coding", "designing", "optimizing"]}
                className="font-semibold text-purple-400 text-2xl"
              />
              <span>something awesome.</span>
            </div>
            
            <p className="max-w-xl text-base md:text-lg text-neutral-400 font-normal leading-relaxed">
              I am crafting high-performance, responsive full-stack applications and web experiences. 
              These projects will be deployed and showcased here soon. In the meantime, you can explore 
              my codebase and active repositories on GitHub.
            </p>
            
            <motion.a
              href="https://github.com/bijit1234"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 px-8 py-3.5 text-base md:text-lg rounded-full font-medium text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 hover-animation flex items-center gap-2 group/btn cursor-pointer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              Explore My GitHub
              <svg 
                className="w-5 h-5 transform group-hover/btn:translate-x-1 transition-transform" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
