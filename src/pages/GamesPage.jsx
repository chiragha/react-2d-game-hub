import { motion } from "framer-motion";
import dragon from "../assets/gamesection.avif";
import robo from "../assets/gamer.avif";
import gunmen from "../assets/gunmen.avif";
import mobile from "../assets/mobile.avif"; // PNG recommended
import gameScreen from "../assets/inmobile.avif";
import Navbar from "../components/Navbar";
import gamelogo from "../assets/gamelogo.avif";
import mushroom from "../assets/mushroom.avif";
import rightImage from "../assets/3D_Shape_2.avif";

import { useEffect, useState } from "react";

export default function GamesPage() {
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
    <div className="relative">
      <Navbar />
      {/* left IMAGE */}
      <motion.img
        src={mushroom}
        loading="lazy"
        alt="decoration"
        className="
    absolute 
    hidden sm:block 
    left-2 sm:left-6 md:left-10 
    top-[20%] sm:top-[25%] md:top-[10%]
    w-16 sm:w-24 md:w-32 lg:w-40 
    h-auto 
    z-20
  "
        animate={{
          y: [0, -15, 0],
          rotate: [0, 5, 0],
          x: mouse.x * -1,
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5,
        }}
      />
      <div className="bg-[#eef3fb] min-h-screen py-20 px-4 mt-20">
        {/* 🔥 TOP HEADING */}
        <div className="text-center mb-16">
          <motion.h2
            className="text-3xl sm:text-4xl md:text-6xl font-bold leading-tight"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="bg-[#9b00e8] text-white px-4 py-2 rounded-full mr-2">
              Explore
            </span>
            <span className="text-[#00204c]">Our Games</span>
          </motion.h2>
        </div>

        {/* 🎮 GAME CARD */}
        <div className="max-w-6xl  mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative h-[700px] sm:h-[750px] md:h-[550px] rounded-3xl overflow-hidden shadow-xl"
          >
            {/* ✅ BACKGROUND IMAGE */}
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${gunmen})` }}
            />
            <div className="absolute inset-0 bg-black/30"></div>

            {/* ✅ WHITE CONTENT BOX */}
            <div
              className="
  absolute 
  left-1/2 md:left-10 
  top-10 md:top-20 
  -translate-x-1/2 md:translate-x-0 
  w-[90%] sm:w-[80%] md:w-[500px] 
  bg-white/95 backdrop-blur-md 
  p-5 sm:p-6 
  rounded-2xl shadow-lg 
  flex flex-col md:flex-row 
  items-start gap-6
"
            >
              {/* LEFT SIDE (TEXT) */}
              <div className="flex-1">
                <div className="w-12 h-12  flex">
                  <div
                    className="h-full w-12 rounded-xl  items-center justify-center"
                    style={{ backgroundImage: `url(${gamelogo})` }}
                  />
                </div>

                <h3 className="font-bold text-lg sm:text-xl text-[#1a2a4a] mt-3">
                  Jump On
                </h3>

                <p className="text-sm text-gray-500 mt-1">Adventure</p>

                <p className="text-sm text-gray-500 mt-3">
                  I'm a paragraph. Click here to add your own text and edit me.
                </p>

                <div className="flex gap-3 mt-4">
                  <button className="bg-black text-white px-3 py-2 rounded text-xs">
                    App Store
                  </button>
                  <button className="bg-black text-white px-3 py-2 rounded text-xs">
                    Play Store
                  </button>
                </div>
              </div>

              {/* RIGHT SIDE (MOBILE MOCKUP) */}
              <div className="relative w-[140px] sm:w-[160px] md:w-[180px] mx-auto md:mx-0">
                {/* SCREEN */}
                <div className="absolute top-[6%] left-[7%] w-[86%] h-[88%] overflow-hidden rounded-[18px]">
                  <img
                    src={gameScreen}
                    alt="screen"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* FRAME */}
                <img
                  src={mobile}
                  alt="mobile"
                  className="relative z-10 w-full"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* second section  */}
       <motion.img
            src={rightImage}
           loading="lazy"
        alt="decoration"
        className="
    absolute 
    hidden sm:block 
    -right-2 sm:right-6 md:right-10 
    top-[20%] sm:top-[25%] md:top-[40%]
    w-16 sm:w-24 md:w-32 lg:w-40 
    h-auto 
    z-20
  "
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

      <div className="bg-[#eef3fb] min-h-screen py-20 px-4 mt-20">
        {/* 🎮 GAME CARD */}
        <div className="max-w-6xl  mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative h-[700px] sm:h-[750px] md:h-[550px] rounded-3xl overflow-hidden shadow-xl"
          >
            {/* ✅ BACKGROUND IMAGE */}
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${dragon})` }}
            />
            <div className="absolute inset-0 bg-black/30"></div>

            {/* ✅ WHITE CONTENT BOX */}
            <div
              className="
  absolute 
  left-1/2 md:right-10 
  top-10 md:top-20 
  -translate-x-1/2 md:translate-x-0 
  w-[90%] sm:w-[80%] md:w-[500px] 
  bg-white/95 backdrop-blur-md 
  p-5 sm:p-6 
  rounded-2xl shadow-lg 
  flex flex-col md:flex-row 
  items-start gap-6
