import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedProducts from "./components/FeaturedProducts";
import Categories from './components/Categories';
const App = () => {
  return (
    <>
      <Navbar />
        <Hero/>
      <FeaturedProducts />
      <Categories/>
    </>
  );
};

export default App;
