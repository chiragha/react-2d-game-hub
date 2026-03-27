import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "Games", path: "/games" },
    { name: "About", path: "/about" },
    { name: "Careers", path: "/careers" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <motion.nav
      className="fixed top-5 left-0 w-full z-50 flex justify-between items-center px-6 md:px-10"
      initial={{ y: -120, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        delay: 0.3,
        duration: 1.2,
        ease: [0.25, 0.1, 0.25, 1],
      }}
    >
      {/* LOGO */}
      <div
        onClick={() => navigate("/")}
        className="bg-red-500 text-white p-3 rounded-md font-semibold shadow-md cursor-pointer"
      >
        <span className="text-[#201429] font-bold text-2xl md:text-3xl">
          T.
        </span>
        Games
      </div>

      {/* DESKTOP MENU */}
      <ul className="hidden md:flex gap-6 text-gray-700 font-medium bg-white/80 backdrop-blur-md p-4 rounded-full shadow-md">
        {menuItems.map((item) => (
          <li
            key={item.name}
            onClick={() => navigate(item.path)}
            className="hover:text-red-500 cursor-pointer"
          >
            {item.name}
          </li>
        ))}
      </ul>

      {/* HAMBURGER (ONLY WHEN CLOSED) */}
      {!isOpen && (
        <div className="md:hidden z-50">
          <button onClick={() => setIsOpen(true)}>
            <div className="space-y-1">
              <span className="block w-6 h-0.5 bg-white"></span>
              <span className="block w-6 h-0.5 bg-white"></span>
              <span className="block w-6 h-0.5 bg-white"></span>
            </div>
          </button>
        </div>
      )}

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="fixed top-0 right-0 w-full h-screen bg-white z-[100] flex flex-col items-center justify-center gap-8 text-xl font-semibold"
          >
            {/* CLOSE BUTTON */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6"
            >
              <div className="relative w-6 h-6">
                <span className="absolute top-1/2 left-0 w-6 h-0.5 bg-black rotate-45"></span>
                <span className="absolute top-1/2 left-0 w-6 h-0.5 bg-black -rotate-45"></span>
              </div>
            </button>

            {/* MENU ITEMS */}
            {menuItems.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => {
                  navigate(item.path);
                  setIsOpen(false);
                }}
                className="cursor-pointer hover:text-red-500"
              >
                {item.name}
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}