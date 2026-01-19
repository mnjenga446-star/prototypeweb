import Navbar from './Navbar';
import Hero from '../components/Home/Hero';
import AboutSection from '../components/Home/AboutSection';
import ProductsSection from '../components/Home/ProductsSection';

import Footer from '../components/Home/Footer';

export default function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <AboutSection />
      <ProductsSection />
      <Footer />
    </div>
  );
}