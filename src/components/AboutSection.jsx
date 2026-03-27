import { motion } from "framer-motion";
import mainImage from "../assets/main.avif";
import character from "../assets/character.avif";
import rightImage from "../assets/3D_Shape_4.avif";
import leftImage from "../assets/3D_Shape_2.avif";
import { useEffect, useState } from "react";

export default function AboutSection() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;

      const x = (e.clientX - innerWidth / 2) / 50;
      const y = (e.clientY - innerHeight / 2) / 50;

      setMouse({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);
  return (
    <section className="py-24 px-6 bg-[#eaf2ff] relative overflow-hidden">
      <div className="max-w-6xl mx-auto text-center relative z-10">
        {/* HEADING SECTION */}
        <div className="relative inline-block">
          {/* LEFT IMAGE */}
          <motion.img
            src={leftImage}
            alt="left decoration"
            loading="lazy"
            className="absolute hidden md:block -left-52 top-0 w-42 h-42"
            animate={{
              y: [0, -15, 0],
              rotate: [0, -5, 0],
              x: mouse.x, // 👈 mouse movement
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* RIGHT IMAGE */}
          <motion.img
            src={rightImage}
            loading="lazy"
            alt="right decoration"
            className="absolute hidden md:block -right-32 top-[65%] w-42 h-42"
            animate={{
              y: [0, -15, 0],
              rotate: [0, 5, 0],
              x: mouse.x * -1, // 👈 opposite direction (important 🔥)
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5,
            }}
          />

          {/* HEADING */}
          <motion.h2
            className="text-3xl sm:text-4xl md:text-6xl font-bold leading-tight"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="bg-[#9b00e8] text-white px-4 py-2 rounded-full mr-2">
              By Gamers
            </span>
            <span className="text-[#00204c]">For Gamers</span>
          </motion.h2>
        </div>

        {/* IMAGE SECTION */}
        <motion.div
          className="mt-14 flex justify-center relative"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* MAIN IMAGE */}
          <motion.img
            src={mainImage}
            alt="about"
            loading="lazy"
            className="rounded-2xl w-full max-w-[400px] md:max-w-[500px] shadow-lg"
            whileHover={{ scale: 1.03 }}
          />

          {/* CHARACTER */}
          <motion.img
            src={character}
            alt="character"
            loading="lazy"
            className="
    absolute 
    bottom-[-20px] 
    left-1/2 -translate-x-1/2
    w-24 
    sm:w-28 
    md:w-60 
    md:left-16 md:translate-x-0
  "
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </motion.div>
      </div>
    </section>
  );
}
