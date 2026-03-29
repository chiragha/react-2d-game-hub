import { motion } from "framer-motion";
import heroBg from "../../assets/hero.avif";
import character from "../../assets/aboutusimg.avif";

export default function AboutHero() {
  return (
   <section className="relative h-[70vh] sm:h-[80vh] md:min-h-screen overflow-hidden flex items-center justify-center">
      
      {/* BACKGROUND */}
      <motion.img
        src={heroBg}
        className="absolute w-full h-full object-cover"
        initial={{ scale: 1.2 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2 }}
      />

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-black/60" />

      {/* CONTENT */}
      <div className="relative z-10 text-center text-white px-4 sm:px-6 max-w-3xl">
        
        <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold mb-4 leading-tight">
          About Our Game
        </h1>

        <p className="text-sm sm:text-base md:text-lg text-gray-300">
          We create immersive gaming experiences.
        </p>

      </div>

      {/* CHARACTER */}
      <motion.img
        src={character}
        className="
          absolute 
          bottom-[-40px] 
          right-2 sm:right-6 md:right-10 
          w-[300px] sm:w-[350px] md:w-[320px] lg:w-[400px]
          z-20
        "
        initial={{ y: 150, opacity: 0 }}
        animate={{ y: [0, -15, 0], opacity: 1 }}
        transition={{ 
          y: { repeat: Infinity, duration: 4 },
          opacity: { duration: 0.8 }
        }}
      />

    </section>
  );
}