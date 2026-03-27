import { motion } from "framer-motion";
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative bg-[#0b0f1a] text-white pt-16 pb-8 overflow-hidden">

      {/* 🎮 PARTICLES BACKGROUND */}
      <div className="absolute inset-0 z-0">
        {[...Array(40)].map((_, i) => (
          <span
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              animationDuration: `${5 + Math.random() * 10}s`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* ✨ NEON BORDER */}
      <div className="absolute inset-0 rounded-t-3xl pointer-events-none neon-border"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">

        {/* TOP */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          <div>
            <h2 className="text-3xl font-bold mb-4">
              <span className="text-red-500">T.</span>Games
            </h2>
            <p className="text-gray-400 text-sm">
              Experience next-gen gaming with immersive worlds.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Explore</h3>
            <ul className="space-y-2 text-gray-400">
              <li className="hover:text-red-500 cursor-pointer">Home</li>
              <li className="hover:text-red-500 cursor-pointer">Games</li>
              <li className="hover:text-red-500 cursor-pointer">About</li>
              <li className="hover:text-red-500 cursor-pointer">Careers</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-gray-400">
              <li className="hover:text-red-500 cursor-pointer">Help Center</li>
              <li className="hover:text-red-500 cursor-pointer">Privacy</li>
              <li className="hover:text-red-500 cursor-pointer">Terms</li>
              <li className="hover:text-red-500 cursor-pointer">Contact</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Follow</h3>
            <div className="flex gap-4">
              {[FaFacebookF, FaTwitter, FaInstagram, FaYoutube].map((Icon, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.2 }}
                  className="bg-white/10 p-3 rounded-full cursor-pointer hover:bg-red-500 transition"
                >
                  <Icon />
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="border-t border-white/10 my-10"></div>

        {/* BOTTOM */}
        <div className="text-center text-gray-400 text-sm">
          © 2026 T.Games. All rights reserved.
        </div>

      </div>
    </footer>
  );
}