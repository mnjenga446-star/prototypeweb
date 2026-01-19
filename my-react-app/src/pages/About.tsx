import Navbar from "./Navbar";
import Hero from "../components/About/Hero";
import Vision from "../components/About/Vision";
import History from "../components/About/History";
import Gallery from "../components/About/Gallery";
import Location from "../components/About/Location";

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <Hero />
      <Vision />
      <History />
      <Gallery />
      <Location />
    </div>
  );
}
