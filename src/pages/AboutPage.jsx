import AboutHero from "../components/About/AboutHero";
import AboutSection from "../components/About/AboutSection";
import CharacterSection from "../components/About/CharacterSection";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

export default function AboutPage() {
  return (
    <>
    <Navbar />
      <AboutHero />
      <AboutSection />
      <CharacterSection />
      <Footer />
    </>
  );
}