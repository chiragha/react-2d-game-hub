import { motion } from "framer-motion";
import about from "../../assets/about.avif";
import character from "../../assets/hello.avif";

export default function CharacterSection() {
  return (
    <section
      className="
        relative 
        min-h-[300px] md:min-h-[500px] 
        py-16 md:py-0
        overflow-visible 
        bg-cover bg-center
      "
      style={{ backgroundImage: `url(${about})` }}
    >
      {/* OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/60 to-transparent backdrop-blur-sm z-0"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-10">
        
        {/* LEFT CARD */}
        <motion.div
          className="w-full md:w-[380px] bg-red-500 text-white lg:mt-12 p-5 sm:p-6 rounded-xl shadow-2xl"
          initial={{ y: 80, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="text-lg sm:text-xl font-semibold mb-4">
            Get in Touch
          </h3>

          <input
            type="text"
            placeholder="Full Name"
            className="w-full p-2 mb-3 rounded bg-white text-black outline-none"
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full p-2 mb-3 rounded bg-white text-black outline-none"
          />

          <textarea
            placeholder="Your Message"
            className="w-full p-2 mb-3 rounded bg-white text-black outline-none"
            rows="3"
          />

          <button className="w-full bg-black py-2 rounded hover:bg-gray-800 transition">
            Submit
          </button>
        </motion.div>

        {/* RIGHT TEXT */}
        <motion.div
         className="hidden md:block md:w-[380px] text-black p-4 sm:p-6 rounded-xl shadow-2xl bg-white/40 backdrop-blur-md"
          initial={{ y: 80, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h3 className="text-lg sm:text-xl font-semibold mb-4">
            Join Our Team
          </h3>
          <p className="text-gray-700 text-sm sm:text-base">
            Be part of something amazing. Let’s build the future together.
          </p>
        </motion.div>
      </div>

      {/* ✅ CHARACTER (FIXED) */}
      <motion.img
        src={character}
        className="
          absolute 
          left-1/2 -translate-x-1/2   /* mobile center */
          bottom-[-40px] sm:bottom-[-60px]

          md:left-auto md:right-10 md:translate-x-0
          md:bottom-0

          w-[200px] sm:w-[260px] md:w-[350px]
          z-20
          pointer-events-none
        "
        initial={{ y: 120, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, margin: "-100px" }}
      />
    </section>
  );
}