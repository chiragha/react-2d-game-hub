import redBg from "../assets/redbg.avif";
import character from "../assets/hello.avif";
import { motion } from "framer-motion";

export default function RedSection() {
  return (
    <section
      className="relative w-full h-[600px] z-20 bg-cover bg-center flex items-center  pb-20 md:pb-0"
      style={{
        backgroundImage: `url(${redBg})`,
      }}
    >
      {/* LEFT CONTENT */}
      <div className="max-w-6xl mx-auto w-full px-6 flex items-center justify-between">
        {/* TEXT AREA */}
        <div className="max-w-xl text-white z-10">
          <p className="text-sm mb-2 font-medium">Join Our Team</p>

          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            It takes the world's best talent to change the game.
          </h1>

          <button className="bg-yellow-300 text-black px-6 py-3 rounded-md font-medium hover:scale-105 transition">
            Explore Careers
          </button>
        </div>

        {/* RIGHT IMAGE */}
        {/* RIGHT IMAGE (Animated) */}
        <div
          className="
  relative md:absolute
  top-20 z-0
  md:top-auto md:bottom-0 md:right-10 md:z-10
 w-[250px] sm:w-[300px] md:w-[350px]
  flex justify-center
"
        >
          <motion.img
            src={character}
            alt="character"
            className="w-full max-w-[400px] md:max-w-[500px]"
            initial={{ y: 150, opacity: 0, scale: 0.9, filter: "blur(4px)" }}
            whileInView={{ y: 0, opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{
              duration: 1,
              ease: "easeOut",
            }}
            viewport={{ once: true }}
          />
        </div>
      </div>
    </section>
  );
}
