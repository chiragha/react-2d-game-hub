import { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

const Home = lazy(() => import("./pages/Home"));
const GamesPage = lazy(() => import("./pages/GamesPage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const CareerPage = lazy(() => import("./pages/CareerPage"));
const DuckHunt = lazy(() => import("./games/DuckHunt"));

function App() {
  return (
    
    <Router>
      <Suspense fallback={<div>Loading page...</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/games" element={<GamesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/careers" element={<CareerPage />} />
          <Route path="/games/duck-hunt" element={<DuckHunt />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;