import Navbar from './Navbar';
import ProductsHero from '../components/Products/ProductsHero';
import ProductsList from '../components/Products/ProductsList';
import Footer from '../components/Products/Footer';

export default function Products() {
  return (
    <div>
      <Navbar />
      <ProductsHero />
      <ProductsList />
      <Footer />
    </div>
  );
}