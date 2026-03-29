import redBg from "../assets/redbg.avif";
import character from "../assets/hello.avif";
import { motion } from "framer-motion";

export default function RedSection() {
  return (
    <section
      className="relative w-full h-[600px] z-10 bg-cover overflow-visible bg-center flex items-center  pb-20 md:pb-0"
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
        </div>

        {/* RIGHT IMAGE (Animated) */}
        <motion.div
  className="
    absolute
    left-1/2 -translate-x-1/2   // 📱 center on mobile
   bottom-[-20px] sm:bottom-[-30px] md:bottom-0             // 📱 push behind next section
    z-10

    md:left-auto md:right-10 md:translate-x-0
    md:bottom-0                 // 💻 normal position
    md:z-20

    w-[220px] sm:w-[260px] md:w-[350px]
    pointer-events-none
  "
  initial={{ y: 200, opacity: 0 }}
  whileInView={{ y: 0, opacity: 1 }}
  transition={{ duration: 1 }}
  viewport={{ once: true }}
>
  <motion.img
    src={character}
    alt="character"
    className="w-full"
  />
</motion.div>
      </div>
    </section>
  );
}
