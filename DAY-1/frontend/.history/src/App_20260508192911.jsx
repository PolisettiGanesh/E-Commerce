import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedProducts from "./components/FeaturedProducts";
import Categories from './components/Categories';
import SaleBanner from './components/SaleBanner';
import Testimonials from './components/Testimonials';
import N
const App = () => {
  return (
    <>
      <Navbar />
        <Hero/>
      <FeaturedProducts />
      <Categories/>
      <SaleBanner/>
      <Testimonials/>
      <Newsletter />
    </>
  );
};

export default App;
