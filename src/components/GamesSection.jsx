import { useApp } from "../context/AppContext";
import GameCard from "./GameCard";
import { motion } from "framer-motion";



export default function GamesSection() {
 
  const { games } = useApp();

  return (
    <section className="relative -mt-52 px-10 z-10 ">
      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {games.map((game) => (
          <motion.div
            key={game.id}
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <GameCard game={game} />
          </motion.div>
        ))}
      </div>

      {/* Button */}
      <div className="flex justify-center mt-10 mb-8 ">
        <button className="bg-red-500 text-white px-6 py-3 cursor-pointer rounded-lg hover:bg-red-600 transition">
          Explore Our Games
        </button>

      
      </div>
    </section>
  );
}