import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import cardleft from "../assets/cardleft.avif"; // use high-quality image
import cardright from "../assets/cardright.avif"; // use high-quality image
import bgImage from "../assets/ourgame.png"; // use high-quality image
import floatingChar from "../assets/cute.avif";
import { Link } from "react-router-dom";
import dog2 from "../assets/dog-duck2.png";


export default function OurGame() {
  const ref = useRef();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // 🔥 Cinematic zoom (starts zoomed → settles)
  const scale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [1, 1.3, 1], // 👈 normal → zoom in → zoom out
  );

  // 🎯 Slight blur to sharp

  // ✨ Text parallax
  const yText = useTransform(scrollYProgress, [0, 1], [100, -100]);

  // opacity smooth
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.6, 1, 0.9]);

  return (
    <section ref={ref} className="relative h-[200vh] md:h-[180vh]">
      {/* STICKY WRAPPER */}
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* 🔥 BACKGROUND IMAGE */}
        <motion.img
          src={bgImage}
          alt="Our Games"
          style={{
            scale,
          }} // 👈 IMPORTANT
          className="w-full h-full object-cover"
        />
        <div className="sm:hidden absolute top-10 w-full text-center text-white z-10">
          <h2 className="text-2xl font-bold">Our Games</h2>
        </div>

        {/* 💻 Desktop text */}
        <motion.div
          style={{ y: yText }}
          className="hidden sm:flex absolute md:text-8xl sm:text-3xl inset-0 flex-col items-center justify-center text-white text-center px-4 z-10"
        >
          <span className="bg-[#9b00e8] italic text-white px-4 py-2 rounded-full mr-2">
            Our Gamers
          </span>
          <span className="text-[#00204c]">For Gamers</span>
        </motion.div>

        <motion.div
          className="
    hidden md:block  
    absolute 
    top-24 md:top-28 lg:top-36
    left-1/2 -translate-x-1/2
    md:left-auto md:right-10 md:translate-x-0
    z-20 pointer-events-none
  "
          style={{ translateY: "-50%" }}
          animate={{ y: [0, -12, 0, 10, 0] }}
          transition={{
            duration: 4,
            ease: "easeInOut",
            repeat: Infinity,
          }}
        >
          <motion.img
            src={floatingChar}
            alt="floating character"
            className="w-28 sm:w-32 md:w-56 pointer-events-none"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.3 }}
          />
        </motion.div>

        {/* 🎮 FLOATING CARDS */}
        <div
          className="
  absolute top-0 w-full h-full z-30 px-4
  grid grid-cols-1 gap-6 place-items-center   // 📱 clean stack
  md:block                                    // 💻 switch to absolute
"
        >
          {/* CARD 1 */}
          <Link to="/games/duck-hunt">
            {" "}
            <motion.div
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{
                scale: 1.07,
                boxShadow: "0px 10px 40px rgba(0,0,0,0.4)",
              }}
              className="
      md:absolute md:left-10 md:top-1/4
      flex items-center gap-3
      bg-black/60 backdrop-blur-md 
      p-4 md:p-6 
      rounded-2xl 
      w-[90%] max-w-xs md:w-64 
      shadow-2xl border-l-4 border-red-500
    "
            >
              <img
                src={dog2}
                className="w-16 h-16 rounded-xl object-cover"
              />
              <h3 className="font-bold text-lg text-red-500">Duck Hunt</h3>
            </motion.div>
          </Link>

          {/* CARD 2 */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{ scale: 1.07, rotate: 1 }}
            className="
      md:absolute md:right-10 md:top-1/2
      flex items-center gap-3
      bg-black/80 text-white backdrop-blur-md 
      p-4 md:p-6 
      rounded-2xl 
      w-[90%] max-w-xs md:w-60
      shadow-2xl border-r-4 border-purple-500
    "
          >
            <img
              src={cardright}
              className="w-16 h-16 rounded-xl object-cover"
            />
            <h3 className="font-bold text-md text-purple-400">Game Two</h3>
          </motion.div>

          {/* CARD 3 */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{ scale: 1.07, rotate: -1 }}
            className="
      md:absolute md:left-16 md:bottom-20
      flex items-center gap-3
      bg-white/90 backdrop-blur-md 
      p-4 md:p-6 
      rounded-2xl 
      w-[90%] max-w-xs md:w-64 
      shadow-2xl border-l-4 border-red-500
    "
          >
            <img src={cardleft} className="w-16 h-16 rounded-xl object-cover" />
            <h3 className="font-bold text-lg text-red-500">Game Three</h3>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
