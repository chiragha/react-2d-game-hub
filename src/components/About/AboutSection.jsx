import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section className="relative py-16 sm:py-20 md:py-24 bg-[#0b0f2a] text-white">
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-10 items-center">
        
        {/* TEXT */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="text-center md:text-left"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
            Who We Are
          </h2>
          <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
            We build high-quality gaming experiences with modern tech.
          </p>
        </motion.div>

        {/* CARDS */}
        <div className="space-y-4 sm:space-y-6">
          {["Fast Gameplay", "Multiplayer", "Open World"].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className={`
                bg-white/10 backdrop-blur-lg 
                p-4 sm:p-6 
                rounded-xl 
                text-sm sm:text-base
                ${i === 1 ? "md:ml-10" : ""}
              `}
            >
              {item}
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}