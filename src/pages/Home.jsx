import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import { lazy, Suspense } from "react";
import Footer from "../components/Footer";
import OurGame from "../components/OurGame";
import  RedSection from "../components/RedSection";
import  BlueSection  from "../components/BlueSection";

// ✅ lazy import
const AboutSection = lazy(() => import("../components/AboutSection"));
const GamesSection = lazy(() => import("../components/GamesSection"));

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      
      <Suspense fallback={<div>Loading...</div>}>
        <GamesSection />
        <AboutSection />
      </Suspense>
      <OurGame />
      <RedSection />
      <BlueSection />
       <Footer />
    </>
  );
}
