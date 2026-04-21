// context/AppContext.jsx
import { createContext, useContext, useState } from "react";
import duck_hunt from "../assets/duck_hunt.jpeg";
import Robotrix from "../assets/Robotrix.avif";
import Kiponn from "../assets/Kipon.avif";

const AppContext = createContext();

export const AppProvider = ({ children }) => {



const [games] = useState([
  {
    id: 1,
    title: "Duck-Hunt",
    category: "Casual - Free",
    image: duck_hunt,
  },
  {
    id: 2,
    title: "Robotrix",
    category: "Action",
    image: Robotrix,
  },
  {
    id: 3,
    title: "Treasure Box",
    category: "Adventure",
    image: Kiponn,
  },
]);

  return (
    <AppContext.Provider value={{ games }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);