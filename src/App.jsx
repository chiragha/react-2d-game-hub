import { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

const Home = lazy(() => import("./pages/Home"));
const GamesPage = lazy(() => import("./pages/GamesPage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const CareerPage = lazy(() => import("./pages/CareerPage"));

function App() {
  return (
    
    <Router>
      <Suspense fallback={<div>Loading page...</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/games" element={<GamesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/careers" element={<CareerPage />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;