"
            >
              {/* LEFT SIDE (TEXT) */}
              <div className="flex-1">
                <div className="w-12 h-12  flex">
                  <div
                    className="h-full w-12 rounded-xl  items-center justify-center"
                    style={{ backgroundImage: `url(${gamelogo})` }}
                  />
                </div>

                <h3 className="font-bold text-lg sm:text-xl text-[#1a2a4a] mt-3">
                  Jump On
                </h3>

                <p className="text-sm text-gray-500 mt-1">Adventure</p>

                <p className="text-sm text-gray-500 mt-3">
                  I'm a paragraph. Click here to add your own text and edit me.
                </p>

                <div className="flex gap-3 mt-4">
                  <button className="bg-black text-white px-3 py-2 rounded text-xs">
                    App Store
                  </button>
                  <button className="bg-black text-white px-3 py-2 rounded text-xs">
                    Play Store
                  </button>
                </div>
              </div>

              {/* RIGHT SIDE (MOBILE MOCKUP) */}
              <div className="relative w-[140px] sm:w-[160px] md:w-[180px] mx-auto md:mx-0">
                {/* SCREEN */}
                <div className="absolute top-[6%] left-[7%] w-[86%] h-[88%] overflow-hidden rounded-[18px]">
                  <img
                    src={gameScreen}
                    alt="screen"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* FRAME */}
                <img
                  src={mobile}
                  alt="mobile"
                  className="relative z-10 w-full"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>


      {/* third section  */}

      <div className="bg-[#eef3fb] min-h-screen py-20 px-4 mt-20">
        {/* 🎮 GAME CARD */}
        <div className="max-w-6xl  mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative h-[700px] sm:h-[750px] md:h-[550px] rounded-3xl overflow-hidden shadow-xl"
          >
            {/* ✅ BACKGROUND IMAGE */}
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${robo})` }}
            />
            <div className="absolute inset-0 bg-black/30"></div>

            {/* ✅ WHITE CONTENT BOX */}
            <div
              className="
  absolute 
  left-1/2 md:left-10 
  top-10 md:top-20 
  -translate-x-1/2 md:translate-x-0 
  w-[90%] sm:w-[80%] md:w-[500px] 
  bg-white/95 backdrop-blur-md 
  p-5 sm:p-6 
  rounded-2xl shadow-lg 
  flex flex-col md:flex-row 
  items-start gap-6
"
            >
              {/* LEFT SIDE (TEXT) */}
              <div className="flex-1">
                <div className="w-12 h-12  flex">
                  <div
                    className="h-full w-12 rounded-xl  items-center justify-center"
                    style={{ backgroundImage: `url(${gamelogo})` }}
                  />
                </div>

                <h3 className="font-bold text-lg sm:text-xl text-[#1a2a4a] mt-3">
                  Jump On
                </h3>

                <p className="text-sm text-gray-500 mt-1">Adventure</p>

                <p className="text-sm text-gray-500 mt-3">
                  I'm a paragraph. Click here to add your own text and edit me.
                </p>

                <div className="flex gap-3 mt-4">
                  <button className="bg-black text-white px-3 py-2 rounded text-xs">
                    App Store
                  </button>
                  <button className="bg-black text-white px-3 py-2 rounded text-xs">
                    Play Store
                  </button>
                </div>
              </div>

              {/* RIGHT SIDE (MOBILE MOCKUP) */}
              <div className="relative w-[140px] sm:w-[160px] md:w-[180px] mx-auto md:mx-0">
                {/* SCREEN */}
                <div className="absolute top-[6%] left-[7%] w-[86%] h-[88%] overflow-hidden rounded-[18px]">
                  <img
                    src={gameScreen}
                    alt="screen"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* FRAME */}
                <img
                  src={mobile}
                  alt="mobile"
                  className="relative z-10 w-full"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
