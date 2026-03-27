import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const videos = ["/video/filen.mp4", "/video/filenn.mp4", "/video/filennn.mp4"];

export default function Hero() {
  const [index, setIndex] = useState(0);

  // Auto change video every 5 sec
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % videos.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-screen w-full overflow-hidden">
      <div className="absolute inset-0 bg-black/50"></div>
      {/* VIDEO SWITCH */}
      <AnimatePresence>
        <motion.video
          key={index}
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover"
          animate={{ opacity: 1, scale: 1.05 }}
          initial={{ opacity: 0, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
        >
          <source src={videos[index]} type="video/mp4" />
        </motion.video>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-4">
        <h1
          className="
  text-4xl 
  sm:text-5xl 
  md:text-6xl 
  lg:text-7xl 
  xl:text-8xl 
  2xl:text-9xl 
  text-balance
  font-semibold italic 
  leading-tight 
  max-w-5xl
   bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent
"
        >
          Your Gaming World
        </h1>
        <p className="mt-4 text-lg">Explore next-gen experience</p>
      </div>
    </div>
  );
}
