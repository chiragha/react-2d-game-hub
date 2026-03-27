import { motion } from "framer-motion";

export default function GameCard({ game }) {
  return (
    <div className="rounded-2xl shadow-lg  bg-white cursor-pointer">
      
      <div className="overflow-hidden h-[380px] rounded-2xl">
        <motion.img
          src={game.image}
          alt={game.title}
          className="w-full h-full object-cover"
          
          whileHover={{ scale: 1.15 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        />
      </div>

      <div className="text-center py-3">
        <h3 className="font-semibold">{game.title}</h3>
        <p className="text-sm text-gray-500">{game.category}</p>
      </div>
    </div>
  );
}